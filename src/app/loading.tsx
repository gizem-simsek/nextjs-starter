export default function Loading() {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col items-center justify-center px-4 py-16"
      aria-busy
      aria-label="Loading"
    >
      <span className="sr-only">Loading content…</span>
      <div className="flex w-full max-w-md flex-col items-center gap-4">
        <div className="bg-muted h-12 w-2/3 animate-pulse rounded-lg motion-reduce:animate-none" />
        <div className="bg-muted h-5 w-full animate-pulse rounded-md motion-reduce:animate-none" />
        <div className="bg-muted h-5 w-4/5 animate-pulse rounded-md motion-reduce:animate-none" />
        <div className="bg-muted mt-4 h-10 w-32 animate-pulse rounded-lg motion-reduce:animate-none" />
      </div>
    </main>
  );
}
