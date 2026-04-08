"use client";

import Link from "next/link";

interface NavPart {
  slug: string;
  number: number;
  shortTitle: string;
}

export function PartNavigation({
  prev,
  next,
}: {
  prev: NavPart | null;
  next: NavPart | null;
}) {
  return (
    <div className="flex items-stretch gap-4 mt-12">
      {prev ? (
        <Link
          href={`/part/${prev.slug}`}
          className="flex-1 group p-5 rounded-xl border border-vault-border hover:border-gold/30 hover:bg-vault-card transition-all duration-200"
        >
          <span
            className="text-[0.65rem] uppercase tracking-widest text-vault-dim block mb-1"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            &larr; Previous
          </span>
          <span
            className="text-sm text-vault-muted group-hover:text-gold-light transition-colors"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Part {prev.number}: {prev.shortTitle}
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {next ? (
        <Link
          href={`/part/${next.slug}`}
          className="flex-1 group p-5 rounded-xl border border-vault-border hover:border-gold/30 hover:bg-vault-card transition-all duration-200 text-right"
        >
          <span
            className="text-[0.65rem] uppercase tracking-widest text-vault-dim block mb-1"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Next &rarr;
          </span>
          <span
            className="text-sm text-vault-muted group-hover:text-gold-light transition-colors"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            Part {next.number}: {next.shortTitle}
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}
