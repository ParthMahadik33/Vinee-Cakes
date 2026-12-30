import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import type { FlavourItem } from '../data/flavours';

interface FlavourSelectorProps {
  flavours: readonly FlavourItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onWarmAsset?: (index: number) => void;
  reducedMotion: boolean;
  selectorContainerRef: React.RefObject<HTMLElement | null>;
  activeButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function FlavourSelector({
  flavours,
  activeIndex,
  onSelect,
  onWarmAsset,
  reducedMotion,
  selectorContainerRef,
  activeButtonRef,
}: FlavourSelectorProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prevIndicatorIndexRef = useRef<number>(activeIndex);
  const prevScrollIndexRef = useRef<number | null>(null);

  const updateIndicator = useCallback(
    (animate: boolean) => {
      const track = trackRef.current;
      const indicator = indicatorRef.current;
      const activeItem = itemRefs.current[activeIndex];
      if (!track || !indicator || !activeItem) return;

      const targetX = activeItem.offsetLeft;
      const targetScaleX = activeItem.offsetWidth / 100;

      if (!animate || reducedMotion) {
        gsap.set(indicator, {
          x: targetX,
          scaleX: targetScaleX,
          opacity: 1,
        });
      } else {
        gsap.to(indicator, {
          x: targetX,
          scaleX: targetScaleX,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    },
    [activeIndex, reducedMotion]
  );

  useLayoutEffect(() => {
    const shouldAnimate = prevIndicatorIndexRef.current !== activeIndex;
    prevIndicatorIndexRef.current = activeIndex;
    updateIndicator(shouldAnimate);
  }, [activeIndex, updateIndicator]);

  const centerActiveChip = useCallback(
    (instant: boolean) => {
      const scroller = scrollContainerRef.current;
      const item = itemRefs.current[activeIndex];
      if (!scroller || !item) return;
      if (scroller.scrollWidth <= scroller.clientWidth) return;

      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const rawTarget = item.offsetLeft - (scroller.clientWidth - item.offsetWidth) / 2;
      const targetLeft = Math.min(maxScroll, Math.max(0, rawTarget));

      if (instant || reducedMotion) {
        scroller.scrollLeft = targetLeft;
      } else {
        scroller.scrollTo({
          left: targetLeft,
          behavior: 'smooth',
        });
      }
    },
    [activeIndex, reducedMotion]
  );

  useEffect(() => {
    const handleResize = () => {
      updateIndicator(false);
      centerActiveChip(true);
    };
    window.addEventListener('resize', handleResize);

    const track = trackRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (track && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateIndicator(false));
      resizeObserver.observe(track);
    }

    const rafId = window.requestAnimationFrame(() => {
      updateIndicator(false);
      centerActiveChip(true);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        updateIndicator(false);
        centerActiveChip(true);
      });
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
    };
  }, [updateIndicator, centerActiveChip]);

  // Keep active flavour centered on horizontally scrollable mobile/tablet viewports
  useLayoutEffect(() => {
    const isInitialMount = prevScrollIndexRef.current === null;
    prevScrollIndexRef.current = activeIndex;
    centerActiveChip(isInitialMount);
  }, [activeIndex, centerActiveChip]);

  return (
    <section
      ref={selectorContainerRef}
      id="flavour-selector"
      aria-label="Cake flavour selector"
      data-flavour-selector="true"
      className="relative z-40 mx-auto w-full min-w-0 max-w-[1540px] px-4 sm:px-8 lg:px-14 pb-4 pt-1 sm:pb-6"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-full justify-center">
        <div
          ref={scrollContainerRef}
          className="no-scrollbar relative max-w-full overflow-x-auto xl:overflow-visible rounded-full border p-1.5 backdrop-blur-md"
          style={{
            backgroundColor: 'var(--theme-selector-track)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <div
            ref={trackRef}
            role="tablist"
            aria-label="Select a Vinee Cakes flavour"
            className="relative flex w-max items-center gap-1"
          >
            {/* GPU-accelerated sliding accent indicator */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-[100px] origin-left rounded-full opacity-0 will-change-transform"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            />

            {flavours.map((flavour, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={flavour.id}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className="group flex-shrink-0"
                >
                  <button
                    ref={(node) => {
                      buttonRefs.current[index] = node;
                      if (isActive && activeButtonRef) {
                        (
                          activeButtonRef as React.MutableRefObject<HTMLButtonElement | null>
                        ).current = node;
                      }
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="hero-cake-panel"
                    onClick={() => onSelect(index)}
                    onMouseEnter={() => onWarmAsset?.(index)}
                    onFocus={() => onWarmAsset?.(index)}
                    className="selector-item-btn relative flex min-h-[38px] items-center gap-2 whitespace-nowrap rounded-full py-1.5 pr-3.5 pl-2 sm:py-2 sm:pr-4 sm:pl-2.5"
                    style={{
                      color: isActive
                        ? 'var(--theme-selector-active-text)'
                        : 'var(--theme-text)',
                    }}
                  >
                    {/* Smooth opacity-based active pill */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ backgroundColor: 'var(--theme-selector-active-bg)' }}
                    />

                    {/* Lightweight 96px WebP miniature cake thumbnail (~4 KB) */}
                    <span
                      className="relative z-10 flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full p-0.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      style={{
                        backgroundColor: isActive
                          ? flavour.theme.blockShape
                          : 'rgba(255,255,255,0.12)',
                      }}
                      aria-hidden="true"
                    >
                      <img
                        src={flavour.thumb}
                        alt=""
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </span>

                    <span
                      className={`relative z-10 button-sm transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
                      }`}
                    >
                      {flavour.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
