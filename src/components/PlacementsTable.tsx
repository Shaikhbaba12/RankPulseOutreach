import { useMemo, useState } from 'react';
import { ArrowUpDown, CheckCircle2, Search, ArrowUpRight } from 'lucide-react';
import { SAMPLE_PLACEMENTS, type PlacementSite } from '../data/agencyData';

interface PlacementsTableProps {
  onRequestSite: (siteName: string, niche: string) => void;
  onRequestLiveInventory: () => void;
}

const CATEGORIES: Array<'All' | PlacementSite['category']> = [
  'All',
  'Tech & SaaS',
  'Business & Marketing',
  'Lifestyle & Home',
  'Entertainment & Media',
];

type SortField = 'default' | 'da' | 'traffic';

export default function PlacementsTable({
  onRequestSite,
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

          {/* Responsive Table */}
          <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#09090B]">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#141418] text-xs font-medium text-zinc-400">
                  <th className="px-4 py-3.5">Website</th>
                  <th className="px-4 py-3.5">Niche</th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort('da')}
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>DA / DR</span>
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort('traffic')}
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Est. Traffic</span>
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5">Turnaround</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredPlacements.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center">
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
                        <div className="font-medium text-white">{site.website}</div>
                        <div className="mt-0.5 text-xs text-zinc-400">{site.notes}</div>
                      </td>
                      <td className="px-4 py-4 align-middle text-zinc-300">{site.niche}</td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-200">
                        <span>DA {site.da}</span>
                        <span className="mx-1.5 text-zinc-600">/</span>
                        <span>DR {site.dr}</span>
                      </td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-200">
                        {site.estTraffic}
                      </td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-300">
                        {site.turnaround}
                      </td>
                      <td className="px-4 py-4 align-middle font-mono-tabular text-zinc-200">
                        {site.price}
                      </td>
                      <td className="px-4 py-4 align-middle">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{site.status}</span>
                        </span>
                      </td>
                      <td className="px-4 py-4 align-middle text-right">
                        <button
                          type="button"
                          onClick={() => onRequestSite(site.website, site.niche)}
                          className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap"
                        >
                          Request Rate
                        </button>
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
