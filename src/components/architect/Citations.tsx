import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { GroundSource } from "@/app/grounding";
import { Icon } from "./ui";

type Cite = Pick<GroundSource, "id" | "title" | "href" | "path" | "claim" | "kind">;

function SourceAnchor({
  source,
  children,
  className,
}: {
  source: Cite;
  children: ReactNode;
  className?: string;
}) {
  if (source.href) {
    return (
      <a href={source.href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (source.path) {
    return (
      <Link to={source.path} className={className}>
        {children}
      </Link>
    );
  }
  return <span className={className}>{children}</span>;
}

export function GroundedCopy({ text, sources }: { text: string; sources: Cite[] }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <div className="text-sm leading-relaxed whitespace-pre-wrap">
      {parts.map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/);
        if (!m) return <span key={i}>{part}</span>;
        const n = Number(m[1]);
        const src = sources[n - 1];
        if (!src) return <span key={i}>{part}</span>;
        return (
          <SourceAnchor
            key={i}
            source={src}
            className="inline-flex align-super font-mono text-xs text-secondary hover:underline ml-0.5"
          >
            [{n}]
          </SourceAnchor>
        );
      })}
    </div>
  );
}

export function SourceList({
  sources,
  dense = false,
  heading = "Sources",
}: {
  sources: Cite[];
  dense?: boolean;
  heading?: string;
}) {
  if (!sources.length) return null;
  return (
    <div className={dense ? "mt-3" : "mt-4 pt-3 border-t border-hairline"}>
      <p className="font-mono text-xs uppercase tracking-wider text-secondary mb-2">{heading}</p>
      <ol className="space-y-1">
        {sources.map((s, i) => (
          <li key={s.id} className={`flex gap-2 text-xs leading-5 ${dense ? "" : "min-h-11 items-start py-1"}`}>
            <span className="font-mono text-secondary shrink-0">[{i + 1}]</span>
            <span className="min-w-0">
              <SourceAnchor source={s} className="text-secondary hover:underline inline-flex items-center gap-1">
                {s.title}
                {s.href ? <Icon name="link" size={12} /> : null}
              </SourceAnchor>
              <span className="text-on-surface-variant"> — {s.claim}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
