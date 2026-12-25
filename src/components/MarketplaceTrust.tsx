import { CheckCircle2, Star } from 'lucide-react';

const INITIAL_BADGES = [
  { letter: 'F', bg: 'bg-[#10B981]/20 text-[#10B981] border-[#0d0d0d]' },
  { letter: 'S', bg: 'bg-[#eab308]/20 text-[#facc15] border-[#0d0d0d]' },
  { letter: 'R', bg: 'bg-zinc-800 text-[#eab308] border-[#0d0d0d]' },
];

const VALUE_PILLARS = [
  { title: 'Relevant', subtitle: 'SITES ONLY' },
  { title: 'White-hat', subtitle: 'METHODS' },
  { title: 'Full', subtitle: 'PLACEMENT REPORTS' },
];

export default function MarketplaceTrust() {
  return (
    <section
      aria-label="Marketplace verification and core standards"
      className="border-b border-white/[0.08] bg-[#09090b] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Centered Marketplace Trust Card */}
        <div className="mx-auto max-w-xl rounded-xl border border-[#eab308]/45 bg-[#0d0d0d] px-5 py-5 text-center shadow-[0_0_0_1px_rgba(234,179,8,0.08)] sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Overlapping Initials Pills */}
            <div className="flex -space-x-2" aria-hidden="true">
              {INITIAL_BADGES.map((badge) => (
                <span
                  key={badge.letter}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 font-display text-xs font-bold ${badge.bg}`}
                >
                  {badge.letter}
                </span>
              ))}
            </div>

            {/* Gold Star Icons */}
            <div className="flex items-center gap-1" aria-label="Verified quality standard">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#eab308] text-[#eab308]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <h2 className="mt-3.5 font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
            Fiverr &amp; SEOClerks Verified
          </h2>

          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Manual outreach, transparent turnaround, and escrow-protected orders since January 2021.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://www.fiverr.com/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#eab308]/35 bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-[#eab308] hover:text-[#facc15]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>Fiverr @SikandarAli99</span>
            </a>

            <a
              href="https://www.seoclerks.com/user/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#eab308]/35 bg-[#141418] px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-[#eab308] hover:text-[#facc15]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>SEOClerks SikandarAli99 (439 views)</span>
            </a>
          </div>
        </div>

        {/* 3-Column Value Strip */}
        <div className="mx-auto mt-5 grid max-w-3xl grid-cols-3 divide-x divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0d0d0d]">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="px-2 py-3.5 text-center sm:px-5 sm:py-4">
              <p className="font-display text-sm font-semibold text-[#eab308] sm:text-lg">
                {pillar.title}
              </p>
              <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.08em] text-zinc-400 sm:text-[11px] sm:tracking-[0.12em]">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
