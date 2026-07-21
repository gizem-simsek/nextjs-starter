import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-border/60 border-t">
      <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>{SITE_NAME} — an opinionated foundation for modern applications.</p>
        <p>Next.js · TypeScript · React Server Components</p>
      </div>
    </footer>
  );
}
