import {
  BarChart3,
  CheckCircle2,
  Clock,
  Link2,
  MessageCircle,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

interface MetricCardItem {
  id: string;
  title: string;
  primaryLabel: string;
  secondaryLabel: string;
  icon: 'traffic' | 'keywords' | 'backlinks' | 'da' | 'dr' | 'turnaround';
}

const AUTHORITY_METRICS: MetricCardItem[] = [
  {
    id: 'organic-traffic',
    title: 'Organic Traffic',
    primaryLabel: 'Verified on Request',
    secondaryLabel: 'Real Visitors',
    icon: 'traffic',
  },
  {
    id: 'keyword-rankings',
    title: 'Keyword Rankings',
    primaryLabel: 'Niche SERP Focus',
    secondaryLabel: 'Editorial Relevance',
    icon: 'keywords',
  },
  {
    id: 'backlinks',
    title: 'Backlinks',
    primaryLabel: 'Dofollow Editorial',
    secondaryLabel: 'In-Content Placement',
    icon: 'backlinks',
  },
  {
    id: 'domain-authority',
    title: 'Domain Authority (DA)',
    primaryLabel: 'Vetted per Domain',
    secondaryLabel: 'Clean Link Profile',
    icon: 'da',
  },
  {
    id: 'domain-rating',
    title: 'Domain Rating (DR)',
    primaryLabel: 'Checked Before Order',
    secondaryLabel: 'Live Tool Review',
    icon: 'dr',
  },
  {
    id: 'turnaround-escrow',
    title: 'Turnaround & Escrow',
    primaryLabel: '2–5 Days • Fiverr / SEOClerks',
    secondaryLabel: 'Protected Delivery',
    icon: 'turnaround',
  },
];

function MetricIcon({ kind }: { kind: MetricCardItem['icon'] }) {
  switch (kind) {
    case 'traffic':
      return <TrendingUp className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
    case 'keywords':
      return <Search className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
    case 'backlinks':
      return <Link2 className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
    case 'da':
      return <ShieldCheck className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
    case 'dr':
      return <BarChart3 className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
    case 'turnaround':
      return <Clock className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
  }
}

export default function FounderProfile() {
  const metricsQuoteHref = `${AGENCY_CONTACT.whatsappHref}?text=${encodeURIComponent(
    "Hi Sikandar, I'd like to request a domain metrics audit (Organic Traffic, Keyword Rankings, Backlinks, DA, DR, and turnaround/pricing) for RankPulse Outreach publishers."
  )}`;

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#111115] shadow-2xl">
          {/* Panel Header */}
          <div className="flex flex-col gap-4 border-b border-white/[0.08] bg-gradient-to-r from-[#17140B] via-[#111115] to-[#111115] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37]">
                About {AGENCY_CONTACT.brandName}
              </p>
              <h2
                className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                SEO &amp; Authority Metrics Panel
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                Quality standards led by {AGENCY_CONTACT.founderRole} {AGENCY_CONTACT.founder} since{' '}
                {AGENCY_CONTACT.since} — every candidate publisher is screened before you order.
              </p>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#10B981] whitespace-nowrap">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>Live Verification</span>
            </span>
          </div>

          {/* 2x3 Mobile / 3x2 Desktop Compact Metrics Grid */}
          <div className="p-4 sm:p-8">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
              {AUTHORITY_METRICS.map((metric) => (
                <article
                  key={metric.id}
                  className="flex min-w-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090B] p-3.5 transition-colors duration-150 hover:border-[#D4AF37]/45 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 sm:h-9 sm:w-9">
                      <MetricIcon kind={metric.icon} />
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#10B981] sm:gap-1.5 sm:text-[11px]">
                      <CheckCircle2 className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>Active</span>
                    </span>
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <p className="text-[10px] font-medium uppercase leading-snug tracking-[0.06em] text-zinc-400 sm:text-xs sm:tracking-[0.08em]">
                      {metric.title}
                    </p>
                    <p className="mt-1 font-display text-[13px] font-semibold leading-snug tracking-tight text-[#E5C158] sm:mt-1.5 sm:text-base lg:text-lg">
                      {metric.primaryLabel}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-zinc-400 sm:mt-1 sm:text-xs">
                      {metric.secondaryLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Transparency Note & Request CTA */}
            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#D4AF37]/25 bg-[#0D0D11] px-4 py-3.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-4">
              <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Exact metrics are shared per publisher before placement — no inflated or fabricated
                scores.
              </p>

              <a
                href={metricsQuoteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Request Domain Metrics</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
