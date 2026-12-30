import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { FlavourItem } from '../data/flavours';

interface FlavourDecorationsProps {
  flavour: FlavourItem;
  reducedMotion: boolean;
  plane: 'back' | 'front';
  isVisible: boolean;
  isExiting?: boolean;
}

interface SpriteSlot {
  id: string;
  srcKey: 'fg1' | 'fg2' | 'bg1';
  className: string;
  imgClassName?: string;
  floatY: number;
  floatX: number;
  floatRot: number;
  duration: number;
  delay: number;
}

const FRONT_SLOTS: readonly SpriteSlot[] = [
  {
    id: 'fg-tr',
    srcKey: 'fg1',
    className: 'top-[8%] right-[4%] w-24 h-24 sm:w-28 sm:h-28 opacity-92',
    floatY: 5,
    floatX: -2,
    floatRot: 2.5,
    duration: 7.8,
    delay: 0,
  },
  {
    id: 'fg-br',
    srcKey: 'fg2',
    className: 'bottom-[11%] right-[3%] w-24 h-24 sm:w-28 sm:h-28 opacity-88',
    floatY: -5,
    floatX: -2,
    floatRot: -2.5,
    duration: 8.2,
    delay: 0.4,
  },
];

const BACK_SLOTS: readonly SpriteSlot[] = [
  {
    id: 'bg-tl',
    srcKey: 'bg1',
    className: 'hidden lg:block top-[15%] left-[9%] w-20 h-20 opacity-70',
    floatY: -4,
    floatX: 1.5,
    floatRot: -2,
    duration: 9.0,
    delay: 0.2,
  },
  {
    id: 'bg-bl',
    srcKey: 'bg1',
    className: 'hidden lg:block bottom-[16%] left-[11%] w-16 h-16 opacity-55',
    imgClassName: '-scale-x-100 rotate-45',
    floatY: 3.5,
    floatX: 1.5,
    floatRot: 2,
    duration: 9.6,
    delay: 0.5,
  },
];

/**
 * Shared data-driven photographic ingredient layers across all seven flavours.
 * Renders crisp flavour-specific foreground sprites (fg1, fg2) and defocused distant
 * background sprites (bg1) strictly around the cake perimeter, never over text or controls.
 */
export function FlavourDecorations({
  flavour,
  reducedMotion,
  plane,
  isVisible,
  isExiting = false,
}: FlavourDecorationsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ambientTweensRef = useRef<gsap.core.Tween[]>([]);
  const slots = plane === 'front' ? FRONT_SLOTS : BACK_SLOTS;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    ambientTweensRef.current = [];

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>('[data-decor-item]');

      if (isExiting) {
        gsap.to(items, {
          opacity: 0,
          y: reducedMotion ? 0 : -16,
          scale: reducedMotion ? 1 : 0.9,
          duration: reducedMotion ? 0.2 : 0.38,
          stagger: reducedMotion ? 0 : 0.03,
          ease: 'power2.in',
        });
        return;
      }

      if (reducedMotion) {
        gsap.fromTo(
          items,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out' }
        );
        return;
      }

      gsap.fromTo(
        items,
        { y: 10 },
        {
          y: 0,
          duration: 0.68,
          stagger: 0.05,
          ease: 'power3.out',
        }
      );

      items.forEach((item, idx) => {
        const slot = slots[idx];
        if (!slot) return;
        const tween = gsap.to(item, {
          y: slot.floatY,
          x: slot.floatX,
          rotation: slot.floatRot,
          duration: slot.duration,
          delay: 0.6 + slot.delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        ambientTweensRef.current.push(tween);
      });
    }, el);

    return () => {
      ambientTweensRef.current = [];
      ctx.revert();
    };
  }, [flavour.id, isExiting, plane, reducedMotion, slots]);

  useEffect(() => {
    ambientTweensRef.current.forEach((tween) => {
      if (isVisible && !reducedMotion) {
        tween.play();
      } else {
        tween.pause();
      }
    });
  }, [isVisible, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {slots.map((slot) => (
        <div
          key={`${flavour.id}-${plane}-${slot.id}`}
          data-decor-item
          className={`absolute will-change-transform ${slot.className}`}
          style={
            plane === 'front'
              ? { filter: `drop-shadow(4px 7px 9px ${flavour.decorSprites.fgShadow})` }
              : undefined
          }
        >
          <img
            src={flavour.decorSprites[slot.srcKey]}
            alt=""
            width={180}
            height={180}
            decoding="async"
            draggable={false}
            className={`h-full w-full object-contain select-none ${slot.imgClassName ?? ''}`}
          />
        </div>
      ))}
    </div>
  );
}
