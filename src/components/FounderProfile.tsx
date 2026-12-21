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

        {/* Two-Column Black & Gold Dashboard Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0E0E12] via-[#0B0B0E] to-[#14110A] p-5 shadow-[0_0_50px_-20px_rgba(212,175,55,0.22)] sm:p-7"
        >
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Column: Founder Portrait Card */}
            <article className="flex flex-col rounded-2xl border border-[#D4AF37]/45 bg-[#111115] p-5 shadow-[0_0_24px_-12px_rgba(212,175,55,0.3)] lg:col-span-4">
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#0A3A78]">
                {!imgFailed ? (
                  <img
                    src={imgSrc}
                    alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.bannerTitle} at ${AGENCY_CONTACT.brandName}`}
                    referrerPolicy="no-referrer"
                    onError={handleImgError}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16161C] via-[#111115] to-[#1C180F] p-6 text-center">
                    <User className="h-12 w-12 text-[#D4AF37]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      {FOUNDER_PROFILE.name}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37]">
                  {FOUNDER_PROFILE.label}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#B88920] bg-clip-text text-transparent">
                  {FOUNDER_PROFILE.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {FOUNDER_PROFILE.bio}
                </p>
              </div>
            </article>

            {/* Right Column: Gold Banner & Agency Metrics Dashboard */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-8">
              {/* Gold-to-Amber Gradient Header Banner */}
              <div className="rounded-2xl border border-[#F5E09B]/50 bg-gradient-to-r from-[#B88A24] via-[#E5C158] to-[#9E7216] px-6 py-6 shadow-[0_8px_30px_-10px_rgba(212,175,55,0.4)] sm:px-8 sm:py-7">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0B0E] sm:text-3xl">
                  {FOUNDER_PROFILE.bannerTitle}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#1C170B] sm:text-base">
                  {FOUNDER_PROFILE.bannerSubtitle}
                </p>
              </div>

              {/* Four Top Stat Cards */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {FOUNDER_PROFILE.topStats.map((stat) => {
                  const isActive = stat.label === 'ACTIVE PROJECTS';
                  const isSuccessRate = stat.label === 'SUCCESS RATE';
                  return (
                    <div
                      key={stat.label}
                      className="relative flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#121216] px-4 py-5 text-center transition-colors duration-150 hover:border-[#E5C158]/65"
                    >
                      <span className="font-display text-2xl font-bold tracking-tight text-[#E5C158] font-mono-tabular sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-zinc-300">
                        {isActive && (
                          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                          </span>
                        )}
                        <span>{stat.label}</span>
                      </span>
                      {isSuccessRate && (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-medium text-[#10B981]">
                          <Check className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Monthly Progress Bar Card */}
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#121216] px-5 py-5 sm:px-6">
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
                  className="mt-4 h-3 w-full overflow-hidden rounded-full bg-white/[0.08]"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: FOUNDER_PROFILE.progress.percent / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-[#9F7317] via-[#F2D16B] to-[#D4AF37] shadow-[0_0_16px_rgba(229,193,88,0.55)]"
                  />
                </div>
              </div>

              {/* Three Bottom Stat Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {FOUNDER_PROFILE.bottomStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#D4AF37]/35 bg-[#121216] px-5 py-5 transition-colors duration-150 hover:border-[#E5C158]/65"
                  >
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
