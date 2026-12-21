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
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#09090B] py-10 sm:py-12"
    >
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          padding: '0 8px 6px 8px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'nowrap',
            gap: '10px',
            width: '680px',
            minWidth: '680px',
            margin: '0 auto',
            alignItems: 'stretch',
            boxSizing: 'border-box',
          }}
        >
          {/* Left Card (185px fixed) */}
          <article
            style={{
              flex: '0 0 185px',
              width: '185px',
              background: '#0d0d0d',
              border: '1px solid rgba(250,204,21,0.55)',
              borderRadius: '14px',
              padding: '10px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: '86px',
                height: '86px',
                alignSelf: 'flex-start',
                borderRadius: '10px',
                border: '1px solid rgba(250,204,21,0.45)',
                overflow: 'hidden',
                background: '#014685',
                flexShrink: 0,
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
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-900">
                  <User className="h-7 w-7 text-[#facc15]" aria-hidden="true" />
                </div>
              )}
            </div>

            <div style={{ marginTop: '8px' }}>
              <p
                style={{
                  fontSize: '8.5px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#eab308',
                  lineHeight: 1.2,
                }}
              >
                FOUNDER &amp; CEO
              </p>

              <h2
                className="font-display"
                style={{
                  marginTop: '2px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.2,
                }}
              >
                Sikandar Ali
              </h2>

              <p
                style={{
                  marginTop: '5px',
                  fontSize: '9px',
                  lineHeight: 1.38,
                  color: '#d4d4d8',
                }}
              >
                Sikandar Ali is the Founder and Lead SEO Specialist at RankPulse Outreach,
                specializing in manual guest posting, blogger outreach, and high-authority link
                building. He helps global brands scale organic search traffic with pre-vetted
                placements.
              </p>
            </div>
          </article>

          {/* Right Column */}
          <div
            style={{
              flex: '1 1 auto',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              overflow: 'hidden',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
            }}
          >
            {/* Gold Banner */}
            <div
              style={{
                background: 'linear-gradient(90deg, #9a6b14, #e5b842, #b8861d)',
                borderRadius: '10px',
                padding: '10px 14px',
                color: '#09090b',
                boxSizing: 'border-box',
              }}
            >
              <h3
                className="font-display"
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: '#09090b',
                  letterSpacing: '-0.01em',
                }}
              >
                Founder &amp; CEO
              </h3>
              <p
                style={{
                  marginTop: '2px',
                  fontSize: '9.5px',
                  fontWeight: 500,
                  lineHeight: 1.25,
                  color: '#1c1607',
                }}
              >
                Guest Posting • Blogger Outreach • Off-Page SEO • Link Building Expert
              </p>
            </div>

            {/* 4 Stat Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '6px',
                width: '100%',
                flex: 1,
                boxSizing: 'border-box',
              }}
            >
              {TOP_STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: '#0d0d0d',
                    border: '1px solid rgba(250,204,21,0.45)',
                    borderRadius: '10px',
                    padding: '7px 4px',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 0,
                    boxSizing: 'border-box',
                  }}
                >
                  <span
                    className="font-display font-mono-tabular"
                    style={{
                      fontSize: '14px',
                      fontWeight: 700,
                      lineHeight: 1.15,
                      color: '#facc15',
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      marginTop: '2px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '3px',
                      fontSize: '7.5px',
                      fontWeight: 500,
                      lineHeight: 1.2,
                      letterSpacing: '0.01em',
                      color: '#d4d4d8',
                      textAlign: 'center',
                    }}
                  >
                    {stat.hasDot && (
                      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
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
                borderRadius: '10px',
                padding: '10px 12px',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ fontSize: '10px', fontWeight: 600, color: '#ffffff' }}>
                  This Month Progress
                </span>
                <span
                  className="font-mono-tabular"
                  style={{ fontSize: '10px', fontWeight: 600, color: '#facc15' }}
                >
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
                  height: '6px',
                  borderRadius: '999px',
                  background: '#27272a',
                  overflow: 'hidden',
                  marginTop: '5px',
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
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '6px',
                width: '100%',
                flex: 1,
                boxSizing: 'border-box',
              }}
            >
              {BOTTOM_STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: '#0d0d0d',
                    border: '1px solid rgba(250,204,21,0.45)',
                    borderRadius: '10px',
                    padding: '7px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minWidth: 0,
                    boxSizing: 'border-box',
                  }}
                >
                  <p
                    className="font-display font-mono-tabular"
                    style={{
                      fontSize: '13.5px',
                      fontWeight: 700,
                      lineHeight: 1.15,
                      color: '#facc15',
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      marginTop: '2px',
                      fontSize: '8.5px',
                      fontWeight: 500,
                      lineHeight: 1.2,
                      color: '#d4d4d8',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-1.5 text-center text-[10px] tracking-wide text-zinc-400 md:hidden">
        Swipe left/right to view full card
      </p>
    </section>
  );
}
