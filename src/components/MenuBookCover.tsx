import { VINI_MENU_META } from '../data/menuData';

interface MenuBookCoverProps {
  /** Compact variant used for smaller mobile viewports */
  compact?: boolean;
}

/**
 * Physical cloth/leather-bound hardcover front face featuring the exact supplied
 * Vini Cakes logo, embossed typography, spine crease, and restrained champagne/orange rules.
 */
export function MenuBookCover({ compact = false }: MenuBookCoverProps) {
  return (
    <div className="book-cover-surface relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-r-[14px] rounded-l-[3px] px-7 py-8 sm:px-9 sm:py-10 select-none">
      {/* Subtle woven bookcloth grain */}
      <div className="book-cloth-grain pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />

      {/* Pressed vertical binding hinge crease on the left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-7"
        style={{
          background:
            'linear-gradient(90deg, rgba(74, 16, 40, 0.62) 0%, rgba(102, 26, 58, 0.36) 48%, rgba(255, 240, 245, 0.22) 56%, rgba(84, 18, 46, 0.28) 68%, transparent 100%)',
        }}
      />

      {/* Double embossed champagne-gold border frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14px] left-[28px] rounded-[7px] border border-[#f2d6a6]/55"
      >
        <div className="absolute inset-[5px] rounded-[4px] border border-[#f2d6a6]/24" />
        {/* Restrained corner diamond ornaments */}
        <span className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rotate-45 bg-[#f2d6a6]/85" />
        <span className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 rotate-45 bg-[#f2d6a6]/85" />
        <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 rotate-45 bg-[#f2d6a6]/85" />
        <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 rotate-45 bg-[#f2d6a6]/85" />
      </div>

      {/* Top subtle embossed edition hairline */}
      <div className="relative z-10 flex items-center gap-3 pt-1 pl-3">
        <span className="h-[1px] w-7 bg-[#f2d6a6]/65" aria-hidden="true" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#fff3e6]/90">
          Catalogue
        </span>
        <span className="h-[1px] w-7 bg-[#f2d6a6]/65" aria-hidden="true" />
      </div>

      {/* Center focal group: exact supplied Vini Cakes logo + embossed title */}
      <div className="relative z-10 flex flex-col items-center pl-3 text-center">
        <div className="relative mb-5 sm:mb-6 flex items-center justify-center">
          {/* Soft warm ivory-champagne aura behind untouched logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 scale-125 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 245, 235, 0.28) 0%, rgba(242, 214, 166, 0.14) 50%, transparent 74%)',
            }}
          />
          <img
            src={VINI_MENU_META.logoSrc}
            alt={VINI_MENU_META.logoAlt}
            width={298}
            height={292}
            decoding="async"
            className={`relative z-10 object-contain ${
              compact ? 'h-32 w-32 sm:h-36 sm:w-36' : 'h-40 w-40 sm:h-44 sm:w-44'
            }`}
            style={{
              filter: 'drop-shadow(0 14px 24px rgba(74, 16, 40, 0.42))',
            }}
          />
        </div>

        {/* Embossed serif cover title */}
        <h1
          className={`font-display font-bold uppercase tracking-[0.14em] text-[#fff8f1] ${
            compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
          }`}
          style={{
            fontVariationSettings: '"opsz" 144, "SOFT" 35',
            textShadow: '0 2px 10px rgba(74, 16, 40, 0.42), 0 1px 0 rgba(255, 245, 235, 0.28)',
          }}
        >
          {VINI_MENU_META.coverTitle}
        </h1>

        {/* Restrained champagne-gold divider */}
        <div className="my-4 flex items-center gap-2.5" aria-hidden="true">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f2d6a6]/75" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#f2d6a6]" />
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f2d6a6]/75" />
        </div>

        <p className="whitespace-nowrap text-[11px] font-medium tracking-[0.09em] text-[#fff3ea]/95 sm:text-sm sm:tracking-[0.11em]">
          {VINI_MENU_META.tagline}
        </p>
      </div>

      {/* Bottom embossed detail line */}
      <div className="relative z-10 flex items-center gap-2 pb-1 pl-3" aria-hidden="true">
        <span className="h-[1px] w-12 bg-[#f2d6a6]/45" />
        <span className="h-1 w-1 rounded-full bg-[#f2d6a6]/70" />
        <span className="h-[1px] w-12 bg-[#f2d6a6]/45" />
      </div>

      {/* Subtle studio top-left highlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255, 236, 212, 0.11) 0%, transparent 38%, rgba(0, 0, 0, 0.16) 100%)',
        }}
      />
    </div>
  );
}

/**
 * Inside face of the front hardcover (visible during the 3D hinge swing past -90deg).
 */
export function MenuBookInnerCover() {
  return (
    <div className="book-endpaper-surface relative flex h-full w-full items-center justify-center overflow-hidden rounded-l-[14px] rounded-r-[3px] p-8 select-none">
      <div className="book-paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[16px] rounded-[6px] border border-[#470e01]/14"
      />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center opacity-55">
        <img
          src={VINI_MENU_META.logoSrc}
          alt=""
          aria-hidden="true"
          width={80}
          height={78}
          className="h-16 w-16 object-contain opacity-80"
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#470e01]">
          {VINI_MENU_META.coverTitle}
        </span>
      </div>
      {/* Inner right spine shadow */}
      <div className="book-gutter-left pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  );
}
