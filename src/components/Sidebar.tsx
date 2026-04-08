"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "./ProgressProvider";

interface PartMeta {
  number: number;
  slug: string;
  shortTitle: string;
  readingMinutes: number;
}

export function Sidebar({
  parts,
  isOpen,
  onClose,
}: {
  parts: PartMeta[];
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { isComplete, totalCompleted } = useProgress();
  const pct = Math.round((totalCompleted / 20) * 100);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-dvh w-72
          bg-vault-surface border-r border-vault-border
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:sticky lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="p-5 border-b border-vault-border">
          <Link href="/" onClick={onClose} className="block">
            <h2
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="text-gold">The Marketing</span>
              <br />
              Bible
            </h2>
          </Link>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1.5">
              <span
                className="text-xs text-vault-muted"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                Progress
              </span>
              <span
                className="text-xs text-gold font-semibold"
                style={{ fontFamily: "var(--font-ui)" }}
              >
                {pct}%
              </span>
            </div>
            <div className="h-1 rounded-full bg-vault-bg overflow-hidden">
              <div
                className="h-full reading-progress rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Nav list */}
        <nav className="flex-1 overflow-y-auto py-2 px-2">
          {parts.map((p) => {
            const isActive = pathname === `/part/${p.slug}`;
            const done = isComplete(p.slug);

            return (
              <Link
                key={p.slug}
                href={`/part/${p.slug}`}
                onClick={onClose}
                className={`
                  flex items-start gap-3 px-3 py-2.5 rounded-lg mb-0.5
                  transition-all duration-200 group
                  ${
                    isActive
                      ? "bg-gold-faint text-vault-text"
                      : "text-vault-muted hover:text-vault-text hover:bg-vault-card"
                  }
                `}
              >
                {/* Status dot */}
                <span className="mt-1 flex-shrink-0">
                  {done ? (
                    <span className="block w-4 h-4 rounded-full bg-gold flex items-center justify-center">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="text-vault-bg"
                      >
                        <path
                          d="M2 5L4.5 7.5L8 3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span
                      className={`block w-4 h-4 rounded-full border-2 ${
                        isActive ? "border-gold" : "border-vault-border group-hover:border-vault-dim"
                      }`}
                    />
                  )}
                </span>

                <span className="flex-1 min-w-0">
                  <span
                    className="text-[0.65rem] uppercase tracking-widest text-vault-dim block"
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    Part {p.number}
                  </span>
                  <span
                    className={`text-sm leading-snug block ${
                      isActive ? "font-semibold text-gold-light" : ""
                    }`}
                    style={{ fontFamily: "var(--font-ui)" }}
                  >
                    {p.shortTitle}
                  </span>
                </span>

                <span
                  className="text-[0.6rem] text-vault-dim mt-1 flex-shrink-0"
                  style={{ fontFamily: "var(--font-ui)" }}
                >
                  {p.readingMinutes}m
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-vault-border">
          <p
            className="text-[0.65rem] text-vault-dim text-center"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            {totalCompleted} of 20 chapters complete
          </p>
        </div>
      </aside>
    </>
  );
}
