import Link from "next/link";

import { Button } from "@/components/ui/button/button";
import { SITE_NAME } from "@/lib/site";

export default function HomePage() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <section className="bg-atmosphere relative flex flex-1 overflow-hidden">
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 sm:py-32">
          <div className="animate-in fade-in fill-mode-both text-muted-foreground mb-7 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase motion-reduce:animate-none">
            <span className="bg-border h-px w-8" aria-hidden="true" />
            Application foundation
            <span className="bg-border h-px w-8" aria-hidden="true" />
          </div>
          <h1 className="font-heading animate-in fade-in slide-in-from-bottom-2 fill-mode-both text-foreground text-5xl tracking-[-0.035em] motion-reduce:animate-none sm:text-6xl lg:text-7xl">
            {SITE_NAME}
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both text-muted-foreground mt-6 max-w-xl text-lg leading-8 delay-100 motion-reduce:animate-none">
            A considered Next.js foundation with typed architecture, accessible
            components, and production-ready defaults.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both mt-10 flex flex-wrap items-center justify-center gap-3 delay-200 motion-reduce:animate-none">
            <Button asChild size="lg">
              <Link href="/contact">View form example</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noreferrer"
              >
                Documentation
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
