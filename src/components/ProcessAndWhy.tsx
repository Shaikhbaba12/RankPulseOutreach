import { motion } from 'motion/react';
import { PROCESS_STEPS, WHY_CHOOSE_POINTS } from '../data/agencyData';

export default function ProcessAndWhy() {
  return (
    <section
      id="process"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0B0B0E] py-16 sm:py-24"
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

        {/* Why Choose Us */}
        <div className="mt-16 border-t border-white/[0.08] pt-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37]">Why Choose RankPulse Outreach</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Built for Agencies and Brands That Refuse Spammy Links
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div
                key={point.index}
                className="rounded-xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-150 hover:border-[#D4AF37]/35"
              >
                <p className="font-mono-tabular text-xs font-medium text-[#E5C158]">
                  {point.index}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
