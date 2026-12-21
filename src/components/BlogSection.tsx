import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
}

const ARTICLES: BlogArticle[] = [
  {
    id: 'guest-posts-vs-niche-edits',
    category: 'Link Strategy',
    date: 'December 2026',
    readTime: '5 min read',
    title: 'Guest Posts vs. Niche Edits: Which Builds Rankings Faster?',
    excerpt:
      'Compare brand-new contextual guest articles against aged link insertions and learn how agencies blend both for steady organic growth.',
    paragraphs: [
      'Guest posts give you full editorial control over the surrounding topic, headline, and semantic context. They are ideal when entering a new keyword cluster, launching a product page, or expanding branded authority across industry publications.',
      'Niche edits (link insertions) place your link inside an existing, already-indexed article that has accumulated backlinks and search traffic over time. Because Google already trusts the URL, well-vetted niche edits often pass authority faster to competitive commercial pages.',
      'The most resilient SEO campaigns combine both: roughly 60% contextual guest posts for fresh topical relevance and 40% high-traffic niche edits targeting bottom-of-funnel pages that sit in positions 4 through 15.',
    ],
  },
  {
    id: 'how-to-vet-real-traffic-sites',
    category: 'Quality Vetting',
    date: 'November 2026',
    readTime: '4 min read',
    title: 'How to Spot Real Traffic Publishers vs. Recycled Link Farms',
    excerpt:
      'DR alone never tells the whole story. Here is the exact 4-point checklist we run before pitching or approving any website.',
    paragraphs: [
      'Domain Rating and Domain Authority can be artificially inflated with low-quality redirect chains. Before adding any domain to our outreach list, we inspect its 12-month organic traffic trend for sharp drops, unnatural spikes, or foreign keyword drift.',
      'Next, we audit outbound link hygiene: real magazines and industry blogs link selectively to authoritative sources and maintain balanced editorial calendars rather than publishing unrelated casino, crypto, or spam articles every day.',
      'Finally, we confirm active Google indexation and review real editorial readability. If a site reads like it was written for real human readers, it will hold value through future core updates.',
    ],
  },
  {
    id: 'safe-anchor-text-distribution',
    category: 'Off-Page SEO',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Safe Anchor Text Ratios for Modern White-Hat Outreach',
    excerpt:
      'Over-optimized exact-match anchors trigger manual scrutiny. Use natural branded, partial-match, and contextual phrasing instead.',
    paragraphs: [
      'A natural backlink profile rarely relies on exact-match commercial keywords. Leading brands earn the majority of their links through branded names, naked URLs, and conversational partial-match phrases woven smoothly into a sentence.',
      'When planning a monthly outreach batch, start by reviewing your top 3 ranking competitors in the target SERP. Match or stay slightly more conservative than their exact-match anchor percentage.',
      'Clean anchor planning protects your target URLs long-term while still giving Google clear topical signals about the page being referenced.',
    ],
  },
];

export default function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  return (
    <section
      id="blog"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0B0B0E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981]">SEO &amp; Outreach Insights</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Practical Guides From Our Outreach Desk
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Field notes on editorial link building, publisher vetting, and white-hat anchor
            planning based on campaigns run since January 2021.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-150 hover:border-[#D4AF37]/40"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-medium text-[#E5C158]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{article.excerpt}</p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#E5C158] transition-colors hover:text-[#10B981] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#111115] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs font-medium text-[#10B981]">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
                </p>
                <h3
                  id="blog-modal-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-white"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {activeArticle.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
