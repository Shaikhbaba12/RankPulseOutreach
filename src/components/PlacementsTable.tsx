import { useMemo, useState } from 'react';
import { ArrowUpDown, CheckCircle2, Search, ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  SAMPLE_PLACEMENTS,
  buildWhatsAppQuoteHref,
  type PlacementSite,
} from '../data/agencyData';

interface PlacementsTableProps {
  onRequestLiveInventory: () => void;
}

const CATEGORIES: Array<'All' | PlacementSite['category']> = [
  'All',
  'Lifestyle & Home',
  'Entertainment & Media',
  'Tech & SaaS',
];

type SortField = 'default' | 'da' | 'traffic';

export default function PlacementsTable({
  onRequestLiveInventory,
}: PlacementsTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PlacementSite['category']>('All');
  const [sortBy, setSortBy] = useState<SortField>('default');
  const [sortDesc, setSortDesc] = useState(true);

  const filteredPlacements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SAMPLE_PLACEMENTS.filter((site) => {
      const matchesCategory =
        selectedCategory === 'All' || site.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        site.website.toLowerCase().includes(q) ||
        site.niche.toLowerCase().includes(q) ||
        site.notes.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'default') return list;

    return [...list].sort((a, b) => {
      const valA = sortBy === 'da' ? a.da : a.trafficValue;
      const valB = sortBy === 'da' ? b.da : b.trafficValue;
      return sortDesc ? valB - valA : valA - valB;
    });
  }, [searchQuery, selectedCategory, sortBy, sortDesc]);

  const toggleSort = (field: 'da' | 'traffic') => {
    if (sortBy === field) {
      setSortDesc((prev) => !prev);
    } else {
      setSortBy(field);
      setSortDesc(true);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('default');
  };

  return (
    <section
      id="websites-list"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37]">Featured Placements Inventory</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Vetted Publisher Sites Across Core Verticals
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Browse featured editorial publications below. Live inventory with additional URLs,
              real-time Ahrefs/Semrush metrics, and wholesale pricing is shared upon request.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestLiveInventory}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-semibold text-[#E5C158] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Request Live Inventory Sheet</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-[#111115] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search website, niche, or editorial notes..."
                aria-label="Search placements inventory"
                className="h-11 w-full rounded-lg border border-white/10 bg-[#09090B] pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filter placements by niche"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#09090B] font-semibold'
                        : 'bg-[#18181D] text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Currency & Escrow Note */}
          <div className="rounded-lg border border-[#D4AF37]/25 bg-[#0D0D11] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300">
            <span className="font-semibold text-[#E5C158]">USD</span> for international buyers
            <span className="mx-2 text-zinc-600">•</span>
            Escrow via{' '}
            <a
              href="https://www.fiverr.com/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline decoration-[#D4AF37]/50 underline-offset-2 transition-colors hover:text-[#E5C158]"
            >
              Fiverr @SikandarAli99
            </a>{' '}
            &amp;{' '}
            <a
              href="https://www.seoclerks.com/user/SikandarAli99"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white underline decoration-[#D4AF37]/50 underline-offset-2 transition-colors hover:text-[#E5C158]"
            >
              SEOClerks SikandarAli99
            </a>
          </div>

          {/* Mobile Compact Cards (no crowding or awkward wrapping) */}
          <div className="space-y-3 md:hidden">
            {filteredPlacements.length === 0 ? (
              <div className="rounded-lg border border-white/[0.08] bg-[#09090B] px-4 py-10 text-center">
                <p className="text-sm font-medium text-zinc-200">
                  No sample placements matched your filter.
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Try clearing your search or request our full live publisher sheet.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#D4AF37] hover:text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredPlacements.map((site) => (
                <article
                  key={site.id}
                  className="rounded-lg border border-white/[0.08] bg-[#09090B] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-medium text-white">{site.website}</h3>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {site.niche} · {site.notes}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2 py-0.5 text-[11px] font-medium text-[#10B981]">
                      <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{site.status}</span>
                    </span>
                  </div>

                  {/* Compact Non-Wrapping Metric Pills */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 font-mono-tabular text-[11px] text-zinc-200 whitespace-nowrap">
                      <span className="text-zinc-400">DA</span>
                      <span className="font-semibold text-[#E5C158]">{site.da}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 font-mono-tabular text-[11px] text-zinc-200 whitespace-nowrap">
                      <span className="text-zinc-400">DR</span>
                      <span className="font-semibold text-[#E5C158]">{site.dr}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 font-mono-tabular text-[11px] text-zinc-200 whitespace-nowrap">
                      <span className="text-zinc-400">Traffic</span>
                      <span className="font-semibold text-white">{site.estTraffic}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#141418] px-2.5 py-1 font-mono-tabular text-[11px] text-zinc-300 whitespace-nowrap">
                      <span className="text-zinc-400">TAT</span>
                      <span>{site.turnaround}</span>
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                    <div className="min-w-0">
                      <span className="inline-flex items-center rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-0.5 font-mono-tabular text-xs font-semibold text-[#E5C158] whitespace-nowrap">
                        {site.priceUsd}
                      </span>
                      <p className="mt-1 text-[10px] font-medium text-zinc-400">
                        USD Rate
                      </p>
                    </div>

                    <a
                      href={buildWhatsAppQuoteHref(site.domain, site.niche, site.priceUsd)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order placement on ${site.domain} via WhatsApp`}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#10B981]/45 bg-[#10B981]/15 px-4 py-2 text-xs font-semibold text-[#10B981] transition-colors hover:bg-[#10B981] hover:text-[#09090B] whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Desktop / Tablet Sortable Table */}
          <div className="hidden overflow-x-auto rounded-lg border border-white/[0.08] bg-[#09090B] md:block">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#141418] text-xs font-medium text-zinc-400">
                  <th className="px-4 py-3.5 whitespace-nowrap">Website</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Niche</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('da')}
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>DA / DR</span>
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('traffic')}
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Est. Traffic</span>
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Turnaround</th>
                  <th className="px-4 py-3.5 whitespace-nowrap">Status</th>
                  <th className="px-4 py-3.5 text-right whitespace-nowrap">Price &amp; Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredPlacements.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center">
                      <p className="text-sm font-medium text-zinc-200">
                        No sample placements matched your filter.
                      </p>
                      <p className="mt-1 text-xs text-zinc-400">
                        Try clearing your search or request our full live publisher sheet.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#D4AF37] hover:text-white"
                      >
                        Reset Filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredPlacements.map((site) => (
                    <tr
                      key={site.id}
                      className="transition-colors duration-150 hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-4 align-middle">
                        <div className="font-medium text-white whitespace-nowrap">{site.website}</div>
                        <div className="mt-0.5 text-xs text-zinc-400 whitespace-nowrap">{site.notes}</div>
                      </td>
                      <td className="px-4 py-4 align-middle text-zinc-300 whitespace-nowrap">{site.niche}</td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-200 whitespace-nowrap">
                        <span>DA {site.da}</span>
                        <span className="mx-1.5 text-zinc-600">/</span>
                        <span>DR {site.dr}</span>
                      </td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-200 whitespace-nowrap">
                        {site.estTraffic}
                      </td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-300 whitespace-nowrap">
                        {site.turnaround}
                      </td>
                      <td className="px-4 py-4 align-middle whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{site.status}</span>
                        </span>
                      </td>
                      <td className="px-4 py-4 align-middle text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-3">
                          <div className="text-right">
                            <span className="inline-flex items-center rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-0.5 font-mono-tabular text-xs font-semibold text-[#E5C158] whitespace-nowrap">
                              {site.priceUsd}
                            </span>
                            <div className="mt-0.5 text-[10px] font-medium text-zinc-400">
                              USD Rate
                            </div>
                          </div>
                          <a
                            href={buildWhatsAppQuoteHref(site.domain, site.niche, site.priceUsd)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Order placement on ${site.domain} via WhatsApp`}
                            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md border border-[#10B981]/45 bg-[#10B981]/15 px-3.5 py-1.5 text-xs font-semibold text-[#10B981] transition-colors duration-150 hover:bg-[#10B981] hover:text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Order</span>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 pt-1 text-xs text-zinc-400 sm:flex-row sm:items-center">
            <span>
              Showing{' '}
              <span className="font-mono-tabular font-medium text-zinc-200">
                {filteredPlacements.length}
              </span>{' '}
              of{' '}
              <span className="font-mono-tabular font-medium text-zinc-200">
                {SAMPLE_PLACEMENTS.length}
              </span>{' '}
              featured placements
            </span>
            <span>
              *Placeholder estimates shown until confirmed with latest live metrics. Full publisher
              sheet (1,200+ vetted domains) shared upon inquiry.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
