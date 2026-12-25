import { CheckCircle2, ClipboardCheck, FilePenLine, Send } from 'lucide-react';

interface TeamDeskItem {
  id: string;
  code: string;
  title: string;
  status: string;
  summary: string;
  highlights: string[];
  icon: 'outreach' | 'editorial' | 'qa';
}

const TEAM_DESKS: TeamDeskItem[] = [
  {
    id: 'outreach-specialists',
    code: 'DESK 01',
    title: 'Outreach Specialists',
    status: 'Active',
    summary:
      'Dedicated prospecting and manual blogger outreach desk building direct editor relationships across core niches.',
    highlights: [
      'Niche-relevant publisher shortlisting',
      'Direct editor negotiation & pre-approval',
      'Real organic traffic & spam-score screening',
    ],
    icon: 'outreach',
  },
  {
    id: 'editorial-placement',
    code: 'DESK 02',
    title: 'Editorial & Link Placement Desk',
    status: 'Active',
    summary:
      'Handles article coordination, natural anchor-text placement, and publisher formatting from draft to live link.',
    highlights: [
      'Editorial brief & content coordination',
      'Natural in-content do-follow integration',
      '2–5 day average turnaround tracking',
    ],
    icon: 'editorial',
  },
  {
    id: 'qa-reporting',
    code: 'DESK 03',
    title: 'QA & Reporting Desk',
    status: 'Verified',
    summary:
      'Audits every live placement for Google indexation, anchor accuracy, and clean agency-ready deliverable sheets.',
    highlights: [
      'Live URL & anchor-text verification',
      'Indexation status & DA/DR metric checks',
      'White-label client report formatting',
    ],
    icon: 'qa',
  },
];

function DeskIcon({ kind }: { kind: TeamDeskItem['icon'] }) {
  if (kind === 'outreach') {
    return <Send className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
  }
  if (kind === 'editorial') {
    return <FilePenLine className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
  }
  return <ClipboardCheck className="h-4 w-4 text-[#E5C158]" aria-hidden="true" />;
}

export default function TeamDesk() {
  return (
    <section
      id="team"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF37]">Team &amp; Outreach Desk</p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Specialized Desks Powering Every Campaign
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Led by Founder &amp; CEO Sikandar Ali, each campaign moves through three dedicated
              operational desks for consistent turnaround and link quality.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981] whitespace-nowrap">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span>3 Desks Active</span>
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TEAM_DESKS.map((desk) => (
            <article
              key={desk.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-6 transition-colors duration-200 hover:border-[#D4AF37]/45"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10">
                      <DeskIcon kind={desk.icon} />
                    </span>
                    <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#D4AF37]">
                      {desk.code}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                    <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{desk.status}</span>
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {desk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desk.summary}</p>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                {desk.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
