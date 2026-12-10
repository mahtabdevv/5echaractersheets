import { CELESTIAL, CELESTIAL_CLASSES } from './products';

// Aapki character sheet PDFs yahan register hongi.
// 1) PDF ko /public/sheets/ folder mein daalein (e.g. public/sheets/classic-5e.pdf)
// 2) Preview image (optional) bhi wahin daalein (e.g. public/sheets/classic-5e.jpg)
// 3) Neeche entry add karein. `file` khali ho to card "Coming soon" dikhata hai.
// `categories` decide karti hain ke sheet kin pages par dikhegi:
//   'printable' -> homepage (/), 'fillable' -> /fillable-character-sheet/,
//   '2024' -> /2024-character-sheet/, 'class' -> /class-character-sheets/ (classSlug zaroori)
export type SheetCategory = 'printable' | 'fillable' | '2024' | 'class' | 'spell';

export interface Sheet {
  slug: string;
  title: string;
  edition: '2024' | '5e (2014)' | 'Any';
  fillable: boolean;
  pages: number | string; // e.g. 3 or '9-12'
  description: string;
  categories: SheetCategory[];
  classSlug?: string; // e.g. 'wizard' for class sheets
  file: string; // e.g. '/sheets/classic-5e.pdf'
  preview?: string; // e.g. '/sheets/classic-5e.jpg'
  etsyUrl?: string; // premium version on Etsy (listing URL); shows 'Get it on Etsy' button
  premium?: boolean; // paid product (Etsy only), shown with a Premium badge
}

// Free sheets: replace `file: ''` with the PDF path once the free PDFs are ready.
const FREE: Sheet[] = [
  { slug: 'classic-5e', title: 'Free 5e Character Sheet', edition: 'Any', fillable: false, pages: 3, description: 'A clean, printable 5e character sheet. Free PDF coming soon.', categories: ['printable'], file: '' },
  { slug: 'fillable-5e', title: 'Free Fillable 5e Character Sheet', edition: '2024', fillable: true, pages: 3, description: 'Type into the PDF and save your character. Free PDF coming soon.', categories: ['printable', 'fillable', '2024'], file: '' },
];

// Premium sheets sold on the QuillnBramble Etsy shop (see src/data/products.ts).
const PREMIUM: Sheet[] = [
  {
    slug: CELESTIAL.slug,
    title: CELESTIAL.shortName,
    edition: '2024',
    fillable: true,
    pages: '9-12',
    description: CELESTIAL.summary,
    categories: ['printable', 'fillable', '2024', 'spell'],
    file: '',
    preview: CELESTIAL.images[0].thumb,
    etsyUrl: CELESTIAL.etsyUrl,
    premium: true,
  },
  ...CELESTIAL_CLASSES.map((c): Sheet => ({
    slug: `celestial-${c.classSlug}`,
    title: `Celestial ${c.name} Sheet`,
    edition: '2024',
    fillable: true,
    pages: '9-12',
    description: c.blurb,
    categories: ['class'],
    classSlug: c.classSlug,
    file: '',
    preview: `/premium/celestial/celestial-${c.classSlug}-emblem.webp`,
    etsyUrl: c.etsyUrl,
    premium: true,
  })),
];

export const SHEETS: Sheet[] = [...FREE, ...PREMIUM];

export const sheetsIn = (cat: SheetCategory) => SHEETS.filter((s) => s.categories.includes(cat));
