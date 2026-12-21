import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, User } from 'lucide-react';
import { AGENCY_CONTACT, FOUNDER_PROFILE } from '../data/agencyData';

export default function FounderProfile() {
  const [imgSrc, setImgSrc] = useState(AGENCY_CONTACT.founderImageUrl);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (imgSrc !== AGENCY_CONTACT.founderCardFallbackUrl) {
      setImgSrc(AGENCY_CONTACT.founderCardFallbackUrl);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]"
        >
          {/* Left Profile Card */}
          <article className="w-full shrink-0 rounded-2xl border border-amber-500/35 bg-zinc-950 p-5 lg:w-[320px]">
            <div className="h-28 w-28 overflow-hidden rounded-xl border border-amber-400/50 bg-[#0A3A78]">
              {!imgFailed ? (
                <img
                  src={imgSrc}
                  alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.bannerTitle} at ${AGENCY_CONTACT.brandName}`}
                  referrerPolicy="no-referrer"
                  onError={handleImgError}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-900">
                  <User className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                </div>
              )}
            </div>

            <p className="mt-5 font-mono-tabular text-[11px] font-medium tracking-[0.08em] text-[#10B981]">
              JOINED: JANUARY 2021
            </p>

            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
              {FOUNDER_PROFILE.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {FOUNDER_PROFILE.bio}
            </p>
          </article>

          {/* Right Dashboard Column */}
          <div className="flex min-w-0 flex-col gap-4">
            {/* Top Banner */}
            <div className="rounded-2xl bg-gradient-to-r from-[#B88920] via-[#E5C158] to-[#D99B26] p-6 text-zinc-950">
              <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {FOUNDER_PROFILE.bannerTitle}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-zinc-900 sm:text-[15px]">
                {FOUNDER_PROFILE.bannerSubtitle}
              </p>
            </div>

            {/* 4 Stats Row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FOUNDER_PROFILE.topStats.map((stat) => {
                const isActive = stat.label === 'ACTIVE PROJECTS';
                const isSuccessRate = stat.label === 'SUCCESS RATE';
                return (
                  <div
                    key={stat.label}
                    className="flex min-h-[118px] flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-zinc-950 px-3 py-4 text-center transition-colors duration-150 hover:border-amber-400/55"
                  >
                    <span className="font-display font-mono-tabular text-2xl font-bold tracking-tight text-[#E5C158] sm:text-[28px]">
                      {stat.value}
                    </span>
                    <span className="mt-1 inline-flex items-center justify-center gap-1.5 text-[10px] font-medium leading-tight tracking-[0.05em] text-zinc-400 sm:text-[11px]">
                      {isActive && (
                        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                        </span>
                      )}
                      <span>{stat.label}</span>
                    </span>
                    {isSuccessRate && (
                      <span className="mt-2 inline-block whitespace-nowrap rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 text-[11px] font-medium leading-tight text-[#10B981]">
                        <Check
                          className="mr-1 inline-block h-3 w-3 align-[-1px]"
                          aria-hidden="true"
                        />
                        Verified
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress Bar Card */}
            <div className="rounded-2xl border border-amber-500/30 bg-zinc-950 px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white">
                  {FOUNDER_PROFILE.progress.label}
                </p>
                <p className="font-mono-tabular text-xs font-semibold text-[#E5C158] sm:text-sm">
                  {FOUNDER_PROFILE.progress.summary}
                </p>
              </div>

              <div
                role="progressbar"
                aria-label={FOUNDER_PROFILE.progress.label}
                aria-valuenow={FOUNDER_PROFILE.progress.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: FOUNDER_PROFILE.progress.percent / 100 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#B88920] via-[#E5C158] to-[#10B981]"
                />
              </div>
            </div>

            {/* 3 Bottom Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {FOUNDER_PROFILE.bottomStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-amber-500/30 bg-zinc-950 px-5 py-5 transition-colors duration-150 hover:border-amber-400/55"
                >
                  <p className="font-display font-mono-tabular text-2xl font-bold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-400 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
