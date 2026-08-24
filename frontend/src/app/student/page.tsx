import ResumeAnalyzer from "@/components/student/resume-analyzer";
import Link from "next/link";

import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

export default function StudentPortalPage() {
  return (
    <div>
      <ResumeAnalyzer />
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-muted/10 p-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">Next: Test Your Skill</p>
            <p className="text-sm text-muted-foreground">
              Start a company/AI hosted assessment with basic proctoring.
            </p>
          </div>
          <Link href="/student/test" className={cn(buttonVariants({ variant: "default", size: "lg" }))}>
            Go to skill test
          </Link>
        </div>
      </div>
    </div>
  );
}
