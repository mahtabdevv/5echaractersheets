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
  pages: number;
  description: string;
  categories: SheetCategory[];
  classSlug?: string; // e.g. 'wizard' for class sheets
  file: string; // e.g. '/sheets/classic-5e.pdf'
  preview?: string; // e.g. '/sheets/classic-5e.jpg'
  etsyUrl?: string; // premium version on Etsy (listing URL); shows 'Get it on Etsy' button
}

export const SHEETS: Sheet[] = [
  { slug: 'classic-5e', title: 'Classic 5e Character Sheet', edition: '5e (2014)', fillable: false, pages: 3, description: 'Placeholder. Replace with your printable 5e PDF.', categories: ['printable'], file: '' },
  { slug: 'fillable-5e', title: 'Form-Fillable 5e Character Sheet', edition: '5e (2014)', fillable: true, pages: 3, description: 'Placeholder. Replace with your fillable PDF.', categories: ['printable', 'fillable'], file: '' },
  { slug: 'sheet-2024', title: '2024 Character Sheet', edition: '2024', fillable: true, pages: 3, description: 'Placeholder. Replace with your 2024 rules PDF.', categories: ['printable', 'fillable', '2024'], file: '' },
  { slug: 'blank-5e', title: 'Blank Minimal 5e Sheet', edition: 'Any', fillable: false, pages: 1, description: 'Placeholder. Replace with a simple one-page sheet.', categories: ['printable'], file: '' },
  { slug: 'spell-sheet', title: '5e Spell Sheet', edition: 'Any', fillable: true, pages: 1, description: 'Placeholder. Replace with your spellcasting page.', categories: ['printable', 'spell'], file: '' },
];

export const sheetsIn = (cat: SheetCategory) => SHEETS.filter((s) => s.categories.includes(cat));
