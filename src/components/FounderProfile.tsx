import { useState } from 'react';
import { User } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

const TOP_STATS = [
  { value: '150+', label: 'HAPPY CLIENTS', hasDot: false },
  { value: '500+', label: 'CAMPAIGNS COMPLETED', hasDot: false },
  { value: '35', label: 'ACTIVE PROJECTS', hasDot: true },
  { value: '98%', label: 'SUCCESS RATE', hasDot: false },
];

const BOTTOM_STATS = [
  { value: '300+', label: 'Guest Posts Published' },
  { value: '120+', label: 'Outreach Campaigns' },
  { value: '90+', label: 'Off-Page SEO Projects' },
];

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
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Horizontal scroll wrapper ensuring side-by-side layout on every screen */}
        <div
          className="overflow-x-auto pb-2"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div
            className="mx-auto"
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'nowrap',
              gap: '20px',
              minWidth: '960px',
              width: '960px',
              alignItems: 'stretch',
            }}
          >
            {/* Left Card (320px fixed) */}
            <article
              style={{
                width: '320px',
                flex: '0 0 320px',
                background: '#0d0d0d',
                border: '1px solid rgba(250,204,21,0.55)',
                borderRadius: '18px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '290px',
                  borderRadius: '14px',
                  border: '1px solid rgba(250,204,21,0.35)',
                  overflow: 'hidden',
                  background: '#0A3A78',
                }}
              >
                {!imgFailed ? (
                  <img
                    src={imgSrc}
                    alt="Sikandar Ali — Founder & CEO at RankPulse Outreach"
                    referrerPolicy="no-referrer"
                    onError={handleImgError}
                    style={{
                      width: '100%',
                      height: '290px',
                      objectFit: 'cover',
                      objectPosition: 'top',
                      display: 'block',
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-900">
                    <User className="h-12 w-12 text-[#facc15]" aria-hidden="true" />
                  </div>
                )}
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#eab308]">
                FOUNDER &amp; CEO
              </p>

              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                Sikandar Ali
              </h2>

              <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-300">
                Sikandar Ali is the Founder and Lead SEO Specialist at RankPulse Outreach,
                specializing in manual guest posting, blogger outreach, and high-authority link
                building. He helps global brands scale organic search traffic with pre-vetted
                placements.
              </p>
            </article>

            {/* Right Column */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minWidth: 0,
              }}
            >
              {/* Gold Banner */}
              <div
                style={{
                  background: 'linear-gradient(90deg, #9a6b14, #e5b842, #b8861d)',
                  borderRadius: '16px',
                  padding: '18px 22px',
                  color: '#09090b',
                }}
              >
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#09090b]">
                  Founder &amp; CEO
                </h3>
                <p className="mt-1 text-sm font-medium text-[#1c1607]">
                  Guest Posting • Blogger Outreach • Off-Page SEO • Link Building Expert
                </p>
              </div>

              {/* 4 Stat Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '12px',
                }}
              >
                {TOP_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: '#0d0d0d',
                      border: '1px solid rgba(250,204,21,0.45)',
                      borderRadius: '14px',
                      padding: '16px',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span className="font-display font-mono-tabular text-2xl font-bold tracking-tight text-[#facc15]">
                      {stat.value}
                    </span>
                    <span className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-[10px] font-medium tracking-[0.06em] text-zinc-300">
                      {stat.hasDot && (
                        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                        </span>
                      )}
                      <span>{stat.label}</span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress Bar Card */}
              <div
                style={{
                  background: '#0d0d0d',
                  border: '1px solid rgba(250,204,21,0.45)',
                  borderRadius: '14px',
                  padding: '16px 20px',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">This Month Progress</span>
                  <span className="font-mono-tabular text-sm font-semibold text-[#facc15]">
                    28 / 35 Completed
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="This Month Progress"
                  aria-valuenow={80}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  style={{
                    height: '10px',
                    borderRadius: '999px',
                    background: '#27272a',
                    overflow: 'hidden',
                    marginTop: '10px',
                  }}
                >
                  <div
                    style={{
                      width: '80%',
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #b45309, #facc15, #eab308)',
                    }}
                  />
                </div>
              </div>

              {/* 3 Bottom Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '12px',
                  flex: 1,
                }}
              >
                {BOTTOM_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      background: '#0d0d0d',
                      border: '1px solid rgba(250,204,21,0.45)',
                      borderRadius: '14px',
                      padding: '16px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <p className="font-display font-mono-tabular text-2xl font-bold tracking-tight text-[#facc15]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-zinc-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
