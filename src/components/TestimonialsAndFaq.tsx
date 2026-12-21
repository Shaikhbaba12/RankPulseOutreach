import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/agencyData';

export default function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Client Reviews */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF37]">Client Feedback</p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Trusted by SEO Consultants and Growth Teams
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#E5C158]">{item.outcome}</p>
                <blockquote className="mt-4 text-sm leading-relaxed text-zinc-200">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {item.role} · {item.company}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#D4AF37]">Frequently Asked Questions</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Clear Answers Before You Place an Order
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Everything you need to know about Google indexing, editorial turnarounds, accepted
              niches, and white-label agency workflows.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <span className="font-display text-base font-medium text-white sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="pb-5 pr-8 text-sm leading-relaxed text-zinc-300"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
