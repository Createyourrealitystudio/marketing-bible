"use client";

import { useProgress } from "./ProgressProvider";

export function CompletionButton({ slug }: { slug: string }) {
  const { isComplete, toggle } = useProgress();
  const done = isComplete(slug);

  return (
    <button
      onClick={() => toggle(slug)}
      className={`
        flex items-center gap-3 px-6 py-3.5 rounded-xl
        font-semibold text-sm transition-all duration-300
        cursor-pointer
        ${
          done
            ? "bg-gold/10 text-gold border border-gold/30 hover:bg-gold/5"
            : "bg-gold text-vault-bg hover:bg-gold-light hover:scale-[1.02] active:scale-[0.98]"
        }
      `}
      style={{ fontFamily: "var(--font-ui)" }}
    >
      {done ? (
        <>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5.5 9L8 11.5L12.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Completed — Click to Unmark
        </>
      ) : (
        <>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          Mark Chapter as Complete
        </>
      )}
    </button>
  );
}
