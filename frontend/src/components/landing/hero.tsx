import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-gradient-to-b from-background via-background to-muted/30">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.7_0.12_230/0.25),transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div className="flex-1 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm">
            <ShieldCheck className="size-3.5 text-primary" aria-hidden />
            Hassle-free environment for students &amp; hiring teams
          </p>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
            Bridge the gap between your resume and your next role
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Upload your resume, get AI-powered gap analysis, and turn feedback into
            clear career actions—without the noise, spreadsheets, or guesswork.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/student"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-10 px-5 text-base shadow-md"
              )}
            >
              Start as a student
              <ArrowRight className="size-4" data-icon="inline-end" />
            </Link>
            <Link
              href="/hiring"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 px-5 text-base"
              )}
            >
              Hiring dashboard
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for clarity: structured feedback, optional action plans, and
            skill assessments with fair proctoring—so progress feels earned.
          </p>
        </div>
        <div className="flex flex-1 justify-center lg:justify-end">
          <div className="relative w-full max-w-md rounded-2xl border border-border/80 bg-card/90 p-6 shadow-xl ring-1 ring-foreground/5 backdrop-blur-sm">
            <div className="absolute -right-6 -top-6 size-24 rounded-full bg-primary/15 blur-2xl" aria-hidden />
            <div className="relative space-y-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Today&apos;s snapshot
              </p>
              <div className="space-y-3 rounded-xl bg-muted/50 p-4">
                <div className="flex justify-between text-foreground">
                  <span>Resume clarity</span>
                  <span className="font-medium text-primary">Strong</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[82%] rounded-full bg-primary" />
                </div>
              </div>
              <div className="space-y-2 rounded-xl border border-dashed border-border p-4">
                <p className="font-medium text-foreground">Suggested actions</p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">1.</span>
                    Add measurable outcomes to your latest project.
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">2.</span>
                    Close a gap in system design with a short capstone.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
