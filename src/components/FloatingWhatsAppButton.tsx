import { CONTACT_INFO, type ContactInfoConfig } from '../data/contactInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppButtonProps {
  contact?: ContactInfoConfig;
}

/**
 * Floating WhatsApp click-to-chat button anchored cleanly at the bottom-right,
 * positioned clear of mobile bottom navigation bars, hero arrows, and menu page-turn controls.
 */
export function FloatingWhatsAppButton({
  contact = CONTACT_INFO,
}: FloatingWhatsAppButtonProps) {
  return (
    <div
      className="fixed right-3.5 bottom-[84px] z-[60] sm:right-5 sm:bottom-[98px] lg:right-6 lg:bottom-6"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={contact.whatsappAriaLabel}
        className="group relative flex h-[52px] min-w-[52px] items-center justify-center rounded-full border border-[#f5d897]/38 bg-[#1fa855] text-[#ffffff] shadow-[0_16px_36px_-8px_rgba(6,18,10,0.82)] no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#22b85d] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#fff5ea] sm:h-[56px] sm:min-w-[56px]"
      >
        {/* Expandable hover/focus label tooltip on desktop (never obstructs mobile viewport) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(100%+12px)] hidden whitespace-nowrap rounded-full border border-[#e7c482]/32 bg-[#2c0912]/94 px-3.5 py-2 text-xs font-semibold tracking-[0.02em] text-[#fff5eb] opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block sm:translate-x-1.5"
        >
          Chat on WhatsApp
        </span>

        <WhatsAppIcon size={25} className="flex-shrink-0" />
      </a>
    </div>
  );
}
