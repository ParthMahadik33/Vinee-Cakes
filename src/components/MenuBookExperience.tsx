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

type BookPhase = 'closed' | 'opening' | 'open' | 'closing';

interface DesktopTurnState {
  fromSpread: number;
  toSpread: number;
  direction: 1 | -1;
}

function getInitialMenuParams() {
  if (typeof window === 'undefined') {
    return { startOpen: false, initialSpread: 0, initialMobilePage: 0 };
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

  const resolvedMobilePage = parsedPage !== null ? parsedPage : parsedSpread * 2;
  const startOpen = openParam === '1' || spreadParam !== null || pageParam !== null;
  return {
    startOpen,
    initialSpread: parsedSpread,
    initialMobilePage: resolvedMobilePage,
  };
}

export function MenuBookExperience({ onBookOpenChange }: MenuBookExperienceProps = {}) {
  const init = useRef(getInitialMenuParams()).current;

  const [bookPhase, setBookPhase] = useState<BookPhase>(init.startOpen ? 'open' : 'closed');
  const [spreadIndex, setSpreadIndex] = useState<number>(init.initialSpread);
  const [mobilePageIndex, setMobilePageIndex] = useState<number>(init.initialMobilePage);
  const [desktopTurn, setDesktopTurn] = useState<DesktopTurnState | null>(null);
  const [mobileTurnDir, setMobileTurnDir] = useState<1 | -1>(1);
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Refs for GSAP 3D animations
  const desktopBookAssemblyRef = useRef<HTMLDivElement>(null);
  const desktopCoverLeafRef = useRef<HTMLDivElement>(null);
  const desktopCoverShadowRef = useRef<HTMLDivElement>(null);
  const turnLeafRef = useRef<HTMLDivElement>(null);
  const turnSheenRef = useRef<HTMLDivElement>(null);
  const turnCastShadowRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);

  // State-lock & queue refs so rapid clicks never overlap or break the 3D book
  const isAnimatingRef = useRef<boolean>(false);
  const pendingSpreadRef = useRef<number | null>(null);
  const pendingMobilePageRef = useRef<number | null>(null);
  const spreadIndexRef = useRef<number>(init.initialSpread);
  const mobilePageIndexRef = useRef<number>(init.initialMobilePage);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  spreadIndexRef.current = spreadIndex;
  mobilePageIndexRef.current = mobilePageIndex;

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

  const prevIsDesktopRef = useRef<boolean>(isDesktop);

  // Keep desktop spread & mobile page synchronized ONLY when breakpoint actually changes
  useEffect(() => {
    if (prevIsDesktopRef.current === isDesktop) return;
    prevIsDesktopRef.current = isDesktop;
    if (isDesktop) {
      setSpreadIndex(Math.floor(mobilePageIndexRef.current / 2));
    } else {
      setMobilePageIndex(spreadIndexRef.current * 2);
    }
  }, [isDesktop]);

  // Pre-warm genuine cake images once menu mounts
  useEffect(() => {
    const imgs = [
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

  // =========================================================================
  // Book Open & Close Choreography (CSS 3D Cover Hinge + GSAP)
  // =========================================================================
  const openBook = useCallback(() => {
    if (isAnimatingRef.current || bookPhase !== 'closed') return;
    isAnimatingRef.current = true;
    setBookPhase('opening');
  }, [bookPhase]);

  const closeBook = useCallback(() => {
    if (isAnimatingRef.current || bookPhase !== 'open') return;
    pendingSpreadRef.current = null;
    pendingMobilePageRef.current = null;
    setDesktopTurn(null);
    isAnimatingRef.current = true;
    setBookPhase('closing');
  }, [bookPhase]);

  useLayoutEffect(() => {
    if (bookPhase !== 'opening' && bookPhase !== 'closing') return;

    activeTlRef.current?.kill();

    if (!isDesktop || reducedMotion) {
      const el = mobileStageRef.current ?? desktopBookAssemblyRef.current;
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          setBookPhase(bookPhase === 'opening' ? 'open' : 'closed');
        },
      });
      activeTlRef.current = tl;
      if (el) {
        tl.fromTo(
          el,
          { opacity: 0.72, scale: bookPhase === 'opening' ? 0.96 : 1 },
          {
            opacity: 1,
            scale: 1,
            duration: reducedMotion ? 0.22 : 0.44,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      } else {
        tl.to({}, { duration: 0.05 });
      }
      return () => {
        tl.kill();
      };
    }

    // Desktop physical 3D front-cover opening & closing choreography
    const assembly = desktopBookAssemblyRef.current;
    const coverLeaf = desktopCoverLeafRef.current;
    const coverShadow = desktopCoverShadowRef.current;
    if (!assembly || !coverLeaf) {
      isAnimatingRef.current = false;
      setBookPhase(bookPhase === 'opening' ? 'open' : 'closed');
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        setBookPhase(bookPhase === 'opening' ? 'open' : 'closed');
      },
    });
    activeTlRef.current = tl;

    if (bookPhase === 'opening') {
      // Closed cover sits dead-center (assembly shifted -25% so right-half cover is centered)
      gsap.set(assembly, {
        xPercent: -25,
        rotateY: -12,
        rotateX: 4,
        scale: 0.94,
      });
      gsap.set(coverLeaf, { rotateY: 0 });
      if (coverShadow) gsap.set(coverShadow, { opacity: 0.55 });

      tl.to(
        assembly,
        {
          xPercent: 0,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.94,
          ease: 'power3.inOut',
        },
        0
      )
        .to(
          coverLeaf,
          {
            rotateY: -180,
            duration: 0.94,
            ease: 'power3.inOut',
          },
          0
        );

      if (coverShadow) {
        tl.to(
          coverShadow,
          {
            opacity: 0,
            duration: 0.62,
            ease: 'power2.out',
          },
          0.16
        );
      }
    } else {
      // Closing: fold front hardcover back from -180deg -> 0deg while returning to closed center poise
      gsap.set(assembly, {
        xPercent: 0,
        rotateY: 0,
        rotateX: 0,
        scale: 1,
      });
      gsap.set(coverLeaf, { rotateY: -180 });
      if (coverShadow) gsap.set(coverShadow, { opacity: 0 });

      tl.to(
        assembly,
        {
          xPercent: -25,
          rotateY: -12,
          rotateX: 4,
          scale: 0.94,
          duration: 0.84,
          ease: 'power3.inOut',
        },
        0
      ).to(
        coverLeaf,
        {
          rotateY: 0,
          duration: 0.84,
          ease: 'power3.inOut',
        },
        0
      );

      if (coverShadow) {
        tl.to(
          coverShadow,
          {
            opacity: 0.5,
            duration: 0.5,
            ease: 'power2.in',
          },
          0.2
        );
      }
    }

    return () => {
      tl.kill();
    };
  }, [bookPhase, isDesktop, reducedMotion]);

  // =========================================================================
  // Desktop Two-Page Spread Turn Logic + Rapid-Click Queue
  // =========================================================================
  const goToSpread = useCallback(
    (targetSpread: number) => {
      const clamped = Math.max(0, Math.min(BOOK_SPREADS.length - 1, targetSpread));
      if (bookPhase !== 'open') return;
      if (clamped === spreadIndexRef.current && !isAnimatingRef.current) return;

      if (isAnimatingRef.current) {
        pendingSpreadRef.current = clamped;
        return;
      }

      const direction: 1 | -1 = clamped > spreadIndexRef.current ? 1 : -1;
      isAnimatingRef.current = true;
      setDesktopTurn({
        fromSpread: spreadIndexRef.current,
        toSpread: clamped,
        direction,
      });
    },
    [bookPhase]
  );

  useLayoutEffect(() => {
    if (!desktopTurn) return;

    activeTlRef.current?.kill();
    const { toSpread, direction } = desktopTurn;

    if (reducedMotion) {
      setSpreadIndex(toSpread);
      setMobilePageIndex(toSpread * 2);
      setDesktopTurn(null);
      isAnimatingRef.current = false;
      const queued = pendingSpreadRef.current;
      if (queued !== null && queued !== toSpread) {
        pendingSpreadRef.current = null;
        goToSpread(queued);
      } else {
        pendingSpreadRef.current = null;
      }
      return;
    }

    const leaf = turnLeafRef.current;
    const sheen = turnSheenRef.current;
    const castShadow = turnCastShadowRef.current;

    if (!leaf) {
      setSpreadIndex(toSpread);
      setDesktopTurn(null);
      isAnimatingRef.current = false;
      return;
    }

    const startDeg = direction === 1 ? 0 : -180;
    const endDeg = direction === 1 ? -180 : 0;

    gsap.set(leaf, { rotateY: startDeg });
    if (sheen) gsap.set(sheen, { opacity: 0 });
    if (castShadow) gsap.set(castShadow, { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        spreadIndexRef.current = toSpread;
        setSpreadIndex(toSpread);
        setMobilePageIndex(toSpread * 2);
        setDesktopTurn(null);
        isAnimatingRef.current = false;

        const queued = pendingSpreadRef.current;
        if (queued !== null && queued !== toSpread) {
          pendingSpreadRef.current = null;
          goToSpread(queued);
        } else {
          pendingSpreadRef.current = null;
        }
      },
    });
    activeTlRef.current = tl;

    tl.to(
      leaf,
      {
        rotateY: endDeg,
        duration: 0.68,
        ease: 'power2.inOut',
      },
      0
    );

    if (sheen) {
      tl.to(sheen, { opacity: 0.28, duration: 0.34, ease: 'sine.out' }, 0).to(
        sheen,
        { opacity: 0, duration: 0.34, ease: 'sine.in' },
        0.34
      );
    }

    if (castShadow) {
      tl.to(castShadow, { opacity: 0.42, duration: 0.34, ease: 'sine.out' }, 0).to(
        castShadow,
        { opacity: 0, duration: 0.34, ease: 'sine.in' },
        0.34
      );
    }

    return () => {
      tl.kill();
    };
  }, [desktopTurn, goToSpread, reducedMotion]);

  // =========================================================================
  // Mobile Single-Page Turn Logic + Rapid-Click Queue
  // =========================================================================
  const goToMobilePage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(0, Math.min(BOOK_PAGES.length - 1, targetPage));
      if (bookPhase !== 'open') return;
      if (clamped === mobilePageIndexRef.current && !isAnimatingRef.current) return;

      if (isAnimatingRef.current) {
        pendingMobilePageRef.current = clamped;
        return;
      }

      const dir: 1 | -1 = clamped > mobilePageIndexRef.current ? 1 : -1;
      setMobileTurnDir(dir);
      isAnimatingRef.current = true;
      mobilePageIndexRef.current = clamped;
      setMobilePageIndex(clamped);
      setSpreadIndex(Math.floor(clamped / 2));

      const stage = mobileStageRef.current;
      if (!stage || reducedMotion) {
        isAnimatingRef.current = false;
        const queued = pendingMobilePageRef.current;
        if (queued !== null && queued !== clamped) {
          pendingMobilePageRef.current = null;
          goToMobilePage(queued);
        } else {
          pendingMobilePageRef.current = null;
        }
        return;
      }

      activeTlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
          const queued = pendingMobilePageRef.current;
          if (queued !== null && queued !== clamped) {
            pendingMobilePageRef.current = null;
            goToMobilePage(queued);
          } else {
            pendingMobilePageRef.current = null;
          }
        },
      });
      activeTlRef.current = tl;

      tl.fromTo(
        stage,
        {
          x: dir * 34,
          rotateY: dir * -10,
          opacity: 0.35,
        },
        {
          x: 0,
          rotateY: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    [bookPhase, reducedMotion]
  );

  // Unified Previous / Next / Category Jump handlers
  const handlePrev = useCallback(() => {
    if (bookPhase !== 'open') return;
    if (isDesktop) {
      if (spreadIndexRef.current > 0) {
        goToSpread(spreadIndexRef.current - 1);
      }
    } else if (mobilePageIndexRef.current > 0) {
      goToMobilePage(mobilePageIndexRef.current - 1);
    }
  }, [bookPhase, goToMobilePage, goToSpread, isDesktop]);

  const handleNext = useCallback(() => {
    if (bookPhase !== 'open') return;
    if (isDesktop) {
      if (spreadIndexRef.current < BOOK_SPREADS.length - 1) {
        goToSpread(spreadIndexRef.current + 1);
      }
    } else if (mobilePageIndexRef.current < BOOK_PAGES.length - 1) {
      goToMobilePage(mobilePageIndexRef.current + 1);
    }
  }, [bookPhase, goToMobilePage, goToSpread, isDesktop]);

  const handleCategoryJump = useCallback(
    (targetSpread: number, targetMobilePage: number) => {
      if (bookPhase === 'closed') {
        spreadIndexRef.current = targetSpread;
        mobilePageIndexRef.current = targetMobilePage;
        setSpreadIndex(targetSpread);
        setMobilePageIndex(targetMobilePage);
        openBook();
        return;
      }
      if (bookPhase !== 'open') return;
      if (isDesktop) {
        goToSpread(targetSpread);
      } else {
        goToMobilePage(targetMobilePage);
      }
    },
    [bookPhase, goToMobilePage, goToSpread, isDesktop, openBook]
  );

  // Inform parent when book is open so hero keyboard arrows pause cleanly
  useEffect(() => {
    onBookOpenChange?.(bookPhase !== 'closed');
  }, [bookPhase, onBookOpenChange]);

  // Smoothly scroll back up to the #home hero section (same page, no reload)
  const handleBackToTopClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const homeEl = document.getElementById('home');
      if (homeEl) {
        homeEl.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion]
  );

  // Keyboard navigation: Left/Right turn pages when open; Escape closes book in place
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (bookPhase !== 'open') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeBook();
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
  }, [bookPhase, closeBook, handleNext, handlePrev]);

  // Mobile swipe navigation
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1 || bookPhase !== 'open') return;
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

  // Resolve current visible spreads/pages during stationary & turning states
  const activeSpread = BOOK_SPREADS[spreadIndex];
  const activeCategoryId = isDesktop
    ? activeSpread.categoryId
    : BOOK_PAGES[mobilePageIndex].categoryId;

  const canGoPrev = isDesktop ? spreadIndex > 0 : mobilePageIndex > 0;
  const canGoNext = isDesktop
    ? spreadIndex < BOOK_SPREADS.length - 1
    : mobilePageIndex < BOOK_PAGES.length - 1;

  // Stationary base pages beneath the 3D turning leaf on desktop
  const stationaryLeftPage = desktopTurn
    ? desktopTurn.direction === 1
      ? BOOK_SPREADS[desktopTurn.fromSpread].leftPage
      : BOOK_SPREADS[desktopTurn.toSpread].leftPage
    : activeSpread.leftPage;

  const stationaryRightPage = desktopTurn
    ? desktopTurn.direction === 1
      ? BOOK_SPREADS[desktopTurn.toSpread].rightPage
      : BOOK_SPREADS[desktopTurn.fromSpread].rightPage
    : activeSpread.rightPage;

  // Front & back faces of the physical turning leaf
  const turnLeafFrontPage = desktopTurn
    ? desktopTurn.direction === 1
      ? BOOK_SPREADS[desktopTurn.fromSpread].rightPage
      : BOOK_SPREADS[desktopTurn.toSpread].rightPage
    : null;

  const turnLeafBackPage = desktopTurn
    ? desktopTurn.direction === 1
      ? BOOK_SPREADS[desktopTurn.toSpread].leftPage
      : BOOK_SPREADS[desktopTurn.fromSpread].leftPage
    : null;

  const isBookOpenOrAnimating = bookPhase !== 'closed';
  const showDesktopCoverHinge = bookPhase === 'opening' || bookPhase === 'closing';

  return (
    <section
      id="menu"
      aria-label="Vini Cakes — The Cake Book Interactive Menu"
      className="book-studio-backdrop relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip border-t border-[#e5bd86]/16 text-[#faf3e6]"
    >
      {/* Subtle top seam transition shadow separating the hero from the studio table */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 4, 2, 0.42) 0%, transparent 100%)',
        }}
      />

      {/* Subtle studio paper-grain ambience scoped to the menu section */}
      <div className="editorial-grain pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      {/* Screen-reader live region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {bookPhase === 'closed'
          ? 'The Cake Book is closed. Activate Open the Menu to browse all four categories.'
          : isDesktop
            ? `Open on ${activeSpread.categoryTitle}, pages ${activeSpread.leftPage.pageLabel} and ${activeSpread.rightPage.pageLabel}.`
            : `Open on ${BOOK_PAGES[mobilePageIndex].categoryTitle}, page ${BOOK_PAGES[mobilePageIndex].pageLabel} of 0${BOOK_PAGES.length}.`}
      </div>

      {/* TOP BAR: In-page Back to Top + Category Index (when open) + Close Book */}
      <header className="relative z-40 mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-3 px-4 pt-6 pb-2 sm:px-8 sm:pt-8">
        <a
          href="#home"
          onClick={handleBackToTopClick}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5bd86]/22 bg-[#2d1209]/75 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-[#faf3e6] no-underline backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 sm:text-sm"
        >
          <ArrowUp size={15} weight="bold" aria-hidden="true" />
          <span>Back to Showcase</span>
        </a>

        {/* Category Jump Tabs (visible when open on desktop) */}
        {bookPhase === 'open' && (
          <nav
            aria-label="Jump to menu category"
            className="hidden items-center gap-1 rounded-full border border-[#e5bd86]/20 bg-[#1a0a05]/75 p-1 backdrop-blur-md lg:flex"
          >
            {CATEGORY_JUMPS.map((cat) => {
              const isActive = activeCategoryId === cat.categoryId;
              return (
                <button
                  key={cat.categoryId}
                  type="button"
                  onClick={() => handleCategoryJump(cat.spreadIndex, cat.mobilePageIndex)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.02em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                    isActive
                      ? 'bg-[#faf3e6] text-[#361006] shadow-sm'
                      : 'text-[#ead7bc]/85 hover:text-[#faf3e6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Header Action: Close Book when open, subtle edition label when closed */}
        <div className="flex items-center gap-2">
          {bookPhase === 'open' ? (
            <button
              type="button"
              onClick={closeBook}
              aria-label="Close the menu book"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#e5bd86]/22 bg-[#2d1209]/75 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-[#faf3e6] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 sm:text-sm"
            >
              <X size={15} weight="bold" aria-hidden="true" />
              <span>Close Book</span>
            </button>
          ) : (
            <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-[#e5bd86]/70 sm:inline">
              {VINI_MENU_META.coverTitle}
            </span>
          )}
        </div>
      </header>

      {/* Mobile Category Jump Strip (when open below lg) */}
      {bookPhase === 'open' && !isDesktop && (
        <nav
          aria-label="Jump to menu category"
          className="no-scrollbar relative z-30 mx-auto flex w-full max-w-[540px] items-center gap-1.5 overflow-x-auto px-4 pt-1 pb-2"
        >
          {CATEGORY_JUMPS.map((cat) => {
            const isActive = activeCategoryId === cat.categoryId;
            return (
              <button
                key={cat.categoryId}
                type="button"
                onClick={() => handleCategoryJump(cat.spreadIndex, cat.mobilePageIndex)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex-shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  isActive
                    ? 'border-[#faf3e6] bg-[#faf3e6] text-[#361006]'
                    : 'border-[#e5bd86]/22 bg-[#291008]/75 text-[#ead7bc]'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </nav>
      )}

      {/* =====================================================================
          CENTER STAGE: CLOSED 3D HARDCOVER BOOK <-> OPEN TWO-PAGE / SINGLE-PAGE
          ===================================================================== */}
      <section className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-3 sm:px-8 sm:py-4">
        {/* ---------------- CLOSED BOOK STATE ---------------- */}
        {bookPhase === 'closed' && (
          <div className="flex flex-col items-center">
            <div className="book-scene-perspective relative flex items-center justify-center py-3 sm:py-5">
              {/* Soft grounded studio table contact shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-1/2 h-14 w-[82%] -translate-x-1/2 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(6, 1, 0, 0.88) 0%, rgba(16, 4, 1, 0.45) 56%, transparent 80%)',
                }}
              />

              {/* Physical 3D Closed Hardcover Assembly */}
              <div
                role="button"
                tabIndex={0}
                onClick={openBook}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBook();
                  }
                }}
                aria-label="Open Vini Cakes — The Cake Book"
                className="book-preserve-3d book-closed-idle group relative h-[430px] w-[310px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#faf3e6] sm:h-[550px] sm:w-[412px]"
              >
                {/* Back cover board (deepest Z-plane for realistic thickness) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-r-[14px] rounded-l-[3px] bg-[#1f0802]"
                  style={{
                    transform: 'translateZ(-28px) translateX(4px) translateY(3px)',
                    boxShadow: '24px 34px 54px rgba(4, 1, 0, 0.78)',
                  }}
                />

                {/* Left Curved 3D Hardcover Spine */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[30px] origin-left rounded-l-[3px]"
                  style={{
                    transform: 'rotateY(-90deg)',
                    background:
                      'linear-gradient(90deg, #1b0601 0%, #3d1408 44%, #57200e 68%, #230902 100%)',
                    boxShadow: 'inset 0 0 8px rgba(0,0,0,0.65)',
                  }}
                >
                  {/* Subtle embossed spine binding ribs */}
                  <span className="absolute inset-x-1 top-[18%] h-[2px] bg-[#e5bd86]/38" />
                  <span className="absolute inset-x-1 top-[21%] h-[1px] bg-[#120300]/70" />
                  <span className="absolute inset-x-1 bottom-[18%] h-[2px] bg-[#e5bd86]/38" />
                  <span className="absolute inset-x-1 bottom-[21%] h-[1px] bg-[#120300]/70" />
                </div>

                {/* Right Sculpted Cream Paper Page Block */}
                <div
                  aria-hidden="true"
                  className="book-page-edges-v absolute top-[6px] bottom-[6px] right-[1px] w-[26px] origin-right"
                  style={{
                    transform: 'rotateY(90deg) translateX(1px)',
                    boxShadow: 'inset 0 0 12px rgba(71, 14, 1, 0.28)',
                  }}
                />

                {/* Bottom Cream Paper Page Block */}
                <div
                  aria-hidden="true"
                  className="book-page-edges-h absolute right-[5px] bottom-[1px] left-[6px] h-[26px] origin-bottom"
                  style={{
                    transform: 'rotateX(-90deg) translateY(1px)',
                    boxShadow: 'inset 0 0 10px rgba(71, 14, 1, 0.34)',
                  }}
                />

                {/* Front Hardcover Face */}
                <div
                  className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1"
                  style={{
                    transform: 'translateZ(1px)',
                    boxShadow: '0 22px 46px rgba(6, 1, 0, 0.52)',
                  }}
                >
                  <MenuBookCover compact={!isDesktop} />
                </div>
              </div>
            </div>

            {/* Primary CTA: Open the Menu */}
            <div className="mt-5 flex flex-col items-center gap-2.5 sm:mt-7">
              <button
                type="button"
                onClick={openBook}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#faf3e6] px-7 py-3 text-sm font-semibold tracking-[0.01em] text-[#361006] shadow-[0_16px_34px_-10px_rgba(6,1,0,0.8)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#fff9ef] active:scale-95 sm:text-base"
              >
                <BookOpenText size={19} weight="bold" className="text-[#c94714]" aria-hidden="true" />
                <span>Open the Menu</span>
              </button>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#e5bd86]/70">
                4 categories · 37 handcrafted selections
              </p>
            </div>
          </div>
        )}

        {/* ---------------- DESKTOP OPEN / OPENING / CLOSING 3D TWO-PAGE BOOK ---------------- */}
        {isBookOpenOrAnimating && isDesktop && (
          <div className="relative flex w-full max-w-[1220px] items-center justify-center">
            {/* Left Page Turn Control */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev || bookPhase !== 'open'}
              aria-label="Previous spread"
              className={`mr-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#e5bd86]/25 bg-[#2d1209]/80 text-[#faf3e6] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:mr-6 ${
                canGoPrev && bookPhase === 'open'
                  ? 'opacity-100 hover:scale-105 hover:bg-[#47180a] active:scale-95'
                  : 'cursor-not-allowed opacity-30'
              }`}
            >
              <CaretLeft size={22} weight="bold" aria-hidden="true" />
            </button>

            {/* 3D Open Book Theatre */}
            <div className="book-scene-perspective relative flex w-full max-w-[1020px] items-center justify-center">
              {/* Grounded soft book table shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 left-1/2 h-14 w-[92%] -translate-x-1/2 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(5, 1, 0, 0.85) 0%, rgba(16, 4, 1, 0.4) 60%, transparent 82%)',
                }}
              />

              {/* Full Two-Page Physical Hardcover Spread Assembly */}
              <div
                ref={desktopBookAssemblyRef}
                className="book-preserve-3d relative h-[650px] w-full max-w-[1010px] xl:h-[680px]"
              >
                {/* Hardcover Outer Binding Board */}
                <div
                  aria-hidden="true"
                  className={`absolute -inset-[9px] rounded-[16px] bg-gradient-to-b from-[#451709] via-[#310e05] to-[#210802] shadow-[0_28px_60px_rgba(4,1,0,0.72)] transition-opacity duration-300 ${
                    showDesktopCoverHinge ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  {/* Visible center spine trough at top and bottom of binding */}
                  <div
                    className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(14,3,0,0.5) 0%, rgba(76,26,11,0.7) 50%, rgba(14,3,0,0.5) 100%)',
                    }}
                  />
                </div>

                {/* Stacked Cream Paper Edges on Left & Right Outer Margins */}
                {!showDesktopCoverHinge && (
                  <>
                    <div
                      aria-hidden="true"
                      className="book-page-edges-v pointer-events-none absolute inset-y-[4px] -left-[6px] w-[7px] rounded-l-[3px] shadow-inner"
                    />
                    <div
                      aria-hidden="true"
                      className="book-page-edges-v pointer-events-none absolute inset-y-[4px] -right-[6px] w-[7px] rounded-r-[3px] shadow-inner"
                    />
                  </>
                )}

                {/* Stationary Left Page (visible when open or mid-turn) */}
                <div
                  className={`absolute inset-y-0 left-0 w-1/2 ${
                    showDesktopCoverHinge ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <MenuPageContent page={stationaryLeftPage} side="left" />
                </div>

                {/* Stationary Right Page (always beneath cover during open/close hinge!) */}
                <div className="absolute inset-y-0 right-0 w-1/2">
                  <MenuPageContent
                    page={stationaryRightPage}
                    side="right"
                    onCloseBook={closeBook}
                  />
                  {/* Dynamic cover cast shadow when opening/closing */}
                  {showDesktopCoverHinge && (
                    <div
                      ref={desktopCoverShadowRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-r-[10px]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(18, 4, 1, 0.72) 0%, rgba(28, 8, 2, 0.35) 50%, transparent 100%)',
                      }}
                    />
                  )}
                </div>

                {/* Central Binding Spine Crease Line */}
                {!showDesktopCoverHinge && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[2px] -translate-x-1/2 bg-[#2b0b03]/30"
                  />
                )}

                {/* Hinging Double-Sided Hardcover Front Leaf (active during opening/closing) */}
                {showDesktopCoverHinge && (
                  <div
                    ref={desktopCoverLeafRef}
                    className="book-preserve-3d pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 origin-left will-change-transform"
                  >
                    {/* Front Cover Exterior */}
                    <div className="book-backface-hidden absolute inset-0 shadow-[0_18px_40px_rgba(6,1,0,0.5)]">
                      <MenuBookCover />
                    </div>
                    {/* Back of Front Cover seamlessly revealing the Left Page with zero visual pop */}
                    <div
                      className="book-backface-hidden absolute inset-0 shadow-[0_18px_36px_rgba(6,1,0,0.34)]"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <MenuPageContent page={activeSpread.leftPage} side="left" />
                    </div>
                  </div>
                )}

                {/* Dynamic Cast Shadow over Stationary Pages During Page Turn */}
                {desktopTurn && (
                  <div
                    ref={turnCastShadowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-25 rounded-[10px]"
                    style={{
                      background:
                        desktopTurn.direction === 1
                          ? 'linear-gradient(90deg, transparent 35%, rgba(26, 8, 2, 0.42) 50%, transparent 78%)'
                          : 'linear-gradient(90deg, transparent 22%, rgba(26, 8, 2, 0.42) 50%, transparent 65%)',
                    }}
                  />
                )}

                {/* Physical Double-Sided 3D Turning Leaf */}
                {desktopTurn && turnLeafFrontPage && turnLeafBackPage && (
                  <div
                    ref={turnLeafRef}
                    className="book-preserve-3d pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 origin-left will-change-transform"
                  >
                    {/* Front face of turning page (right-side page) */}
                    <div className="book-backface-hidden absolute inset-0 shadow-[0_12px_28px_rgba(24,6,1,0.28)]">
                      <MenuPageContent page={turnLeafFrontPage} side="right" />
                      <div
                        ref={turnSheenRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,250,240,0.42) 0%, rgba(255,250,240,0.08) 45%, rgba(44,14,4,0.12) 100%)',
                        }}
                      />
                    </div>
                    {/* Back face of turning page (left-side page) */}
                    <div
                      className="book-backface-hidden absolute inset-0 shadow-[0_12px_28px_rgba(24,6,1,0.28)]"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <MenuPageContent page={turnLeafBackPage} side="left" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Page Turn Control */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext || bookPhase !== 'open'}
              aria-label="Next spread"
              className={`ml-4 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#e5bd86]/25 bg-[#2d1209]/80 text-[#faf3e6] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:ml-6 ${
                canGoNext && bookPhase === 'open'
                  ? 'opacity-100 hover:scale-105 hover:bg-[#47180a] active:scale-95'
                  : 'cursor-not-allowed opacity-30'
              }`}
            >
              <CaretRight size={22} weight="bold" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* ---------------- MOBILE / TABLET SINGLE-PAGE BOOK VIEW (< 1024px) ---------------- */}
        {isBookOpenOrAnimating && !isDesktop && (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="book-scene-perspective relative mx-auto flex w-full max-w-[490px] flex-1 flex-col items-center justify-center"
          >
            <div
              ref={mobileStageRef}
              data-mobile-dir={mobileTurnDir}
              className="relative w-full min-h-[540px] rounded-[12px] bg-[#310e05] p-[6px] shadow-[0_24px_48px_rgba(4,1,0,0.7)]"
            >
              {/* Subtle stacked page edge thickness on right */}
              <div
                aria-hidden="true"
                className="book-page-edges-v pointer-events-none absolute inset-y-[8px] -right-[4px] w-[5px] rounded-r-[3px]"
              />
              <div className="min-h-[528px] w-full">
                <MenuPageContent
                  page={BOOK_PAGES[mobilePageIndex]}
                  side="single"
                  onCloseBook={closeBook}
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* BOTTOM FOOTER BAR: Page Indicator & Mobile Prev/Next Controls */}
      <footer className="relative z-30 mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 pt-1 pb-4 sm:px-8 sm:pb-6">
        {bookPhase === 'open' ? (
          <>
            {/* Mobile Prev button (desktop uses large side buttons) */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Previous page"
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#e5bd86]/25 bg-[#2d1209]/80 px-4 py-2 text-xs font-semibold text-[#faf3e6] lg:invisible ${
                canGoPrev ? 'opacity-100 active:scale-95' : 'cursor-not-allowed opacity-30'
              }`}
            >
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
              <span>Prev</span>
            </button>

            {/* Visible Page & Category Indicator */}
            <div className="mx-auto flex items-center gap-3 rounded-full border border-[#e5bd86]/18 bg-[#1b0a05]/75 px-4 py-2 backdrop-blur-md">
              <BookOpen size={15} weight="bold" className="text-[#e85b23]" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tabular-nums tracking-[0.06em] text-[#faf3e6]">
                {isDesktop
                  ? `Pages ${activeSpread.leftPage.pageLabel}–${activeSpread.rightPage.pageLabel} / 0${BOOK_PAGES.length}`
                  : `Page ${BOOK_PAGES[mobilePageIndex].pageLabel} / 0${BOOK_PAGES.length}`}
              </span>
              <span className="hidden h-3 w-[1px] bg-[#e5bd86]/25 sm:inline-block" aria-hidden="true" />
              <span className="hidden text-xs font-medium text-[#ead7bc]/85 sm:inline">
                {isDesktop ? activeSpread.categoryTitle : BOOK_PAGES[mobilePageIndex].categoryTitle}
              </span>
            </div>

            {/* Mobile Next button */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Next page"
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#e5bd86]/25 bg-[#2d1209]/80 px-4 py-2 text-xs font-semibold text-[#faf3e6] lg:invisible ${
                canGoNext ? 'opacity-100 active:scale-95' : 'cursor-not-allowed opacity-30'
              }`}
            >
              <span>Next</span>
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </>
        ) : (
          <div className="mx-auto text-center">
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#e5bd86]/65">
              {VINI_MENU_META.brandName} · {VINI_MENU_META.tagline}
            </span>
          </div>
        )}
      </footer>
    </section>
  );
}
