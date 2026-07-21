import Link from "next/link";

import { Button } from "@/components/ui/button/button";

export default function NotFound() {
  return (
    <main
      id="main"
      className="bg-atmosphere flex flex-1 flex-col items-center justify-center px-4 py-16 text-center"
    >
      <p className="text-muted-foreground mb-4 text-xs font-medium tracking-[0.2em] uppercase">
        404
      </p>
      <h1 className="font-heading text-foreground text-4xl tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="text-muted-foreground mt-4 max-w-md text-sm">
        The page may have moved, or the address may be incorrect.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back home</Link>
      </Button>
    </main>
  );
}
