import { MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppQuoteHref } from '../data/agencyData';

interface MobileBottomBarProps {
  onOpenMarketplaces: () => void;
}

export default function MobileBottomBar({ onOpenMarketplaces }: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/25 bg-[#09090B]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppQuoteHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-3 py-2 text-sm font-semibold text-[#09090B] shadow-lg transition-colors duration-150 active:bg-[#E5C158]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp Quote</span>
        </a>

        <button
          type="button"
          onClick={onOpenMarketplaces}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#111115] px-3 py-2 text-sm font-semibold text-[#F4F4F5] transition-colors duration-150 hover:border-[#D4AF37] active:bg-[#18181D]"
        >
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
          <span>Marketplaces</span>
        </button>
      </div>
    </nav>
  );
}
