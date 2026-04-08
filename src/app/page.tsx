import Link from "next/link";
import { getPartMeta } from "@/lib/content";
import { HomeCards } from "@/components/HomeCards";

const PART_DESCRIPTIONS: Record<number, string> = {
  1: "What marketing is, why it matters, the ethical framework, and the governing question every piece of marketing must answer.",
  2: "Positioning, differentiation, and targeting — the strategic decisions that govern everything downstream.",
  3: "The funnel model, Schwartz's awareness levels, and Binet & Field's long-and-short framework.",
  4: "Brand equity, distinctive assets, mental availability, category entry points, and emotional brand building.",
  5: "System 1/2 thinking, Cialdini's influence principles, cognitive biases, and buyer psychology.",
  6: "How to construct, test, and deploy value propositions across awareness levels and value hierarchies.",
  7: "Product, pricing, distribution, and promotion — the four Ps as a complete execution system.",
  8: "Content strategy, funnel-stage content, distribution, repurposing, and measurement.",
  9: "Platform-specific social media, SEO, email marketing, and paid media strategy.",
  10: "The IPA evidence base for balancing brand building with sales activation investment.",
  11: "Ehrenberg-Bass laws: penetration growth, double jeopardy, polygamous loyalty, and availability.",
  12: "Metrics, attribution, marketing mix modeling, brand tracking, and incrementality testing.",
  13: "Competitive analysis, Porter's five forces, and positioning strategy by market position.",
  14: "Go-to-market planning, beachhead strategy, product-market fit, and launch sequences.",
  15: "CLV calculation, retention marketing, loyalty programs, advocacy, and win-back strategy.",
  16: "Marketing org structure, sales alignment, agency decisions, and budget construction.",
  17: "Ries, Schwartz, Hopkins, Ogilvy, Sharp, Binet & Field, Christensen, Moore, Godin, Kotler, Ritson.",
  18: "SWOT, Ansoff, JTBD, Crossing the Chasm, Hook Model, PLG, Category Design, and more.",
  19: "Complete playbooks for startups, personal brands, B2B SaaS, creators, services, and recruiting.",
  20: "15 copy-paste AI prompts for positioning, ICP, content strategy, campaigns, email, ads, and more.",
};

export default function HomePage() {
  const parts = getPartMeta();

  return (
    <div className="px-6 py-12 lg:px-16 lg:py-20 max-w-5xl mx-auto">
      {/* Hero */}
      <div className="animate-fade-in-up mb-20">
        <p
          className="text-xs uppercase tracking-[0.25em] text-gold mb-4"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          The Definitive Reference
        </p>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The Complete
          <br />
          <span className="text-gold">Marketing Bible</span>
        </h1>
        <p className="text-lg text-vault-muted max-w-2xl leading-relaxed mb-8">
          20 parts. Every principle, framework, psychological mechanism, and
          strategic application needed to approach any marketing decision with
          precision. Built for practitioners who want to stop guessing and start
          knowing.
        </p>
        <Link
          href="/part/part-1"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold text-vault-bg font-semibold text-sm rounded-xl hover:bg-gold-light transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Start Reading
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-3 gap-6 mb-16 animate-fade-in"
        style={{ animationDelay: "200ms" }}
      >
        {[
          { label: "Chapters", value: "20" },
          { label: "Frameworks", value: "40+" },
          { label: "AI Prompts", value: "15" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="text-center p-5 rounded-xl bg-vault-surface border border-vault-border"
          >
            <div
              className="text-2xl font-bold text-gold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {stat.value}
            </div>
            <div
              className="text-xs text-vault-dim mt-1 uppercase tracking-widest"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Chapter grid */}
      <HomeCards parts={parts} descriptions={PART_DESCRIPTIONS} />
    </div>
  );
}
