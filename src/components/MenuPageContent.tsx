import { BookOpen } from '@phosphor-icons/react';
import {
  formatINR,
  VINI_MENU_META,
  type BookPageSpec,
  type MenuProduct,
} from '../data/menuData';

interface MenuPageContentProps {
  page: BookPageSpec;
  side: 'left' | 'right' | 'single';
  onCloseBook?: () => void;
}

function ProductRow({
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
      className={`group flex items-center justify-between gap-2.5 border-b border-[#470e01]/10 last:border-b-0 ${
        compact ? 'py-1.5 sm:py-[7px]' : 'py-2.5 sm:py-2.5'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2">
        {product.thumb ? (
          <span className="relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#470e01]/12 bg-[#f3e8d5] p-0.5 shadow-xs sm:h-8 sm:w-8">
            <img
              src={product.thumb}
              alt={product.name}
              width={32}
              height={32}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center sm:h-8 sm:w-8"
          >
            <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#c77442]/65" />
          </span>
        )}

        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-[13.5px] font-semibold leading-snug text-[#2f0c03] sm:text-[14.5px]">
            {product.name}
          </span>
          {product.seasonal && (
            <span className="inline-flex flex-shrink-0 items-center rounded-full border border-[#e85b23]/28 bg-[#e85b23]/10 px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#b43d10]">
              Seasonal
            </span>
          )}
        </div>
      </div>

      {pricingMode === 'weight-pair' ? (
        <div className="grid flex-shrink-0 grid-cols-2 gap-3 text-right sm:gap-5">
          <span className="min-w-[50px] font-mono text-[13.5px] font-semibold tabular-nums text-[#3f1407] sm:min-w-[58px] sm:text-sm">
            {product.price500g !== undefined ? formatINR(product.price500g) : ''}
          </span>
          <span className="min-w-[58px] font-mono text-[13.5px] font-bold tabular-nums text-[#9e340c] sm:min-w-[64px] sm:text-sm">
            {product.price1kg !== undefined ? formatINR(product.price1kg) : ''}
          </span>
        </div>
      ) : (
        <span className="flex-shrink-0 font-mono text-sm font-bold tabular-nums text-[#9e340c] sm:text-[15px]">
          {product.singlePrice !== undefined ? formatINR(product.singlePrice) : ''}
        </span>
      )}
    </li>
  );
}

/**
 * Single warm-ivory editorial catalogue page.
 * Renders real, selectable, semantic HTML text for all product names, weights, and prices.
 */
export function MenuPageContent({ page, side, onCloseBook }: MenuPageContentProps) {
  const isLeft = side === 'left';
  const isRight = side === 'right';

  const cornerRadiusClass = isLeft
    ? 'rounded-l-[10px] rounded-r-none'
    : isRight
      ? 'rounded-r-[10px] rounded-l-none'
      : 'rounded-[10px]';

  const paddingClass = isLeft
    ? 'pl-7 pr-8 sm:pl-9 sm:pr-10'
    : isRight
      ? 'pl-8 pr-7 sm:pl-10 sm:pr-9'
      : 'px-5 sm:px-8';

  return (
    <article
      aria-label={`Page ${page.pageLabel}: ${page.categoryTitle}`}
      className={`book-paper-surface relative flex h-full w-full flex-col justify-between overflow-hidden py-5 text-[#2f0c03] sm:py-7 ${cornerRadiusClass} ${paddingClass}`}
    >
      {/* Fine paper texture & subtle curved spine shadow */}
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

      {/* Subtle hairline editorial inner border */}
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

      {/* Running Top Folio Header */}
      <header className="relative z-20 flex items-center justify-between border-b border-[#470e01]/12 pb-2.5">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#7a4b32]">
          {isRight ? VINI_MENU_META.coverTitle : VINI_MENU_META.brandName}
        </span>
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#7a4b32]/85">
          {page.kind === 'colophon' ? 'Edition' : page.categoryTitle}
        </span>
      </header>

      {/* Main Page Body */}
      <div className="relative z-20 flex min-h-0 flex-1 flex-col justify-between py-3.5 sm:py-4">
        {page.kind === 'colophon' ? (
          /* Page 08 — Closing Colophon (strictly supplied logo + supplied tagline only) */
          <div className="my-auto flex flex-col items-center justify-center px-3 text-center">
            <img
              src={VINI_MENU_META.logoSrc}
              alt={VINI_MENU_META.logoAlt}
              width={298}
              height={292}
              loading="lazy"
              decoding="async"
              className="mb-5 h-32 w-32 object-contain sm:h-36 sm:w-36"
              style={{
                filter: 'drop-shadow(0 10px 18px rgba(71, 14, 1, 0.16))',
              }}
            />

            <div className="my-3 flex items-center gap-3" aria-hidden="true">
              <span className="h-[1px] w-12 bg-[#470e01]/22" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#e85b23]" />
              <span className="h-[1px] w-12 bg-[#470e01]/22" />
            </div>

            <p className="font-display text-lg font-bold tracking-[-0.01em] text-[#3a1105] sm:text-xl">
              {VINI_MENU_META.tagline}
            </p>

            {onCloseBook && (
              <button
                type="button"
                onClick={onCloseBook}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#470e01]/22 bg-[#3a1105] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#faf3e6] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95"
              >
                <BookOpen size={15} weight="bold" aria-hidden="true" />
                <span>Close the Book</span>
              </button>
            )}
          </div>
        ) : page.kind === 'special' ? (
          /* Page 07 — Featured Special Cake Page (3 items, single listed price only) */
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="h-[2px] w-6 rounded-full bg-[#e85b23]" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b43d10]">
                  Bespoke Selection
                </span>
              </div>
              <h2
                className="font-display text-2xl font-bold tracking-[-0.02em] text-[#3a1105] sm:text-3xl"
                style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
              >
                {page.categoryTitle}
              </h2>
            </div>

            <ul className="my-auto flex flex-col gap-3.5 py-4" aria-label={page.categoryTitle}>
              {page.items.map((item, idx) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#470e01]/14 bg-[#f5ebd8]/75 px-4 py-4 sm:px-5 sm:py-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-medium text-[#8a573b]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-lg font-bold tracking-[-0.01em] text-[#2f0c03] sm:text-xl">
                      {item.name}
                    </span>
                  </div>

                  <span className="font-mono text-lg font-bold tabular-nums text-[#9e340c] sm:text-xl">
                    {item.singlePrice !== undefined ? formatINR(item.singlePrice) : ''}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-center gap-2 pt-2 opacity-60" aria-hidden="true">
              <span className="h-[1px] w-14 bg-[#470e01]/25" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#e85b23]/80" />
              <span className="h-[1px] w-14 bg-[#470e01]/25" />
            </div>
          </div>
        ) : (
          /* Pages 01–06 — Regular Counter Cake, Premium Cakes, and Pastry */
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
            <div>
              {/* Category Heading */}
              <div className="mb-3 flex items-end justify-between gap-2">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-[2px] w-6 rounded-full bg-[#e85b23]" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a573b]">
                      {page.isContinuation ? 'Continued' : 'Menu Category'}
                    </span>
                  </div>
                  <h2
                    className="font-display text-xl font-bold leading-tight tracking-[-0.02em] text-[#3a1105] sm:text-2xl"
                    style={{ fontVariationSettings: '"opsz" 96, "SOFT" 40' }}
                  >
                    {page.categoryTitle}
                  </h2>
                </div>
              </div>

              {/* Column Headers */}
              <div className="flex items-center justify-between border-y border-[#470e01]/16 bg-[#f2e6d0]/60 px-1 py-1.5">
                <span className="pl-10 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d3e25]">
                  {page.categoryId === 'pastry' ? 'Pastry' : 'Flavour'}
                </span>
                {page.pricingMode === 'weight-pair' ? (
                  <div className="grid grid-cols-2 gap-3 text-right sm:gap-5">
                    <span className="min-w-[54px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6d3e25] sm:min-w-[60px]">
                      500 gm
                    </span>
                    <span className="min-w-[60px] font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9e340c] sm:min-w-[66px]">
                      1 Kg
                    </span>
                  </div>
                ) : (
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9e340c]">
                    Price
                  </span>
                )}
              </div>

              {/* Semantic Product List */}
              <ul aria-label={page.categoryTitle} className="mt-0.5">
                {page.items.map((product) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                    pricingMode={page.pricingMode ?? 'weight-pair'}
                    compact={page.items.length >= 6}
                  />
                ))}
              </ul>
            </div>

            {/* Subtle Genuine Studio Cake Plate(s) — ONLY where exact matching photography exists */}
            {page.featuredPlates && page.featuredPlates.length > 0 ? (
              <div
                className={`mt-auto grid gap-2.5 pt-1 ${
                  page.featuredPlates.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {page.featuredPlates.map((plate) => (
                  <figure
                    key={plate.productId}
                    className={`flex items-center rounded-xl border border-[#470e01]/10 bg-[#f4e9d5]/70 px-3 py-2 ${
                      page.featuredPlates && page.featuredPlates.length > 1
                        ? 'flex-col gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left'
                        : 'gap-3 text-left'
                    }`}
                  >
                    <img
                      src={plate.image}
                      alt={plate.name}
                      width={56}
                      height={56}
                      decoding="async"
                      className="h-12 w-12 flex-shrink-0 object-contain sm:h-13 sm:w-13"
                      style={{
                        filter: 'drop-shadow(0 6px 10px rgba(58, 17, 5, 0.22))',
                      }}
                    />
                    <figcaption className="min-w-0">
                      <div className="font-display text-sm font-bold leading-tight text-[#3a1105]">
                        {plate.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] font-medium tabular-nums text-[#8a573b]">
                        {plate.priceNote}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              /* Clean editorial breathing motif for Pastry pages (no mismatched whole-cake photos) */
              <div className="mt-auto flex items-center justify-center gap-2.5 pt-3 opacity-55" aria-hidden="true">
                <span className="h-[1px] w-12 bg-[#470e01]/24" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#e85b23]/75" />
                <span className="h-[1px] w-12 bg-[#470e01]/24" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Page Number Folio */}
      <footer
        className={`relative z-20 flex items-center border-t border-[#470e01]/10 pt-2 ${
          isLeft ? 'justify-between' : isRight ? 'justify-between flex-row-reverse' : 'justify-between'
        }`}
      >
        <span className="font-mono text-xs font-semibold tabular-nums tracking-[0.1em] text-[#5e311a]">
          {page.pageLabel}
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#8a573b]/75">
          {VINI_MENU_META.tagline}
        </span>
      </footer>
    </article>
  );
}
