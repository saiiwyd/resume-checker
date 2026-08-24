import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const tiers = [
  {
    name: "Free trial",
    blurb: "Explore core analysis and limited assessments.",
    highlight: false,
  },
  {
    name: "Gold",
    blurb: "Deeper AI actions, more uploads, and team visibility.",
    highlight: true,
  },
  {
    name: "Diamond",
    blurb: "Enterprise hiring workflows, SSO, and custom skill tracks.",
    highlight: false,
  },
];

export function PlansPlaceholder() {
  return (
    <section id="plans" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Plans (coming soon)
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Monetization UI placeholders for students and companies—pricing will align with fair usage
            and hiring outcomes.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={
                tier.highlight
                  ? "border-primary/40 shadow-md ring-1 ring-primary/20"
                  : "border-border/80 shadow-sm"
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  {tier.highlight ? (
                    <Badge variant="secondary">Popular</Badge>
                  ) : null}
                </div>
                <CardDescription className="text-base">{tier.blurb}</CardDescription>
              </CardHeader>
              <CardFooter className="text-xs text-muted-foreground">
                {"Checkout & billing wiring lands in a later milestone."}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
