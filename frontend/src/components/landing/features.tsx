import {
  BarChart3,
  ClipboardCheck,
  FileSearch,
  GraduationCap,
  Video,
} from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const items = [
  {
    icon: FileSearch,
    title: "Resume analysis",
    body: "PDF and DOCX parsing with structured gap detection and permission-based action suggestions.",
  },
  {
    icon: ClipboardCheck,
    title: "Test your skills",
    body: "Company-hosted assessments with ranked scoring—built for signal, not stress.",
  },
  {
    icon: Video,
    title: "Fair proctoring",
    body: "Browser-based webcam checks and motion cues to deter cheating, with clear consequences.",
  },
  {
    icon: BarChart3,
    title: "Hiring visibility",
    body: "Dashboards that surface top candidates in ascending order by verified test performance.",
  },
  {
    icon: GraduationCap,
    title: "Student-first UX",
    body: "A calm, hassle-free environment focused on feedback you can actually use.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-b border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything in one bridge
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Students grow with clarity. Teams hire with confidence. BridgeTheGap keeps both sides aligned.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.title} className="border-border/80 shadow-sm">
              <CardHeader>
                <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {item.body}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
