"use client";

import { useEffect, useRef, useState } from "react";

import type { ProctoringStatusResponse } from "@/types/proctoring";

type WebcamProctorProps = {
  active: boolean;
  studentId: string;
  apiBaseUrl: string;
  onFlagged: (status: ProctoringStatusResponse) => void;
};

function stopStream(stream: MediaStream | null) {
  if (!stream) return;
  for (const t of stream.getTracks()) t.stop();
}

export default function WebcamProctor({
  active,
  studentId,
  apiBaseUrl,
  onFlagged,
}: WebcamProctorProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);
  const lastSampleAtRef = useRef<number>(0);

  const [cameraError, setCameraError] = useState<string | null>(null);
  const [watching, setWatching] = useState(false);
  const [motionViolations, setMotionViolations] = useState(0);
  const [motionScore, setMotionScore] = useState<number>(0);

  const [flagging, setFlagging] = useState(false);

  useEffect(() => {
    if (!active) {
      stopStream(streamRef.current);
      streamRef.current = null;
      prevFrameRef.current = null;
      setWatching(false);
      setMotionViolations(0);
      setMotionScore(0);
      setCameraError(null);
      return;
    }

    if (!studentId.trim()) {
      setCameraError("Missing student_id. Enter it in the Skill Test form first.");
      return;
    }

    let cancelled = false;

    async function start() {
      setCameraError(null);
      setFlagging(false);

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (cancelled) {
          stopStream(stream);
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setWatching(true);
      } catch (e) {
        setWatching(false);
        setCameraError(
          e instanceof Error ? e.message : "Failed to access webcam. Check browser permissions."
        );
      }
    }

    start();

    return () => {
      cancelled = true;
      stopStream(streamRef.current);
      streamRef.current = null;
      prevFrameRef.current = null;
    };
  }, [active, studentId]);

  useEffect(() => {
    if (!active || !watching) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const width = 320;
    const height = 240;
    canvas.width = width;
    canvas.height = height;

    const sampleIntervalMs = 550;
    // Tuned for demo reliability with a lightweight heuristic.
    const violationThreshold = 22; // mean absolute R-channel delta (heuristic)
    const maxViolations = 3;

    const timer = window.setInterval(() => {
      if (!watching || flagging) return;
      const now = Date.now();
      if (now - lastSampleAtRef.current < sampleIntervalMs - 50) return;
      lastSampleAtRef.current = now;

      try {
        ctx.drawImage(video, 0, 0, width, height);
        const frame = ctx.getImageData(0, 0, width, height).data;

        const prev = prevFrameRef.current;
        if (!prev) {
          prevFrameRef.current = frame;
          return;
        }

        // Compute a lightweight motion score by sampling pixels.
        // We use every Nth pixel to keep this fast on mid-tier laptops.
        const step = 16; // sample step in RGBA bytes
        let sum = 0;
        let count = 0;
        for (let i = 0; i < frame.length; i += step) {
          sum += Math.abs(frame[i] - prev[i]); // only use R channel for speed
          count += 1;
        }
        const score = count ? sum / count : 0;
        setMotionScore(score);

        if (score > violationThreshold) {
          setMotionViolations((v) => {
            const next = v + 1;
            if (next >= maxViolations) {
              // Trigger cheating flag once.
              setFlagging(true);
              queueMicrotask(async () => {
                try {
                  const res = await fetch(`${apiBaseUrl}/proctoring/flag`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      student_id: studentId,
                      reason: "excessive_motion",
                      severity: "cheating",
                    }),
                  });

                  if (!res.ok) {
                    throw new Error(await res.text());
                  }
                  const status = (await res.json()) as ProctoringStatusResponse;
                  onFlagged(status);
                } catch {
                  // Still lock the UI even if backend fails.
                  onFlagged({
                    is_blocked: true,
                    blocked_until: null,
                    reason: "excessive_motion",
                  });
                } finally {
                  setFlagging(false);
                }
              });
            }
            return next;
          });
        }

        prevFrameRef.current = frame;
      } catch {
        // Ignore transient canvas errors.
      }
    }, sampleIntervalMs);

    return () => window.clearInterval(timer);
  }, [active, watching, flagging, studentId, apiBaseUrl, onFlagged]);

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-4 rounded-xl border border-border/80 bg-muted/10 p-4">
        <div className="space-y-1">
          <p className="text-sm font-medium">Proctoring (basic)</p>
          <p className="text-sm text-muted-foreground">
            Webcam preview + motion heuristic to deter cheating during skill tests.
          </p>
        </div>
        <div className="text-right text-sm">
          <p className="text-muted-foreground">Status</p>
          <p className="font-medium text-foreground">
            {cameraError ? "Blocked" : watching ? "Watching" : "Inactive"}
          </p>
        </div>
      </div>

      {cameraError ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {cameraError}
        </div>
      ) : null}

      <div className="relative overflow-hidden rounded-xl border border-border/80 bg-black">
        <video
          ref={videoRef}
          className="h-[220px] w-full object-cover"
          playsInline
          muted
        />
        <div className="absolute left-3 top-3 rounded-lg bg-black/60 px-2 py-1 text-xs text-white">
          Violations: {motionViolations} / {4}
          <span className="ml-2 text-white/80">Score: {motionScore.toFixed(1)}</span>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

