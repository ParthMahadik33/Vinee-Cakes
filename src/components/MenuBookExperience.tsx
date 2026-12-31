import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUp,
  BookOpen,
  BookOpenText,
  CaretLeft,
  CaretRight,
  X,
} from '@phosphor-icons/react';
import {
  BOOK_PAGES,
  BOOK_SPREADS,
  CATEGORY_JUMPS,
  VINI_MENU_META,
} from '../data/menuData';
import { MenuBookCover } from './MenuBookCover';
import { MenuPageContent } from './MenuPageContent';

interface MenuBookExperienceProps {
  onBookOpenChange?: (isOpen: boolean) => void;
}

/**
 * Desktop 5-leaf physical hardcover book state:
 * - flippedCount = 0 : Closed 3D hardcover book (all 4 turning leaves resting at 0deg on right)
 * - flippedCount = 1 : Spread 1 open (Regular Counter Cake, Pages 01–02) — Sheet 0 at -180deg
 * - flippedCount = 2 : Spread 2 open (Premium Cakes, Pages 03–04) — Sheets 0..1 at -180deg
 * - flippedCount = 3 : Spread 3 open (Pastry, Pages 05–06) — Sheets 0..2 at -180deg
 * - flippedCount = 4 : Spread 4 open (Special Cake & Showcase, Pages 07–08) — Sheets 0..3 at -180deg
 */
const MAX_FLIPPED = 4;

interface MobileFlipState {
  fromPage: number;
  toPage: number;
  direction: 1 | -1;
}

function getInitialMenuParams() {
  if (typeof window === 'undefined') {
    return { initialFlipped: 0, initialMobileOpen: false, initialMobilePage: 0 };
  }
  const params = new URLSearchParams(window.location.search);
  const openParam = params.get('open');
  const spreadParam = params.get('spread');
  const pageParam = params.get('page');

  const parsedPage =
    pageParam !== null && !Number.isNaN(Number(pageParam))
      ? Math.max(0, Math.min(BOOK_PAGES.length - 1, Number(pageParam)))
      : null;

  const parsedSpread =
    spreadParam !== null && !Number.isNaN(Number(spreadParam))
      ? Math.max(0, Math.min(BOOK_SPREADS.length - 1, Number(spreadParam)))
      : parsedPage !== null
        ? Math.floor(parsedPage / 2)
        : 0;

  const startOpen = openParam === '1' || spreadParam !== null || pageParam !== null;
  return {
    initialFlipped: startOpen ? parsedSpread + 1 : 0,
    initialMobileOpen: startOpen,
    initialMobilePage: parsedPage !== null ? parsedPage : parsedSpread * 2,
  };
}

export function MenuBookExperience({ onBookOpenChange }: MenuBookExperienceProps = {}) {
  const init = useRef(getInitialMenuParams()).current;

  // Desktop 3D 5-leaf state (`0` = closed, `1..4` = spreads 1..4)
  const [flippedCount, setFlippedCount] = useState<number>(init.initialFlipped);
  // Mobile single-page state
  const [mobileOpen, setMobileOpen] = useState<boolean>(init.initialMobileOpen);
  const [mobilePageIndex, setMobilePageIndex] = useState<number>(init.initialMobilePage);
  const [mobileFlip, setMobileFlip] = useState<MobileFlipState | null>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Persistent 3D DOM refs for the desktop hardcover book & its 4 turning sheets (Sheets 0..3)
  const assemblyRef = useRef<HTMLDivElement>(null);
  const closedExtrasRef = useRef<HTMLDivElement>(null);
  const openBoardRef = useRef<HTMLDivElement>(null);
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const frontShadeRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const backShadeRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const mobileFlipLeafRef = useRef<HTMLDivElement>(null);
  const mobileFlipShadowRef = useRef<HTMLDivElement>(null);

  // Animation queue & state tracking refs (prevents conflicting overlaps on rapid clicks)
  const flippedRef = useRef<number>(init.initialFlipped);
  const mobilePageRef = useRef<number>(init.initialMobilePage);
  const isAnimatingRef = useRef<boolean>(false);
  const pendingFlippedRef = useRef<number | null>(null);
  const pendingMobilePageRef = useRef<number | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prevIsDesktopRef = useRef<boolean>(isDesktop);

  const isBookOpen = isDesktop ? flippedCount > 0 : mobileOpen;
  const activeSpreadIndex = Math.max(0, Math.min(BOOK_SPREADS.length - 1, flippedCount - 1));
  const activeSpread = BOOK_SPREADS[activeSpreadIndex];
  const activeCategoryId = isDesktop
    ? activeSpread.categoryId
    : BOOK_PAGES[mobilePageIndex].categoryId;

  // Inform parent when book is open so hero keyboard arrows pause cleanly
  useEffect(() => {
    onBookOpenChange?.(isBookOpen);
  }, [isBookOpen, onBookOpenChange]);

  // Responsive breakpoint listener
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // OS prefers-reduced-motion listener
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Synchronize desktop & mobile position ONLY when breakpoint actually changes
  useEffect(() => {
    if (prevIsDesktopRef.current === isDesktop) return;
    prevIsDesktopRef.current = isDesktop;
    if (isDesktop) {
      const targetFlipped = mobileOpen ? Math.floor(mobilePageRef.current / 2) + 1 : 0;
      flippedRef.current = targetFlipped;
      setFlippedCount(targetFlipped);
    } else {
      const open = flippedRef.current > 0;
      const targetPage = open ? (flippedRef.current - 1) * 2 : 0;
      mobilePageRef.current = targetPage;
      setMobileOpen(open);
      setMobilePageIndex(targetPage);
    }
  }, [isDesktop, mobileOpen]);

  // Pre-warm all 5 genuine studio cake photos + brand logo once section mounts
  useEffect(() => {
    const imgs = [
      VINI_MENU_META.logoSrc,
      '/images/cakes/pineapple.webp',
      '/images/cakes/blueberry.webp',
      '/images/cakes/chocolate-truffle.webp',
      '/images/cakes/red-velvet.webp',
      '/images/cakes/mango.webp',
    ];
    imgs.forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  }, []);

  // Initialize exact 3D transforms for desktop 5-leaf book on mount or breakpoint switch to desktop
  useLayoutEffect(() => {
    if (!isDesktop) return;
    const assembly = assemblyRef.current;
    if (!assembly) return;

    const current = flippedRef.current;
    const isClosed = current === 0;

    gsap.set(assembly, {
      xPercent: isClosed ? -25 : 0,
      rotateY: isClosed ? -18 : 0,
      rotateX: isClosed ? 5 : 0,
      scale: isClosed ? 0.92 : 1,
    });

    if (closedExtrasRef.current) {
      gsap.set(closedExtrasRef.current, { opacity: isClosed ? 1 : 0 });
    }
    if (openBoardRef.current) {
      gsap.set(openBoardRef.current, { opacity: isClosed ? 0 : 1 });
    }

    for (let i = 0; i < 4; i++) {
      const sheet = sheetRefs.current[i];
      if (sheet) {
        gsap.set(sheet, { rotateY: i < current ? -180 : 0 });
      }
      if (frontShadeRefs.current[i]) gsap.set(frontShadeRefs.current[i], { opacity: 0 });
      if (backShadeRefs.current[i]) gsap.set(backShadeRefs.current[i], { opacity: 0 });
    }
  }, [isDesktop]);

  // =========================================================================
  // DESKTOP REAL 3D SPINE-HINGED PAGE TURN ENGINE (Single & Cascading Leaves)
  // =========================================================================
  const animateDesktopTo = useCallback(
    (rawTarget: number) => {
      const target = Math.max(0, Math.min(MAX_FLIPPED, rawTarget));
      const from = flippedRef.current;
      if (target === from && !isAnimatingRef.current) return;

      if (isAnimatingRef.current) {
        pendingFlippedRef.current = target;
        return;
      }

      const assembly = assemblyRef.current;
      if (!assembly) {
        flippedRef.current = target;
        setFlippedCount(target);
        return;
      }

      activeTlRef.current?.kill();
      isAnimatingRef.current = true;
      flippedRef.current = target;
      setFlippedCount(target);

      const goingForward = target > from;
      const isOpening = from === 0 && target > 0;
      const isClosing = from > 0 && target === 0;

      // Determine exact ordered list of physical sheets that must turn around the spine
      const sheetsToTurn: number[] = [];
      if (goingForward) {
        for (let i = from; i < target; i++) sheetsToTurn.push(i);
      } else {
        for (let i = from - 1; i >= target; i--) sheetsToTurn.push(i);
      }

      // Reduced-motion mode: settle cleanly without sweeping 3D rotations
      if (reducedMotion) {
        const isClosed = target === 0;
        gsap.set(assembly, {
          xPercent: isClosed ? -25 : 0,
          rotateY: isClosed ? -18 : 0,
          rotateX: isClosed ? 5 : 0,
          scale: isClosed ? 0.92 : 1,
        });
        if (closedExtrasRef.current) gsap.set(closedExtrasRef.current, { opacity: isClosed ? 1 : 0 });
        if (openBoardRef.current) gsap.set(openBoardRef.current, { opacity: isClosed ? 0 : 1 });
        for (let i = 0; i < 4; i++) {
          const s = sheetRefs.current[i];
          if (s) gsap.set(s, { rotateY: i < target ? -180 : 0 });
        }
        gsap.fromTo(
          assembly,
          { opacity: 0.78 },
          {
            opacity: 1,
            duration: 0.22,
            ease: 'power2.out',
            onComplete: () => {
              isAnimatingRef.current = false;
              const queued = pendingFlippedRef.current;
              if (queued !== null && queued !== flippedRef.current) {
                pendingFlippedRef.current = null;
                animateDesktopTo(queued);
              } else {
                pendingFlippedRef.current = null;
              }
            },
          }
        );
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          const queued = pendingFlippedRef.current;
          if (queued !== null && queued !== flippedRef.current) {
            pendingFlippedRef.current = null;
            animateDesktopTo(queued);
          } else {
            pendingFlippedRef.current = null;
          }
        },
      });
      activeTlRef.current = tl;

      const isMultiLeaf = sheetsToTurn.length > 1;
      const singleDur = isOpening ? 0.98 : isClosing ? 0.88 : isMultiLeaf ? 0.62 : 0.86;
      const staggerStep = isMultiLeaf ? 0.16 : 0;

      // Book assembly glides from closed 3D center poise to open two-page spread (or vice versa)
      if (isOpening) {
        tl.to(
          assembly,
          {
            xPercent: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: singleDur,
            ease: 'power2.inOut',
          },
          0
        );
        if (closedExtrasRef.current) {
          tl.to(closedExtrasRef.current, { opacity: 0, duration: 0.34, ease: 'power2.out' }, 0);
        }
        if (openBoardRef.current) {
          tl.to(openBoardRef.current, { opacity: 1, duration: 0.48, ease: 'power2.out' }, 0.2);
        }
      } else if (isClosing) {
        const closeStart = Math.max(0, (sheetsToTurn.length - 1) * staggerStep);
        tl.to(
          assembly,
          {
            xPercent: -25,
            rotateY: -18,
            rotateX: 5,
            scale: 0.92,
            duration: singleDur,
            ease: 'power2.inOut',
          },
          closeStart
        );
        if (openBoardRef.current) {
          tl.to(openBoardRef.current, { opacity: 0, duration: 0.35, ease: 'power2.in' }, closeStart);
        }
        if (closedExtrasRef.current) {
          tl.to(
            closedExtrasRef.current,
            { opacity: 1, duration: 0.38, ease: 'power2.out' },
            closeStart + singleDur * 0.56
          );
        }
      }

      // Animate every physical leaf rotating around the spine with realistic dynamic paper lighting
      sheetsToTurn.forEach((sheetIdx, order) => {
        const sheetEl = sheetRefs.current[sheetIdx];
        const frontShade = frontShadeRefs.current[sheetIdx];
        const backShade = backShadeRefs.current[sheetIdx];
        if (!sheetEl) return;

        const startAt = order * staggerStep;
        const targetDeg = goingForward ? -180 : 0;

        tl.to(
          sheetEl,
          {
            rotateY: targetDeg,
            duration: singleDur,
            ease: 'power2.inOut',
          },
          startAt
        );

        // Dynamic light falloff as the leaf lifts toward 90deg and settles on the facing side
        if (frontShade) {
          tl.fromTo(
            frontShade,
            { opacity: 0 },
            { opacity: 0.34, duration: singleDur * 0.5, ease: 'sine.in' },
            startAt
          ).to(
            frontShade,
            { opacity: 0, duration: singleDur * 0.5, ease: 'sine.out' },
            startAt + singleDur * 0.5
          );
        }
        if (backShade) {
          tl.fromTo(
            backShade,
            { opacity: 0.34 },
            { opacity: 0, duration: singleDur * 0.5, ease: 'sine.out' },
            startAt + singleDur * 0.5
          );
        }
      });
    },
    [reducedMotion]
  );

  // =========================================================================
  // MOBILE SINGLE-PAGE 3D HINGE TURN ENGINE
  // =========================================================================
  const goToMobilePage = useCallback(
    (rawTarget: number) => {
      const target = Math.max(0, Math.min(BOOK_PAGES.length - 1, rawTarget));
      if (!mobileOpen) return;
      if (target === mobilePageRef.current && !isAnimatingRef.current) return;

      if (isAnimatingRef.current) {
        pendingMobilePageRef.current = target;
        return;
      }

      const from = mobilePageRef.current;
      const direction: 1 | -1 = target > from ? 1 : -1;

      if (reducedMotion) {
        mobilePageRef.current = target;
        setMobilePageIndex(target);
        return;
      }

      isAnimatingRef.current = true;
      setMobileFlip({ fromPage: from, toPage: target, direction });
      if (direction === 1) {
        // Underlying page updates immediately to incoming page while outgoing leaf hinges away over it
        mobilePageRef.current = target;
        setMobilePageIndex(target);
      }
    },
    [mobileOpen, reducedMotion]
  );

  useLayoutEffect(() => {
    if (!mobileFlip) return;
    const leaf = mobileFlipLeafRef.current;
    const shadow = mobileFlipShadowRef.current;
    const { toPage, direction } = mobileFlip;

    if (!leaf) {
      mobilePageRef.current = toPage;
      setMobilePageIndex(toPage);
      setMobileFlip(null);
      isAnimatingRef.current = false;
      return;
    }

    activeTlRef.current?.kill();
    const tl = gsap.timeline({
      onComplete: () => {
        mobilePageRef.current = toPage;
        setMobilePageIndex(toPage);
        setMobileFlip(null);
        isAnimatingRef.current = false;

        const queued = pendingMobilePageRef.current;
        if (queued !== null && queued !== mobilePageRef.current) {
          pendingMobilePageRef.current = null;
          goToMobilePage(queued);
        } else {
          pendingMobilePageRef.current = null;
        }
      },
    });
    activeTlRef.current = tl;

    if (direction === 1) {
      // Forward: outgoing page physically swings left around the spine (0 -> -112deg)
      gsap.set(leaf, { rotateY: 0, opacity: 1 });
      tl.to(leaf, { rotateY: -112, duration: 0.52, ease: 'power2.inOut' }, 0).to(
        leaf,
        { opacity: 0, duration: 0.16, ease: 'power1.in' },
        0.36
      );
      if (shadow) {
        tl.fromTo(shadow, { opacity: 0 }, { opacity: 0.36, duration: 0.28 }, 0).to(
          shadow,
          { opacity: 0, duration: 0.24 },
          0.28
        );
      }
    } else {
      // Backward: incoming previous page swings back down from left spine (-112deg -> 0)
      gsap.set(leaf, { rotateY: -112, opacity: 0.2 });
      tl.to(leaf, { rotateY: 0, opacity: 1, duration: 0.52, ease: 'power2.out' }, 0);
      if (shadow) {
        tl.fromTo(shadow, { opacity: 0.36 }, { opacity: 0, duration: 0.45 }, 0.06);
      }
    }

    return () => {
      tl.kill();
    };
  }, [goToMobilePage, mobileFlip]);

  // Unified Open / Close / Prev / Next / Category Jump actions
  const handleOpenBook = useCallback(() => {
    if (isDesktop) {
      animateDesktopTo(1);
    } else {
      setMobileOpen(true);
    }
  }, [animateDesktopTo, isDesktop]);

  const handleCloseBook = useCallback(() => {
    if (isDesktop) {
      animateDesktopTo(0);
    } else {
      setMobileFlip(null);
      isAnimatingRef.current = false;
      setMobileOpen(false);
    }
  }, [animateDesktopTo, isDesktop]);

  const handlePrev = useCallback(() => {
    if (!isBookOpen) return;
    if (isDesktop) {
      if (flippedRef.current > 1) animateDesktopTo(flippedRef.current - 1);
    } else if (mobilePageRef.current > 0) {
      goToMobilePage(mobilePageRef.current - 1);
    }
  }, [animateDesktopTo, goToMobilePage, isBookOpen, isDesktop]);

  const handleNext = useCallback(() => {
    if (!isBookOpen) return;
    if (isDesktop) {
      if (flippedRef.current < MAX_FLIPPED) animateDesktopTo(flippedRef.current + 1);
    } else if (mobilePageRef.current < BOOK_PAGES.length - 1) {
      goToMobilePage(mobilePageRef.current + 1);
    }
  }, [animateDesktopTo, goToMobilePage, isBookOpen, isDesktop]);

  const handleCategoryJump = useCallback(
    (targetSpread: number, targetMobilePage: number) => {
      if (isDesktop) {
        animateDesktopTo(targetSpread + 1);
      } else {
        if (!mobileOpen) {
          mobilePageRef.current = targetMobilePage;
          setMobilePageIndex(targetMobilePage);
          setMobileOpen(true);
        } else {
          goToMobilePage(targetMobilePage);
        }
      }
    },
    [animateDesktopTo, goToMobilePage, isDesktop, mobileOpen]
  );

  // Smooth scroll back up to #home hero without leaving the page
  const handleBackToTopClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      document.getElementById('home')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion]
  );

  // Keyboard shortcuts when open: Left/Right turn leaves, Escape closes book in place
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!isBookOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseBook();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCloseBook, handleNext, handlePrev, isBookOpen]);

  // Mobile swipe navigation
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1 || !mobileOpen) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const canGoPrev = isDesktop ? flippedCount > 1 : mobilePageIndex > 0;
  const canGoNext = isDesktop ? flippedCount > 0 && flippedCount < MAX_FLIPPED : mobilePageIndex < BOOK_PAGES.length - 1;

  // Dynamic left/right stacked paper thickness shifts subtly as you turn deeper into the book
  const leftEdgeWidth = flippedCount <= 1 ? 4 : flippedCount === 2 ? 7 : flippedCount === 3 ? 10 : 12;
  const rightEdgeWidth = flippedCount === 4 ? 4 : flippedCount === 3 ? 7 : flippedCount === 2 ? 10 : 12;

  return (
    <section
      id="menu"
      aria-label="Vini Cakes — The Cake Book Interactive Menu"
      className="book-studio-backdrop relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip border-t border-[#9d315c]/18 text-[#49172b]"
    >
      {/* Subtle architectural blush-to-rose colour-block panels behind the book */}
      <div
        aria-hidden="true"
        className="book-rose-colorblock-left pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[28%] lg:block"
      />
      <div
        aria-hidden="true"
        className="book-rose-colorblock-right pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[34%] lg:block"
      />

      {/* Restrained editorial transition glow from the hero above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14"
        style={{
          background: 'linear-gradient(180deg, rgba(157, 49, 92, 0.12) 0%, transparent 100%)',
        }}
      />

      {/* Subtle tactile grain */}
      <div className="editorial-grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      {/* Screen-reader live region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {!isBookOpen
          ? 'The Cake Book is closed. Activate Open the Menu to browse all four categories.'
          : isDesktop
            ? `Open on ${activeSpread.categoryTitle}, pages ${activeSpread.leftPage.pageLabel} and ${activeSpread.rightPage.pageLabel}.`
            : `Open on ${BOOK_PAGES[mobilePageIndex].categoryTitle}, page ${BOOK_PAGES[mobilePageIndex].pageLabel} of 0${BOOK_PAGES.length}.`}
      </div>

      {/* TOP TOOLBAR (High-contrast berry & warm ivory pills over blush rose backdrop) */}
      <header className="relative z-40 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-2 sm:px-8 sm:pt-6">
        <a
          href="#home"
          onClick={handleBackToTopClick}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#9d315c]/26 bg-[#fff5eb]/86 px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#49172b] no-underline shadow-sm backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#fffaf4] active:scale-95 sm:text-sm"
        >
          <ArrowUp size={15} weight="bold" className="text-[#9d315c]" aria-hidden="true" />
          <span>Back to Cakes</span>
        </a>

        {/* Chapter Quick-Jump Bar (Desktop when open) */}
        {isBookOpen && (
          <nav
            aria-label="Jump to menu chapter"
            className="hidden items-center gap-1 rounded-full border border-[#9d315c]/22 bg-[#fff5eb]/82 p-1 shadow-sm backdrop-blur-md lg:flex"
          >
            {CATEGORY_JUMPS.map((cat) => {
              const isActive = activeCategoryId === cat.categoryId;
              return (
                <button
                  key={cat.categoryId}
                  type="button"
                  onClick={() => handleCategoryJump(cat.spreadIndex, cat.mobilePageIndex)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.02em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                    isActive
                      ? 'bg-[#9d315c] text-[#fff5eb] shadow-sm'
                      : 'text-[#49313a] hover:bg-[#f8dce7]/70 hover:text-[#49172b]'
                  }`}
                >
                  <span className={`font-mono text-[10px] ${isActive ? 'text-[#f4d5a3]' : 'text-[#9d315c]/80'}`}>
                    {cat.chapterNum}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Toolbar Action: Consistent Close Book button when open */}
        <div className="flex items-center gap-2">
          {isBookOpen ? (
            <button
              type="button"
              onClick={handleCloseBook}
              aria-label="Close the menu book"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#9d315c]/28 bg-[#49172b] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[#fff5eb] shadow-sm backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#6a1f3d] active:scale-95 sm:text-sm"
            >
              <X size={15} weight="bold" aria-hidden="true" />
              <span>Close Book</span>
            </button>
          ) : (
            <span className="hidden font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#7a2447] sm:inline">
              {VINI_MENU_META.coverTitle}
            </span>
          )}
        </div>
      </header>

      {/* Mobile Chapter Strip (when open below lg) */}
      {isBookOpen && !isDesktop && (
        <nav
          aria-label="Jump to menu chapter"
          className="no-scrollbar relative z-30 mx-auto flex w-full max-w-[520px] items-center gap-1.5 overflow-x-auto px-4 pt-1 pb-2"
        >
          {CATEGORY_JUMPS.map((cat) => {
            const isActive = activeCategoryId === cat.categoryId;
            return (
              <button
                key={cat.categoryId}
                type="button"
                onClick={() => handleCategoryJump(cat.spreadIndex, cat.mobilePageIndex)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex-shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold ${
                  isActive
                    ? 'border-[#9d315c] bg-[#9d315c] text-[#fff5eb]'
                    : 'border-[#9d315c]/24 bg-[#fff5eb]/85 text-[#49172b]'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </nav>
      )}

      {/* =====================================================================
          DESKTOP PERSISTENT 5-LEAF 3D HARDCOVER BOOK THEATRE (>= 1024px)
          ===================================================================== */}
      {isDesktop && (
        <section className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 py-2">
          <div className="relative flex w-full max-w-[1340px] items-center justify-center">
            {/* Left Page Turn Control (outside page content) */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Previous spread"
              className={`mr-5 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9d315c]/26 bg-[#fff5eb]/90 text-[#49172b] shadow-md backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                flippedCount === 0
                  ? 'pointer-events-none opacity-0'
                  : canGoPrev
                    ? 'opacity-100 hover:scale-105 hover:bg-[#9d315c] hover:text-[#fff5eb] active:scale-95'
                    : 'cursor-not-allowed opacity-35'
              }`}
            >
              <CaretLeft size={22} weight="bold" aria-hidden="true" />
            </button>

            {/* 3D Perspective Stage */}
            <div className="book-scene-perspective relative flex w-full max-w-[1140px] items-center justify-center">
              {/* Soft Grounded Rose-Tinted Studio Table Contact Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 left-1/2 h-16 -translate-x-1/2 rounded-full blur-2xl transition-all duration-700"
                style={{
                  width: flippedCount === 0 ? '48%' : '94%',
                  background:
                    'radial-gradient(ellipse at center, rgba(84, 18, 46, 0.42) 0%, rgba(124, 34, 70, 0.2) 58%, transparent 82%)',
                }}
              />

              {/* Subtle idle vertical float wrapper ONLY active when book is closed */}
              <div
                className={`book-preserve-3d relative w-full ${
                  flippedCount === 0 ? 'book-closed-float' : ''
                }`}
              >
                {/* Persistent 5-Leaf 3D Book Assembly (Hinged on center spine: left=50%) */}
                <div
                  ref={assemblyRef}
                  className="book-preserve-3d relative mx-auto h-[min(736px,77vh)] min-h-[630px] w-full max-w-[1120px] will-change-transform"
                >
                  {/* Open Rose-Berry Hardcover Outer Binding Board + Dynamic Stacked Page Edges */}
                  <div
                    ref={openBoardRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[10px] rounded-[16px] bg-gradient-to-b from-[#b84b79] via-[#932e58] to-[#742043] shadow-[0_28px_60px_rgba(84,18,46,0.38)]"
                    style={{ transform: 'translateZ(-10px)' }}
                  >
                    {/* Center spine trough */}
                    <div
                      className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(74,16,40,0.45) 0%, rgba(196,94,138,0.68) 50%, rgba(74,16,40,0.45) 100%)',
                      }}
                    />
                    {/* Dynamic Left & Right Stacked Paper Edge Thickness */}
                    <div
                      className="book-page-edges-v absolute inset-y-[12px] left-[4px] rounded-l-[3px] shadow-inner transition-all duration-500"
                      style={{ width: `${leftEdgeWidth}px` }}
                    />
                    <div
                      className="book-page-edges-v absolute inset-y-[12px] right-[4px] rounded-r-[3px] shadow-inner transition-all duration-500"
                      style={{ width: `${rightEdgeWidth}px` }}
                    />

                    {/* Subtle Printed Book-Edge Chapter Index Tabs on the Right Margin */}
                    <div className="pointer-events-auto absolute top-14 -right-[28px] flex flex-col gap-2">
                      {CATEGORY_JUMPS.map((cat) => {
                        const isActive = activeCategoryId === cat.categoryId;
                        return (
                          <button
                            key={`edge-${cat.categoryId}`}
                            type="button"
                            onClick={() => handleCategoryJump(cat.spreadIndex, cat.mobilePageIndex)}
                            title={`Jump to ${cat.label}`}
                            aria-label={`Jump to ${cat.label}`}
                            className={`flex h-16 w-[28px] items-center justify-center rounded-r-[7px] border border-l-0 border-[#9d315c]/28 font-mono text-[9px] font-bold uppercase tracking-[0.14em] shadow-md transition-transform duration-300 [writing-mode:vertical-rl] ${
                              isActive
                                ? 'translate-x-[3px] bg-[#9d315c] text-[#fff5eb]'
                                : 'bg-[#fff5eb] text-[#6d2040] hover:translate-x-[2px] hover:bg-[#f8dce7]'
                            }`}
                          >
                            {cat.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Closed-Book 3D Physical Depth (Rose-Berry Spine + Sculpted Ivory Page Blocks) */}
                  <div
                    ref={closedExtrasRef}
                    aria-hidden="true"
                    className="book-preserve-3d pointer-events-none absolute inset-y-0 right-0 w-1/2"
                  >
                    {/* Back cover board behind closed page block */}
                    <div
                      className="absolute inset-0 rounded-r-[14px] rounded-l-[3px] bg-[#742043]"
                      style={{
                        transform: 'translateZ(-24px) translateX(3px) translateY(3px)',
                        boxShadow: '22px 28px 48px rgba(84, 18, 46, 0.42)',
                      }}
                    />
                    {/* Curved 3D Left Rose-Berry Spine */}
                    <div
                      className="absolute inset-y-0 left-0 w-[30px] origin-left rounded-l-[3px]"
                      style={{
                        transform: 'translateZ(6px) rotateY(-90deg)',
                        background:
                          'linear-gradient(90deg, #681c3b 0%, #9d315c 44%, #c65d88 68%, #772144 100%)',
                        boxShadow: 'inset 0 0 8px rgba(58,12,32,0.45)',
                      }}
                    >
                      <span className="absolute inset-x-1 top-[18%] h-[2px] bg-[#f2d6a6]/75" />
                      <span className="absolute inset-x-1 top-[21%] h-[1px] bg-[#5a1431]/55" />
                      <span className="absolute inset-x-1 bottom-[18%] h-[2px] bg-[#f2d6a6]/75" />
                      <span className="absolute inset-x-1 bottom-[21%] h-[1px] bg-[#5a1431]/55" />
                    </div>
                    {/* Thick Cream Page Block on Right Side */}
                    <div
                      className="book-page-edges-v absolute top-[6px] bottom-[6px] right-[1px] w-[28px] origin-right"
                      style={{
                        transform: 'translateZ(5px) rotateY(90deg) translateX(1px)',
                        boxShadow: 'inset 0 0 12px rgba(71, 14, 1, 0.28)',
                      }}
                    />
                    {/* Thick Cream Page Block on Bottom Side */}
                    <div
                      className="book-page-edges-h absolute right-[5px] bottom-[1px] left-[6px] h-[28px] origin-bottom"
                      style={{
                        transform: 'translateZ(5px) rotateX(-90deg) translateY(1px)',
                        boxShadow: 'inset 0 0 10px rgba(71, 14, 1, 0.34)',
                      }}
                    />
                  </div>

                  {/* STATIONARY BASE PAGE (Right Half, Z = 0px): Page 08 Brand Showcase */}
                  <div
                    className={`absolute inset-y-0 right-0 w-1/2 ${
                      flippedCount === 4 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                    style={{ transform: 'translateZ(0px)' }}
                  >
                    <MenuPageContent
                      page={BOOK_PAGES[7]}
                      side="right"
                      canTurnNext={false}
                    />
                  </div>

                  {/* ===========================================================
                      4 PHYSICAL DOUBLE-SIDED TURNING LEAVES (Sheets 3 → 0)
                      Each leaf rotates cleanly around `origin-left` (the spine)
                      with Euclidean Z-stacking `translateZ((4 - i) * 1.6px)` so
                      leaves NEVER clip or z-fight at any angle!
                      =========================================================== */}

                  {/* SHEET 3: Front = Page 06 (Pastry Pt.2) | Back = Page 07 (Special Cake) */}
                  <div
                    ref={(el) => {
                      sheetRefs.current[3] = el;
                    }}
                    className={`book-preserve-3d absolute inset-y-0 right-0 w-1/2 origin-left will-change-transform ${
                      flippedCount === 3 || flippedCount === 4 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className="book-preserve-3d relative h-full w-full"
                      style={{ transform: 'translateZ(1.6px)' }}
                    >
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[5]}
                          side="right"
                          canTurnNext={flippedCount === 3}
                          onTurnNext={handleNext}
                        />
                        <div
                          ref={(el) => {
                            frontShadeRefs.current[3] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-r-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(90deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'rotateY(180deg) translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[6]}
                          side="left"
                          canTurnPrev={flippedCount === 4}
                          onTurnPrev={handlePrev}
                        />
                        <div
                          ref={(el) => {
                            backShadeRefs.current[3] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-l-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(270deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* SHEET 2: Front = Page 04 (Premium Pt.2) | Back = Page 05 (Pastry Pt.1) */}
                  <div
                    ref={(el) => {
                      sheetRefs.current[2] = el;
                    }}
                    className={`book-preserve-3d absolute inset-y-0 right-0 w-1/2 origin-left will-change-transform ${
                      flippedCount === 2 || flippedCount === 3 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className="book-preserve-3d relative h-full w-full"
                      style={{ transform: 'translateZ(3.2px)' }}
                    >
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[3]}
                          side="right"
                          canTurnNext={flippedCount === 2}
                          onTurnNext={handleNext}
                        />
                        <div
                          ref={(el) => {
                            frontShadeRefs.current[2] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-r-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(90deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'rotateY(180deg) translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[4]}
                          side="left"
                          canTurnPrev={flippedCount === 3}
                          onTurnPrev={handlePrev}
                        />
                        <div
                          ref={(el) => {
                            backShadeRefs.current[2] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-l-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(270deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* SHEET 1: Front = Page 02 (Regular Pt.2) | Back = Page 03 (Premium Pt.1) */}
                  <div
                    ref={(el) => {
                      sheetRefs.current[1] = el;
                    }}
                    className={`book-preserve-3d absolute inset-y-0 right-0 w-1/2 origin-left will-change-transform ${
                      flippedCount === 1 || flippedCount === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className="book-preserve-3d relative h-full w-full"
                      style={{ transform: 'translateZ(4.8px)' }}
                    >
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[1]}
                          side="right"
                          canTurnNext={flippedCount === 1}
                          onTurnNext={handleNext}
                        />
                        <div
                          ref={(el) => {
                            frontShadeRefs.current[1] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-r-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(90deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'rotateY(180deg) translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[2]}
                          side="left"
                          canTurnPrev={flippedCount === 2}
                          onTurnPrev={handlePrev}
                        />
                        <div
                          ref={(el) => {
                            backShadeRefs.current[1] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-l-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(270deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* SHEET 0 (FRONT HARDCOVER): Front = Hardcover | Back = Page 01 (Regular Pt.1) */}
                  <div
                    ref={(el) => {
                      sheetRefs.current[0] = el;
                    }}
                    className={`book-preserve-3d absolute inset-y-0 right-0 w-1/2 origin-left will-change-transform ${
                      flippedCount === 0 || flippedCount === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <div
                      className="book-preserve-3d relative h-full w-full"
                      style={{ transform: 'translateZ(6.4px)' }}
                    >
                      <div
                        role={flippedCount === 0 ? 'button' : undefined}
                        tabIndex={flippedCount === 0 ? 0 : -1}
                        onClick={flippedCount === 0 ? handleOpenBook : undefined}
                        onKeyDown={
                          flippedCount === 0
                            ? (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleOpenBook();
                                }
                              }
                            : undefined
                        }
                        aria-label={
                          flippedCount === 0 ? 'Open Vini Cakes — The Cake Book' : undefined
                        }
                        className={`book-backface-hidden absolute inset-0 ${
                          flippedCount === 0 ? 'cursor-pointer' : 'pointer-events-none'
                        }`}
                        style={{ transform: 'translateZ(0.2px)' }}
                      >
                        <MenuBookCover />
                        <div
                          ref={(el) => {
                            frontShadeRefs.current[0] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-r-[14px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(90deg, rgba(16,4,1,0.48) 0%, rgba(255,232,204,0.14) 48%, rgba(16,4,1,0.36) 100%)',
                          }}
                        />
                      </div>
                      <div
                        className="book-backface-hidden absolute inset-0"
                        style={{ transform: 'rotateY(180deg) translateZ(0.2px)' }}
                      >
                        <MenuPageContent
                          page={BOOK_PAGES[0]}
                          side="left"
                          canTurnPrev={false}
                        />
                        <div
                          ref={(el) => {
                            backShadeRefs.current[0] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-l-[10px]"
                          style={{
                            opacity: 0,
                            background:
                              'linear-gradient(270deg, rgba(24,6,1,0.48) 0%, rgba(255,250,240,0.16) 44%, rgba(24,6,1,0.34) 100%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Page Turn Control (outside page content) */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Next spread"
              className={`ml-9 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9d315c]/26 bg-[#fff5eb]/90 text-[#49172b] shadow-md backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                flippedCount === 0
                  ? 'pointer-events-none opacity-0'
                  : canGoNext
                    ? 'opacity-100 hover:scale-105 hover:bg-[#9d315c] hover:text-[#fff5eb] active:scale-95'
                    : 'cursor-not-allowed opacity-35'
              }`}
            >
              <CaretRight size={22} weight="bold" aria-hidden="true" />
            </button>
          </div>

          {/* Primary Open CTA directly below closed pink hardcover on desktop */}
          {flippedCount === 0 && (
            <div className="mt-5 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleOpenBook}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#49172b] px-7 py-3 text-base font-semibold tracking-[0.01em] text-[#fff5eb] shadow-[0_16px_32px_-10px_rgba(73,23,43,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#6a1f3d] active:scale-95"
              >
                <BookOpenText size={19} weight="bold" className="text-[#f2d6a6]" aria-hidden="true" />
                <span>Open the Menu</span>
              </button>
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#6d2744]">
                4 chapters · 37 handcrafted selections
              </p>
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          MOBILE / TABLET SINGLE-PAGE 3D BOOK VIEW (< 1024px)
          ===================================================================== */}
      {!isDesktop && (
        <section className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-2">
          {!mobileOpen ? (
            <div className="flex flex-col items-center">
              <div className="book-scene-perspective relative flex items-center justify-center py-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-1/2 h-12 w-[82%] -translate-x-1/2 rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(84, 18, 46, 0.42) 0%, rgba(124, 34, 70, 0.18) 56%, transparent 80%)',
                  }}
                />
                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleOpenBook}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenBook();
                    }
                  }}
                  aria-label="Open Vini Cakes — The Cake Book"
                  className="book-preserve-3d book-closed-float relative h-[430px] w-[306px] cursor-pointer"
                  style={{ transform: 'rotateY(-18deg) rotateX(5deg)' }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-r-[14px] rounded-l-[3px] bg-[#742043]"
                    style={{ transform: 'translateZ(-22px) translateX(3px) translateY(3px)' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[24px] origin-left rounded-l-[3px]"
                    style={{
                      transform: 'rotateY(-90deg)',
                      background:
                        'linear-gradient(90deg, #681c3b 0%, #9d315c 44%, #c65d88 68%, #772144 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="book-page-edges-v absolute top-[6px] bottom-[6px] right-[1px] w-[22px] origin-right"
                    style={{ transform: 'rotateY(90deg) translateX(1px)' }}
                  />
                  <div className="relative h-full w-full" style={{ transform: 'translateZ(1px)' }}>
                    <MenuBookCover compact />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenBook}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#49172b] px-7 py-3 text-sm font-semibold text-[#fff5eb] shadow-[0_16px_30px_-10px_rgba(73,23,43,0.45)] active:scale-95"
                >
                  <BookOpenText size={18} weight="bold" className="text-[#f2d6a6]" aria-hidden="true" />
                  <span>Open the Menu</span>
                </button>
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#6d2744]">
                  4 chapters · 37 handcrafted selections
                </p>
              </div>
            </div>
          ) : (
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="book-scene-perspective relative mx-auto flex w-full max-w-[460px] flex-1 flex-col items-center justify-center"
            >
              <div className="book-preserve-3d relative w-full rounded-[12px] bg-[#932e58] p-[6px] shadow-[0_24px_48px_rgba(84,18,46,0.34)]">
                {/* Stacked cream page block along right margin */}
                <div
                  aria-hidden="true"
                  className="book-page-edges-v pointer-events-none absolute inset-y-[8px] -right-[5px] w-[6px] rounded-r-[3px]"
                />
                {/* Stationary Current Mobile Page */}
                <div className="relative min-h-[590px] w-full">
                  <MenuPageContent page={BOOK_PAGES[mobilePageIndex]} side="single" />
                </div>

                {/* Tactile 3D Single-Page Hinged Turning Leaf Overlay */}
                {mobileFlip && (
                  <div
                    ref={mobileFlipLeafRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] z-30 origin-left will-change-transform"
                  >
                    <MenuPageContent
                      page={
                        BOOK_PAGES[
                          mobileFlip.direction === 1 ? mobileFlip.fromPage : mobileFlip.toPage
                        ]
                      }
                      side="single"
                    />
                    <div
                      ref={mobileFlipShadowRef}
                      className="pointer-events-none absolute inset-0 rounded-[10px]"
                      style={{
                        opacity: 0,
                        background:
                          'linear-gradient(90deg, rgba(73,23,43,0.42) 0%, rgba(255,250,245,0.14) 50%, rgba(73,23,43,0.28) 100%)',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* BOTTOM FOOTER BAR: Page Indicator & Mobile Prev/Next Controls */}
      <footer className="relative z-30 mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 pt-1 pb-4 sm:px-8 sm:pb-5">
        {isBookOpen ? (
          <>
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Previous page"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#9d315c]/26 bg-[#fff5eb]/90 px-4 py-2 text-xs font-semibold text-[#49172b] shadow-sm lg:invisible ${
                canGoPrev ? 'opacity-100 active:scale-95' : 'cursor-not-allowed opacity-35'
              }`}
            >
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <div className="mx-auto flex items-center gap-3 rounded-full border border-[#9d315c]/22 bg-[#fff5eb]/88 px-4 py-2 shadow-sm backdrop-blur-md">
              <BookOpen size={15} weight="bold" className="text-[#9d315c]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tabular-nums tracking-[0.06em] text-[#49172b]">
                {isDesktop
                  ? `Pages ${activeSpread.leftPage.pageLabel}–${activeSpread.rightPage.pageLabel} / 0${BOOK_PAGES.length}`
                  : `Page ${BOOK_PAGES[mobilePageIndex].pageLabel} / 0${BOOK_PAGES.length}`}
              </span>
              <span className="hidden h-3 w-[1px] bg-[#9d315c]/25 sm:inline-block" aria-hidden="true" />
              <span className="hidden text-xs font-medium text-[#6d2744] sm:inline">
                {isDesktop ? activeSpread.categoryTitle : BOOK_PAGES[mobilePageIndex].categoryTitle}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Next page"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#9d315c]/26 bg-[#fff5eb]/90 px-4 py-2 text-xs font-semibold text-[#49172b] shadow-sm lg:invisible ${
                canGoNext ? 'opacity-100 active:scale-95' : 'cursor-not-allowed opacity-35'
              }`}
            >
              <span>Next</span>
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </>
        ) : (
          <div className="mx-auto text-center">
            <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#6d2744]">
              {VINI_MENU_META.brandName} · {VINI_MENU_META.tagline}
            </span>
          </div>
        )}
      </footer>
    </section>
  );
}
