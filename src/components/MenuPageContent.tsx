import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import {
  formatINR,
  VINI_MENU_META,
  type BookPageSpec,
  type EditorialVisualPlate,
  type MenuProduct,
} from '../data/menuData';

interface MenuPageContentProps {
  page: BookPageSpec;
  side: 'left' | 'right' | 'single';
  canTurnPrev?: boolean;
  canTurnNext?: boolean;
  onTurnPrev?: () => void;
  onTurnNext?: () => void;
}

/**
 * Magazine-style editorial menu line with dotted price leader and crisp aligned INR pricing.
 * Zero spreadsheet grids or grey table headers.
 */
function EditorialMenuItem({
  product,
  pricingMode,
  compact,
}: {
  product: MenuProduct;
  pricingMode: 'weight-pair' | 'single-price';
  compact?: boolean;
}) {
  return (
    <li
      className={`flex items-baseline gap-2.5 ${
        compact ? 'py-[5px] sm:py-[6px]' : 'py-[7px] sm:py-[8px]'
      }`}
    >
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="truncate text-[14px] font-semibold leading-snug tracking-[-0.005em] text-[#2b0a02] sm:text-[15px]">
          {product.name}
        </span>
        {product.seasonal && (
          <span className="inline-flex flex-shrink-0 items-center rounded-full border border-[#e85b23]/30 bg-[#e85b23]/10 px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#b43d10]">
            Seasonal
          </span>
        )}
      </div>

      {/* Fine dotted editorial leader bridging name cleanly to prices */}
      <span
        aria-hidden="true"
        className="menu-leader-dots mb-[4px] h-[2px] min-w-[16px] flex-1"
      />

      {pricingMode === 'weight-pair' ? (
        <div className="grid flex-shrink-0 grid-cols-2 gap-3 text-right sm:gap-4">
          <span className="min-w-[46px] font-mono text-[13.5px] font-semibold tabular-nums text-[#3f1407] sm:min-w-[54px] sm:text-[14px]">
            {product.price500g !== undefined ? formatINR(product.price500g) : ''}
          </span>
          <span className="min-w-[54px] font-mono text-[13.5px] font-bold tabular-nums text-[#a8380d] sm:min-w-[60px] sm:text-[14px]">
            {product.price1kg !== undefined ? formatINR(product.price1kg) : ''}
          </span>
        </div>
      ) : (
        <span className="flex-shrink-0 font-mono text-[14px] font-bold tabular-nums text-[#a8380d] sm:text-[15px]">
          {product.singlePrice !== undefined ? formatINR(product.singlePrice) : ''}
        </span>
      )}
    </li>
  );
}

/**
 * Prominent editorial product photograph showcase in 5 balanced magazine compositions.
 */
function EditorialVisualFeature({
  layout,
  plates,
  caption,
}: {
  layout: NonNullable<BookPageSpec['featureLayout']>;
  plates: readonly EditorialVisualPlate[];
  caption?: string;
}) {
  if (layout === 'top-duo') {
    return (
      <div className="grid grid-cols-2 gap-3">
        {plates.map((plate) => (
          <figure
            key={plate.id}
            className="relative flex flex-col items-center justify-between overflow-hidden rounded-[14px] border border-[#470e01]/12 px-3 pt-3 pb-2.5 text-center"
            style={{ background: plate.tint }}
          >
            <div className="relative flex h-[104px] w-full items-center justify-center sm:h-[118px] xl:h-[130px]">
              <img
                src={plate.image}
                alt={plate.label}
                width={260}
                height={260}
                decoding="async"
                className="h-full w-auto max-w-[92%] object-contain"
                style={{
                  filter: 'drop-shadow(0 12px 16px rgba(56, 18, 6, 0.24))',
                }}
              />
            </div>
            <figcaption className="mt-1.5 flex w-full flex-col items-center gap-0.5 border-t border-[#470e01]/10 pt-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-1">
              <span className="font-display text-[13px] font-bold text-[#330d03] sm:text-sm">
                {plate.label}
              </span>
              {plate.meta && (
                <span className="whitespace-nowrap font-mono text-[10px] font-semibold tabular-nums text-[#8a4d2c]">
                  {plate.meta}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  if (layout === 'bottom-hero') {
    const plate = plates[0];
    if (!plate) return null;
    return (
      <figure
        className="relative flex items-center gap-4 overflow-hidden rounded-[16px] border border-[#470e01]/12 px-4 py-3 sm:gap-5 sm:px-5 sm:py-3.5"
        style={{ background: plate.tint }}
      >
        <div className="relative flex h-[142px] w-[148px] flex-shrink-0 items-center justify-center sm:h-[168px] sm:w-[174px] xl:h-[186px] xl:w-[192px]">
          <img
            src={plate.image}
            alt={plate.label}
            width={340}
            height={340}
            decoding="async"
            className="h-full w-full object-contain"
            style={{
              filter: 'drop-shadow(0 16px 22px rgba(48, 14, 4, 0.28))',
            }}
          />
        </div>
        <figcaption className="flex min-w-0 flex-1 flex-col items-start text-left">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="h-[2px] w-5 rounded-full bg-[#e85b23]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#8a4d2c]">
              Featured Cake
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-display text-xl font-bold leading-tight text-[#2f0c03] sm:text-2xl"
              style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
            >
              {plate.label}
            </span>
            {plate.seasonal && (
              <span className="inline-flex items-center rounded-full border border-[#e85b23]/30 bg-[#e85b23]/12 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#b43d10]">
                Seasonal
              </span>
            )}
          </div>
          {plate.meta && (
            <div className="mt-2 font-mono text-xs font-semibold tabular-nums tracking-[0.02em] text-[#7a3112]">
              {plate.meta}
            </div>
          )}
        </figcaption>
      </figure>
    );
  }

  if (layout === 'top-split-hero') {
    const plate = plates[0];
    if (!plate) return null;
    return (
      <figure
        className="relative flex items-center gap-4 overflow-hidden rounded-[14px] border border-[#470e01]/12 px-4 py-2.5 sm:gap-5"
        style={{ background: plate.tint }}
      >
        <div className="relative flex h-[112px] w-[116px] flex-shrink-0 items-center justify-center sm:h-[124px] sm:w-[130px] xl:h-[136px] xl:w-[142px]">
          <img
            src={plate.image}
            alt={plate.label}
            width={280}
            height={280}
            decoding="async"
            className="h-full w-full object-contain"
            style={{
              filter: 'drop-shadow(0 14px 18px rgba(64, 12, 24, 0.28))',
            }}
          />
        </div>
        <figcaption className="flex min-w-0 flex-1 flex-col items-start text-left">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#8a3525]">
            Signature Feature
          </span>
          <span
            className="mt-0.5 font-display text-xl font-bold leading-tight text-[#2f0c03] sm:text-2xl"
            style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
          >
            {plate.label}
          </span>
          {plate.meta && (
            <span className="mt-1.5 font-mono text-[11.5px] font-semibold tabular-nums text-[#7a3112]">
              {plate.meta}
            </span>
          )}
        </figcaption>
      </figure>
    );
  }

  if (layout === 'top-triptych') {
    return (
      <div className="rounded-[14px] border border-[#470e01]/12 bg-[#f5ebd9]/80 px-3 pt-2 pb-2.5">
        {caption && (
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#7c492d]">
              {caption}
            </span>
            <span className="font-mono text-[9px] tracking-[0.12em] text-[#9b6c50]">
              Cake Flavour Profiles
            </span>
          </div>
        )}
        <div className="grid grid-cols-3 gap-2">
          {plates.map((plate) => (
            <figure
              key={plate.id}
              className="flex flex-col items-center rounded-[10px] px-1.5 py-2 text-center"
              style={{ background: plate.tint }}
            >
              <div className="flex h-[74px] w-full items-center justify-center sm:h-[86px] xl:h-[96px]">
                <img
                  src={plate.image}
                  alt={plate.label}
                  width={180}
                  height={180}
                  decoding="async"
                  className="h-full w-auto object-contain"
                  style={{
                    filter: 'drop-shadow(0 8px 12px rgba(56, 18, 6, 0.22))',
                  }}
                />
              </div>
              <figcaption className="mt-1 w-full truncate font-display text-[11px] font-bold text-[#330d03] sm:text-xs">
                {plate.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  // bottom-duo (Pastry right page: Red Velvet & Mango prominent feature)
  return (
    <div className="rounded-[16px] border border-[#470e01]/12 bg-[#f5ebd9]/75 p-3">
      {caption && (
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#7c492d]">
            {caption}
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.1em] text-[#9b6c50]">
            ₹80 Selections
          </span>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        {plates.map((plate) => (
          <figure
            key={plate.id}
            className="flex flex-col items-center rounded-[12px] border border-[#470e01]/10 px-2.5 pt-2.5 pb-2 text-center"
            style={{ background: plate.tint }}
          >
            <div className="flex h-[112px] w-full items-center justify-center sm:h-[132px] xl:h-[146px]">
              <img
                src={plate.image}
                alt={plate.label}
                width={260}
                height={260}
                decoding="async"
                className="h-full w-auto object-contain"
                style={{
                  filter: 'drop-shadow(0 12px 16px rgba(56, 18, 6, 0.24))',
                }}
              />
            </div>
            <figcaption className="mt-1.5 flex w-full items-center justify-between gap-1 border-t border-[#470e01]/10 pt-1.5">
              <div className="flex min-w-0 items-center gap-1">
                <span className="truncate font-display text-xs font-bold text-[#330d03] sm:text-[13px]">
                  {plate.label}
                </span>
                {plate.seasonal && (
                  <span className="rounded-full bg-[#e85b23]/12 px-1.5 py-[1px] text-[8px] font-semibold uppercase tracking-[0.06em] text-[#b43d10]">
                    Seasonal
                  </span>
                )}
              </div>
              {plate.meta && (
                <span className="font-mono text-xs font-bold tabular-nums text-[#a8380d]">
                  {plate.meta}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * Single warm-ivory editorial patisserie catalogue page (Pages 01–08).
 * All product names, weights, seasonal labels, and prices are real selectable HTML text.
 */
export function MenuPageContent({
  page,
  side,
  canTurnPrev = false,
  canTurnNext = false,
  onTurnPrev,
  onTurnNext,
}: MenuPageContentProps) {
  const isLeft = side === 'left';
  const isRight = side === 'right';
  const isTopFeature =
    page.featureLayout === 'top-duo' ||
    page.featureLayout === 'top-split-hero' ||
    page.featureLayout === 'top-triptych';

  const cornerRadiusClass = isLeft
    ? 'rounded-l-[10px] rounded-r-none'
    : isRight
      ? 'rounded-r-[10px] rounded-l-none'
      : 'rounded-[10px]';

  const paddingClass = isLeft
    ? 'pl-6 pr-8 sm:pl-9 sm:pr-11'
    : isRight
      ? 'pl-8 pr-6 sm:pl-11 sm:pr-9'
      : 'px-5 sm:px-7';

  return (
    <article
      aria-label={`Page ${page.pageLabel}: ${page.categoryTitle}`}
      className={`book-paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden py-5 text-[#2b0a02] sm:py-6 ${cornerRadiusClass} ${paddingClass}`}
    >
      {/* Fine paper texture & curved central spine shadow */}
      <div className="book-paper-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      {isLeft && (
        <div className="book-gutter-left pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      )}
      {isRight && (
        <div className="book-gutter-right pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      )}
      {side === 'single' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5"
          style={{
            background:
              'linear-gradient(90deg, rgba(42, 13, 4, 0.16) 0%, rgba(64, 24, 10, 0.05) 45%, transparent 100%)',
          }}
        />
      )}

      {/* Subtle hairline editorial print frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-3 border border-[#470e01]/10 ${
          isLeft
            ? 'left-3 right-0 rounded-l-[6px] border-r-0'
            : isRight
              ? 'left-0 right-3 rounded-r-[6px] border-l-0'
              : 'inset-x-3 rounded-[6px]'
        }`}
      />

      {/* Running Top Editorial Folio */}
      <header className="relative z-20 flex items-center justify-between gap-2 border-b border-[#470e01]/12 pb-2">
        <span className="flex-shrink-0 whitespace-nowrap font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#7a4b32] sm:text-[10px] sm:tracking-[0.22em]">
          {isRight ? VINI_MENU_META.coverTitle : VINI_MENU_META.brandName}
        </span>
        <span className="truncate font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#7a4b32]/85 sm:text-[10px] sm:tracking-[0.18em]">
          {page.chapterLabel} · {page.kind === 'brand-showcase' ? 'Signature Collection' : page.categoryTitle}
        </span>
      </header>

      {/* Main Page Body */}
      <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-between py-3 sm:py-3.5">
        {page.kind === 'brand-showcase' ? (
          /* ================================================================
             PAGE 08 — Full-Page Editorial Brand & Signature Flavour Showcase
             ================================================================ */
          <div className="flex flex-1 flex-col justify-between gap-3 py-1">
            {/* Upper Brand Crest Plate */}
            <div className="flex flex-col items-center rounded-[16px] border border-[#470e01]/12 bg-gradient-to-b from-[#f5ead6]/90 to-[#faf2e3]/65 px-5 py-5 text-center sm:py-6">
              <img
                src={VINI_MENU_META.logoSrc}
                alt={VINI_MENU_META.logoAlt}
                width={294}
                height={288}
                decoding="async"
                className="h-28 w-28 object-contain sm:h-32 sm:w-32 xl:h-36 xl:w-36"
                style={{
                  filter: 'drop-shadow(0 12px 20px rgba(71, 14, 1, 0.2))',
                }}
              />
              <div className="my-3 flex items-center gap-3" aria-hidden="true">
                <span className="h-[1px] w-12 bg-[#470e01]/24" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#e85b23]" />
                <span className="h-[1px] w-12 bg-[#470e01]/24" />
              </div>
              <p
                className="font-display text-lg font-bold tracking-[-0.01em] text-[#350e04] sm:text-xl"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
              >
                {VINI_MENU_META.tagline}
              </p>
            </div>

            {/* Lower Full-Width Signature Flavour Gallery Showcase */}
            {page.visualPlates && page.visualPlates.length > 0 && (
              <div className="flex flex-1 flex-col justify-between rounded-[16px] border border-[#470e01]/12 bg-[#f4e8d3]/75 px-4 py-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a4528]">
                    Signature Flavour Gallery
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-[#9b6c50]">
                    {VINI_MENU_META.brandName}
                  </span>
                </div>

                <div className="grid flex-1 grid-cols-3 gap-2.5 sm:grid-cols-3">
                  {page.visualPlates.slice(0, 3).map((plate) => (
                    <figure
                      key={plate.id}
                      className="flex flex-col items-center justify-center rounded-[11px] border border-[#470e01]/10 px-2 py-2 text-center"
                      style={{ background: plate.tint }}
                    >
                      <div className="flex h-[82px] w-full items-center justify-center sm:h-[94px] xl:h-[106px]">
                        <img
                          src={plate.image}
                          alt={plate.label}
                          width={200}
                          height={200}
                          decoding="async"
                          className="h-full w-auto object-contain"
                          style={{
                            filter: 'drop-shadow(0 9px 12px rgba(56, 18, 6, 0.24))',
                          }}
                        />
                      </div>
                      <figcaption className="mt-1 font-display text-[11.5px] font-bold text-[#330d03]">
                        {plate.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {page.visualPlates.slice(3, 5).map((plate) => (
                    <figure
                      key={plate.id}
                      className="flex items-center gap-3 rounded-[11px] border border-[#470e01]/10 px-3 py-2"
                      style={{ background: plate.tint }}
                    >
                      <img
                        src={plate.image}
                        alt={plate.label}
                        width={120}
                        height={120}
                        decoding="async"
                        className="h-14 w-14 flex-shrink-0 object-contain sm:h-16 sm:w-16"
                        style={{
                          filter: 'drop-shadow(0 8px 10px rgba(56, 18, 6, 0.22))',
                        }}
                      />
                      <figcaption className="min-w-0 font-display text-xs font-bold text-[#330d03] sm:text-sm">
                        {plate.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : page.kind === 'special' ? (
          /* ================================================================
             PAGE 07 — Chapter 04 Special Cake Editorial Monograph Cards
             ================================================================ */
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="h-[2px] w-6 rounded-full bg-[#e85b23]" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b43d10]">
                  {page.chapterLabel}
                </span>
              </div>
              <h2
                className="font-display text-3xl font-bold leading-none tracking-[-0.02em] text-[#330d03] sm:text-[34px]"
                style={{ fontVariationSettings: '"opsz" 120, "SOFT" 40' }}
              >
                {page.categoryTitle}
              </h2>
            </div>

            <ul className="my-auto flex flex-1 flex-col justify-center gap-3.5 py-2" aria-label={page.categoryTitle}>
              {page.items.map((item, idx) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 rounded-[15px] border border-[#470e01]/14 bg-[#f5ebd8]/80 p-3.5 sm:p-4"
                >
                  {/* Tasteful labelled photographic placeholder frame (never pretends a random photo is a Doll/Photo cake) */}
                  <div
                    aria-hidden="true"
                    className="relative flex h-[92px] w-[96px] flex-shrink-0 flex-col items-center justify-center rounded-[11px] border border-dashed border-[#470e01]/24 bg-[#faf3e6]/90 px-2 text-center sm:h-[104px] sm:w-[112px]"
                  >
                    <span className="font-display text-2xl font-bold text-[#c47a4c]/65">
                      0{idx + 1}
                    </span>
                    <span className="mt-1 font-mono text-[8.5px] font-medium uppercase leading-tight tracking-[0.12em] text-[#8a5d42]">
                      Photo Pending
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="font-display text-xl font-bold leading-tight tracking-[-0.01em] text-[#2b0a02] sm:text-2xl"
                        style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
                      >
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-[1px] flex-1 bg-[#470e01]/16" aria-hidden="true" />
                      <span className="font-mono text-xl font-bold tabular-nums text-[#a8380d] sm:text-2xl">
                        {item.singlePrice !== undefined ? formatINR(item.singlePrice) : ''}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          /* ================================================================
             PAGES 01–06 — Editorial Magazine Category Pages (Photo + List Rhythm)
             ================================================================ */
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
            {/* Chapter Title Block */}
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="h-[2px] w-6 rounded-full bg-[#e85b23]" aria-hidden="true" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a573b]">
                    {page.isContinuation ? `${page.chapterLabel} · Continued` : page.chapterLabel}
                  </span>
                </div>
                <h2
                  className="font-display text-2xl font-bold leading-none tracking-[-0.02em] text-[#330d03] sm:text-[28px]"
                  style={{ fontVariationSettings: '"opsz" 120, "SOFT" 40' }}
                >
                  {page.categoryTitle}
                </h2>
              </div>

              {/* Quiet right-aligned price unit legend (no heavy spreadsheet bar!) */}
              {!isTopFeature && (
                <div className="flex-shrink-0 pb-0.5">
                  {page.pricingMode === 'weight-pair' ? (
                    <div className="grid grid-cols-2 gap-3 text-right sm:gap-4">
                      <span className="min-w-[46px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a4b32] sm:min-w-[54px]">
                        500 gm
                      </span>
                      <span className="min-w-[54px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a8380d] sm:min-w-[60px]">
                        1 Kg
                      </span>
                    </div>
                  ) : (
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a8380d]">
                      Price
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* TOP-FEATURE LAYOUT: Photo Plate First, Editorial Menu List Below */}
            {isTopFeature && page.visualPlates && page.featureLayout && (
              <EditorialVisualFeature
                layout={page.featureLayout}
                plates={page.visualPlates}
                caption={page.featureCaption}
              />
            )}

            {/* Editorial Menu List with Clean Price Legend */}
            <div className="flex flex-col">
              {isTopFeature && (
                <div className="mb-1 flex items-center justify-end border-b border-[#470e01]/12 pb-1">
                  {page.pricingMode === 'weight-pair' ? (
                    <div className="grid grid-cols-2 gap-3 text-right sm:gap-4">
                      <span className="min-w-[46px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a4b32] sm:min-w-[54px]">
                        500 gm
                      </span>
                      <span className="min-w-[54px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a8380d] sm:min-w-[60px]">
                        1 Kg
                      </span>
                    </div>
                  ) : (
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a8380d]">
                      Price
                    </span>
                  )}
                </div>
              )}

              <ul aria-label={page.categoryTitle}>
                {page.items.map((product) => (
                  <EditorialMenuItem
                    key={product.id}
                    product={product}
                    pricingMode={page.pricingMode ?? 'weight-pair'}
                    compact={page.items.length >= 6}
                  />
                ))}
              </ul>
            </div>

            {/* BOTTOM-FEATURE LAYOUT: Editorial List First, Prominent Feature Photo Plate Below */}
            {!isTopFeature && page.visualPlates && page.featureLayout && (
              <div className="mt-auto">
                <EditorialVisualFeature
                  layout={page.featureLayout}
                  plates={page.visualPlates}
                  caption={page.featureCaption}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Folio Footer + Subtle Clickable Corner Turn Affordance */}
      <footer
        className={`relative z-20 flex items-center border-t border-[#470e01]/10 pt-2 ${
          isRight ? 'flex-row-reverse justify-between' : 'justify-between'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold tabular-nums tracking-[0.1em] text-[#5e311a]">
            {page.pageLabel}
          </span>
          {isLeft && canTurnPrev && onTurnPrev && (
            <button
              type="button"
              onClick={onTurnPrev}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a4d2c] transition-colors hover:bg-[#470e01]/8 hover:text-[#2b0a02]"
            >
              <CaretLeft size={11} weight="bold" aria-hidden="true" />
              <span>Prev</span>
            </button>
          )}
          {isRight && canTurnNext && onTurnNext && (
            <button
              type="button"
              onClick={onTurnNext}
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#8a4d2c] transition-colors hover:bg-[#470e01]/8 hover:text-[#2b0a02]"
            >
              <span>Turn</span>
              <CaretRight size={11} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>

        <span className="font-mono text-[10px] tracking-[0.14em] text-[#8a573b]/75">
          {VINI_MENU_META.tagline}
        </span>
      </footer>
    </article>
  );
}
