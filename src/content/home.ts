// Homepage copy. CONTENT lives here; LAYOUT lives in src/pages/index.astro.
// The content agent owns this file; the design agent only reads it.
// Keep every key — the layout depends on this shape.
//
// Primary keywords: dnd 5e character sheet (18K), 5e character sheet (13K), character sheet 5e (2.7K),
// d&d 5e character sheet (2.2K), dnd 5e character sheet pdf (1.7K), 5e character sheet pdf (1.5K),
// dnd 5e character sheet printable (300), blank 5e character sheet (90+100).
// Business model (Dec 2026): every sheet is premium, sold on Etsy (QuillnBramble). Guides and tools stay free.
// Question / modifier keywords used in H2s + FAQ: official, best, simple, 2014 vs 2024, how to fill out.

export interface HomeContent {
  updated: string; // ISO date, shown as "Updated Month Year" and used for dateModified
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    answer: string; // 40–60 word answer-first paragraph (AEO)
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trustPoints: string[]; // 3–4 short proof points, e.g. "Instant download from Etsy"
  };
  sheetsSection: { h2: string; intro: string };
  chooser: { h2: string; intro: string; items: { title: string; desc: string; href: string; bestFor: string }[] };
  howItWorks: { h2: string; steps: { title: string; desc: string }[] };
  whatsOnSheet: { h2: string; answer: string; pages: { title: string; desc: string }[] };
  comparison: { h2: string; answer: string; rows: { label: string; printable: string; fillable: string }[] };
  premium: { eyebrow: string; h2: string; body: string; bullets: string[]; cta: string };
  guides: { h2: string; intro: string; links: { title: string; desc: string; href: string }[] };
  about: { h2: string; body: string };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const HOME: HomeContent = {
  updated: '2026-12-22',
  seo: {
    title: 'D&D 5e Character Sheet PDF (Fillable & Printable)',
    description:
      'Class-optimized D&D 5e character sheet PDFs for the 2024 rules. Fillable and printable in A5, Half Letter and US Letter. Instant download on Etsy.',
  },
  hero: {
    eyebrow: 'Premium PDFs · 2024 rules · All 12 classes',
    h1: 'D&D 5e Character Sheet PDF',
    answer:
      '5e Character Sheets makes premium D&D 5e character sheet PDFs for the 2024 rules, with a layout for each of the 12 classes. Every sheet is fillable and printable, comes in A5, Half Letter and US Letter, and sells as an instant download in our QuillnBramble Etsy shop. Our guides to filling them out are free.',
    primaryCta: { label: 'Browse the sheets', href: '#sheets' },
    secondaryCta: { label: 'Shop the sheets', href: '/premium-character-sheets/' },
    trustPoints: ['Fillable and printable PDFs', 'All 12 classes, 2024 rules', 'A5, Half Letter and US Letter', 'Instant download from Etsy'],
  },
  sheetsSection: {
    h2: 'Printable 5e character sheet PDFs',
    intro:
      'Each set is a premium instant download from our QuillnBramble shop on Etsy. Click View on Etsy to see every page, the files included and the current price.',
  },
  chooser: {
    h2: 'Which 5e character sheet should I use?',
    intro:
      'Every sheet we sell is both fillable and printable, so the real choice is your rules, your class and how you play. These four pages cover almost every situation.',
    items: [
      {
        title: 'Fillable 5e Character Sheet',
        desc: 'Type into the PDF, save it and update it after every session.',
        href: '/fillable-character-sheet/',
        bestFor: 'Online games',
      },
      {
        title: '2024 Character Sheet',
        desc: 'Room for Weapon Mastery, Heroic Inspiration and your Origin feat.',
        href: '/2024-character-sheet/',
        bestFor: 'Groups using the 2024 rules',
      },
      {
        title: 'Class Character Sheets',
        desc: 'A sheet laid out for each of the 12 classes, from Rage to spell slots.',
        href: '/class-character-sheets/',
        bestFor: 'Players who know their class',
      },
      {
        title: 'How to Fill Out a Character Sheet',
        desc: 'A step-by-step guide with a filled-out example of a level 1 Fighter, box by box.',
        href: '/how-to-fill-out-a-character-sheet/',
        bestFor: 'First-time players',
      },
    ],
  },
  howItWorks: {
    h2: 'How do I get a 5e character sheet PDF?',
    steps: [
      { title: 'Pick a sheet', desc: 'Choose the all-12-classes set, a single class, or the sheets and journal bundle.' },
      { title: 'Buy it on Etsy', desc: 'Click View on Etsy and check out in the QuillnBramble shop. The download is instant.' },
      { title: 'Print or fill it in', desc: 'Print it at home, or open it in a PDF reader and type. Bring it to your next session.' },
    ],
  },
  whatsOnSheet: {
    h2: "What's on a D&D 5e character sheet?",
    answer:
      'The standard 5e character sheet has three pages: core stats, character details and spellcasting. Our class sheets spread the same boxes over 4 to 6 US Letter pages, or 9 to 12 A5 and Half Letter pages.',
    pages: [
      {
        title: 'Page 1: Core stats',
        desc: 'Ability scores and modifiers, proficiency bonus, saving throws, skills, Armor Class, Initiative, Speed, hit points, Hit Dice, death saves, attacks and equipment.',
      },
      {
        title: 'Page 2: Character details',
        desc: 'Appearance, backstory, personality, allies and organizations, class and species features, and treasure.',
      },
      {
        title: 'Page 3: Spellcasting',
        desc: 'Spellcasting ability, spell save DC, spell attack bonus, spell slots per level, cantrips and prepared spells.',
      },
    ],
  },
  comparison: {
    h2: 'Printable vs fillable 5e character sheet: which is better?',
    answer:
      'Neither is better for everyone. Printing suits in-person games and pencil notes, while typing into the fillable PDF suits online play. Every sheet we sell works both ways.',
    rows: [
      { label: 'Best for', printable: 'In-person games at a table', fillable: 'Online games and digital note-takers' },
      { label: 'How you fill it in', printable: 'Pencil (hit points and gold change constantly)', fillable: 'Type into the form fields in a PDF reader' },
      { label: 'Devices', printable: 'Any printer, then paper', fillable: 'Computer, tablet or phone with a PDF reader' },
      { label: 'Updating mid-session', printable: 'Erase and rewrite', fillable: 'Click a field, type, save' },
      { label: 'Backups', printable: 'Photograph the sheet or keep a copy', fillable: 'Save a new file each level' },
      { label: 'Can you print it?', printable: 'Yes, that is the point', fillable: 'Yes, print it filled in or blank' },
    ],
  },
  premium: {
    eyebrow: 'QuillnBramble on Etsy',
    h2: 'Why use a class-optimized character sheet?',
    body:
      'A one-size sheet gives every class the same boxes. Ours lay out each class around the features it uses, with trackers for resources like Rage, Focus Points or spell slots and a level 1-20 progression page.',
    bullets: [
      'Midnight edition for screens, low-ink Print edition for paper',
      'Three sizes: A5, Half Letter and US Letter',
      'The Fantasy bundle adds a 20-page character journal',
      'Instant digital download through Etsy',
    ],
    cta: 'Visit the QuillnBramble shop on Etsy',
  },
  guides: {
    h2: 'Free guides to help you fill in your sheet',
    intro: 'Short, rules-accurate guides for the boxes players ask about most. Free to read, no account needed.',
    links: [
      {
        title: 'How to fill out a 5e character sheet',
        desc: 'Ten steps from blank sheet to ready-to-play, with a filled-out example.',
        href: '/how-to-fill-out-a-character-sheet/',
      },
      {
        title: 'D&D 5e classes',
        desc: 'Hit die, saving throws and key features for all 12 classes in the 2024 rules.',
        href: '/dnd-classes/',
      },
      {
        title: 'D&D 5e species',
        desc: 'Traits, size and speed for each species, ready to copy onto page 1 and 2.',
        href: '/dnd-species/',
      },
      {
        title: 'D&D 5e feats',
        desc: 'Origin, General, Fighting Style and Epic Boon feats explained.',
        href: '/dnd-feats/',
      },
      {
        title: 'D&D dice guide',
        desc: 'What the d4, d6, d8, d10, d12 and d20 are for, and when you roll each one.',
        href: '/dnd-dice-guide/',
      },
      {
        title: 'Free online dice roller',
        desc: 'Roll ability scores and attacks in your browser when your dice go missing.',
        href: '/dice-roller/',
      },
    ],
  },
  about: {
    h2: 'Who makes 5e Character Sheets?',
    body:
      '5e Character Sheets makes premium, class-optimized D&D 5e and 2024 character sheets: fillable and printable PDFs in A5, Half Letter and US Letter, sold as instant downloads in the QuillnBramble Etsy shop. The guides on this site are free.\n\nWe are D&D players, and every sheet is laid out so the boxes are where you look for them mid-combat. Rules facts, like proficiency bonus and spell save DC, are checked against the System Reference Document 5.2 (SRD 5.2), the official rules reference for the 2024 edition.',
  },
  faq: {
    h2: '5e character sheet FAQ',
    items: [
      {
        q: 'Are these 5e character sheets free?',
        a: 'No. Our character sheets are premium PDFs sold as instant downloads in the QuillnBramble shop on Etsy, where you can see the current price. The guides on this site and the dice roller are free.',
      },
      {
        q: 'Is there an official 5e character sheet?',
        a: "Yes. Wizards of the Coast publishes an official character sheet with the Player's Handbook. Our sheets are independent alternatives built for the 2024 rules, with a separate layout for each class.",
      },
      {
        q: 'What is the best 5e character sheet?',
        a: 'The best 5e character sheet is the one that matches your class and how you play. A class-optimized sheet puts your class resources on the page, the fillable PDF suits online games, and a printed copy suits the table.',
      },
      {
        q: 'Can I use a 2014 5e character sheet for the 2024 rules?',
        a: "Yes, but you'll need to squeeze in a few new things. The 2024 rules add Weapon Mastery, Heroic Inspiration and Origin feats, which a 2014 sheet has no box for. A 2024 character sheet has dedicated spaces for all of them.",
      },
      {
        q: 'What sizes do the 5e character sheet PDFs come in?',
        a: 'Every set comes in A5, Half Letter and US Letter. A5 fits six-ring binders. The Celestial sheets run 4 to 6 pages per class in US Letter and 9 to 12 pages in A5 and Half Letter.',
      },
      {
        q: 'How do you fill out a D&D 5e character sheet?',
        a: 'Start with your class, background and species, then set your ability scores and work out each modifier. Add your proficiency bonus (+2 at levels 1 to 4) to your proficient saves and skills, then fill in hit points, Armor Class and attacks. Our free step-by-step guide walks through every box with a filled-out example.',
      },
    ],
  },
};
