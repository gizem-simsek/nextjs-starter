import Link from "next/link";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-border/60 bg-background/70 relative z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-heading text-foreground text-lg tracking-[-0.02em] transition-opacity hover:opacity-75"
        >
          {SITE_NAME}
        </Link>

        <nav className="flex items-center gap-5" aria-label="Primary">
          <Link
            href="/contact"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Form example
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
