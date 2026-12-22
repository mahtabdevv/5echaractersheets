// Fillable Character Sheet page copy. CONTENT lives here; LAYOUT lives in src/pages/fillable-character-sheet.astro.
// Keep every key — the layout depends on this shape.
//
// Primary keywords (US/mo): fillable character sheet 5e (350), dnd 5e character sheet fillable (350),
// dnd 5e fillable character sheet (300), 5e character sheet fillable (300), 5e fillable character sheet (250),
// fillable 5e character sheet (200), form fillable character sheet 5e (100), fillable dnd 5e character sheet (100),
// editable 5e character sheet (90), 5e form fillable character sheet (80), dnd 5e character sheet editable (60),
// 5e fillable character sheet pdf (60), interactive 5e character sheet, fillable 5e character sheet mobile,
// official fillable character sheet, printable fillable pdf, fill in character sheet 5e.
//
// Fact rules: product facts only from src/data/products.ts; no prices, reviews or sales counts. App support is stated conservatively.
// All sheets are premium Etsy downloads; guides stay free.

export type AppSupport = 'yes' | 'usually' | 'varies';

export interface FillableContent {
  updated: string; // ISO date: "Updated Month Year" + dateModified
  seo: { title: string; description: string };
  breadcrumb: string;
  hero: {
    eyebrow: string;
    h1: string;
    answer: string; // 40–60 word answer-first paragraph (AEO)
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trustPoints: string[];
  };
  sheetsSection: { h2: string; intro: string; empty: string };
  howTo: {
    h2: string;
    answer: string;
    steps: { title: string; desc: string }[];
    guideLink: { lead: string; label: string; href: string };
  };
  apps: {
    h2: string;
    answer: string;
    columns: { app: string; type: string; save: string; note: string };
    supportLabels: Record<AppSupport, string>;
    rows: { app: string; devices: string; type: AppSupport; save: AppSupport; note: string }[];
  };
  fixes: { h2: string; answer: string; items: { problem: string; fix: string }[] };
  comparison: {
    h2: string;
    answer: string;
    rows: { label: string; fillable: string; printable: string }[];
    link: { lead: string; label: string; href: string };
  };
  premium: { eyebrow: string; h2: string; body: string; bullets: string[]; cta: string; campaign: string };
  related: { h2: string; intro: string; links: { title: string; desc: string; href: string }[] };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const FILLABLE: FillableContent = {
  updated: '2026-12-22',
  seo: {
    title: 'Fillable 5e Character Sheet PDF (Editable, 2024)',
    description:
      'Fillable 5e character sheet PDFs for all 12 classes. Type on a computer, tablet or phone, save your character and print it. Instant download on Etsy.',
  },
  breadcrumb: 'Fillable Character Sheet',
  hero: {
    eyebrow: 'Form-fillable PDF · 2024 rules',
    h1: 'Fillable 5e Character Sheet PDF',
    answer:
      '5e Character Sheets makes fillable 5e character sheet PDFs for all 12 classes, sold as instant downloads in our QuillnBramble Etsy shop. Open the file in Adobe Acrobat Reader or your browser and type into each field on a computer, tablet or phone. Save it, update it after every session, and print a copy for the table.',
    primaryCta: { label: 'Browse the sheets', href: '#sheets' },
    secondaryCta: { label: 'How to fill it in', href: '#how-to-fill' },
    trustPoints: ['Type on computer, tablet or phone', 'Midnight and low-ink Print editions', 'A5, Half Letter and US Letter', '2024 rules, 5e compatible'],
  },
  sheetsSection: {
    h2: 'Form-fillable 5e character sheet PDFs',
    intro:
      'Each set below is an editable PDF with typing fields in the boxes, sold on Etsy as an instant download. Keep updating the same file as your character levels up.',
    empty: 'New fillable sheets are coming soon.',
  },
  howTo: {
    h2: 'How do I fill in a fillable 5e character sheet?',
    answer:
      'Save the PDF to your device, open it in a PDF reader that supports form fields, type into each box and save. It takes four steps.',
    steps: [
      {
        title: 'Save the PDF to your device',
        desc: 'After checkout, download your files from Etsy, unzip them if needed, and save the PDF to your computer or phone. Typing into an email or chat preview often does not stick.',
      },
      {
        title: 'Open it in a PDF reader',
        desc: 'Adobe Acrobat Reader works on every device. On a computer, Chrome, Edge and Firefox also open form fields.',
      },
      {
        title: 'Click a box and type',
        desc: 'Press Tab to jump to the next field. Start with name, class and ability scores, then hit points and attacks.',
      },
      {
        title: 'Save and rename it',
        desc: "Save it with your character's name and level, like Wren-ranger-3.pdf. Save a new copy each time you level up.",
      },
    ],
    guideLink: {
      lead: 'Not sure what goes in each box?',
      label: 'How to fill out a 5e character sheet, step by step',
      href: '/how-to-fill-out-a-character-sheet/',
    },
  },
  apps: {
    h2: 'Which app works with an editable 5e character sheet?',
    answer:
      'Adobe Acrobat Reader (free) is the safest choice on every device. Desktop browsers work well for typing, but built-in phone viewers and macOS Preview may not save your entries reliably.',
    columns: { app: 'App', type: 'Type in fields', save: 'Save entries', note: 'Notes' },
    supportLabels: { yes: 'Yes', usually: 'Usually', varies: 'Not always' },
    rows: [
      {
        app: 'Adobe Acrobat Reader',
        devices: 'Windows and Mac',
        type: 'yes',
        save: 'yes',
        note: 'Recommended. Use File → Save, or Save As to keep a copy per level.',
      },
      {
        app: 'Adobe Acrobat Reader app',
        devices: 'iPhone, iPad and Android',
        type: 'yes',
        save: 'yes',
        note: 'Recommended on mobile. Open the PDF from your device, not from a chat app.',
      },
      {
        app: 'Google Chrome',
        devices: 'Windows, Mac and Chromebook',
        type: 'yes',
        save: 'usually',
        note: 'Use the download button in the PDF toolbar to save a copy with your entries.',
      },
      {
        app: 'Microsoft Edge',
        devices: 'Windows and Mac',
        type: 'yes',
        save: 'usually',
        note: 'Use Save or Save as in the PDF toolbar before you close the tab.',
      },
      {
        app: 'Mozilla Firefox',
        devices: 'Windows, Mac and Linux',
        type: 'yes',
        save: 'usually',
        note: 'Use the save button in the PDF toolbar. Check the saved file before you close the tab.',
      },
      {
        app: 'Preview',
        devices: 'Mac',
        type: 'usually',
        save: 'varies',
        note: 'Entries may not save reliably or may not show in other apps. Use Acrobat Reader for a sheet you will keep.',
      },
      {
        app: 'Files, Books or built-in viewers',
        devices: 'iPhone, iPad and Android',
        type: 'varies',
        save: 'varies',
        note: 'Support depends on the app and version. Install Acrobat Reader if fields do not respond.',
      },
    ],
  },
  fixes: {
    h2: "Why can't I type in or save my fillable character sheet?",
    answer:
      'Almost always because the PDF is open in a preview window instead of a PDF reader. Download the file, open it in Adobe Acrobat Reader, and most problems go away.',
    items: [
      {
        problem: 'Nothing happens when I click a box',
        fix: 'You are probably in a preview, such as an email attachment, a chat app or a cloud drive viewer. Download the file and open it in Acrobat Reader.',
      },
      {
        problem: 'My entries disappeared after I closed it',
        fix: 'The app did not write your entries into the file. Re-open the sheet in Acrobat Reader, fill it in and use File → Save.',
      },
      {
        problem: 'Save is greyed out or the file is read-only',
        fix: 'The PDF is open from a temporary folder. Save a copy to your device first, then open and edit that copy.',
      },
      {
        problem: 'My text gets cut off in a box',
        fix: 'Boxes have limited space. Use short entries on page 1 and put long feature or backstory notes in the larger boxes on page 2.',
      },
      {
        problem: 'The printout shows empty boxes',
        fix: 'Some viewers print the page without the form fields. Print from Acrobat Reader, or save first and then print the saved file.',
      },
    ],
  },
  comparison: {
    h2: 'Fillable or printable 5e character sheet: which should I use?',
    answer:
      'Type into the fillable PDF if you play online or want a tidy record that is easy to edit. Print it if you play in person and like pencil notes. Our sheets work both ways.',
    rows: [
      { label: 'Best for', fillable: 'Online games and digital note-takers', printable: 'In-person games at a table' },
      { label: 'How you update it', fillable: 'Click a field, type, save', printable: 'Erase and rewrite in pencil' },
      { label: 'Backups', fillable: 'Save a new file each level', printable: 'Photograph the sheet or keep a copy' },
      { label: 'Can you print it?', fillable: 'Yes, filled in or blank', printable: 'Yes, that is the point' },
    ],
    link: {
      lead: 'Prefer pencil and paper?',
      label: 'See the printable 5e character sheet PDFs',
      href: '/',
    },
  },
  premium: {
    eyebrow: 'QuillnBramble on Etsy',
    h2: 'Which fillable sheet set should I get?',
    body:
      'Celestial Character Sheets cover all 12 classes in 72 PDFs, or you can buy a single class. The Fantasy Character Journal Bundle adds a 20-page character journal and works with GoodNotes and Notability for stylus writing.',
    bullets: [
      'Form-fillable on computer, tablet or phone',
      'Midnight edition for screens, low-ink Print edition for paper',
      'A5, Half Letter and US Letter',
      'Instant digital download through Etsy',
    ],
    cta: 'Visit the QuillnBramble shop on Etsy',
    campaign: 'fillable-cta',
  },
  related: {
    h2: 'Need a different sheet or help with the rules?',
    intro: 'Pick the sheet that matches your game, or get help with the boxes.',
    links: [
      {
        title: 'Fillable 2024 character sheet',
        desc: "Built for the 2024 Player's Handbook, with room for Weapon Mastery, Heroic Inspiration and your Origin feat.",
        href: '/2024-character-sheet/',
      },
      {
        title: 'Class character sheets',
        desc: 'What each class needs to track, from Sneak Attack to spell slots.',
        href: '/class-character-sheets/',
      },
      {
        title: 'How to fill out a 5e character sheet',
        desc: 'A box-by-box guide with a filled-out example of a level 1 character.',
        href: '/how-to-fill-out-a-character-sheet/',
      },
      {
        title: 'Printable 5e character sheet PDF',
        desc: 'Sheets to print and fill in by hand for in-person games.',
        href: '/',
      },
    ],
  },
  faq: {
    h2: 'Fillable 5e character sheet FAQ',
    items: [
      {
        q: 'Is the fillable 5e character sheet free?',
        a: 'No. Our fillable sheets are premium PDFs sold as instant downloads in the QuillnBramble shop on Etsy. The guides on this site are free, and so is Adobe Acrobat Reader, the app we recommend for filling in the PDF.',
      },
      {
        q: 'Can I fill out a 5e character sheet on my phone or iPad?',
        a: 'Yes. Save the PDF to your device and open it in the free Adobe Acrobat Reader app for iPhone, iPad or Android. Built-in viewers may not save your entries reliably. The Fantasy bundle also works with GoodNotes and Notability for stylus writing.',
      },
      {
        q: "Why won't my fillable character sheet save?",
        a: 'Usually because it is open in a preview window, not a PDF reader. Download the file, open it in Adobe Acrobat Reader and use File → Save. In Chrome, Edge or Firefox, use the save button in the PDF toolbar.',
      },
      {
        q: 'Is there an official fillable 5e character sheet?',
        a: "Wizards of the Coast publishes the official character sheet for the Player's Handbook. 5e Character Sheets is an independent alternative built for the 2024 rules, with a layout for each class, made to type into on a computer, tablet or phone.",
      },
      {
        q: 'Is the fillable sheet for the 2014 or 2024 rules?',
        a: 'Our fillable sheets are built for the 2024 rules and are 5e compatible. If your group plays the 2014 rules, the core boxes work the same; leave 2024-only boxes, like Weapon Mastery, blank.',
      },
      {
        q: 'Can I print a fillable character sheet?',
        a: 'Yes. Print it filled in for a table game, or print it blank and write on it in pencil. The low-ink Print edition is made for paper.',
      },
    ],
  },
};
