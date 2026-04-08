"use client";

import Link from "next/link";
import { useProgress } from "./ProgressProvider";

interface PartMeta {
  number: number;
  slug: string;
  shortTitle: string;
  readingMinutes: number;
}

export function HomeCards({
  parts,
  descriptions,
}: {
  parts: PartMeta[];
  descriptions: Record<number, string>;
}) {
  const { isComplete } = useProgress();

  return (
    <div>
      <h2
        className="text-xs uppercase tracking-[0.25em] text-vault-dim mb-6"
        style={{ fontFamily: "var(--font-ui)" }}
      >
        All Chapters
      </h2>
      <div className="grid gap-3 stagger-children">
        {parts.map((p) => {
          const done = isComplete(p.slug);
          return (
            <Link
              key={p.slug}
              href={`/part/${p.slug}`}
              className="group flex items-start gap-5 p-5 rounded-xl border border-vault-border bg-vault-surface/50 hover:bg-vault-card hover:border-gold/20 transition-all duration-200"
            >
              {/* Number badge */}
              <div
                className={`
                  flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold
                  ${
                    done
                      ? "bg-gold/15 text-gold"
                      : "bg-vault-card text-vault-dim group-hover:text-vault-muted"
                  }
                `}
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {done ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M4 9L7.5 12.5L14 5.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  p.number
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3
                  className="text-base font-semibold text-vault-text group-hover:text-gold-light transition-colors leading-snug mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.shortTitle}
                </h3>
                <p
                  className="text-sm text-vault-dim leading-relaxed line-clamp-2"
                  style={{ fontFamily: "var(--font-ui)" }}
                >
                  {descriptions[p.number] || ""}
                </p>
              </div>

              {/* Reading time */}
              <span
                className="flex-shrink-0 text-xs text-vault-dim mt-1"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {p.readingMinutes} min
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
