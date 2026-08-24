import Link from "next/link";

import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export default function HiringPortalPlaceholderPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Hiring team portal
      </p>
      <h1 className="font-heading text-3xl font-semibold text-foreground">
        Candidate leaderboard and rankings
      </h1>
      <p className="max-w-md text-muted-foreground">
        This dashboard will list top candidates in ascending order by skill test scores and
        role fit signals.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
        Back to home
      </Link>
    </div>
  );
}
