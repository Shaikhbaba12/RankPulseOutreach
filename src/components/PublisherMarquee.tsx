import { CheckCircle2, Clock, Globe } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/agencyData';

export default function PublisherMarquee() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Featured publisher domains and turnaround highlights"
      className="marquee-wrapper relative overflow-hidden border-b border-white/[0.08] bg-[#0D0D11] py-3.5"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0D0D11] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0D0D11] to-transparent sm:w-24"
      />

      <div className="animate-marquee items-center">
        {repeatedItems.map((item, idx) => {
          const isDuplicate = idx >= MARQUEE_ITEMS.length;
          return (
            <div
              key={`${item.label}-${idx}`}
              aria-hidden={isDuplicate ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {item.kind === 'domain' && (
                <span className="inline-flex items-center gap-2 px-5 font-mono-tabular text-xs font-medium tracking-wide text-zinc-200 transition-colors hover:text-[#E5C158] sm:text-sm">
                  <Globe className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              )}

              {item.kind === 'highlight' && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#10B981] sm:text-xs">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              )}

              {item.kind === 'speed' && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 font-mono-tabular text-[11px] font-semibold tracking-wide text-[#E5C158] sm:text-xs">
                  <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              )}

              <span
                aria-hidden="true"
                className="mx-3 h-1 w-1 rounded-full bg-[#D4AF37]/40"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
