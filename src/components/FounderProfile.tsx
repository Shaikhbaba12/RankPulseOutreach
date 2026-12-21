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
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0B0B0E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF37]">About the Founder</p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Leadership Backed by Proven Outreach Results
          </h2>
        </div>

        {/* Single Outer Container: Left Profile Panel + Right Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0E0E12] via-[#0A0A0D] to-[#14110A] p-5 shadow-[0_0_50px_-20px_rgba(212,175,55,0.2)] sm:p-7"
        >
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]">
            {/* Left Profile Panel */}
            <article className="rounded-2xl border border-amber-500/30 bg-zinc-950 p-5">
              <div className="h-24 w-24 overflow-hidden rounded-xl border border-amber-400/50 bg-[#0A3A78]">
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

              <div className="mt-5">
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#10B981]">
                  JOINED: JANUARY 2021
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#B88920] bg-clip-text text-transparent">
                  {FOUNDER_PROFILE.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {FOUNDER_PROFILE.bio}
                </p>
              </div>
            </article>

            {/* Right Dashboard Panel */}
            <div className="flex flex-col gap-4">
              {/* Top Gold-to-Amber Gradient Banner */}
              <div className="rounded-2xl border border-[#F5E09B]/50 bg-gradient-to-r from-[#B88A24] via-[#E5C158] to-[#9E7216] p-6 text-zinc-950 shadow-[0_8px_30px_-10px_rgba(212,175,55,0.35)]">
                <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                  {FOUNDER_PROFILE.bannerTitle}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-zinc-900 sm:text-base">
                  {FOUNDER_PROFILE.bannerSubtitle}
                </p>
              </div>

              {/* Row 1: Four Equal Stat Cards */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {FOUNDER_PROFILE.topStats.map((stat) => {
                  const isActive = stat.label === 'ACTIVE PROJECTS';
                  const isSuccessRate = stat.label === 'SUCCESS RATE';
                  return (
                    <div
                      key={stat.label}
                      className="relative flex min-h-[112px] flex-col items-center justify-center overflow-hidden rounded-xl border border-amber-500/30 bg-zinc-950 px-4 py-4 text-center transition-colors duration-150 hover:border-amber-400/60"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C158]/45 to-transparent"
                      />
                      <span className="font-display text-2xl font-bold tracking-tight text-[#E5C158] font-mono-tabular sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-zinc-300">
                        {isActive && (
                          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                          </span>
                        )}
                        <span>{stat.label}</span>
                      </span>
                      {isSuccessRate && (
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-medium text-[#10B981]">
                          <Check className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Row 2: Monthly Progress Bar Card */}
              <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-zinc-950 px-5 py-4 sm:px-6 sm:py-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C158]/40 to-transparent"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-white sm:text-base">
                    {FOUNDER_PROFILE.progress.label}
                  </p>
                  <p className="font-mono-tabular text-sm font-semibold text-[#E5C158]">
                    {FOUNDER_PROFILE.progress.summary}
                  </p>
                </div>

                <div
                  role="progressbar"
                  aria-label={FOUNDER_PROFILE.progress.label}
                  aria-valuenow={FOUNDER_PROFILE.progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3.5 h-3 w-full overflow-hidden rounded-full bg-white/[0.08]"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: FOUNDER_PROFILE.progress.percent / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#B88A24] via-[#E5C158] to-[#10B981] shadow-[0_0_14px_rgba(229,193,88,0.45)]"
                  />
                </div>
              </div>

              {/* Row 3: Three Equal Bottom Stat Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {FOUNDER_PROFILE.bottomStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="relative flex flex-col justify-center overflow-hidden rounded-xl border border-amber-500/30 bg-zinc-950 px-5 py-4 transition-colors duration-150 hover:border-amber-400/60 sm:py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#E5C158]/40 to-transparent"
                    />
                    <p className="font-display text-2xl font-bold tracking-tight text-[#E5C158] font-mono-tabular sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
