import type { FlavourItem } from '../data/flavours';

interface CinematicLightLayerProps {
  flavour: FlavourItem;
  reducedMotion: boolean;
  isVisible: boolean;
}

/**
 * Pure GPU-composited diffused studio key-light falloff aimed subtly behind the right cake zone.
 * Zero canvas starfield dots, zero harsh rectangular seams, and zero pulsing/flashing.
 */
export function CinematicLightLayer({
  flavour,
  reducedMotion,
  isVisible,
}: CinematicLightLayerProps) {
  const isLight = flavour.theme.tone === 'light';
  const beamAlpha = isLight ? 0.11 : 0.16;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle angled upper-left studio softbox key light falling gently onto the cake silhouette */}
      <div
        className={`absolute inset-0 ${
          reducedMotion || !isVisible ? '' : 'studio-light-drift'
        }`}
        style={{
          background: `radial-gradient(ellipse 46% 58% at 69% 38%, rgba(${flavour.theme.beamRgb}, ${beamAlpha}) 0%, rgba(${flavour.theme.beamRgb}, ${(beamAlpha * 0.35).toFixed(3)}) 44%, transparent 74%)`,
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
}
