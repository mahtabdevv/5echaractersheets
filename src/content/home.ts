// Homepage copy. CONTENT lives here; LAYOUT lives in src/pages/index.astro.
// The content agent owns this file; the design agent only reads it.
// Keep every key — the layout depends on this shape.
//
// Primary keywords: dnd 5e character sheet (18K), 5e character sheet (13K), character sheet 5e (2.7K),
// d&d 5e character sheet (2.2K), dnd 5e character sheet pdf (1.7K), 5e character sheet pdf (1.5K),
// dnd 5e character sheet printable (300), blank 5e character sheet (90+100), free d&d 5e character sheet.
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
    trustPoints: string[]; // 3–4 short proof points, e.g. "No email needed"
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
  updated: '2026-12-01',
  seo: {
    title: 'Free D&D 5e Character Sheet PDF (Printable & Fillable)',
    description:
      'Download a free D&D 5e character sheet PDF. Printable, blank and form-fillable sheets for the 2014 and 2024 rules. No sign-up, no email. Print and play.',
  },
  hero: {
    eyebrow: 'Free PDF · No sign-up',
    h1: 'Free D&D 5e Character Sheet PDF',
    answer:
      "5e Character Sheets gives you a free D&D 5e character sheet PDF with no sign-up. Print a blank 5e character sheet and fill it in with a pencil, or use the form-fillable version to type on your computer or phone. There are sheets for the 2014 rules and the 2024 Player's Handbook.",
    primaryCta: { label: 'Download a free sheet', href: '#sheets' },
    secondaryCta: { label: 'Get the fillable PDF', href: '/fillable-character-sheet/' },
    trustPoints: ['No email or account needed', 'Printable and form-fillable', '2014 and 2024 rules', 'Rules checked against SRD 5.2'],
  },
  sheetsSection: {
    h2: 'Download a printable 5e character sheet PDF',
    intro:
      'Free sheets download as a PDF: print as many copies as your table needs. Cards marked Premium are our themed sets, sold as instant downloads on Etsy.',
  },
  chooser: {
    h2: 'Which 5e character sheet should I use?',
    intro:
      'Use the classic printable sheet for in-person games, and the fillable PDF if you play online or want to update your character on a screen. Not sure? These four pages cover almost every situation.',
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
        desc: 'What to track for every class, from Sneak Attack to spell slots.',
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
    h2: 'How do I get a free 5e character sheet?',
    steps: [
      { title: 'Pick a sheet', desc: 'Choose printable for pencil and paper, or fillable to type on a device.' },
      { title: 'Download the PDF', desc: 'One click. No email and no account. The file is yours to keep.' },
      { title: 'Print or fill it in', desc: 'Print it at home, or open it in a PDF reader and type. Bring it to your next session.' },
    ],
  },
  whatsOnSheet: {
    h2: "What's on a D&D 5e character sheet?",
    answer:
      'A full 5e character sheet has three pages: core stats on page 1, character details on page 2, and spellcasting on page 3. Characters who never cast spells can skip page 3.',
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
      'Neither is better for everyone. A printable sheet suits in-person games and pencil notes, while a fillable PDF suits online play and players who want a tidy, easy-to-edit record.',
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
    eyebrow: 'Premium collection',
    h2: 'Want a character sheet that looks as good as your character?',
    body:
      "The free sheets cover everything you need to play. If you want something special for a long campaign, a gift or a new player, our shop QuillnBramble on Etsy sells premium themed character sheets. They're instant digital downloads, so you can print them the same day.",
    bullets: [
      'Instant digital download through Etsy',
      'Themed designs, made to look great on the table',
      'Built on the same rules-checked layout as our free sheets',
      'Every purchase helps keep the free sheets free',
    ],
    cta: 'Browse premium sheets on Etsy',
  },
  guides: {
    h2: 'Guides to help you fill in your sheet',
    intro: 'Short, rules-accurate guides for the boxes players ask about most.',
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
      '5e Character Sheets is made by D&D players for D&D players. Every sheet is laid out so the boxes are where you look for them mid-combat. Rules facts on this site, like proficiency bonus and spell save DC, are checked against the System Reference Document 5.2 (SRD 5.2), the free official rules reference for the 2024 edition.',
  },
  faq: {
    h2: '5e character sheet FAQ',
    items: [
      {
        q: 'Is the D&D 5e character sheet free?',
        a: 'Yes. Every sheet on 5e Character Sheets is a free PDF download with no email or account. You can print as many copies as you need for your own games.',
      },
      {
        q: 'Is there an official 5e character sheet?',
        a: "Yes. Wizards of the Coast publishes an official character sheet with the Player's Handbook. Our sheets are free alternatives built for the same rules, with layouts tested at the table.",
      },
      {
        q: 'What is the best 5e character sheet?',
        a: 'The best 5e character sheet is the one that matches how you play. Pick a printable sheet for in-person games, a form-fillable PDF for online games, and the 2024 sheet if your group uses the 2024 rules.',
      },
      {
        q: 'Can I use a 2014 5e character sheet for the 2024 rules?',
        a: "Yes, but you'll need to squeeze in a few new things. The 2024 rules add Weapon Mastery, Heroic Inspiration and Origin feats, which a 2014 sheet has no box for. A 2024 character sheet has dedicated spaces for all of them.",
      },
      {
        q: 'Is there a simple one-page 5e character sheet?',
        a: 'Yes. Our blank minimal sheet fits the essentials on one page, which works well for new players, one-shots and kids. Spellcasters will usually want the full three-page sheet for their spells.',
      },
      {
        q: 'How do you fill out a D&D 5e character sheet?',
        a: 'Start with your class, background and species, then set your ability scores and work out each modifier. Add your proficiency bonus (+2 at levels 1 to 4) to your proficient saves and skills, then fill in hit points, Armor Class and attacks. Our step-by-step guide walks through every box with a filled-out example.',
      },
    ],
  },
};
