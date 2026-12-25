import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

interface ContactFooterProps {
  onOpenContact: () => void;
}

export default function ContactFooter({ onOpenContact }: ContactFooterProps) {
  return (
    <>
      {/* Compact Call-to-Action Banner */}
      <section
        id="contact"
        className="scroll-mt-16 border-b border-white/[0.08] bg-[#0B0B0E] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#141418] via-[#111115] to-[#1A160D] p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D4AF37]">Ready to Grow Your Rankings</p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Tell us your website and goals. We will reply with a plan and pricing.
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111115] whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Compact Editorial Footer (single display of email & WhatsApp contact details) */}
      <footer className="bg-[#09090B] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-lg font-semibold text-white">
                {AGENCY_CONTACT.brandName}
              </p>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-zinc-400">
                White-hat SEO guest posting, editorial niche edits, and digital PR led by{' '}
                {AGENCY_CONTACT.founder} since {AGENCY_CONTACT.since}. Built for real organic search
                traffic and clean link velocity.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-xs text-zinc-300">
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="inline-flex w-fit items-center gap-2 transition-colors hover:text-[#E5C158]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{AGENCY_CONTACT.email}</span>
                </a>
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 font-mono-tabular transition-colors hover:text-[#E5C158]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <span>{AGENCY_CONTACT.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium text-zinc-300">Navigation</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>
                  <a href="#home" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#websites-list" className="transition-colors hover:text-white">
                    Websites List
                  </a>
                </li>
                <li>
                  <a href="#blog" className="transition-colors hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="transition-colors hover:text-[#E5C158]"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium text-zinc-300">Core Services</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Guest Posting
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Niche Edits (Link Insertions)
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-white">
                    Digital PR &amp; Editorial Mentions
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="transition-colors hover:text-[#E5C158]"
                  >
                    Request a Plan &amp; Pricing
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} RankPulse Outreach. All rights reserved.</p>
            <p>White-Hat Guest Posting &amp; Digital PR · Founded by Sikandar Ali</p>
          </div>
        </div>
      </footer>
    </>
  );
}
