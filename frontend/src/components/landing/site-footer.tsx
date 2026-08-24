import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-semibold text-foreground">BridgeTheGap</p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            AI-based resume analysis, career actions, and skill assessments in a hassle-free environment.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" aria-label="Footer">
          <Link href="/student" className="hover:text-foreground">
            Student portal
          </Link>
          <Link href="/hiring" className="hover:text-foreground">
            Hiring
          </Link>
          <a href="#plans" className="hover:text-foreground">
            Plans
          </a>
        </nav>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} BridgeTheGap. All rights reserved.
      </div>
    </footer>
  );
}
