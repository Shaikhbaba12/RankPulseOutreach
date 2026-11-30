import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageSquare, Send, X } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillNiche?: string;
  prefillNote?: string;
}

interface QuoteFormState {
  name: string;
  email: string;
  targetUrl: string;
  niche: string;
  budget: string;
  message: string;
}

const BUDGET_OPTIONS = [
  'Under $300 (Single / Trial Placements)',
  '$300 – $750 (Starter Monthly Campaign)',
  '$750 – $2,000 (Growth / Agency Batch)',
  '$2,000+ (Enterprise / Custom Digital PR)',
];

const NICHE_OPTIONS = [
  'Tech & SaaS',
  'Business & Marketing',
  'Lifestyle & Home',
  'Entertainment & Media',
  'Finance & Legal',
  'Health & Wellness',
  'E-Commerce / Other',
];

export default function ContactModal({
  isOpen,
  onClose,
  prefillNiche,
  prefillNote,
}: ContactModalProps) {
  const [form, setForm] = useState<QuoteFormState>({
    name: '',
    email: '',
    targetUrl: '',
    niche: prefillNiche || 'Tech & SaaS',
    budget: BUDGET_OPTIONS[1],
    message: prefillNote || '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  useEffect(() => {
    if (prefillNiche || prefillNote) {
      setForm((prev) => ({
        ...prev,
        niche: prefillNiche || prev.niche,
        message: prefillNote || prev.message,
      }));
      setSubmitted(false);
    }
  }, [prefillNiche, prefillNote]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.targetUrl.trim()) {
      nextErrors.targetUrl = 'Please enter your website or target URL.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share your goals or preferred niches.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[RankPulse Outreach] Inquiry — ${form.niche || 'SEO Placements'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTarget URL: ${form.targetUrl}\nNiche: ${form.niche}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`
    );
    return `mailto:${AGENCY_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hi Sikandar, I'd like a plan and pricing from RankPulse Outreach.\nName: ${form.name}\nTarget URL: ${form.targetUrl}\nNiche: ${form.niche}\nBudget: ${form.budget}\nNotes: ${form.message}`
    );
    return `${AGENCY_CONTACT.whatsappHref}?text=${text}`;
  };

  const handleCopy = async (value: string, field: 'email' | 'whatsapp') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/30 bg-[#111115] p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">{AGENCY_CONTACT.brandName}</p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
            >
              Contact Us
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Tell us your website and goals. We will reply with a plan and pricing.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Contact Us modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Direct Email & WhatsApp Channels */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#09090B] p-3.5">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-zinc-400">Direct Email</p>
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="mt-0.5 flex items-center gap-2 text-xs font-medium text-white transition-colors hover:text-[#E5C158] sm:text-sm"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span className="truncate">{AGENCY_CONTACT.email}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(AGENCY_CONTACT.email, 'email')}
              aria-label="Copy email address"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-white/10 px-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-white"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#09090B] p-3.5">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-zinc-400">WhatsApp</p>
              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 flex items-center gap-2 font-mono-tabular text-xs font-medium text-white transition-colors hover:text-[#E5C158] sm:text-sm"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{AGENCY_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(AGENCY_CONTACT.whatsappCopyValue, 'whatsapp')}
                aria-label="Copy WhatsApp number"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-white"
              >
                {copiedField === 'whatsapp' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 text-xs font-semibold text-[#E5C158] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
              >
                <span>Chat</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Inquiry Form */}
        <div className="mt-6 border-t border-white/[0.08] pt-6">
          {submitted ? (
            <div className="py-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                Inquiry Ready to Send
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Thank you, <span className="font-medium text-white">{form.name}</span>. Your brief
                for <span className="font-medium text-[#E5C158]">{form.targetUrl}</span> (
                {form.niche}) is ready. Send it directly via email or WhatsApp for a fast reply from{' '}
                {AGENCY_CONTACT.founder}.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#E5C158]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-5 py-2 text-sm font-semibold text-[#E5C158] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-medium text-zinc-300">
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-[#09090B] px-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-medium text-zinc-300">
                    Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-[#09090B] px-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="modal-url" className="block text-xs font-medium text-zinc-300">
                    Website / Target URL *
                  </label>
                  <input
                    id="modal-url"
                    type="url"
                    value={form.targetUrl}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, targetUrl: e.target.value }));
                      if (errors.targetUrl)
                        setErrors((prev) => ({ ...prev, targetUrl: undefined }));
                    }}
                    placeholder="https://yourdomain.com"
                    className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-[#09090B] px-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
                  />
                  {errors.targetUrl && (
                    <p className="mt-1 text-xs text-rose-400">{errors.targetUrl}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-niche" className="block text-xs font-medium text-zinc-300">
                    Niche
                  </label>
                  <select
                    id="modal-niche"
                    value={form.niche}
                    onChange={(e) => setForm((prev) => ({ ...prev, niche: e.target.value }))}
                    className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-[#09090B] px-3 text-sm text-white transition-colors focus:border-[#D4AF37] focus:outline-none"
                  >
                    {NICHE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-budget" className="block text-xs font-medium text-zinc-300">
                  Budget
                </label>
                <select
                  id="modal-budget"
                  value={form.budget}
                  onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                  className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-[#09090B] px-3 text-sm text-white transition-colors focus:border-[#D4AF37] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Goals &amp; Notes *
                </label>
                <textarea
                  id="modal-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share target keywords, anchor text, DA/DR minimums, or preferred placements..."
                  className="mt-1 w-full rounded-lg border border-white/10 bg-[#09090B] p-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </button>
                <p className="text-xs text-zinc-400">
                  Typical reply within 2–6 business hours.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
