import { useState } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { AGENCY_CONTACT, TRUST_MARKERS } from '../data/agencyData';

interface HeroProps {
  onExplorePlacements: () => void;
  onGetQuote: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_editorial_outreach_1795922588658.jpg';

export default function Hero({ onExplorePlacements, onGetQuote }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="scroll-mt-16 relative overflow-hidden border-b border-white/[0.08] bg-[#09090B] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                  </span>
                  <span>Accepting New Projects</span>
                </span>
                <p className="text-xs font-medium tracking-wide text-[#D4AF37] sm:text-sm">
                  Led by {AGENCY_CONTACT.founder} · White-Hat Outreach Since {AGENCY_CONTACT.since}
                </p>
              </div>

              <h1
                className="mt-4 max-w-2xl font-display font-bold tracking-tight text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Authority Backlinks &amp; Guest Posts That Move Rankings.
              </h1>

              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-zinc-300 sm:text-lg">
                White-hat outreach since {AGENCY_CONTACT.since}, vetted editorial placements, and
                digital PR built for real search traffic—trusted by agencies and growing brands.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onGetQuote}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#C89B2B] via-[#E5C158] to-[#C29528] px-6 py-3 text-sm font-semibold text-[#09090B] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] whitespace-nowrap shrink-0"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExplorePlacements}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4AF37]/60 bg-[#111115] px-6 py-3 text-sm font-medium text-[#E5C158] transition-colors duration-150 hover:border-[#E5C158] hover:bg-[#D4AF37]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0"
                >
                  Explore Placements
                </button>
              </div>
            </div>

            {/* Clean typographic trust strip with subtle emerald checkmarks */}
            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-zinc-300">
                {TRUST_MARKERS.map((marker) => (
                  <div key={marker} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <span className="font-medium text-zinc-200">{marker}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Visual Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#141418]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="RankPulse Outreach editorial publishing and outreach studio desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#16161C] via-[#111115] to-[#1D1910] p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    RankPulse Outreach Studio
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Vetted Publisher Network &amp; Editorial PR
                  </p>
                </div>
              )}

              {/* Measured Scrim for clear bottom-caption legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-medium tracking-wide text-[#E5C158]">
                    Editorial Quality Standard
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                    <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Verified Traffic</span>
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-snug text-zinc-200">
                  Real traffic publications vetted for organic visibility, clean outbound profiles,
                  and natural in-content links.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column benchmark strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4 sm:gap-6">
          <div>
            <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
              Jan 2021
            </p>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Active outreach &amp; PR experience
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
              100%
            </p>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Manual publisher outreach &amp; vetting
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
              2–5 Days
            </p>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Average editorial placement turnaround
            </p>
          </div>
          <div>
            <div className="flex items-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 font-mono-tabular text-sm font-semibold text-[#10B981] sm:text-base">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pre-Approved</span>
              </span>
            </div>
            <p className="mt-2.5 text-xs sm:text-sm text-zinc-400">
              Review every site before publishing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
