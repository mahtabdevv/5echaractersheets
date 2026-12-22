// Shop page copy (/premium-character-sheets/). CONTENT lives here; LAYOUT lives in src/pages/premium-character-sheets.astro.
// Keep every key — the layout depends on this shape.
//
// Target keywords: premium 5e character sheet, dnd character sheet printable, 5e character sheet pdf,
// fillable 5e character sheet, class character sheet.
//
// Fact rules: only facts that are in src/data/products.ts. No prices (Etsy prices change), no reviews,
// ratings or sales counts. No external links except Etsy (the layout builds those with etsyLink).

import { CELESTIAL, FANTASY_JOURNAL, type Product } from '../data/products';

const fact = (p: Product, label: string): string => p.facts.find((f) => f.label === label)?.value ?? '';

export interface ShopCollectionCopy {
  slug: string; // matches Product.slug in products.ts
  kicker: string;
  soldAs: string;
}

export interface ShopContent {
  updated: string; // ISO date: "Updated Month Year" + dateModified
  seo: { title: string; description: string };
  breadcrumb: string;
  hero: {
    eyebrow: string;
    h1: string;
    answer: string; // 40–60 word answer-first paragraph (AEO)
    primaryCta: string; // opens the Etsy shop
    secondaryCta: { label: string; href: string };
    trustPoints: string[];
  };
  collections: {
    h2: string;
    answer: string;
    items: ShopCollectionCopy[];
    featuresLabel: string;
    factsLabel: string;
    cta: string;
  };
  classes: {
    h2: string;
    answer: string;
    cta: string;
    guideLabel: string; // "What a {class} tracks" link to /class-character-sheets/#slug
  };
  compare: {
    h2: string;
    answer: string;
    columns: { label: string; a: string; b: string };
    rows: { label: string; a: string; b: string }[];
  };
  steps: {
    h2: string;
    answer: string;
    items: { title: string; desc: string }[];
  };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const SHOP: ShopContent = {
  updated: '2026-12-22',
  seo: {
    title: 'Premium 5e Character Sheets: Fillable & Printable PDF',
    description:
      'Premium 5e character sheets for all 12 classes, built for the 2024 rules. Fillable and printable PDFs in A5, Half Letter and US Letter. Instant Etsy download.',
  },
  breadcrumb: 'Premium Character Sheets',
  hero: {
    eyebrow: 'QuillnBramble on Etsy',
    h1: 'Premium 5e Character Sheets',
    answer:
      '5e Character Sheets sells premium 5e character sheets through its QuillnBramble shop on Etsy. Each set covers all 12 classes for the 2024 rules, as fillable and printable PDFs in A5, Half Letter and US Letter. Buy on Etsy, download instantly, then type into the PDF or print it at home.',
    primaryCta: 'Shop on Etsy',
    secondaryCta: { label: 'See the collections', href: '#collections' },
    trustPoints: ['Instant digital download', 'Fillable and printable', '2024 rules', '3 sizes'],
  },
  collections: {
    h2: 'Which premium character sheets can you buy?',
    answer:
      'There are two full sets. Both cover all 12 classes, come in two editions and three sizes, and are delivered as instant PDF downloads from Etsy.',
    items: [
      { slug: CELESTIAL.slug, kicker: 'Ink & Starlight edition', soldAs: 'Full set of 12 classes, or one class at a time' },
      { slug: FANTASY_JOURNAL.slug, kicker: 'Sheets + 20-page journal', soldAs: 'Bundle: 12 class sheets and the journal' },
    ],
    featuresLabel: "What's inside",
    factsLabel: 'At a glance',
    cta: 'View on Etsy',
  },
  classes: {
    h2: 'Can I buy a character sheet for just one class?',
    answer:
      'Yes. Each Celestial class character sheet is also sold on its own. Every class has its own constellation emblem, its class resource tracker, and its saves and hit die already marked.',
    cta: 'View on Etsy',
    guideLabel: 'What it tracks',
  },
  compare: {
    h2: 'Which set is right for you?',
    answer:
      'Pick Celestial for a starry, ink-sketch look or a single class. Pick the Fantasy bundle if you keep an A5 binder and want a campaign journal next to your sheet.',
    columns: { label: 'Feature', a: 'Celestial', b: 'Fantasy Journal Bundle' },
    rows: [
      { label: 'Look', a: 'Ink-sketch celestial, a constellation per class', b: 'Gold-framed high fantasy, cream and gold' },
      { label: 'Rules', a: fact(CELESTIAL, 'Rules'), b: fact(FANTASY_JOURNAL, 'Rules') },
      { label: 'Classes', a: fact(CELESTIAL, 'Classes'), b: fact(FANTASY_JOURNAL, 'Classes') },
      { label: 'Extras', a: 'Level 1-20 progression page for every class', b: '20-page character journal' },
      { label: 'Files', a: fact(CELESTIAL, 'Files'), b: fact(FANTASY_JOURNAL, 'Files') },
      { label: 'Sizes', a: fact(CELESTIAL, 'Sizes'), b: fact(FANTASY_JOURNAL, 'Sizes') },
      { label: 'Editions', a: fact(CELESTIAL, 'Editions'), b: fact(FANTASY_JOURNAL, 'Editions') },
      { label: 'Sold as', a: 'Full set, or one class at a time', b: 'Bundle only' },
    ],
  },
  steps: {
    h2: 'How does buying a premium sheet work?',
    answer: 'You buy and download on Etsy. The files are yours as soon as checkout is done.',
    items: [
      { title: 'Buy on Etsy', desc: 'Open the listing in the QuillnBramble shop and check out on Etsy.' },
      { title: 'Download instantly', desc: 'Etsy makes the files available right after checkout, from your Purchases page and the order email.' },
      { title: 'Fill in or print', desc: 'Type into the PDF on a computer, tablet or phone, or print it and write by hand.' },
    ],
  },
  faq: {
    h2: 'Premium character sheet FAQ',
    items: [
      {
        q: 'What do I get when I buy a premium character sheet?',
        a: 'You get PDF files for all 12 classes in Midnight (dark) and Print (light) editions. The Celestial set is 72 PDFs in 3 ZIP files, one per size. The Fantasy bundle is 78 PDFs plus a Start Here guide, including a 20-page character journal.',
      },
      {
        q: 'Are the sheets fillable, and which apps work?',
        a: 'Yes. Both sets are form-fillable PDFs. Use a PDF reader that supports forms, such as Adobe Acrobat Reader, on a computer, tablet or phone. The Fantasy sheets also work with GoodNotes and Notability if you write with a stylus.',
      },
      {
        q: 'What paper sizes are included?',
        a: 'Three: A5, Half Letter and US Letter. A5 fits six-ring binders. Every class is its own PDF, so you can reprint one page without printing the whole set.',
      },
      {
        q: 'Do the sheets work with 2014 or only 2024 rules?',
        a: 'They are built for the 2024 rules and are 5e compatible. Ability scores, skills, saving throws and proficiency bonus work the same way in both, so a 2014 table can use them. Leave 2024-only boxes, such as Weapon Mastery, blank if your table does not use them.',
      },
      {
        q: 'Can I print as many copies as I like?',
        a: 'Yes, for your own table. Print a fresh sheet for every character or campaign. The files are for personal use, so please do not share or resell them.',
      },
      {
        q: 'What if something is wrong with my download?',
        a: "Digital downloads follow Etsy's purchase and refund policies. If a file will not open or something is missing, message the QuillnBramble shop on Etsy and we will help.",
      },
    ],
  },
};
