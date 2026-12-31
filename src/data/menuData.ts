export type MenuCategoryId =
  | 'regular-counter-cake'
  | 'premium-cakes'
  | 'pastry'
  | 'special-cake';

export type PricingMode = 'weight-pair' | 'single-price';

export interface MenuProduct {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  seasonal?: boolean;
  /** Exact listed price for 500 gm (in INR) — only for weight-pair categories */
  price500g?: number;
  /** Exact listed price for 1 Kg (in INR) — only for weight-pair categories */
  price1kg?: number;
  /** Exact single listed price (in INR) — only for Pastry and Special Cake */
  singlePrice?: number;
  /** Verified genuine matching cake photograph (only set when an exact match exists) */
  image?: string;
  /** Verified genuine matching cake thumbnail */
  thumb?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  chapterLabel: string;
  title: string;
  shortLabel: string;
  pricingMode: PricingMode;
  items: readonly MenuProduct[];
}

export type BookPageKind = 'category' | 'special' | 'brand-showcase';

export type EditorialFeatureLayout =
  | 'top-duo'
  | 'bottom-hero'
  | 'top-split-hero'
  | 'top-triptych'
  | 'bottom-duo';

export interface EditorialVisualPlate {
  id: string;
  label: string;
  image: string;
  /** Exact price readout or seasonal label from source data — never invented copy */
  meta?: string;
  seasonal?: boolean;
  /** Soft studio backdrop tint harmonized with warm ivory paper */
  tint: string;
}

export interface BookPageSpec {
  pageNumber: number;
  pageLabel: string;
  chapterLabel: string;
  kind: BookPageKind;
  categoryId: MenuCategoryId;
  categoryTitle: string;
  isContinuation?: boolean;
  pricingMode?: PricingMode;
  items: readonly MenuProduct[];
  featureLayout?: EditorialFeatureLayout;
  featureCaption?: string;
  visualPlates?: readonly EditorialVisualPlate[];
}

export interface BookSpreadSpec {
  spreadIndex: number;
  chapterLabel: string;
  categoryId: MenuCategoryId;
  categoryTitle: string;
  leftPage: BookPageSpec;
  rightPage: BookPageSpec;
}

export const VINI_MENU_META = {
  brandName: 'Vini Cakes',
  logoSrc: '/images/brand/vini-cakes-logo.png',
  logoAlt: 'Vini Cakes logo',
  coverTitle: 'THE CAKE BOOK',
  tagline: 'Fresh • Delicious • Made with Love',
} as const;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Single source of truth for all 4 categories and all 37 priced products,
 * transcribed verbatim from vini_cakes_menu.html.
 * Strawberry Cake and Wedding Cake are intentionally excluded because they
 * are not priced in the supplied menu source.
 */
export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: 'regular-counter-cake',
    chapterLabel: 'Chapter 01',
    title: 'Regular Counter Cake',
    shortLabel: 'Regular',
    pricingMode: 'weight-pair',
    items: [
      {
        id: 'reg-pineapple',
        name: 'Pineapple',
        categoryId: 'regular-counter-cake',
        price500g: 380,
        price1kg: 750,
        image: '/images/cakes/pineapple.webp',
        thumb: '/images/cakes/thumbs/pineapple.webp',
      },
      {
        id: 'reg-blueberry',
        name: 'Blueberry',
        categoryId: 'regular-counter-cake',
        price500g: 380,
        price1kg: 750,
        image: '/images/cakes/blueberry.webp',
        thumb: '/images/cakes/thumbs/blueberry.webp',
      },
      {
        id: 'reg-butter-scotch',
        name: 'Butter Scotch',
        categoryId: 'regular-counter-cake',
        price500g: 380,
        price1kg: 750,
      },
      {
        id: 'reg-black-forest',
        name: 'Black Forest',
        categoryId: 'regular-counter-cake',
        price500g: 380,
        price1kg: 750,
      },
      {
        id: 'reg-white-forest',
        name: 'White Forest',
        categoryId: 'regular-counter-cake',
        price500g: 440,
        price1kg: 880,
      },
      {
        id: 'reg-swiss-chocolate',
        name: 'Swiss Chocolate',
        categoryId: 'regular-counter-cake',
        price500g: 450,
        price1kg: 900,
      },
      {
        id: 'reg-oreo-chocolate',
        name: 'Oreo Chocolate',
        categoryId: 'regular-counter-cake',
        price500g: 450,
        price1kg: 900,
      },
      {
        id: 'reg-mocha-walnut',
        name: 'Mocha Walnut',
        categoryId: 'regular-counter-cake',
        price500g: 480,
        price1kg: 960,
      },
      {
        id: 'reg-chocolate-crunch',
        name: 'Chocolate Crunch',
        categoryId: 'regular-counter-cake',
        price500g: 480,
        price1kg: 960,
      },
      {
        id: 'reg-chocolate-truffle',
        name: 'Chocolate Truffle',
        categoryId: 'regular-counter-cake',
        price500g: 480,
        price1kg: 960,
        image: '/images/cakes/chocolate-truffle.webp',
        thumb: '/images/cakes/thumbs/chocolate-truffle.webp',
      },
    ],
  },
  {
    id: 'premium-cakes',
    chapterLabel: 'Chapter 02',
    title: 'Premium Cakes',
    shortLabel: 'Premium',
    pricingMode: 'weight-pair',
    items: [
      {
        id: 'prem-chocolate-fruit',
        name: 'Chocolate Fruit',
        categoryId: 'premium-cakes',
        price500g: 500,
        price1kg: 1000,
      },
      {
        id: 'prem-chocolate-temptation',
        name: 'Chocolate Temptation',
        categoryId: 'premium-cakes',
        price500g: 500,
        price1kg: 1000,
      },
      {
        id: 'prem-chocolate-chocochips',
        name: 'Chocolate Chocochips',
        categoryId: 'premium-cakes',
        price500g: 500,
        price1kg: 1000,
      },
      {
        id: 'prem-roasted-almond',
        name: 'Roasted Almond',
        categoryId: 'premium-cakes',
        price500g: 500,
        price1kg: 1000,
      },
      {
        id: 'prem-mix-fruit',
        name: 'Mix Fruit',
        categoryId: 'premium-cakes',
        price500g: 500,
        price1kg: 1000,
      },
      {
        id: 'prem-chocolate-fantasy',
        name: 'Chocolate Fantasy',
        categoryId: 'premium-cakes',
        seasonal: true,
        price500g: 550,
        price1kg: 1100,
      },
      {
        id: 'prem-red-velvet',
        name: 'Red Velvet',
        categoryId: 'premium-cakes',
        price500g: 550,
        price1kg: 1100,
        image: '/images/cakes/red-velvet.webp',
        thumb: '/images/cakes/thumbs/red-velvet.webp',
      },
      {
        id: 'prem-royal-chocolate',
        name: 'Royal Chocolate',
        categoryId: 'premium-cakes',
        price500g: 550,
        price1kg: 1100,
      },
      {
        id: 'prem-swiss-truffle',
        name: 'Swiss Truffle',
        categoryId: 'premium-cakes',
        price500g: 550,
        price1kg: 1100,
      },
      {
        id: 'prem-triple-chocolate',
        name: 'Triple Chocolate',
        categoryId: 'premium-cakes',
        price500g: 550,
        price1kg: 1100,
      },
      {
        id: 'prem-mango',
        name: 'Mango',
        categoryId: 'premium-cakes',
        seasonal: true,
        price500g: 600,
        price1kg: 1200,
        image: '/images/cakes/mango.webp',
        thumb: '/images/cakes/thumbs/mango.webp',
      },
      {
        id: 'prem-dutch-truffle',
        name: 'Dutch Truffle',
        categoryId: 'premium-cakes',
        price500g: 660,
        price1kg: 1320,
      },
      {
        id: 'prem-rasmalai',
        name: 'Rasmalai',
        categoryId: 'premium-cakes',
        price500g: 660,
        price1kg: 1320,
      },
    ],
  },
  {
    id: 'pastry',
    chapterLabel: 'Chapter 03',
    title: 'Pastry',
    shortLabel: 'Pastries',
    pricingMode: 'single-price',
    items: [
      { id: 'pas-chocolate-truffle', name: 'Chocolate Truffle', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-swiss-chocolate', name: 'Swiss Chocolate', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-pineapple', name: 'Pineapple', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-blueberry', name: 'Blueberry', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-butter-scotch', name: 'Butter Scotch', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-white-forest', name: 'White Forest', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-black-forest', name: 'Black Forest', categoryId: 'pastry', singlePrice: 70 },
      { id: 'pas-mix-fruit', name: 'Mix Fruit', categoryId: 'pastry', singlePrice: 80 },
      { id: 'pas-dutch-truffle', name: 'Dutch Truffle', categoryId: 'pastry', singlePrice: 80 },
      { id: 'pas-red-velvet', name: 'Red Velvet', categoryId: 'pastry', singlePrice: 80 },
      { id: 'pas-mango', name: 'Mango', categoryId: 'pastry', seasonal: true, singlePrice: 80 },
    ],
  },
  {
    id: 'special-cake',
    chapterLabel: 'Chapter 04',
    title: 'Special Cake',
    shortLabel: 'Special',
    pricingMode: 'single-price',
    items: [
      { id: 'spec-photo-cake', name: 'Photo Cake', categoryId: 'special-cake', singlePrice: 1000 },
      { id: 'spec-doll-cake', name: 'Doll Cake', categoryId: 'special-cake', singlePrice: 1350 },
      { id: 'spec-customize-cake', name: 'Customize Cake', categoryId: 'special-cake', singlePrice: 1350 },
    ],
  },
] as const;

/** Signature verified cake photography shared across editorial brand plates */
export const SIGNATURE_GALLERY_PLATES: readonly EditorialVisualPlate[] = [
  {
    id: 'sig-red-velvet',
    label: 'Red Velvet',
    image: '/images/cakes/red-velvet.webp',
    tint: 'radial-gradient(circle at 50% 45%, rgba(127, 21, 43, 0.14) 0%, rgba(242, 229, 208, 0.72) 78%)',
  },
  {
    id: 'sig-chocolate-truffle',
    label: 'Chocolate Truffle',
    image: '/images/cakes/chocolate-truffle.webp',
    tint: 'radial-gradient(circle at 50% 45%, rgba(71, 20, 6, 0.15) 0%, rgba(242, 229, 208, 0.72) 78%)',
  },
  {
    id: 'sig-mango',
    label: 'Mango',
    image: '/images/cakes/mango.webp',
    seasonal: true,
    tint: 'radial-gradient(circle at 50% 45%, rgba(238, 165, 18, 0.18) 0%, rgba(242, 229, 208, 0.72) 78%)',
  },
  {
    id: 'sig-pineapple',
    label: 'Pineapple',
    image: '/images/cakes/pineapple.webp',
    tint: 'radial-gradient(circle at 50% 45%, rgba(206, 192, 88, 0.2) 0%, rgba(242, 229, 208, 0.72) 78%)',
  },
  {
    id: 'sig-blueberry',
    label: 'Blueberry',
    image: '/images/cakes/blueberry.webp',
    tint: 'radial-gradient(circle at 50% 45%, rgba(78, 66, 148, 0.16) 0%, rgba(242, 229, 208, 0.72) 78%)',
  },
] as const;

const [regularCat, premiumCat, pastryCat, specialCat] = MENU_CATEGORIES;

export const BOOK_PAGES: readonly BookPageSpec[] = [
  {
    pageNumber: 1,
    pageLabel: '01',
    chapterLabel: regularCat.chapterLabel,
    kind: 'category',
    categoryId: regularCat.id,
    categoryTitle: regularCat.title,
    isContinuation: false,
    pricingMode: regularCat.pricingMode,
    items: regularCat.items.slice(0, 5),
    featureLayout: 'top-duo',
    visualPlates: [
      {
        id: 'reg-plate-pineapple',
        label: 'Pineapple',
        image: '/images/cakes/pineapple.webp',
        meta: '₹380 · ₹750',
        tint: 'radial-gradient(circle at 50% 46%, rgba(218, 204, 102, 0.26) 0%, rgba(246, 236, 217, 0.88) 76%)',
      },
      {
        id: 'reg-plate-blueberry',
        label: 'Blueberry',
        image: '/images/cakes/blueberry.webp',
        meta: '₹380 · ₹750',
        tint: 'radial-gradient(circle at 50% 46%, rgba(92, 78, 162, 0.18) 0%, rgba(246, 236, 217, 0.88) 76%)',
      },
    ],
  },
  {
    pageNumber: 2,
    pageLabel: '02',
    chapterLabel: regularCat.chapterLabel,
    kind: 'category',
    categoryId: regularCat.id,
    categoryTitle: regularCat.title,
    isContinuation: true,
    pricingMode: regularCat.pricingMode,
    items: regularCat.items.slice(5, 10),
    featureLayout: 'bottom-hero',
    visualPlates: [
      {
        id: 'reg-plate-truffle',
        label: 'Chocolate Truffle',
        image: '/images/cakes/chocolate-truffle.webp',
        meta: '500 gm ₹480  ·  1 Kg ₹960',
        tint: 'radial-gradient(circle at 38% 50%, rgba(84, 34, 14, 0.22) 0%, rgba(243, 231, 210, 0.92) 76%)',
      },
    ],
  },
  {
    pageNumber: 3,
    pageLabel: '03',
    chapterLabel: premiumCat.chapterLabel,
    kind: 'category',
    categoryId: premiumCat.id,
    categoryTitle: premiumCat.title,
    isContinuation: false,
    pricingMode: premiumCat.pricingMode,
    items: premiumCat.items.slice(0, 7),
    featureLayout: 'top-split-hero',
    visualPlates: [
      {
        id: 'prem-plate-red-velvet',
        label: 'Red Velvet',
        image: '/images/cakes/red-velvet.webp',
        meta: '500 gm ₹550  ·  1 Kg ₹1,100',
        tint: 'radial-gradient(circle at 36% 50%, rgba(132, 22, 46, 0.2) 0%, rgba(245, 232, 214, 0.92) 76%)',
      },
    ],
  },
  {
    pageNumber: 4,
    pageLabel: '04',
    chapterLabel: premiumCat.chapterLabel,
    kind: 'category',
    categoryId: premiumCat.id,
    categoryTitle: premiumCat.title,
    isContinuation: true,
    pricingMode: premiumCat.pricingMode,
    items: premiumCat.items.slice(7, 13),
    featureLayout: 'bottom-hero',
    visualPlates: [
      {
        id: 'prem-plate-mango',
        label: 'Mango',
        seasonal: true,
        image: '/images/cakes/mango.webp',
        meta: '500 gm ₹600  ·  1 Kg ₹1,200',
        tint: 'radial-gradient(circle at 38% 50%, rgba(238, 165, 18, 0.24) 0%, rgba(246, 236, 216, 0.92) 76%)',
      },
    ],
  },
  {
    pageNumber: 5,
    pageLabel: '05',
    chapterLabel: pastryCat.chapterLabel,
    kind: 'category',
    categoryId: pastryCat.id,
    categoryTitle: pastryCat.title,
    isContinuation: false,
    pricingMode: pastryCat.pricingMode,
    items: pastryCat.items.slice(0, 6),
    featureLayout: 'top-triptych',
    featureCaption: 'Flavour Reference',
    visualPlates: [
      {
        id: 'pas-ref-truffle',
        label: 'Chocolate Truffle',
        image: '/images/cakes/chocolate-truffle.webp',
        meta: '₹70',
        tint: 'radial-gradient(circle at 50% 48%, rgba(78, 30, 12, 0.16) 0%, rgba(245, 235, 216, 0.88) 78%)',
      },
      {
        id: 'pas-ref-pineapple',
        label: 'Pineapple',
        image: '/images/cakes/pineapple.webp',
        meta: '₹70',
        tint: 'radial-gradient(circle at 50% 48%, rgba(212, 198, 92, 0.22) 0%, rgba(245, 235, 216, 0.88) 78%)',
      },
      {
        id: 'pas-ref-blueberry',
        label: 'Blueberry',
        image: '/images/cakes/blueberry.webp',
        meta: '₹70',
        tint: 'radial-gradient(circle at 50% 48%, rgba(86, 72, 152, 0.17) 0%, rgba(245, 235, 216, 0.88) 78%)',
      },
    ],
  },
  {
    pageNumber: 6,
    pageLabel: '06',
    chapterLabel: pastryCat.chapterLabel,
    kind: 'category',
    categoryId: pastryCat.id,
    categoryTitle: pastryCat.title,
    isContinuation: true,
    pricingMode: pastryCat.pricingMode,
    items: pastryCat.items.slice(6, 11),
    featureLayout: 'bottom-duo',
    featureCaption: 'Flavour Reference',
    visualPlates: [
      {
        id: 'pas-ref-red-velvet',
        label: 'Red Velvet',
        image: '/images/cakes/red-velvet.webp',
        meta: '₹80',
        tint: 'radial-gradient(circle at 50% 46%, rgba(132, 22, 46, 0.16) 0%, rgba(245, 234, 216, 0.88) 78%)',
      },
      {
        id: 'pas-ref-mango',
        label: 'Mango',
        seasonal: true,
        image: '/images/cakes/mango.webp',
        meta: '₹80',
        tint: 'radial-gradient(circle at 50% 46%, rgba(238, 165, 18, 0.22) 0%, rgba(245, 234, 216, 0.88) 78%)',
      },
    ],
  },
  {
    pageNumber: 7,
    pageLabel: '07',
    chapterLabel: specialCat.chapterLabel,
    kind: 'special',
    categoryId: specialCat.id,
    categoryTitle: specialCat.title,
    isContinuation: false,
    pricingMode: specialCat.pricingMode,
    items: specialCat.items,
  },
  {
    pageNumber: 8,
    pageLabel: '08',
    chapterLabel: specialCat.chapterLabel,
    kind: 'brand-showcase',
    categoryId: specialCat.id,
    categoryTitle: VINI_MENU_META.brandName,
    items: [],
    visualPlates: SIGNATURE_GALLERY_PLATES,
  },
] as const;

export const BOOK_SPREADS: readonly BookSpreadSpec[] = [
  {
    spreadIndex: 0,
    chapterLabel: 'Chapter 01',
    categoryId: 'regular-counter-cake',
    categoryTitle: 'Regular Counter Cake',
    leftPage: BOOK_PAGES[0],
    rightPage: BOOK_PAGES[1],
  },
  {
    spreadIndex: 1,
    chapterLabel: 'Chapter 02',
    categoryId: 'premium-cakes',
    categoryTitle: 'Premium Cakes',
    leftPage: BOOK_PAGES[2],
    rightPage: BOOK_PAGES[3],
  },
  {
    spreadIndex: 2,
    chapterLabel: 'Chapter 03',
    categoryId: 'pastry',
    categoryTitle: 'Pastry',
    leftPage: BOOK_PAGES[4],
    rightPage: BOOK_PAGES[5],
  },
  {
    spreadIndex: 3,
    chapterLabel: 'Chapter 04',
    categoryId: 'special-cake',
    categoryTitle: 'Special Cake',
    leftPage: BOOK_PAGES[6],
    rightPage: BOOK_PAGES[7],
  },
] as const;

export const CATEGORY_JUMPS: readonly {
  categoryId: MenuCategoryId;
  chapterNum: string;
  label: string;
  shortLabel: string;
  spreadIndex: number;
  mobilePageIndex: number;
  itemCount: number;
}[] = [
  {
    categoryId: 'regular-counter-cake',
    chapterNum: '01',
    label: 'Regular Counter Cake',
    shortLabel: 'Regular',
    spreadIndex: 0,
    mobilePageIndex: 0,
    itemCount: 10,
  },
  {
    categoryId: 'premium-cakes',
    chapterNum: '02',
    label: 'Premium Cakes',
    shortLabel: 'Premium',
    spreadIndex: 1,
    mobilePageIndex: 2,
    itemCount: 13,
  },
  {
    categoryId: 'pastry',
    chapterNum: '03',
    label: 'Pastry',
    shortLabel: 'Pastries',
    spreadIndex: 2,
    mobilePageIndex: 4,
    itemCount: 11,
  },
  {
    categoryId: 'special-cake',
    chapterNum: '04',
    label: 'Special Cake',
    shortLabel: 'Special',
    spreadIndex: 3,
    mobilePageIndex: 6,
    itemCount: 3,
  },
] as const;
