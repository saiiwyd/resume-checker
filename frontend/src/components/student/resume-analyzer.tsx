"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { CareerAction, ResumeAnalysisResponse } from "@/types/analysis";
import { cn } from "@/lib/utils";

function confidenceToBadgeVariant(confidence: ResumeAnalysisResponse["confidence"]) {
  switch (confidence) {
    case "high":
      return "default" as const;
    case "low":
      return "outline" as const;
    default:
      return "secondary" as const;
  }
}

function ActionCard({ action }: { action: CareerAction }) {
  return (
    <Card className="border-border/80 bg-muted/20 shadow-none">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-base">{action.title}</CardTitle>
          {typeof action.estimated_time_weeks === "number" ? (
            <Badge variant="secondary">{action.estimated_time_weeks} weeks</Badge>
          ) : null}
        </div>
        <CardDescription className="mt-1 text-sm">{action.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        {action.skills_to_build.length ? (
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Skills to build
            </p>
            <div className="flex flex-wrap gap-2">
              {action.skills_to_build.map((s) => (
                <Badge key={s} variant="outline">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
        {action.roadmap.length ? (
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Roadmap
            </p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-foreground">
              {action.roadmap.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default function ResumeAnalyzer() {
  const apiBaseUrl = useMemo(() => {
    return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
  }, []);

  const [targetRole, setTargetRole] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [actionsLoading, setActionsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ResumeAnalysisResponse | null>(null);

  const [allowActions, setAllowActions] = useState(false);

  async function fetchAnalysis(nextAllowActions: boolean) {
    if (!resumeFile) {
      setError("Please upload your resume (PDF or DOCX).");
      return;
    }

    if (nextAllowActions) {
      setActionsLoading(true);
    } else {
      setLoading(true);
    }

    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", resumeFile);
      if (targetRole.trim()) {
        formData.append("target_role", targetRole.trim());
      }
      formData.append("allow_actions", String(nextAllowActions));

      const res = await fetch(`${apiBaseUrl}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const detail = await res.text();
        throw new Error(
          `Backend error (${res.status}): ${detail || `Request failed with status ${res.status}`}`
        );
      }

      const json = (await res.json()) as ResumeAnalysisResponse;
      setResult(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze resume.");
    } finally {
      if (nextAllowActions) {
        setActionsLoading(false);
      } else {
        setLoading(false);
      }
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!resumeFile) {
      setError("Please upload your resume (PDF or DOCX).");
      return;
    }

    setAllowActions(false);
    await fetchAnalysis(false);
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Student portal
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
          Resume upload & AI gap analysis
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Upload your resume (PDF/DOCX). We extract text, analyze skills and gaps, and ask for
          permission before generating career actions.
        </p>
      </div>

      <Card className="border-border/80 bg-card/80 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl">Upload your resume</CardTitle>
          <CardDescription>
            Optional: add a target role so the analysis matches the job you want.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 pt-0">
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div className="sm:col-span-2 space-y-2">
              <label className="text-sm font-medium text-foreground">Resume file</label>
              <Input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setResumeFile(file);
                  setResult(null);
                  setAllowActions(false);
                  setError(null);
                }}
              />
              <p className="text-xs text-muted-foreground">
                Accepted formats: PDF and DOCX. For best results, include recent experience and
                measurable outcomes.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Target role (optional)</label>
              <Input
                placeholder="e.g., Backend Engineer, Data Analyst, Product Manager"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>

            <div className="flex gap-3 sm:justify-end">
              <Button
                type="submit"
                disabled={loading || !resumeFile}
                className={cn(loading ? "opacity-80" : "")}
              >
                {loading ? "Analyzing..." : "Analyze resume"}
              </Button>
            </div>
          </form>

          {error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          ) : null}
        </CardContent>
      </Card>

      {result ? (
        <div className="space-y-6">
          <Card className="border-border/80 bg-muted/10 shadow-none">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="text-xl">AI analysis</CardTitle>
                  <CardDescription>Confidence and structured gap insights.</CardDescription>
                </div>
                <Badge variant={confidenceToBadgeVariant(result.confidence)}>
                  {result.confidence} confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-0">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Overall summary
                </p>
                <p className="text-sm text-foreground">{result.overall_summary}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Strengths
                  </p>
                  {result.strengths.length ? (
                    <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
                      {result.strengths.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">No clear strengths found.</p>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Gaps
                  </p>
                  {result.gaps.length ? (
                    <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
                      {result.gaps.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">No major gaps detected.</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Gap clarification questions
                </p>
                {result.gap_clarification_questions.length ? (
                  <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
                    {result.gap_clarification_questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No clarification questions proposed.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-card p-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">Career actions</p>
                <p className="text-sm text-muted-foreground">
                  {allowActions
                    ? "Actions are ready to view."
                    : "AI can generate a skill roadmap, but we need your permission first."}
                </p>
              </div>
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={allowActions}
                  onChange={async (e) => {
                    const checked = e.target.checked;
                    setAllowActions(checked);
                    if (checked) {
                      await fetchAnalysis(true);
                    }
                  }}
                  disabled={actionsLoading}
                  className="h-4 w-4 accent-primary"
                />
                {actionsLoading ? "Working..." : "Allow actions"}
              </label>
            </div>

            {allowActions && actionsLoading ? (
              <div className="rounded-xl border border-border/80 bg-muted/20 p-4 text-sm text-muted-foreground">
                Generating career actions...
              </div>
            ) : result.actions_required_permission && !allowActions ? (
              <div className="rounded-xl border border-border/80 bg-muted/20 p-4 text-sm text-muted-foreground">
                Toggle “Allow actions” to see suggested career next steps.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {result.career_actions.length ? (
                  result.career_actions.map((action) => (
                    <ActionCard key={action.title} action={action} />
                  ))
                ) : (
                  <div className="md:col-span-2 rounded-xl border border-border/80 bg-muted/20 p-4 text-sm text-muted-foreground">
                    No career actions were suggested for this resume.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

