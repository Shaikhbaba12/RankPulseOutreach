import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/agencyData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#0B0B0E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37]">Outreach Capabilities</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Link Acquisition Built Around Editorial Relevance
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every campaign is built for sustainable search performance—zero PBNs, zero automated
            link blasts, and complete visibility prior to placement.
          </p>
        </div>

        {/* Asymmetric Bento Grid: Featured marquee service + two focused services */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SERVICES.map((service, idx) => {
            const isFeatured = Boolean(service.featured);
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-8 transition-colors duration-150 ${
                  isFeatured
                    ? 'lg:col-span-6 border-[#D4AF37]/30 bg-[#141418]'
                    : 'lg:col-span-3 border-white/[0.08] bg-[#111115] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      {service.index}. {service.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs font-medium text-[#E5C158]">{service.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#E5C158] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap"
                  >
                    <span>Request {service.title} Options</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
