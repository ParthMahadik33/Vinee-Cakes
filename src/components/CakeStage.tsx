import { useState } from 'react';
import type { RefObject } from 'react';
import type { FlavourItem } from '../data/flavours';

interface CakeStageProps {
  activeFlavour: FlavourItem;
  outgoingFlavour: FlavourItem | null;
  incomingLayerRef: RefObject<HTMLDivElement | null>;
  outgoingLayerRef: RefObject<HTMLDivElement | null>;
  parallaxStageRef: RefObject<HTMLDivElement | null>;
  tiltContainerRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  isActive: boolean;
}

/**
 * Shared 2.5D product stage driven by per-flavour optical layout configuration:
 * - Adapts optical scale, vertical offset, and grounded shadow width/tilt to each cake silhouette
 * - Three-layer grounded table-plane shadow stack (tight contact rim, ambient occlusion pool, soft directional cast)
 * - Soft ambient depth shadow behind the lower-right silhouette & restrained warm/cool rim glow
 */
export function CakeStage({
  activeFlavour,
  outgoingFlavour,
  incomingLayerRef,
  outgoingLayerRef,
  parallaxStageRef,
  tiltContainerRef,
  reducedMotion,
  isActive,
}: CakeStageProps) {
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});
  const layout = activeFlavour.productLayout;

  const markFailed = (slug: string) => {
    setFailedSlugs((prev) => ({ ...prev, [slug]: true }));
  };

  const shadowInset = `${layout.shadowInsetPct}%`;
  const midShadowInset = `${Math.max(6, layout.shadowInsetPct - 4)}%`;
  const broadLeftInset = `${Math.max(4, layout.shadowInsetPct - 6)}%`;
  const broadRightInset = `${Math.max(2, layout.shadowInsetPct - 10)}%`;
  const shadowRotate = `rotate(${layout.shadowTiltDeg}deg)`;

  return (
    <div
      className="relative mx-auto flex w-full max-w-[270px] sm:max-w-[360px] md:max-w-[420px] lg:max-w-[500px] xl:max-w-[560px] 2xl:max-w-[610px] items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* Fixed aspect ratio bounding box prevents layout shift across all seven cake silhouettes */}
      <div
        ref={parallaxStageRef}
        className="relative aspect-square w-full max-h-[38svh] sm:max-h-[46svh] lg:max-h-[64svh] xl:max-h-[68svh] will-change-transform"
      >
        {/* 1. Soft ambient depth shadow tucked behind the lower-right cake contour */}
        <div
          className="pointer-events-none absolute top-[22%] right-[7%] bottom-[9%] left-[18%] rounded-full blur-3xl opacity-58"
          style={{ backgroundColor: 'var(--theme-cake-shadow)' }}
          aria-hidden="true"
        />

        {/* 2. Restrained rim light softly grazing the upper-right contour */}
        <div
          className="pointer-events-none absolute top-[7%] right-[8%] bottom-[30%] left-[26%] rounded-full blur-2xl opacity-72"
          style={{
            background:
              'radial-gradient(ellipse at 66% 28%, var(--theme-rim) 0%, transparent 66%)',
          }}
          aria-hidden="true"
        />

        {/* 3a. Broad soft directional ground shadow stretching gently lower-right */}
        <div
          className="pointer-events-none absolute h-[14.5%] rounded-full blur-2xl opacity-76 transition-all duration-700"
          style={{
            left: broadLeftInset,
            right: broadRightInset,
            bottom: `${Math.max(0.5, layout.shadowBottomPct - 5.2)}%`,
            transform: shadowRotate,
            background:
              'radial-gradient(ellipse at 50% 48%, var(--theme-cake-shadow) 0%, transparent 74%)',
          }}
          aria-hidden="true"
        />

        {/* 3b. Elliptical ambient occlusion cradling the cake's base curve */}
        <div
          className="pointer-events-none absolute h-[9.2%] rounded-full blur-lg opacity-86 transition-all duration-700"
          style={{
            left: midShadowInset,
            right: midShadowInset,
            bottom: `${Math.max(1.5, layout.shadowBottomPct - 2.2)}%`,
            transform: shadowRotate,
            background:
              'radial-gradient(ellipse at 48% 50%, var(--theme-cake-shadow-deep) 0%, var(--theme-cake-shadow) 54%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* 3c. Tight grounded contact shadow directly beneath the cake base rim */}
        <div
          className="pointer-events-none absolute h-[4.6%] rounded-full blur-[5px] opacity-92 transition-all duration-700"
          style={{
            left: shadowInset,
            right: shadowInset,
            bottom: `${layout.shadowBottomPct}%`,
            transform: shadowRotate,
            background:
              'radial-gradient(ellipse at 46% 50%, var(--theme-cake-shadow-deep) 0%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle 2.5D depth tilt container */}
        <div
          ref={tiltContainerRef}
          className="relative h-full w-full will-change-transform"
        >
          {/* Outgoing cake layer (mounted only during flavour transition) */}
          {outgoingFlavour && !failedSlugs[outgoingFlavour.id] && (
            <div
              ref={outgoingLayerRef}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-2 will-change-transform"
              aria-hidden="true"
            >
              <img
                src={outgoingFlavour.image}
                alt=""
                width={1000}
                height={1000}
                decoding="async"
                draggable={false}
                className="h-full w-full object-contain select-none"
                style={{
                  transform: `translateY(${outgoingFlavour.productLayout.offsetY}px) scale(${outgoingFlavour.productLayout.scale})`,
                  filter: 'drop-shadow(12px 20px 22px var(--theme-cake-shadow))',
                }}
              />
            </div>
          )}

          {/* Active / incoming photorealistic cake layer with per-silhouette optical balance */}
          <div
            ref={incomingLayerRef}
            className="absolute inset-0 z-20 flex items-center justify-center p-2 will-change-transform"
          >
            {failedSlugs[activeFlavour.id] ? (
              <div
                className="flex h-[78%] w-[78%] flex-col items-center justify-center rounded-full border p-8 text-center"
                style={{
                  backgroundColor: 'var(--theme-surface)',
                  borderColor: 'var(--theme-border)',
                  color: 'var(--theme-text)',
                }}
              >
                <span className="caption-3 opacity-85">{activeFlavour.name}</span>
                <span className="body-6 mt-2 opacity-75">Cake visual unavailable</span>
              </div>
            ) : (
              <div
                className={`relative h-full w-full ${
                  reducedMotion
                    ? ''
                    : `cake-gentle-float ${!isActive ? '[animation-play-state:paused]' : ''}`
                }`}
              >
                <img
                  src={activeFlavour.image}
                  alt={activeFlavour.alt}
                  width={1000}
                  height={1000}
                  decoding="sync"
                  fetchPriority="high"
                  draggable={false}
                  onError={() => markFailed(activeFlavour.id)}
                  className="relative z-10 h-full w-full object-contain select-none"
                  style={{
                    transform: `translateY(${layout.offsetY}px) scale(${layout.scale})`,
                    filter: `${layout.imageFilter ? `${layout.imageFilter} ` : ''}drop-shadow(12px 20px 22px var(--theme-cake-shadow))`,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
