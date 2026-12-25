import { ArrowUpRight, CheckCircle2, ShieldCheck, Store } from 'lucide-react';

export default function VerifiedMarketplaces() {
  return (
    <section
      id="marketplaces"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#0B0B0E] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Verified Marketplaces Strip */}
        <div className="flex flex-col gap-4 rounded-xl border border-[#D4AF37]/25 bg-[#111115] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C158]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                Verified Marketplaces
              </h2>
              <p className="mt-0.5 text-xs text-zinc-300 sm:text-sm">
                Order securely through our verified escrow-protected marketplace profiles.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981]">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>Profiles Active &amp; Verified</span>
            </span>
          </div>
        </div>

        {/* 2-Card Row: Fiverr & SEOClerks */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Card 1: Fiverr */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-200 hover:border-[#D4AF37]/45">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#09090B] text-[#E5C158]">
                    <Store className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">Fiverr</h3>
                    <p className="font-mono-tabular text-xs text-zinc-400">@SikandarAli99</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Verified</span>
                </span>
              </div>

              <div className="mt-5 rounded-lg border border-white/[0.06] bg-[#09090B] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.08em] text-zinc-400">
                  Starting Price
                </p>
                <p className="mt-1 font-display font-mono-tabular text-2xl font-bold text-[#E5C158]">
                  PKR 2,900
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Order escrow-protected guest posting and outreach packages directly through Fiverr
                with clear milestone delivery.
              </p>
            </div>

            <a
              href="https://www.fiverr.com/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>View Fiverr Profile</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>

          {/* Card 2: SEOClerks */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-200 hover:border-[#D4AF37]/45">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#09090B] text-[#E5C158]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">SEOClerks</h3>
                    <p className="font-mono-tabular text-xs text-zinc-400">SikandarAli99</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Active</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-white/[0.06] bg-[#09090B] p-3.5">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-zinc-400">
                    Profile Views
                  </p>
                  <p className="mt-1 font-display font-mono-tabular text-2xl font-bold text-[#E5C158]">
                    439
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#09090B] p-3.5">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-zinc-400">
                    Active Services
                  </p>
                  <p className="mt-1 font-display font-mono-tabular text-2xl font-bold text-[#E5C158]">
                    2
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Browse live SEOClerks service listings backed by transparent turnaround times and
                direct buyer protection.
              </p>
            </div>

            <a
              href="https://www.seoclerks.com/user/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>View SEOClerks</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
