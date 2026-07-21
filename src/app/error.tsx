"use client";

import { Button } from "@/components/ui/button/button";

export default function RouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center"
    >
      <p className="text-muted-foreground mb-4 text-xs font-medium tracking-[0.2em] uppercase">
        Unable to complete the request
      </p>
      <h1 className="font-heading text-foreground text-4xl tracking-tight sm:text-5xl">
        Something went wrong
      </h1>
      <p className="text-muted-foreground mt-4 max-w-md text-sm">
        The page could not be loaded. Please try again in a moment.
      </p>
      <Button className="mt-8" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
