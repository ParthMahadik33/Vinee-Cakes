import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, MapPin, PhoneCall } from '@phosphor-icons/react';
import { CONTACT_INFO, type ContactInfoConfig } from '../data/contactInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactLocationSectionProps {
  contact?: ContactInfoConfig;
}

export function ContactLocationSection({
  contact = CONTACT_INFO,
}: ContactLocationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const [mapError, setMapError] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => {
      setIsOffline(false);
      setMapError(false);
    };
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  // Lazy-mount the Google Maps iframe only when the visitor scrolls near the contact section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = useCallback((event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('home')?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-location-heading"
      className="relative w-full overflow-x-clip border-t border-[#e5bd86]/18 text-[#faf3e6]"
      style={{
        background:
          'radial-gradient(ellipse 74% 60% at 18% 18%, rgba(157, 49, 92, 0.42) 0%, transparent 62%), radial-gradient(ellipse 65% 55% at 86% 78%, rgba(216, 93, 145, 0.24) 0%, transparent 64%), linear-gradient(180deg, #3c1223 0%, #4a152a 50%, #2c0b18 100%)',
      }}
    >
      {/* Subtle tactile paper grain */}
      <div className="editorial-grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:px-16">
        {/* Main Two-Column Contact & Google Maps Composition */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] lg:gap-10">
          {/* LEFT COLUMN: Brand Mark, Address, Phone & Prominent WhatsApp CTA */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#e7c482]/22 bg-[#2d0c13]/72 p-6 shadow-[0_26px_60px_-18px_rgba(8,1,3,0.72)] backdrop-blur-md sm:p-8 lg:p-10">
            <div>
              {/* Eyebrow + Brand Mark */}
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-7 rounded-full bg-[#e887b0]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5d5a0]">
                    Visit &amp; Enquire
                  </span>
                </div>
                <img
                  src={contact.logoSrc}
                  alt={contact.logoAlt}
                  width={294}
                  height={288}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 flex-shrink-0 object-contain sm:h-16 sm:w-16"
                  style={{
                    filter: 'drop-shadow(0 8px 16px rgba(10, 1, 4, 0.5))',
                  }}
                />
              </div>

              {/* Editorial Serif Heading */}
              <h2
                id="contact-location-heading"
                className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.02em] text-[#fff5eb] sm:text-4xl"
                style={{ fontVariationSettings: '"opsz" 120, "SOFT" 40' }}
              >
                {contact.shopName}
              </h2>

              <p className="mt-2 font-mono text-xs tracking-[0.12em] text-[#e7c9a8]/80">
                {contact.tagline}
              </p>

              {/* Selectable Address & Clickable Phone Details */}
              <div className="mt-7 space-y-5 border-y border-[#e7c482]/16 py-6">
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#e7c482]/26 bg-[#470e1a]/75 text-[#f2cd89]"
                  >
                    <MapPin size={19} weight="fill" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#e7c482]/85">
                      Shop Address
                    </p>
                    <address className="mt-1.5 text-sm leading-relaxed font-normal text-[#fff3e6]/92 sm:text-[15px]">
                      {contact.fullAddress}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#e7c482]/26 bg-[#470e1a]/75 text-[#f2cd89]"
                  >
                    <PhoneCall size={19} weight="fill" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#e7c482]/85">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1 inline-block font-mono text-lg font-semibold tracking-[0.03em] text-[#fff6ec] no-underline transition-colors hover:text-[#f5d897] sm:text-xl"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Contact CTAs: Official WhatsApp Button + Clickable Call Button */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.whatsappAriaLabel}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-6 py-3 text-sm font-semibold text-[#ffffff] shadow-[0_14px_28px_-10px_rgba(12,68,32,0.75)] no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#22b85d] active:scale-95 sm:text-[15px]"
              >
                <WhatsAppIcon size={20} className="flex-shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={contact.phoneHref}
                aria-label={`Call ${contact.shopName} at ${contact.phoneDisplay}`}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#e7c482]/38 bg-[#4a0e1d]/70 px-5 py-3 text-sm font-semibold text-[#fff5eb] no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#611327] active:scale-95 sm:text-[15px]"
              >
                <PhoneCall size={18} weight="bold" className="text-[#f5d897]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Responsive Lazy-Loaded Google Maps Embed + Fallback & Directions CTA */}
          <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#e7c482]/22 bg-[#230b10]/85 shadow-[0_26px_60px_-18px_rgba(8,1,3,0.72)]">
            {/* Map Viewport Container */}
            <div className="relative min-h-[320px] flex-1 bg-[#2a1116] sm:min-h-[380px] lg:min-h-[420px]">
              {/* Polished Fallback / Loading Address Card (visible before lazy load, offline, or on embed failure) */}
              {(!shouldLoadMap || !mapLoaded || mapError || isOffline) && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center sm:p-8">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#e7c482]/32 bg-[#470e1a]/80 text-[#f5d897]">
                    <MapPin size={26} weight="fill" aria-hidden="true" />
                  </div>
                  <p className="font-display text-xl font-bold text-[#fff5eb]">
                    {contact.shopName}
                  </p>
                  <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-[#ecd6c4]/85">
                    {contact.fullAddress}
                  </p>
                  <a
                    href={contact.googleMapsDirectionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#fff5ea] px-5 py-2.5 text-sm font-semibold text-[#470917] no-underline transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Lazy-loaded Google Maps Embed */}
              {shouldLoadMap && !mapError && !isOffline && (
                <iframe
                  src={contact.googleMapsEmbedSrc}
                  title={contact.googleMapsTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  onError={() => setMapError(true)}
                  className={`relative z-20 h-full min-h-[320px] w-full border-0 transition-opacity duration-500 sm:min-h-[380px] lg:min-h-[420px] ${
                    mapLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </div>

            {/* Bottom Map Action Bar: Prominent Always-Working Open in Google Maps CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7c482]/18 bg-[#220a0f]/95 px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5 text-xs text-[#e9d4c2]/85 sm:text-sm">
                <MapPin size={16} weight="fill" className="flex-shrink-0 text-[#e85b23]" aria-hidden="true" />
                <span className="truncate">Malad East, Mumbai · 400097</span>
              </div>

              <a
                href={contact.googleMapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open The Vini Cake Shop location in Google Maps"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#fff5ea] px-5 py-2.5 text-xs font-semibold text-[#470917] shadow-sm no-underline transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#ffffff] active:scale-95 sm:text-sm"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Restrained Footer Strip */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e7c482]/14 pt-6 text-xs text-[#e5cfb8]/72 sm:flex-row">
          <p className="text-center sm:text-left">
            {contact.brandName} · {contact.shopName} · {contact.tagline}
          </p>
          <a
            href="#home"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e7c482]/22 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#f2d6ab] no-underline transition-colors hover:bg-[#470e1a]/70"
          >
            <ArrowUp size={13} weight="bold" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
