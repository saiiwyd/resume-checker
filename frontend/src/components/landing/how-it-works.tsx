import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Create your profile & upload",
    detail: "Bring your resume as PDF or Word—we keep the flow lightweight.",
  },
  {
    title: "Review AI gap analysis",
    detail: "See what matters to employers and where your story can be sharper.",
  },
  {
    title: "Opt in to career actions",
    detail: "We only suggest next steps when you explicitly allow it—your data, your pace.",
  },
  {
    title: "Validate with skill tests",
    detail: "Optional assessments with proctoring help teams trust the scoreboard.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-border/60 bg-muted/20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            How BridgeTheGap works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A straight path from document to direction—no clutter, no dark patterns.
          </p>
        </div>
        <ol className="mt-14 grid gap-8 md:grid-cols-2">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border border-border/80 bg-card p-6 shadow-sm"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                {i + 1}
              </span>
              <div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <h3 className="font-heading text-lg font-medium text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
