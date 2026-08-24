import { SiteHeader } from "@/components/layout/site-header";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PlansPlaceholder } from "@/components/landing/plans-placeholder";
import { SiteFooter } from "@/components/landing/site-footer";

export function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <PlansPlaceholder />
      </main>
      <SiteFooter />
    </>
  );
}
