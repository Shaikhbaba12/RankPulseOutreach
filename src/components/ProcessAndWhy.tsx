import { useState } from 'react';
import { User } from 'lucide-react';
import { motion } from 'motion/react';
import { AGENCY_CONTACT, PROCESS_STEPS, WHY_CHOOSE_POINTS } from '../data/agencyData';

export default function ProcessAndWhy() {
  const [founderImgError, setFounderImgError] = useState(false);
  const hasFounderImage = Boolean(AGENCY_CONTACT.founderImageUrl) && !founderImgError;

  return (
    <section
      id="process"
      className="border-b border-white/[0.08] bg-[#0B0B0E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 3-Step Process */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF37]">How It Works</p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            From Target URL to Live Editorial Placement in Three Steps
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 sm:p-7"
            >
              <div>
                <p className="font-mono-tabular text-xs font-medium tracking-wide text-[#E5C158]">
                  {step.number}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">{step.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Meet the Founder & Why Choose Us */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-10 border-t border-white/[0.08] pt-16 lg:grid-cols-12 lg:gap-12">
          {/* Meet the Founder Card */}
          <div className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#111115] p-6 sm:p-7">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
                  Meet the Founder
                </p>

                {/* Founder Image Slot */}
                <div className="mt-4 aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
                  {hasFounderImage ? (
                    <img
                      src={AGENCY_CONTACT.founderImageUrl}
                      alt={`${AGENCY_CONTACT.founder} — ${AGENCY_CONTACT.founderRole}, ${AGENCY_CONTACT.brandName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFounderImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16161C] via-[#111115] to-[#1C180F] p-6 text-center">
                      <User className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                      <p className="mt-3 font-display text-base font-semibold text-white">
                        {AGENCY_CONTACT.founder}
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        Paste your image URL in agencyData.ts
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <p className="font-mono-tabular text-xs font-medium text-[#E5C158]">
                    Active in SEO &amp; Publisher Outreach since {AGENCY_CONTACT.since}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    Every client campaign is overseen directly—from publisher vetting and metric
                    checks to final anchor placement and live reporting.
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Why Choose Us Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#D4AF37]">Why Choose RankPulse Outreach</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Built for Agencies and Brands That Refuse Spammy Links
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Led by {AGENCY_CONTACT.founder} ({AGENCY_CONTACT.founderRole},{' '}
              {AGENCY_CONTACT.founderSpecialty}) with continuous outreach operations since{' '}
              {AGENCY_CONTACT.since}, RankPulse Outreach replaces automated link resellers with
              direct publisher vetting and measurable editorial quality.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div key={point.index} className="py-5">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {point.index}. {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
