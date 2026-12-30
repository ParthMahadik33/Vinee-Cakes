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
  title: string;
  shortLabel: string;
  pricingMode: PricingMode;
  items: readonly MenuProduct[];
}

export type BookPageKind = 'category' | 'special' | 'colophon';

export interface BookPageSpec {
  pageNumber: number;
  pageLabel: string;
  kind: BookPageKind;
  categoryId?: MenuCategoryId;
  categoryTitle: string;
  isContinuation?: boolean;
  pricingMode?: PricingMode;
  items: readonly MenuProduct[];
  /** Genuine product photo(s) showcased on this page where an exact match exists */
  featuredPlates?: readonly {
    productId: string;
    name: string;
    image: string;
    priceNote: string;
  }[];
}

export interface BookSpreadSpec {
  spreadIndex: number;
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

const [regularCat, premiumCat, pastryCat, specialCat] = MENU_CATEGORIES;

export const BOOK_PAGES: readonly BookPageSpec[] = [
  {
    pageNumber: 1,
    pageLabel: '01',
    kind: 'category',
    categoryId: regularCat.id,
    categoryTitle: regularCat.title,
    isContinuation: false,
    pricingMode: regularCat.pricingMode,
    items: regularCat.items.slice(0, 5),
    featuredPlates: [
      {
        productId: 'reg-pineapple',
        name: 'Pineapple',
        image: '/images/cakes/pineapple.webp',
        priceNote: '₹380 / ₹750',
      },
      {
        productId: 'reg-blueberry',
        name: 'Blueberry',
        image: '/images/cakes/blueberry.webp',
        priceNote: '₹380 / ₹750',
      },
    ],
  },
  {
    pageNumber: 2,
    pageLabel: '02',
    kind: 'category',
    categoryId: regularCat.id,
    categoryTitle: regularCat.title,
    isContinuation: true,
    pricingMode: regularCat.pricingMode,
    items: regularCat.items.slice(5, 10),
    featuredPlates: [
      {
        productId: 'reg-chocolate-truffle',
        name: 'Chocolate Truffle',
        image: '/images/cakes/chocolate-truffle.webp',
        priceNote: '₹480 / ₹960',
      },
    ],
  },
  {
    pageNumber: 3,
    pageLabel: '03',
    kind: 'category',
    categoryId: premiumCat.id,
    categoryTitle: premiumCat.title,
    isContinuation: false,
    pricingMode: premiumCat.pricingMode,
    items: premiumCat.items.slice(0, 7),
    featuredPlates: [
      {
        productId: 'prem-red-velvet',
        name: 'Red Velvet',
        image: '/images/cakes/red-velvet.webp',
        priceNote: '₹550 / ₹1,100',
      },
    ],
  },
  {
    pageNumber: 4,
    pageLabel: '04',
    kind: 'category',
    categoryId: premiumCat.id,
    categoryTitle: premiumCat.title,
    isContinuation: true,
    pricingMode: premiumCat.pricingMode,
    items: premiumCat.items.slice(7, 13),
    featuredPlates: [
      {
        productId: 'prem-mango',
        name: 'Mango (Seasonal)',
        image: '/images/cakes/mango.webp',
        priceNote: '₹600 / ₹1,200',
      },
    ],
  },
  {
    pageNumber: 5,
    pageLabel: '05',
    kind: 'category',
    categoryId: pastryCat.id,
    categoryTitle: pastryCat.title,
    isContinuation: false,
    pricingMode: pastryCat.pricingMode,
    items: pastryCat.items.slice(0, 6),
  },
  {
    pageNumber: 6,
    pageLabel: '06',
    kind: 'category',
    categoryId: pastryCat.id,
    categoryTitle: pastryCat.title,
    isContinuation: true,
    pricingMode: pastryCat.pricingMode,
    items: pastryCat.items.slice(6, 11),
  },
  {
    pageNumber: 7,
    pageLabel: '07',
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
    kind: 'colophon',
    categoryId: specialCat.id,
    categoryTitle: VINI_MENU_META.brandName,
    items: [],
  },
] as const;

export const BOOK_SPREADS: readonly BookSpreadSpec[] = [
  {
    spreadIndex: 0,
    categoryId: 'regular-counter-cake',
    categoryTitle: 'Regular Counter Cake',
    leftPage: BOOK_PAGES[0],
    rightPage: BOOK_PAGES[1],
  },
  {
    spreadIndex: 1,
    categoryId: 'premium-cakes',
    categoryTitle: 'Premium Cakes',
    leftPage: BOOK_PAGES[2],
    rightPage: BOOK_PAGES[3],
  },
  {
    spreadIndex: 2,
    categoryId: 'pastry',
    categoryTitle: 'Pastry',
    leftPage: BOOK_PAGES[4],
    rightPage: BOOK_PAGES[5],
  },
  {
    spreadIndex: 3,
    categoryId: 'special-cake',
    categoryTitle: 'Special Cake',
    leftPage: BOOK_PAGES[6],
    rightPage: BOOK_PAGES[7],
  },
] as const;

export const CATEGORY_JUMPS: readonly {
  categoryId: MenuCategoryId;
  label: string;
  shortLabel: string;
  spreadIndex: number;
  mobilePageIndex: number;
  itemCount: number;
}[] = [
  {
    categoryId: 'regular-counter-cake',
    label: 'Regular Counter Cake',
    shortLabel: 'Regular',
    spreadIndex: 0,
    mobilePageIndex: 0,
    itemCount: 10,
  },
  {
    categoryId: 'premium-cakes',
    label: 'Premium Cakes',
    shortLabel: 'Premium',
    spreadIndex: 1,
    mobilePageIndex: 2,
    itemCount: 13,
  },
  {
    categoryId: 'pastry',
    label: 'Pastry',
    shortLabel: 'Pastries',
    spreadIndex: 2,
    mobilePageIndex: 4,
    itemCount: 11,
  },
  {
    categoryId: 'special-cake',
    label: 'Special Cake',
    shortLabel: 'Special',
    spreadIndex: 3,
    mobilePageIndex: 6,
    itemCount: 3,
  },
] as const;
