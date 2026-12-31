export interface PromoOfferConfig {
  /** Flip to false after the New Year 2027 promotion ends to disable the popup completely */
  enabled: boolean;
  /** Delay in milliseconds before showing the popup after initial page load */
  delayMs: number;
  /** sessionStorage key ensuring the popup appears at most once per browser session */
  sessionStorageKey: string;
  /** Exact supplied promotional details — do not invent expiry dates, weights, or exclusions */
  eyebrow: string;
  headlineLines: readonly [string, string];
  valueLabel: string;
  fullOfferSummary: string;
  pureVegNote: string;
  shopName: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  targetSectionId: string;
  logoSrc: string;
  logoAlt: string;
  cakeImageSrc: string;
  cakeImageAlt: string;
}

export const NEW_YEAR_OFFER: PromoOfferConfig = {
  enabled: true,
  delayMs: 1200,
  sessionStorageKey: 'vini-cakes-new-year-2027-offer-seen',
  eyebrow: 'HAPPY NEW YEAR 2027',
  headlineLines: ['BUY A CAKE', 'GET A FREE GIFT'],
  valueLabel: 'GIFT WORTH ₹200',
  fullOfferSummary: 'Buy a cake and get a free gift worth ₹200.',
  pureVegNote: 'We sell only pure veg cakes.',
  shopName: 'The Vini Cake Shop',
  address: 'Vijay Yadav CHL, near Axis ATM, Appa Pada, Malad East, Mumbai, Maharashtra 400097, India',
  phoneDisplay: '+91 99203 01823',
  phoneHref: 'tel:+919920301823',
  primaryCtaLabel: 'Explore the Menu',
  secondaryCtaLabel: 'Call to Order',
  targetSectionId: 'menu',
  logoSrc: '/images/brand/vini-cakes-logo.png',
  logoAlt: 'Vini Cakes logo',
  cakeImageSrc: '/images/cakes/chocolate-truffle.webp',
  cakeImageAlt: 'Vini Cakes signature chocolate truffle celebration cake',
};
