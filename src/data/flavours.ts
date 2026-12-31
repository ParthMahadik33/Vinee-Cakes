export type FlavourSlug =
  | 'red-velvet'
  | 'chocolate-truffle'
  | 'mango'
  | 'pineapple'
  | 'strawberry-cake'
  | 'blueberry'
  | 'wedding-cake';

export interface FlavourThemeTokens {
  /** Primary ground colour (protected left text zone and base canvas) */
  bg: string;
  /** Flavour-specific right-side tonal colour-blocking depth */
  tonalBlock: string;
  /** Subtle outer edge vignette darkening for cinematic depth without muddying text */
  vignette: string;
  /** Accent swatch tone used behind active selector thumbnail */
  blockShape: string;
  /** Diffused low-contrast radial studio light directly behind the cake silhouette */
  spotMid: string;
  /** Inner soft warm/cool spotlight center supporting the cake silhouette */
  spotCore: string;
  /** Secondary tonal highlight surface */
  surface: string;
  /** Flavour accent colour */
  accent: string;
  /** Primary foreground ink */
  text: string;
  /** Secondary body copy ink */
  textMuted: string;
  /** Oversized readable editorial flavour heading colour */
  displayType: string;
  /** High-contrast eyebrow ink for small uppercase labels */
  eyebrowText: string;
  /** Restrained rim light separating the cake edge from the background */
  rimColor: string;
  /** RGB triplet for subtle angled studio key-light falloff */
  beamRgb: string;
  /** Grounded flavour-tinted shadow colour beneath the cake */
  cakeShadow: string;
  /** Tight darkest contact shadow directly underneath the cake base */
  cakeShadowDeep: string;
  /** Subtle hairline and divider colour */
  border: string;
  /** Arrow button resting surface */
  controlBg: string;
  /** Arrow button hover surface */
  controlHoverBg: string;
  /** Primary CTA fill */
  buttonBg: string;
  /** Primary CTA ink */
  buttonText: string;
  /** Bottom flavour selector container surface */
  selectorTrackBg: string;
  /** Active selector pill fill */
  selectorActiveBg: string;
  /** Active selector pill ink */
  selectorActiveText: string;
  /** Theme polarity */
  tone: 'dark' | 'light';
}

export interface FlavourProductLayout {
  /** Optical scale adjustment to balance visible cake silhouette with typography */
  scale: number;
  /** Optical vertical offset in px */
  offsetY: number;
  /** Perspective tilt in degrees for the grounded floor shadow */
  shadowTiltDeg: number;
  /** Bottom position percentage of the tight contact shadow inside the cake box */
  shadowBottomPct: number;
  /** Horizontal inset percentage for the tight contact shadow to match cake base width */
  shadowInsetPct: number;
  /** Subtle natural image filter tuning (exposure/saturation balance) */
  imageFilter?: string;
}

export interface FlavourDecorSprites {
  /** Upper-right foreground photographic ingredient sprite */
  fg1: string;
  /** Lower-right foreground photographic ingredient sprite */
  fg2: string;
  /** Distant defocused background ingredient sprite */
  bg1: string;
  /** Subtle drop shadow color for crisp foreground sprites */
  fgShadow: string;
}

export interface FlavourItem {
  id: FlavourSlug;
  order: number;
  indexLabel: string;
  name: string;
  displayLines: readonly [string] | readonly [string, string];
  tagline: string;
  description: string;
  image: string;
  thumb: string;
  alt: string;
  isPlaceholder: boolean;
  productLayout: FlavourProductLayout;
  decorSprites: FlavourDecorSprites;
  theme: FlavourThemeTokens;
}

export const FLAVOURS: readonly FlavourItem[] = [
  {
    id: 'red-velvet',
    order: 1,
    indexLabel: '01',
    name: 'Red Velvet',
    displayLines: ['RED', 'VELVET'],
    tagline: 'A timeless classic',
    description: 'Rich red sponge layered with smooth cream cheese frosting.',
    image: '/images/cakes/red-velvet.webp',
    thumb: '/images/cakes/thumbs/red-velvet.webp',
    alt: 'Vini Cakes Red Velvet cake with crimson sponge layers, cream cheese frosting swirls, and red velvet crumbs',
    isPlaceholder: false,
    productLayout: {
      scale: 1.0,
      offsetY: 0,
      shadowTiltDeg: -2,
      shadowBottomPct: 6.8,
      shadowInsetPct: 13,
    },
    decorSprites: {
      fg1: '/images/crumbs/rv-fg-1.webp',
      fg2: '/images/crumbs/rv-fg-2.webp',
      bg1: '/images/crumbs/rv-bg-1.webp',
      fgShadow: 'rgba(14, 1, 4, 0.56)',
    },
    theme: {
      bg: '#470917',
      tonalBlock: 'rgba(18, 2, 6, 0.28)',
      vignette: 'rgba(18, 2, 6, 0.72)',
      blockShape: '#7F152B',
      spotMid: 'rgba(132, 22, 46, 0.62)',
      spotCore: 'rgba(176, 42, 66, 0.34)',
      surface: '#6A1224',
      accent: '#E98D9A',
      text: '#FFF4EB',
      textMuted: 'rgba(255, 244, 235, 0.86)',
      displayType: '#FFF3E8',
      eyebrowText: '#F4A6B0',
      rimColor: 'rgba(255, 218, 194, 0.28)',
      beamRgb: '255, 214, 182',
      cakeShadow: 'rgba(16, 1, 5, 0.78)',
      cakeShadowDeep: 'rgba(10, 0, 3, 0.92)',
      border: 'rgba(255, 244, 235, 0.18)',
      controlBg: 'rgba(71, 9, 23, 0.72)',
      controlHoverBg: 'rgba(124, 20, 42, 0.94)',
      buttonBg: '#FFF4EB',
      buttonText: '#470917',
      selectorTrackBg: 'rgba(22, 2, 8, 0.66)',
      selectorActiveBg: '#FFF4EB',
      selectorActiveText: '#470917',
      tone: 'dark',
    },
  },
  {
    id: 'chocolate-truffle',
    order: 2,
    indexLabel: '02',
    name: 'Chocolate Truffle',
    displayLines: ['CHOCOLATE', 'TRUFFLE'],
    tagline: 'Velvety cocoa indulgence',
    description: 'Deep chocolate sponge enveloped in glossy hand finished truffle ganache.',
    image: '/images/cakes/chocolate-truffle.webp',
    thumb: '/images/cakes/thumbs/chocolate-truffle.webp',
    alt: 'Vini Cakes Chocolate Truffle cake coated in mirror glossy dark ganache with sculpted chocolate curls and cocoa truffles',
    isPlaceholder: false,
    productLayout: {
      scale: 0.97,
      offsetY: -2,
      shadowTiltDeg: 0,
      shadowBottomPct: 4.5,
      shadowInsetPct: 14,
      imageFilter: 'contrast(1.03) brightness(1.03)',
    },
    decorSprites: {
      fg1: '/images/crumbs/ct-fg-1.webp',
      fg2: '/images/crumbs/ct-fg-2.webp',
      bg1: '/images/crumbs/ct-bg-1.webp',
      fgShadow: 'rgba(6, 2, 1, 0.66)',
    },
    theme: {
      bg: '#1D0F0A',
      tonalBlock: 'rgba(8, 3, 1, 0.38)',
      vignette: 'rgba(7, 2, 1, 0.78)',
      blockShape: '#472518',
      spotMid: 'rgba(92, 48, 28, 0.66)',
      spotCore: 'rgba(154, 86, 48, 0.34)',
      surface: '#381C13',
      accent: '#D99E6A',
      text: '#FAF0E4',
      textMuted: 'rgba(250, 240, 228, 0.85)',
      displayType: '#F8EAE0',
      eyebrowText: '#E2AC7E',
      rimColor: 'rgba(246, 198, 146, 0.32)',
      beamRgb: '255, 202, 146',
      cakeShadow: 'rgba(6, 2, 1, 0.84)',
      cakeShadowDeep: 'rgba(3, 1, 0, 0.95)',
      border: 'rgba(250, 240, 228, 0.17)',
      controlBg: 'rgba(29, 15, 10, 0.74)',
      controlHoverBg: 'rgba(74, 39, 25, 0.94)',
      buttonBg: '#FAF0E4',
      buttonText: '#1D0F0A',
      selectorTrackBg: 'rgba(10, 4, 2, 0.70)',
      selectorActiveBg: '#FAF0E4',
      selectorActiveText: '#1D0F0A',
      tone: 'dark',
    },
  },
  {
    id: 'mango',
    order: 3,
    indexLabel: '03',
    name: 'Mango',
    displayLines: ['MANGO'],
    tagline: 'Bright tropical sweetness',
    description: 'Sunlit golden sponge layered with vibrant ripe mango cream and silky glaze.',
    image: '/images/cakes/mango.webp',
    thumb: '/images/cakes/thumbs/mango.webp',
    alt: 'Vini Cakes Mango cake layered with mango cream, golden glaze drips, fresh mango cubes, and mint leaves',
    isPlaceholder: false,
    productLayout: {
      scale: 0.98,
      offsetY: -2,
      shadowTiltDeg: 0,
      shadowBottomPct: 4.8,
      shadowInsetPct: 14,
    },
    decorSprites: {
      fg1: '/images/crumbs/mg-fg-1.webp',
      fg2: '/images/crumbs/mg-fg-2.webp',
      bg1: '/images/crumbs/mg-bg-1.webp',
      fgShadow: 'rgba(92, 44, 4, 0.34)',
    },
    theme: {
      bg: '#EEA512',
      tonalBlock: 'rgba(192, 104, 6, 0.24)',
      vignette: 'rgba(136, 66, 4, 0.34)',
      blockShape: '#FFD65E',
      spotMid: 'rgba(255, 224, 122, 0.70)',
      spotCore: 'rgba(255, 246, 198, 0.44)',
      surface: '#F7B72A',
      accent: '#4C7A2B',
      text: '#3A1D0A',
      textMuted: 'rgba(58, 29, 10, 0.86)',
      displayType: '#3A1D0A',
      eyebrowText: '#662806',
      rimColor: 'rgba(255, 250, 224, 0.42)',
      beamRgb: '255, 246, 204',
      cakeShadow: 'rgba(84, 40, 4, 0.44)',
      cakeShadowDeep: 'rgba(60, 26, 2, 0.68)',
      border: 'rgba(58, 29, 10, 0.18)',
      controlBg: 'rgba(255, 244, 210, 0.68)',
      controlHoverBg: 'rgba(255, 244, 210, 0.96)',
      buttonBg: '#3A1D0A',
      buttonText: '#FFF8E8',
      selectorTrackBg: 'rgba(58, 29, 10, 0.14)',
      selectorActiveBg: '#3A1D0A',
      selectorActiveText: '#FFF8E8',
      tone: 'light',
    },
  },
  {
    id: 'pineapple',
    order: 4,
    indexLabel: '04',
    name: 'Pineapple',
    displayLines: ['PINEAPPLE'],
    tagline: 'Fresh orchard radiance',
    description: 'Airy sponge paired with bright golden pineapple layers and light whipped cream.',
    image: '/images/cakes/pineapple.webp',
    thumb: '/images/cakes/thumbs/pineapple.webp',
    alt: 'Vini Cakes Pineapple cake frosted in light vanilla cream with golden glaze drips, fanned pineapple wedges, and green leaf tips',
    isPlaceholder: false,
    productLayout: {
      scale: 0.97,
      offsetY: -2,
      shadowTiltDeg: 0,
      shadowBottomPct: 4.5,
      shadowInsetPct: 14,
    },
    decorSprites: {
      fg1: '/images/crumbs/pn-fg-1.webp',
      fg2: '/images/crumbs/pn-fg-2.webp',
      bg1: '/images/crumbs/pn-bg-1.webp',
      fgShadow: 'rgba(64, 54, 12, 0.30)',
    },
    theme: {
      bg: '#DCD078',
      tonalBlock: 'rgba(154, 138, 48, 0.24)',
      vignette: 'rgba(98, 86, 22, 0.32)',
      blockShape: '#F5ECAE',
      spotMid: 'rgba(252, 246, 204, 0.76)',
      spotCore: 'rgba(255, 253, 232, 0.50)',
      surface: '#E8DE92',
      accent: '#48682B',
      text: '#2B2812',
      textMuted: 'rgba(43, 40, 18, 0.85)',
      displayType: '#2B2812',
      eyebrowText: '#3A5420',
      rimColor: 'rgba(255, 253, 234, 0.46)',
      beamRgb: '255, 252, 226',
      cakeShadow: 'rgba(58, 50, 12, 0.40)',
      cakeShadowDeep: 'rgba(40, 34, 8, 0.62)',
      border: 'rgba(43, 40, 18, 0.18)',
      controlBg: 'rgba(253, 250, 232, 0.70)',
      controlHoverBg: 'rgba(253, 250, 232, 0.96)',
      buttonBg: '#2B2812',
      buttonText: '#FCF9E6',
      selectorTrackBg: 'rgba(43, 40, 18, 0.13)',
      selectorActiveBg: '#2B2812',
      selectorActiveText: '#FCF9E6',
      tone: 'light',
    },
  },
  {
    id: 'strawberry-cake',
    order: 5,
    indexLabel: '05',
    name: 'Strawberry Cake',
    displayLines: ['STRAWBERRY', 'CAKE'],
    tagline: 'Soft blush berry charm',
    description: 'Tender sponge layered with fresh strawberry compote and airy blush cream.',
    image: '/images/cakes/strawberry-cake.webp',
    thumb: '/images/cakes/thumbs/strawberry-cake.webp',
    alt: 'Vini Cakes Strawberry Cake frosted in blush buttercream with ruby compote drips, piped swirls, and fresh halved strawberries',
    isPlaceholder: false,
    productLayout: {
      scale: 0.97,
      offsetY: -2,
      shadowTiltDeg: 0,
      shadowBottomPct: 4.5,
      shadowInsetPct: 14,
    },
    decorSprites: {
      fg1: '/images/crumbs/st-fg-1.webp',
      fg2: '/images/crumbs/st-fg-2.webp',
      bg1: '/images/crumbs/st-bg-1.webp',
      fgShadow: 'rgba(84, 16, 40, 0.34)',
    },
    theme: {
      bg: '#E89AB2',
      tonalBlock: 'rgba(176, 68, 104, 0.25)',
      vignette: 'rgba(116, 30, 60, 0.36)',
      blockShape: '#FBD5E1',
      spotMid: 'rgba(253, 224, 234, 0.74)',
      spotCore: 'rgba(255, 244, 248, 0.48)',
      surface: '#F0B2C5',
      accent: '#A81E46',
      text: '#4A1428',
      textMuted: 'rgba(74, 20, 40, 0.86)',
      displayType: '#4A1428',
      eyebrowText: '#7A1538',
      rimColor: 'rgba(255, 236, 242, 0.44)',
      beamRgb: '255, 238, 245',
      cakeShadow: 'rgba(82, 16, 40, 0.42)',
      cakeShadowDeep: 'rgba(56, 10, 26, 0.64)',
      border: 'rgba(74, 20, 40, 0.17)',
      controlBg: 'rgba(255, 246, 249, 0.70)',
      controlHoverBg: 'rgba(255, 246, 249, 0.96)',
      buttonBg: '#4A1428',
      buttonText: '#FFF5F8',
      selectorTrackBg: 'rgba(74, 20, 40, 0.13)',
      selectorActiveBg: '#4A1428',
      selectorActiveText: '#FFF5F8',
      tone: 'light',
    },
  },
  {
    id: 'blueberry',
    order: 6,
    indexLabel: '06',
    name: 'Blueberry',
    displayLines: ['BLUEBERRY'],
    tagline: 'Lush twilight berries',
    description: 'Delicate sponge swirled with sweet blueberry reduction and velvety lavender cream.',
    image: '/images/cakes/blueberry.webp',
    thumb: '/images/cakes/thumbs/blueberry.webp',
    alt: 'Vini Cakes Blueberry cake coated in lavender buttercream with glossy dark blueberry compote drips and fresh bloomed blueberries',
    isPlaceholder: false,
    productLayout: {
      scale: 0.97,
      offsetY: -2,
      shadowTiltDeg: 0,
      shadowBottomPct: 4.5,
      shadowInsetPct: 14,
    },
    decorSprites: {
      fg1: '/images/crumbs/bb-fg-1.webp',
      fg2: '/images/crumbs/bb-fg-2.webp',
      bg1: '/images/crumbs/bb-bg-1.webp',
      fgShadow: 'rgba(16, 11, 42, 0.56)',
    },
    theme: {
      bg: '#3A326B',
      tonalBlock: 'rgba(20, 14, 48, 0.36)',
      vignette: 'rgba(16, 12, 38, 0.76)',
      blockShape: '#7A70B8',
      spotMid: 'rgba(124, 114, 190, 0.62)',
      spotCore: 'rgba(176, 168, 236, 0.34)',
      surface: '#584E91',
      accent: '#D6D0FF',
      text: '#F7F5FF',
      textMuted: 'rgba(247, 245, 255, 0.86)',
      displayType: '#F4F1FF',
      eyebrowText: '#DCD6FF',
      rimColor: 'rgba(226, 220, 255, 0.32)',
      beamRgb: '218, 214, 255',
      cakeShadow: 'rgba(16, 11, 42, 0.72)',
      cakeShadowDeep: 'rgba(10, 6, 28, 0.90)',
      border: 'rgba(247, 245, 255, 0.22)',
      controlBg: 'rgba(43, 35, 82, 0.74)',
      controlHoverBg: 'rgba(86, 76, 142, 0.94)',
      buttonBg: '#F7F5FF',
      buttonText: '#352D61',
      selectorTrackBg: 'rgba(22, 17, 46, 0.64)',
      selectorActiveBg: '#F7F5FF',
      selectorActiveText: '#352D61',
      tone: 'dark',
    },
  },
  {
    id: 'wedding-cake',
    order: 7,
    indexLabel: '07',
    name: 'Wedding Cake',
    displayLines: ['WEDDING', 'CAKE'],
    tagline: 'Crafted for grand moments',
    description: 'Sculpted tiered sponge finished in luminous ivory buttercream and delicate floral touches.',
    image: '/images/cakes/wedding-cake.webp',
    thumb: '/images/cakes/thumbs/wedding-cake.webp',
    alt: 'Vini Cakes three tier Wedding Cake in warm ivory buttercream with subtle gold leaf accents, ivory garden roses, and sage eucalyptus',
    isPlaceholder: false,
    productLayout: {
      scale: 1.07,
      offsetY: -4,
      shadowTiltDeg: 0,
      shadowBottomPct: 3.8,
      shadowInsetPct: 21,
    },
    decorSprites: {
      fg1: '/images/crumbs/wc-fg-1.webp',
      fg2: '/images/crumbs/wc-fg-2.webp',
      bg1: '/images/crumbs/wc-bg-1.webp',
      fgShadow: 'rgba(54, 40, 26, 0.22)',
    },
    theme: {
      bg: '#EFE6D7',
      tonalBlock: 'rgba(182, 162, 134, 0.26)',
      vignette: 'rgba(116, 94, 66, 0.30)',
      blockShape: '#FFFDF8',
      spotMid: 'rgba(255, 253, 248, 0.82)',
      spotCore: 'rgba(255, 255, 252, 0.56)',
      surface: '#F5EEE0',
      accent: '#9C7B42',
      text: '#3A2E23',
      textMuted: 'rgba(58, 46, 35, 0.84)',
      displayType: '#3A2E23',
      eyebrowText: '#6B5028',
      rimColor: 'rgba(255, 254, 248, 0.50)',
      beamRgb: '255, 250, 236',
      cakeShadow: 'rgba(54, 40, 26, 0.34)',
      cakeShadowDeep: 'rgba(40, 28, 16, 0.54)',
      border: 'rgba(58, 46, 35, 0.16)',
      controlBg: 'rgba(255, 253, 248, 0.78)',
      controlHoverBg: 'rgba(255, 253, 248, 0.98)',
      buttonBg: '#3A2E23',
      buttonText: '#FFFBF4',
      selectorTrackBg: 'rgba(58, 46, 35, 0.12)',
      selectorActiveBg: '#3A2E23',
      selectorActiveText: '#FFFBF4',
      tone: 'light',
    },
  },
] as const;

export const DEFAULT_FLAVOUR_ID: FlavourSlug = 'strawberry-cake';

export const DEFAULT_FLAVOUR_INDEX = Math.max(
  0,
  FLAVOURS.findIndex((f) => f.id === DEFAULT_FLAVOUR_ID)
);

export function getWrappedIndex(index: number, total: number = FLAVOURS.length): number {
  return ((index % total) + total) % total;
}

export function getFlavourIndexBySlug(slug: string | null | undefined): number {
  if (!slug) return DEFAULT_FLAVOUR_INDEX;
  const idx = FLAVOURS.findIndex((f) => f.id === slug.toLowerCase());
  return idx >= 0 ? idx : DEFAULT_FLAVOUR_INDEX;
}

export function themeToCssVars(theme: FlavourThemeTokens): Record<string, string> {
  return {
    '--theme-bg': theme.bg,
    '--theme-tonal-block': theme.tonalBlock,
    '--theme-vignette': theme.vignette,
    '--theme-block-shape': theme.blockShape,
    '--theme-spot-mid': theme.spotMid,
    '--theme-spot-core': theme.spotCore,
    '--theme-surface': theme.surface,
    '--theme-accent': theme.accent,
    '--theme-text': theme.text,
    '--theme-text-muted': theme.textMuted,
    '--theme-display': theme.displayType,
    '--theme-eyebrow': theme.eyebrowText,
    '--theme-rim': theme.rimColor,
    '--theme-cake-shadow': theme.cakeShadow,
    '--theme-cake-shadow-deep': theme.cakeShadowDeep,
    '--theme-border': theme.border,
    '--theme-control-bg': theme.controlBg,
    '--theme-control-hover-bg': theme.controlHoverBg,
    '--theme-btn-bg': theme.buttonBg,
    '--theme-btn-text': theme.buttonText,
    '--theme-selector-track': theme.selectorTrackBg,
    '--theme-selector-active-bg': theme.selectorActiveBg,
    '--theme-selector-active-text': theme.selectorActiveText,
  };
}
