import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-background text-on-surface">
      <img src="/logo-mark.svg" alt="" className="h-20 w-20 rounded-2xl border border-hairline object-cover" />
      <span className="text-tertiary" aria-hidden="true">
        <TriangleAlert className="size-8" strokeWidth={2} />
      </span>
      <h1 className="font-display text-xl font-semibold">Something went wrong</h1>
      <p className="max-w-md text-sm break-words text-on-surface-variant">
        {error.message || "An unexpected error occurred. Try reloading the page."}
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-2 min-h-11 rounded-lg bg-secondary-container px-5 py-2.5 font-mono text-xs font-semibold text-on-secondary-container hover:bg-accent-hover"
      >
        Reload
      </button>
    </main>
  );
}
