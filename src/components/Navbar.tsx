import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Websites List', href: '#websites-list' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/logo-mark.jpg');
  const [logoFailed, setLogoFailed] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoError = () => {
    if (logoSrc !== '/logo.jpg') {
      setLogoSrc('/logo.jpg');
    } else {
      setLogoFailed(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: Agency logo mark + gold brand name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0"
        >
          {!logoFailed && (
            <img
              src={logoSrc}
              alt="RankPulse Outreach logo"
              onError={handleLogoError}
              className="h-9 w-9 rounded-md border border-[#D4AF37]/30 bg-[#09090B] object-cover"
            />
          )}
          <span className="font-display text-lg font-semibold tracking-tight bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#C29528] bg-clip-text text-transparent">
            RankPulse Outreach
          </span>
        </a>

        {/* Center: Clean single-row desktop navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 transition-colors duration-150 hover:text-[#E5C158] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#10B981] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Gold Get a Quote button + mobile hamburger menu */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#C89B2B] via-[#E5C158] to-[#C29528] px-4 py-2 text-sm font-semibold text-[#09090B] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] whitespace-nowrap shrink-0"
          >
            Get a Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-zinc-200 transition-colors hover:border-[#D4AF37]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0E0E12] px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.04] hover:text-[#E5C158]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#C89B2B] via-[#E5C158] to-[#C29528] px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
