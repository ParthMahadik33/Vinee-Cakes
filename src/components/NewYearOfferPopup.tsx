import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BookOpenText, Gift, MapPin, PhoneCall, Sparkle, X } from '@phosphor-icons/react';
import { NEW_YEAR_OFFER, type PromoOfferConfig } from '../data/promoOffer';

interface NewYearOfferPopupProps {
  offer?: PromoOfferConfig;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * Restrained champagne-gold firework starburst SVG (no flashing, zero external bloat).
 */
function FestiveStarburst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="url(#champagneRay)" strokeLinecap="round">
        <line x1="40" y1="6" x2="40" y2="24" strokeWidth="1.4" />
        <line x1="40" y1="56" x2="40" y2="74" strokeWidth="1.4" />
        <line x1="6" y1="40" x2="24" y2="40" strokeWidth="1.4" />
        <line x1="56" y1="40" x2="74" y2="40" strokeWidth="1.4" />
        <line x1="16" y1="16" x2="28" y2="28" strokeWidth="1.1" />
        <line x1="52" y1="52" x2="64" y2="64" strokeWidth="1.1" />
        <line x1="64" y1="16" x2="52" y2="28" strokeWidth="1.1" />
        <line x1="28" y1="52" x2="16" y2="64" strokeWidth="1.1" />
        <line x1="26" y1="10" x2="32" y2="24" strokeWidth="0.9" opacity="0.7" />
        <line x1="54" y1="10" x2="48" y2="24" strokeWidth="0.9" opacity="0.7" />
        <line x1="70" y1="26" x2="56" y2="32" strokeWidth="0.9" opacity="0.7" />
        <line x1="70" y1="54" x2="56" y2="48" strokeWidth="0.9" opacity="0.7" />
        <line x1="54" y1="70" x2="48" y2="56" strokeWidth="0.9" opacity="0.7" />
        <line x1="26" y1="70" x2="32" y2="56" strokeWidth="0.9" opacity="0.7" />
        <line x1="10" y1="54" x2="24" y2="48" strokeWidth="0.9" opacity="0.7" />
        <line x1="10" y1="26" x2="24" y2="32" strokeWidth="0.9" opacity="0.7" />
      </g>
      <circle cx="40" cy="40" r="2.2" fill="#F4D38C" />
      <defs>
        <linearGradient id="champagneRay" x1="6" y1="6" x2="74" y2="74" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF0C2" />
          <stop offset="0.5" stopColor="#E4B86B" />
          <stop offset="1" stopColor="#C88B44" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Authentic Indian Pure-Veg food symbol (clean green square frame + inner circle).
 */
function PureVegMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-[3px] border border-[#3aa655] bg-[#f7fff9]"
    >
      <span className="h-2 w-2 rounded-full bg-[#248f40]" />
    </span>
  );
}

export function NewYearOfferPopup({
  offer = NEW_YEAR_OFFER,
  onOpenChange,
}: NewYearOfferPopupProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isRendered, setIsRendered] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isClosingRef = useRef<boolean>(false);

  // Listen to OS prefers-reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Notify parent so hero keyboard navigation pauses while modal is open
  useEffect(() => {
    onOpenChange?.(isRendered);
  }, [isRendered, onOpenChange]);

  // Trigger popup once per session after configured delay (~1.2s)
  useEffect(() => {
    if (!offer.enabled || typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const forcePreview = params.get('promo') === '1';

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(offer.sessionStorageKey) === '1';
    } catch {
      // Ignore storage errors in restricted private contexts
    }

    if (alreadySeen && !forcePreview) return;

    const timer = window.setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      try {
        window.sessionStorage.setItem(offer.sessionStorageKey, '1');
      } catch {
        // Ignore storage errors
      }
      isClosingRef.current = false;
      setIsRendered(true);
      setIsOpen(true);
    }, offer.delayMs);

    return () => window.clearTimeout(timer);
  }, [offer.delayMs, offer.enabled, offer.sessionStorageKey]);

  // Lock background page scroll cleanly while modal is open
  useEffect(() => {
    if (!isRendered) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [isRendered]);

  // Close handler with clean animation, scroll restore, and focus restoration
  const closeModal = useCallback(
    (afterClose?: () => void) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      setIsOpen(false);

      const finish = () => {
        setIsRendered(false);
        isClosingRef.current = false;
        if (afterClose) {
          // Wait one frame for overflow lock to release before smooth scrolling
          window.requestAnimationFrame(() => afterClose());
        } else if (previousFocusRef.current && document.contains(previousFocusRef.current)) {
          previousFocusRef.current.focus();
        }
      };

      const backdrop = backdropRef.current;
      const dialog = dialogRef.current;
      if (reducedMotion || !backdrop || !dialog) {
        finish();
        return;
      }

      gsap
        .timeline({ onComplete: finish })
        .to(dialog, { opacity: 0, scale: 0.96, y: 10, duration: 0.2, ease: 'power2.in' }, 0)
        .to(backdrop, { opacity: 0, duration: 0.22, ease: 'power2.in' }, 0);
    },
    [reducedMotion]
  );

  // Smooth GSAP entrance & initial focus inside modal
  useLayoutEffect(() => {
    if (!isRendered || !isOpen) return;

    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;

    if (closeBtnRef.current) {
      closeBtnRef.current.focus({ preventScroll: true });
    }

    if (!backdrop || !dialog) return;

    if (reducedMotion) {
      gsap.set([backdrop, dialog], { opacity: 1, scale: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: 'power2.out' }, 0).fromTo(
      dialog,
      { opacity: 0, scale: 0.94, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.44, ease: 'power3.out', clearProps: 'transform' },
      0.04
    );

    return () => {
      tl.kill();
    };
  }, [isOpen, isRendered, reducedMotion]);

  // Escape key & keyboard focus trap while modal is open
  useEffect(() => {
    if (!isRendered) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeModal();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [closeModal, isRendered]);

  // Primary CTA: close popup and smoothly scroll to existing inline #menu book section
  const handleExploreMenu = useCallback(() => {
    closeModal(() => {
      const menuEl = document.getElementById(offer.targetSectionId);
      if (menuEl) {
        menuEl.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  }, [closeModal, offer.targetSectionId, reducedMotion]);

  if (!offer.enabled || !isRendered) return null;

  return (
    <div
      ref={backdropRef}
      role="presentation"
      onClick={(e) => {
        if (e.target === backdropRef.current) {
          closeModal();
        }
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#140207]/78 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ny-offer-title"
        aria-describedby="ny-offer-description"
        className="promo-modal-surface relative flex max-h-[94svh] w-full max-w-[850px] flex-col overflow-hidden rounded-[24px] border border-[#e7c482]/30 text-[#fff6ec] shadow-[0_34px_90px_-14px_rgba(8,0,3,0.92)] md:grid md:grid-cols-[minmax(0,44%)_minmax(0,56%)]"
      >
        {/* Subtle inner champagne gold hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] z-20 rounded-[18px] border border-[#e7c482]/14"
        />

        {/* Always-visible accessible Close button (44x44 minimum touch target) */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => closeModal()}
          aria-label="Close New Year 2027 offer popup"
          className="absolute top-3 right-3 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#e7c482]/32 bg-[#2b050f]/85 text-[#fff4e6] backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-[#4c0c1c] active:scale-95 sm:top-4 sm:right-4"
        >
          <X size={18} weight="bold" aria-hidden="true" />
        </button>

        {/* ===================================================================
            LEFT VISUAL STAGE: Festive Burgundy Spotlight, Logo, Cake & Gift Motif
            =================================================================== */}
        <div className="promo-visual-stage relative flex flex-col items-center justify-between overflow-hidden px-5 pt-4 pb-3 md:px-7 md:py-7">
          {/* Subtle champagne-gold starbursts & sparkles (paused under reduced-motion) */}
          <FestiveStarburst
            className={`pointer-events-none absolute top-3 right-12 h-16 w-16 opacity-45 md:top-5 md:right-5 md:h-20 md:w-20 ${
              reducedMotion ? '' : 'promo-sparkle-slow'
            }`}
          />
          <FestiveStarburst
            className={`pointer-events-none absolute bottom-10 left-3 h-12 w-12 opacity-35 md:bottom-14 md:left-4 md:h-16 md:w-16 ${
              reducedMotion ? '' : 'promo-sparkle-delayed'
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-14 left-8 text-[#f4d48e] opacity-65 ${
              reducedMotion ? '' : 'promo-sparkle-slow'
            }`}
          >
            <Sparkle size={14} weight="fill" />
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-9 bottom-6 text-[#f4d48e] opacity-55 ${
              reducedMotion ? '' : 'promo-sparkle-delayed'
            }`}
          >
            <Sparkle size={12} weight="fill" />
          </span>

          {/* Exact supplied Vini Cakes logo asset (never altered or redrawn) */}
          <div className="relative z-10 flex w-full items-center justify-between md:justify-center">
            <img
              src={offer.logoSrc}
              alt={offer.logoAlt}
              width={294}
              height={288}
              loading="lazy"
              decoding="async"
              className="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
              style={{
                filter: 'drop-shadow(0 8px 16px rgba(10, 1, 4, 0.55))',
              }}
            />
          </div>

          {/* Festive Cake & Gold Gift Medallion Composition */}
          <div className="relative z-10 my-1 flex items-center justify-center md:my-3">
            {/* Soft warm studio glow directly behind the cake */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 scale-110 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(235, 184, 102, 0.24) 0%, rgba(164, 34, 62, 0.28) 48%, transparent 74%)',
              }}
            />

            {/* High-res project cake photography */}
            <img
              src={offer.cakeImageSrc}
              alt={offer.cakeImageAlt}
              width={420}
              height={420}
              loading="lazy"
              decoding="async"
              className="relative z-10 h-32 w-32 object-contain sm:h-40 sm:w-40 md:h-56 md:w-56"
              style={{
                filter: 'drop-shadow(0 20px 26px rgba(10, 1, 4, 0.78))',
              }}
            />

            {/* Sculpted Champagne-Gold Free Gift Ribbon Medallion */}
            <div
              aria-hidden="true"
              className="promo-gold-ribbon absolute -right-3 bottom-1 z-20 flex items-center gap-1.5 rounded-full border border-[#fff2cc]/55 px-3 py-1.5 text-[#381006] shadow-[0_12px_24px_rgba(12,1,4,0.65)] md:-right-2 md:bottom-2 md:px-3.5 md:py-2"
            >
              <Gift size={16} weight="fill" className="text-[#5a140c]" />
              <span className="font-mono text-[11px] font-bold tracking-[0.04em]">₹200 FREE</span>
            </div>
          </div>

          {/* Subtle champagne rule anchoring visual column on desktop */}
          <div
            aria-hidden="true"
            className="relative z-10 hidden items-center gap-2.5 md:flex"
          >
            <span className="h-[1px] w-10 bg-[#e7c482]/38" />
            <Sparkle size={12} weight="fill" className="text-[#e7c482]/80" />
            <span className="h-[1px] w-10 bg-[#e7c482]/38" />
          </div>
        </div>

        {/* ===================================================================
            RIGHT OFFER CONTENT: Crisp Selectable HTML Copy & Dual CTAs
            =================================================================== */}
        <div className="relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-5 pt-4 pb-5 sm:px-7 sm:py-6 md:px-8 md:py-8">
          <div>
            {/* Eyebrow: HAPPY NEW YEAR 2027 */}
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#e7c482]/34 bg-[#e7c482]/10 px-3 py-1">
              <Sparkle size={12} weight="fill" className="text-[#f1cd82]" aria-hidden="true" />
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#f5d897]">
                {offer.eyebrow}
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h2
              id="ny-offer-title"
              className="font-display text-[1.75rem] font-bold uppercase leading-[0.98] tracking-[-0.025em] text-[#fff6ec] sm:text-[2.15rem] md:text-[2.45rem]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 40' }}
            >
              <span className="block">{offer.headlineLines[0]}</span>
              <span className="mt-1 block text-[#f6d99a]">{offer.headlineLines[1]}</span>
            </h2>

            {/* Champagne-Gold Highlight Badge: GIFT WORTH ₹200 */}
            <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-[#f5d897]/45 bg-gradient-to-r from-[#d8a752]/24 via-[#f0cd83]/18 to-[#d8a752]/24 px-4 py-2">
              <Gift size={18} weight="duotone" className="text-[#f5d897]" aria-hidden="true" />
              <span className="font-mono text-sm font-bold tracking-[0.12em] text-[#fff3d2] sm:text-base">
                {offer.valueLabel}
              </span>
            </div>

            {/* Screen-reader & visible offer confirmation + Pure Veg line */}
            <p id="ny-offer-description" className="sr-only">
              {offer.fullOfferSummary} {offer.pureVegNote}
            </p>

            <div className="mt-3.5 flex items-center gap-2 text-sm font-medium text-[#f8e7d6]">
              <PureVegMark />
              <span>{offer.pureVegNote}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleExploreMenu}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#fff5ea] px-5 py-3 text-sm font-semibold text-[#470917] shadow-[0_14px_28px_-10px_rgba(12,1,4,0.75)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#ffffff] active:scale-95 sm:text-[15px]"
              >
                <BookOpenText size={18} weight="bold" aria-hidden="true" />
                <span>{offer.primaryCtaLabel}</span>
              </button>

              <a
                href={offer.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#e7c482]/42 bg-[#5b1022]/65 px-5 py-3 text-sm font-semibold text-[#fff5ea] no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#6e152b] active:scale-95 sm:text-[15px]"
              >
                <PhoneCall size={18} weight="bold" className="text-[#f5d897]" aria-hidden="true" />
                <span>{offer.secondaryCtaLabel}</span>
              </a>
            </div>
          </div>

          {/* Verified Shop Footer from Poster (exact shop name, address, and phone) */}
          <div className="mt-5 border-t border-[#e7c482]/18 pt-3.5 text-xs text-[#ecd6c4]/85">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-semibold tracking-[0.04em] text-[#fff2e2]">
                {offer.shopName}
              </span>
              <a
                href={offer.phoneHref}
                className="font-mono text-xs font-semibold tracking-[0.04em] text-[#f5d897] no-underline hover:underline"
              >
                Contact: {offer.phoneDisplay}
              </a>
            </div>
            <p className="mt-1 flex items-start gap-1.5 text-[11.5px] leading-snug text-[#e7cfc0]/75">
              <MapPin size={13} weight="fill" className="mt-0.5 flex-shrink-0 text-[#e7c482]/80" aria-hidden="true" />
              <span>{offer.address}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
