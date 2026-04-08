import { notFound } from "next/navigation";
import { getAllParts, getPartBySlug } from "@/lib/content";
import { MarkdownContent } from "@/components/MarkdownContent";
import { CompletionButton } from "@/components/CompletionButton";
import { PartNavigation } from "@/components/PartNavigation";

export function generateStaticParams() {
  return getAllParts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const part = getPartBySlug(slug);
  if (!part) return { title: "Not Found" };
  return {
    title: `Part ${part.number}: ${part.shortTitle} — The Marketing Bible`,
    description: `${part.title}. Part ${part.number} of 20 in The Complete Marketing Bible.`,
  };
}

export default async function PartPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const allParts = getAllParts();
  const part = allParts.find((p) => p.slug === slug);

  if (!part) notFound();

  const idx = allParts.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? allParts[idx - 1] : null;
  const next = idx < allParts.length - 1 ? allParts[idx + 1] : null;

  return (
    <article className="px-6 py-12 lg:px-16 lg:py-16 max-w-3xl mx-auto animate-fade-in-up">
      {/* Part header */}
      <div className="mb-12">
        <p
          className="text-xs uppercase tracking-[0.25em] text-gold mb-3"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Part {part.number} of 20
        </p>
        <h1
          className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {part.title}
        </h1>
        <div
          className="flex items-center gap-4 text-sm text-vault-dim"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          <span>{part.readingMinutes} min read</span>
          <span className="text-vault-border">|</span>
          <span>{part.wordCount.toLocaleString()} words</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-vault-border to-transparent mb-12" />

      {/* Content */}
      <MarkdownContent content={part.content} />

      {/* Bottom */}
      <div className="mt-16 pt-8 border-t border-vault-border">
        <div className="flex justify-center mb-8">
          <CompletionButton slug={part.slug} />
        </div>
        <PartNavigation
          prev={prev ? { slug: prev.slug, number: prev.number, shortTitle: prev.shortTitle } : null}
          next={next ? { slug: next.slug, number: next.number, shortTitle: next.shortTitle } : null}
        />
      </div>
    </article>
  );
}
