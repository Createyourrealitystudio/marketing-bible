"use client";

export function MobileHeader({ onMenuToggle }: { onMenuToggle: () => void }) {
  return (
    <header className="lg:hidden sticky top-0 z-30 bg-vault-bg/80 backdrop-blur-xl border-b border-vault-border px-4 py-3 flex items-center gap-3">
      <button
        onClick={onMenuToggle}
        className="p-2 -ml-2 text-vault-muted hover:text-vault-text transition-colors"
        aria-label="Toggle menu"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M3 5h14M3 10h14M3 15h14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <span
        className="text-sm font-semibold text-gold"
        style={{ fontFamily: "var(--font-display)" }}
      >
        The Marketing Bible
      </span>
    </header>
  );
}
