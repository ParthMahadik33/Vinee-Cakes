import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, BookOpenText } from '@phosphor-icons/react';
import {
  DEFAULT_FLAVOUR_INDEX,
  FLAVOURS,
  getFlavourIndexBySlug,
  getWrappedIndex,
  themeToCssVars,
} from '../data/flavours';
import { VineeWordmark } from './VineeWordmark';
import { FlavourDecorations } from './FlavourDecorations';
import { CakeStage } from './CakeStage';
import { FlavourSelector } from './FlavourSelector';
import { CinematicLightLayer } from './CinematicLightLayer';

gsap.registerPlugin(ScrollTrigger);

interface PendingTransition {
  index: number;
  direction: 1 | -1;
}

interface HeroShowcaseProps {
  initialFlavourIndex?: number;
  onFlavourChange?: (index: number) => void;
  onOpenMenu?: () => void;
}

export function HeroShowcase({
  initialFlavourIndex,
  onFlavourChange,
  onOpenMenu,
}: HeroShowcaseProps = {}) {
  const initialIndex =
    initialFlavourIndex !== undefined
      ? getWrappedIndex(initialFlavourIndex)
      : typeof window !== 'undefined'
        ? getFlavourIndexBySlug(new URLSearchParams(window.location.search).get('flavour'))
        : DEFAULT_FLAVOUR_INDEX;

  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [transitionId, setTransitionId] = useState<number>(0);
  const [isHeroVisible, setIsHeroVisible] = useState<boolean>(true);
  const [isTabActive, setIsTabActive] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return !document.hidden;
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyGroupRef = useRef<HTMLDivElement>(null);
  const incomingCakeRef = useRef<HTMLDivElement>(null);
  const outgoingCakeRef = useRef<HTMLDivElement>(null);
  const parallaxStageRef = useRef<HTMLDivElement>(null);
  const tiltContainerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const backDecorWrapperRef = useRef<HTMLDivElement>(null);
  const frontDecorWrapperRef = useRef<HTMLDivElement>(null);
  const selectorContainerRef = useRef<HTMLElement>(null);
  const activeSelectorBtnRef = useRef<HTMLButtonElement>(null);

  const activeIndexRef = useRef<number>(initialIndex);
  const directionRef = useRef<1 | -1>(1);
  const isTransitioningRef = useRef<boolean>(false);
  const pendingRef = useRef<PendingTransition | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);
  const warmedImagesRef = useRef<Set<string>>(new Set([FLAVOURS[initialIndex].image]));

  const activeFlavour = FLAVOURS[activeIndex];
  const outgoingFlavour = outgoingIndex !== null ? FLAVOURS[outgoingIndex] : null;
  const prevIndex = getWrappedIndex(activeIndex - 1);
  const nextIndex = getWrappedIndex(activeIndex + 1);
  const prevFlavour = FLAVOURS[prevIndex];
  const nextFlavour = FLAVOURS[nextIndex];

  // On-demand single-asset preloader (initial load fetches only Red Velvet full-res + tiny thumbs)
  const warmCakeAsset = useCallback((index: number) => {
    const flavour = FLAVOURS[getWrappedIndex(index)];
    if (!flavour || warmedImagesRef.current.has(flavour.image)) return;
    warmedImagesRef.current.add(flavour.image);
    const img = new Image();
    img.src = flavour.image;
  }, []);

  // Listen for OS prefers-reduced-motion preference changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause decorative motion when hero leaves viewport OR browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsTabActive(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    const el = scrollTrackRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsHeroVisible(entry.isIntersecting);
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
    };
  }, []);

  const motionActive = isHeroVisible && isTabActive && !reducedMotion;

  // Opening entrance choreography directly on Red Velvet (01 / 07) + selective scroll parallax
  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    const trackEl = scrollTrackRef.current;
    if (!heroEl || !trackEl) return;

    const initialVars = themeToCssVars(FLAVOURS[initialIndex].theme);
    gsap.set([heroEl, document.documentElement], initialVars);

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Keep initial Red Velvet hero immediately visible & readable on first paint with a subtle settle
      const titleLines = headingRef.current?.querySelectorAll('[data-display-line]');
      if (titleLines && titleLines.length > 0) {
        gsap.fromTo(
          titleLines,
          { y: 14 },
          {
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      if (incomingCakeRef.current) {
        gsap.fromTo(
          incomingCakeRef.current,
          { scale: 0.97, y: 10 },
          {
            scale: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      const copyEls = copyGroupRef.current?.querySelectorAll('[data-hero-copy]');
      if (copyEls && copyEls.length > 0) {
        gsap.fromTo(
          copyEls,
          { y: 10 },
          {
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      // Selective ScrollTrigger parallax on desktop (essential text & controls remain stationary)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const triggerConfig: ScrollTrigger.Vars = {
          trigger: trackEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        };

        // Background diffused studio spotlight: slow independent depth drift
        if (spotlightRef.current) {
          gsap.to(spotlightRef.current, {
            y: -18,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        // Distant back-plane crumbs: slow drift
        if (backDecorWrapperRef.current) {
          gsap.to(backDecorWrapperRef.current, {
            y: -26,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        // Midground cake visual + shadow: restrained moderate lift
        if (parallaxStageRef.current) {
          gsap.to(parallaxStageRef.current, {
            y: -32,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        // Foreground crumbs: slightly faster independent speed
        if (frontDecorWrapperRef.current) {
          gsap.to(frontDecorWrapperRef.current, {
            y: -68,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }
      });

      // Mobile: lightweight subtle scroll lift on cake only (text stays still)
      mm.add('(max-width: 1023px)', () => {
        if (parallaxStageRef.current) {
          gsap.to(parallaxStageRef.current, {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: trackEl,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          });
        }
      });
    }, trackEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Ultra-restrained desktop studio pointer depth (no wobble, never crosses left text gutter)
  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const heroEl = heroRef.current;
    const tiltEl = tiltContainerRef.current;
    const backEl = backDecorWrapperRef.current;
    const frontEl = frontDecorWrapperRef.current;
    if (!heroEl || !tiltEl || !backEl || !frontEl) return;

    const tiltRotY = gsap.quickTo(tiltEl, 'rotationY', { duration: 1.0, ease: 'power3.out' });
    const tiltRotX = gsap.quickTo(tiltEl, 'rotationX', { duration: 1.0, ease: 'power3.out' });
    const backX = gsap.quickTo(backEl, 'x', { duration: 1.15, ease: 'power3.out' });
    const frontX = gsap.quickTo(frontEl, 'x', { duration: 0.9, ease: 'power3.out' });

    const handlePointerMove = (event: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tiltRotY(nx * 2.2);
      tiltRotX(ny * -1.6);
      backX(nx * 5);
      frontX(nx * 12);
    };

    const handlePointerLeave = () => {
      tiltRotY(0);
      tiltRotX(0);
      backX(0);
      frontX(0);
    };

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  const startTransition = useCallback(
    (targetIndex: number, direction: 1 | -1) => {
      const normalized = getWrappedIndex(targetIndex);
      if (normalized === activeIndexRef.current && !isTransitioningRef.current) {
        return;
      }

      if (isTransitioningRef.current) {
        if (normalized !== activeIndexRef.current) {
          pendingRef.current = { index: normalized, direction };
        }
        return;
      }

      warmCakeAsset(normalized);
      isTransitioningRef.current = true;
      const prevIdx = activeIndexRef.current;
      activeIndexRef.current = normalized;
      directionRef.current = direction;

      setOutgoingIndex(prevIdx);
      setActiveIndex(normalized);
      setTransitionId((v) => v + 1);
    },
    [warmCakeAsset]
  );

  const handlePrev = useCallback(() => {
    startTransition(activeIndexRef.current - 1, -1);
  }, [startTransition]);

  const handleNext = useCallback(() => {
    startTransition(activeIndexRef.current + 1, 1);
  }, [startTransition]);

  const handleDirectSelect = useCallback(
    (index: number) => {
      if (index === activeIndexRef.current && !isTransitioningRef.current) return;
      const dir: 1 | -1 = index > activeIndexRef.current ? 1 : -1;
      startTransition(index, dir);
    },
    [startTransition]
  );

  // Coordinated ~840 ms GSAP full-hero transformation across all 7 flavours
  useLayoutEffect(() => {
    if (transitionId === 0) return;

    const heroEl = heroRef.current;
    if (!heroEl) return;

    timelineRef.current?.kill();

    const targetFlavour = FLAVOURS[activeIndex];
    const targetVars = themeToCssVars(targetFlavour.theme);
    const dir = directionRef.current;
    const outCakeEl = outgoingCakeRef.current;
    const inCakeEl = incomingCakeRef.current;
    const titleLines = headingRef.current?.querySelectorAll('[data-display-line]');
    const copyEls = copyGroupRef.current?.querySelectorAll('[data-hero-copy]');

    const tl = gsap.timeline({
      onComplete: () => {
        setOutgoingIndex(null);
        isTransitioningRef.current = false;

        const queued = pendingRef.current;
        if (queued && queued.index !== activeIndexRef.current) {
          pendingRef.current = null;
          startTransition(queued.index, queued.direction);
        } else {
          pendingRef.current = null;
        }
      },
    });

    timelineRef.current = tl;

    if (reducedMotion) {
      tl.to(
        [heroEl, document.documentElement],
        { ...targetVars, duration: 0.24, ease: 'power2.out' },
        0
      );
      if (outCakeEl) {
        tl.fromTo(outCakeEl, { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0);
      }
      if (inCakeEl) {
        tl.fromTo(inCakeEl, { opacity: 0 }, { opacity: 1, duration: 0.24 }, 0.04);
      }
      if (titleLines && titleLines.length > 0) {
        tl.fromTo(titleLines, { opacity: 0 }, { opacity: 1, duration: 0.24 }, 0.04);
      }
      if (copyEls && copyEls.length > 0) {
        tl.fromTo(copyEls, { opacity: 0 }, { opacity: 1, duration: 0.22 }, 0.04);
      }
      return () => {
        tl.kill();
      };
    }

    // 1. Background tones, diffused elliptical spotlight, rim lighting, and ink morph smoothly
    tl.to(
      [heroEl, document.documentElement],
      {
        ...targetVars,
        duration: 0.84,
        ease: 'power2.inOut',
      },
      0
    );

    if (spotlightRef.current) {
      tl.fromTo(
        spotlightRef.current,
        { opacity: 0.72, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.84, ease: 'power2.out' },
        0
      );
    }

    // 2. Outgoing cake glides smoothly out inside the right product zone
    if (outCakeEl) {
      tl.fromTo(
        outCakeEl,
        { x: 0, scale: 1, opacity: 1 },
        {
          x: -dir * 72,
          scale: 0.92,
          opacity: 0,
          duration: 0.56,
          ease: 'power3.inOut',
        },
        0
      );
    }

    // 3. Incoming cake enters gracefully from the opposite side
    if (inCakeEl) {
      tl.fromTo(
        inCakeEl,
        { x: dir * 88, scale: 0.92, opacity: 0 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.84,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.1
      );
    }

    // 4. Oversized editorial flavour heading reveals directionally inside the protected left zone
    if (titleLines && titleLines.length > 0) {
      tl.fromTo(
        titleLines,
        { x: dir * 32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.08
      );
    }

    // 5. Supporting copy & CTA stagger smoothly in
    if (copyEls && copyEls.length > 0) {
      tl.fromTo(
        copyEls,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.14
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeIndex, reducedMotion, startTransition, transitionId]);

  // Sync active flavour index upward so returning from /menu restores the exact flavour
  useEffect(() => {
    onFlavourChange?.(activeIndex);
  }, [activeIndex, onFlavourChange]);

  // Keyboard Left/Right navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch swipe left / right on hero stage
  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    const insideSelector = Boolean(target?.closest('[data-flavour-selector="true"]'));
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
      ignore: insideSelector,
    };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore || event.changedTouches.length !== 1) return;

    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;

    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const progressRatio = (activeIndex + 1) / FLAVOURS.length;
  const longestWordLength = Math.max(...activeFlavour.displayLines.map((w) => w.length));

  // Fluid oversized editorial scale (+10–12% desktop headline presence, safe mobile floor)
  const headingSizeClass =
    longestWordLength >= 10
      ? 'text-[clamp(2.6rem,5.25vw,5.75rem)]'
      : longestWordLength >= 9
        ? 'text-[clamp(2.75rem,5.75vw,6.3rem)]'
        : longestWordLength >= 7
          ? 'text-[clamp(3.15rem,6.85vw,7.35rem)]'
          : 'text-[clamp(3.55rem,8.0vw,8.5rem)]';

  return (
    <div
      ref={scrollTrackRef}
      className={`relative w-full ${reducedMotion ? 'min-h-[100svh]' : 'min-h-[100svh] lg:min-h-[140svh]'}`}
      style={{ backgroundColor: 'var(--theme-bg)' }}
    >
      <main
        ref={heroRef}
        id="hero-showcase"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative flex min-h-[100svh] w-full max-w-full flex-col justify-between overflow-x-clip ${
          reducedMotion ? '' : 'lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[700px]'
        }`}
        style={{
          backgroundColor: 'var(--theme-bg)',
          color: 'var(--theme-text)',
        }}
      >
        {/* Accessible skip link for keyboard users */}
        <a
          href="#flavour-selector"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 button-sm"
          style={{
            backgroundColor: 'var(--theme-btn-bg)',
            color: 'var(--theme-btn-text)',
          }}
        >
          Skip to flavour selector
        </a>

        {/* Screen-reader live announcement for active flavour */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {`${activeFlavour.name}, ${activeFlavour.indexLabel} of 0${FLAVOURS.length}. ${activeFlavour.tagline}. ${activeFlavour.description}`}
        </div>

        {/* LAYER 1 & 2: Deep burgundy ground, subtle right tonal block, diffused spotlight & outer vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          {/* Very restrained darker tonal colour-blocking depth on the right studio area */}
          <div className="studio-tonal-block absolute inset-y-0 right-0 hidden w-[56%] lg:block" />

          {/* Controlled diffused radial studio spotlight supporting the cake silhouette */}
          <div
            ref={spotlightRef}
            className="studio-spotlight-field absolute inset-0 will-change-transform"
          />

          {/* Subtle warm upper-left softbox key-light wash */}
          <CinematicLightLayer
            flavour={activeFlavour}
            reducedMotion={reducedMotion}
            isVisible={motionActive}
          />

          {/* Subtle darker outer vignette deepening corners and preserving contrast behind RED VELVET */}
          <div className="hero-vignette absolute inset-0" />

          <div className="editorial-grain absolute inset-0" />
        </div>

        {/* Consistent Brand Header: Vinee Cakes wordmark + 01 / 07 counter */}
        <header className="relative z-40 mx-auto flex w-full max-w-[1540px] items-center justify-between px-5 pt-5 pb-2 sm:px-10 sm:pt-7 lg:px-20 xl:px-24">
          <VineeWordmark />

          <div
            className="flex items-center gap-3 select-none"
            aria-label={`Flavour ${activeFlavour.order} of ${FLAVOURS.length}`}
          >
            <span
              className="font-mono text-sm font-medium tabular-nums tracking-[0.06em]"
              style={{ color: 'var(--theme-text)' }}
            >
              {activeFlavour.indexLabel}
            </span>
            <span
              className="relative h-[2px] w-12 overflow-hidden rounded-full sm:w-16"
              style={{ backgroundColor: 'var(--theme-border)' }}
              aria-hidden="true"
            >
              <span
                className="absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  backgroundColor: 'var(--theme-accent)',
                  transform: `scaleX(${progressRatio})`,
                }}
              />
            </span>
            <span
              className="font-mono text-sm font-normal tabular-nums tracking-[0.06em] opacity-70"
              style={{ color: 'var(--theme-text)' }}
            >
              0{FLAVOURS.length}
            </span>
          </div>
        </header>

        {/* Preserved Two-Zone Hero Composition */}
        <section
          id="hero-cake-panel"
          role="tabpanel"
          aria-label={`${activeFlavour.name} hero showcase`}
          className="relative z-20 flex flex-1 items-center py-4 sm:py-6 lg:py-2"
        >
          <div className="relative mx-auto w-full max-w-[1540px] px-5 sm:px-10 lg:px-20 xl:px-24">
            {/* Desktop Previous / Next circular arrow controls */}
            <button
              type="button"
              onClick={handlePrev}
              onMouseEnter={() => warmCakeAsset(prevIndex)}
              onFocus={() => warmCakeAsset(prevIndex)}
              aria-label={`Previous flavour: ${prevFlavour.name}`}
              className="hero-arrow-btn absolute top-1/2 left-3 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full lg:flex xl:left-6"
            >
              <ArrowLeft size={20} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              onMouseEnter={() => warmCakeAsset(nextIndex)}
              onFocus={() => warmCakeAsset(nextIndex)}
              aria-label={`Next flavour: ${nextFlavour.name}`}
              className="hero-arrow-btn absolute top-1/2 right-3 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full lg:flex xl:right-6"
            >
              <ArrowRight size={20} weight="bold" aria-hidden="true" />
            </button>

            {/* Balanced Split Grid: Slightly wider left text column (48%) + tighter gutter + right cake zone (52%) */}
            <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)] lg:gap-4 xl:gap-6">
              {/* ZONE 1 · Protected Left Text Zone */}
              <div
                ref={copyGroupRef}
                className="relative z-30 flex min-w-0 flex-col items-start text-left"
              >
                <div data-hero-copy className="mb-3 flex items-center gap-3 sm:mb-4">
                  <span
                    className="h-[2px] w-7 rounded-full"
                    style={{ backgroundColor: 'var(--theme-eyebrow)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="caption-3"
                    style={{ color: 'var(--theme-eyebrow)' }}
                  >
                    Featured Cake
                  </span>
                </div>

                <h1
                  ref={headingRef}
                  className={`flavour-display-type mb-4 sm:mb-5 ${headingSizeClass}`}
                  style={{ color: 'var(--theme-display)' }}
                >
                  {activeFlavour.displayLines.map((line, idx) => (
                    <span
                      key={`${activeFlavour.id}-heading-${idx}`}
                      data-display-line
                      className="block"
                    >
                      {line}
                    </span>
                  ))}
                </h1>

                <p
                  data-hero-copy
                  className="mb-2.5 max-w-[36ch] text-[1.1875rem] leading-[1.38] font-semibold tracking-[-0.01em] [text-wrap:balance] sm:mb-3 sm:text-[1.3125rem]"
                  style={{ color: 'var(--theme-text)' }}
                >
                  {activeFlavour.tagline}
                </p>

                <p
                  data-hero-copy
                  className="mb-6 max-w-[42ch] text-[0.975rem] leading-[1.6] font-normal [text-wrap:pretty] sm:mb-7 sm:text-[1.0625rem]"
                  style={{ color: 'var(--theme-text-muted)' }}
                >
                  {activeFlavour.description}
                </p>

                <div data-hero-copy className="relative flex flex-col items-start gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenMenu?.()}
                    className="hero-cta-btn button-sm sm:button-md inline-flex min-h-[46px] items-center gap-2.5 rounded-full px-6 py-3"
                  >
                    <BookOpenText size={18} weight="bold" aria-hidden="true" />
                    <span>Explore the Menu</span>
                  </button>
                </div>
              </div>

              {/* ZONE 2 · Right Product Stage: Nudged gently left on desktop to connect with headline without overlap */}
              <div className="relative z-10 flex min-w-0 items-center justify-center py-2 lg:-translate-x-4 lg:py-4 xl:-translate-x-7">
                {/* Back-plane soft-focus edible crumbs behind the cake */}
                <div
                  ref={backDecorWrapperRef}
                  className="pointer-events-none absolute inset-0 z-[6] will-change-transform"
                  aria-hidden="true"
                >
                  {outgoingFlavour && (
                    <FlavourDecorations
                      key={`exit-back-${outgoingFlavour.id}-${transitionId}`}
                      flavour={outgoingFlavour}
                      reducedMotion={reducedMotion}
                      plane="back"
                      isVisible={motionActive}
                      isExiting
                    />
                  )}
                  <FlavourDecorations
                    key={`enter-back-${activeFlavour.id}`}
                    flavour={activeFlavour}
                    reducedMotion={reducedMotion}
                    plane="back"
                    isVisible={motionActive}
                  />
                </div>

                {/* Mobile & Tablet thumb-reachable Previous / Next circular arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  onTouchStart={() => warmCakeAsset(prevIndex)}
                  aria-label={`Previous flavour: ${prevFlavour.name}`}
                  className="hero-arrow-btn absolute top-1/2 left-0 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full lg:hidden"
                >
                  <ArrowLeft size={18} weight="bold" aria-hidden="true" />
                </button>

                {/* Dominant Grounded Photorealistic Cake Visual */}
                <div className="relative z-[15] w-full px-12 sm:px-14 lg:px-2">
                  <CakeStage
                    activeFlavour={activeFlavour}
                    outgoingFlavour={outgoingFlavour}
                    incomingLayerRef={incomingCakeRef}
                    outgoingLayerRef={outgoingCakeRef}
                    parallaxStageRef={parallaxStageRef}
                    tiltContainerRef={tiltContainerRef}
                    reducedMotion={reducedMotion}
                    isActive={motionActive}
                  />
                </div>

                {/* Front-plane crisp edible crumbs drifting subtly near the cake perimeter */}
                <div
                  ref={frontDecorWrapperRef}
                  className="pointer-events-none absolute inset-0 z-[22] will-change-transform"
                  aria-hidden="true"
                >
                  {outgoingFlavour && (
                    <FlavourDecorations
                      key={`exit-front-${outgoingFlavour.id}-${transitionId}`}
                      flavour={outgoingFlavour}
                      reducedMotion={reducedMotion}
                      plane="front"
                      isVisible={motionActive}
                      isExiting
                    />
                  )}
                  <FlavourDecorations
                    key={`enter-front-${activeFlavour.id}`}
                    flavour={activeFlavour}
                    reducedMotion={reducedMotion}
                    plane="front"
                    isVisible={motionActive}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  onTouchStart={() => warmCakeAsset(nextIndex)}
                  aria-label={`Next flavour: ${nextFlavour.name}`}
                  className="hero-arrow-btn absolute top-1/2 right-0 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full lg:hidden"
                >
                  <ArrowRight size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Preserved Bottom 7-Flavour Interactive Selector Strip */}
        <FlavourSelector
          flavours={FLAVOURS}
          activeIndex={activeIndex}
          onSelect={handleDirectSelect}
          onWarmAsset={warmCakeAsset}
          reducedMotion={reducedMotion}
          selectorContainerRef={selectorContainerRef}
          activeButtonRef={activeSelectorBtnRef}
        />
      </main>
    </div>
  );
}
