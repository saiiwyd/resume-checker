"use client";

import { useCallback, useMemo, useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import WebcamProctor from "@/components/proctoring/webcam-proctor";
import type { ProctoringStatusResponse } from "@/types/proctoring";

function formatBlockedUntil(iso: string | null) {
  if (!iso) return "Locked";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "Locked";
  return `Locked until ${dt.toLocaleString()}`;
}

export default function SkillTest() {
  const apiBaseUrl = useMemo(() => {
    return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
  }, []);

  const [studentId, setStudentId] = useState("");
  const [running, setRunning] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const [proctorStatus, setProctorStatus] = useState<ProctoringStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFlagged = useCallback((status: ProctoringStatusResponse) => {
    setProctorStatus(status);
    setRunning(false);
    setError(null);
  }, []);

  async function checkAndStart() {
    setError(null);
    setProctorStatus(null);

    if (!studentId.trim()) {
      setError("Enter your student_id to start the skill test.");
      return;
    }

    setLoadingStatus(true);
    try {
      const res = await fetch(
        `${apiBaseUrl}/proctoring/status?student_id=${encodeURIComponent(studentId.trim())}`
      );
      if (!res.ok) {
        throw new Error(
          `Backend error (${res.status}): ${await res.text()}`
        );
      }
      const status = (await res.json()) as ProctoringStatusResponse;
      setProctorStatus(status);

      if (status.is_blocked) {
        setRunning(false);
        return;
      }

      setRunning(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to check proctoring status.");
    } finally {
      setLoadingStatus(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Test Your Skill
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          Skill assessment (with basic proctoring)
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          This module includes a simple webcam-based motion heuristic. If cheating is detected,
          your profile is locked for 2–3 months.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-4">
          <Card className="border-border/80 bg-card/80 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl">Start the test</CardTitle>
              <CardDescription>Enter your student_id and begin.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">student_id</label>
                <Input
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g., student_123"
                />
              </div>

              {proctorStatus?.is_blocked ? (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  {formatBlockedUntil(proctorStatus.blocked_until)}
                  {proctorStatus.reason ? ` (Reason: ${proctorStatus.reason})` : null}
                </div>
              ) : null}

              {error ? (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              ) : null}

              <Button onClick={checkAndStart} disabled={loadingStatus || running} className="w-full">
                {loadingStatus ? "Checking..." : running ? "Test running" : "Start test"}
              </Button>

              <Button
                variant="outline"
                onClick={() => setRunning(false)}
                disabled={!running}
                className="w-full"
              >
                End test
              </Button>

              <p className="text-xs text-muted-foreground">
                Note: this is a basic prototype proctoring check (not a full forensic detector).
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {running ? (
            <WebcamProctor
              active={running}
              studentId={studentId.trim()}
              apiBaseUrl={apiBaseUrl}
              onFlagged={handleFlagged}
            />
          ) : (
            <Card className="border-border/80 bg-muted/10 shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="text-xl">Assessment</CardTitle>
                <CardDescription>Start the test to begin proctoring and receive questions.</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    Questions will be provided here by companies/AI in the next milestone. For now,
                    this is a UI placeholder.
                  </p>
                  <p>
                    Upload/proctoring flow: `GET /proctoring/status` then `POST /proctoring/flag` when
                    excessive motion is detected.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-border/80 bg-card/80 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl">Demo question set</CardTitle>
              <CardDescription>Placeholder for real hosted tests.</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3 text-sm text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">Q1. Explain a project you built.</p>
                  <p>Focus on the problem, your approach, and measurable outcomes.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Q2. What skills are missing?</p>
                  <p>List 2–3 tools/skills you need and how you plan to learn them.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

