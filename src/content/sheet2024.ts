// 2024 Character Sheet page copy. CONTENT lives here; LAYOUT lives in src/pages/2024-character-sheet.astro.
// Keep every key — the layout depends on this shape.
//
// Primary keywords (US/mo): dnd 5e 2024 character sheet (200), 5e 2024 character sheet (100),
// 2024 5e character sheet (50), dnd 5e character sheet 2024 (30), dnd character sheet 5e 2024 (20),
// dnd 5e 2024 character sheet pdf (20), d&d 5e 2024 character sheet (10), 5e character sheet 2024 (10),
// dnd 5e 2024 character sheet fillable (10), fillable character sheet 5e 2024 (10),
// form fillable character sheet 5e 2024 (10), character sheet 5e 2024 (10), plus long-tail variants:
// printable / editable / pdf fillable 2024 sheet, "new 5e character sheet", "one dnd character sheet".
//
// Fact rules: rules facts follow the 2024 Player's Handbook / SRD 5.2 and stay conservative.
// Product facts (sizes, editions, classes) come only from src/data/products.ts. No prices, reviews or sales counts.
// All sheets are premium Etsy downloads; guides stay free. No external links (Etsy only, via PremiumBand).

export interface Sheet2024Content {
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
  changes: {
    h2: string;
    answer: string;
    columns: { box: string; old: string; now: string };
    rows: { box: string; old: string; now: string }[];
    note: string;
  };
  newBoxes: {
    h2: string;
    answer: string;
    items: { label: string; example: string; where: string; desc: string }[];
  };
  howTo: {
    h2: string;
    answer: string;
    steps: { title: string; desc: string }[];
    guideLink: { lead: string; label: string; href: string };
  };
  oldSheet: {
    h2: string;
    answer: string;
    mapping: { from: string; to: string }[];
    link: { lead: string; label: string; href: string };
  };
  premium: { eyebrow: string; h2: string; body: string; bullets: string[]; cta: string; campaign: string };
  related: { h2: string; intro: string; links: { title: string; desc: string; href: string }[] };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const SHEET2024: Sheet2024Content = {
  updated: '2026-12-22',
  seo: {
    title: 'D&D 5e 2024 Character Sheet PDF (Fillable & Printable)',
    description:
      'D&D 5e 2024 character sheet PDFs for all 12 classes, fillable and printable, plus what changed: species, Origin feat, Weapon Mastery, Heroic Inspiration.',
  },
  breadcrumb: '2024 Character Sheet',
  hero: {
    eyebrow: "2024 Player's Handbook rules",
    h1: 'D&D 2024 Character Sheet PDF',
    answer:
      "5e Character Sheets makes D&D 2024 character sheet PDFs for all 12 classes, sold as instant downloads in our QuillnBramble Etsy shop. They follow the 2024 rules (SRD 5.2), with trackers for each class's resources. Print them, or type into the fillable PDF on a computer, tablet or phone.",
    primaryCta: { label: 'Browse the sheets', href: '#sheets' },
    secondaryCta: { label: 'What changed in 2024', href: '#what-changed' },
    trustPoints: ['Fillable and printable', 'All 12 classes', 'A5, Half Letter and US Letter', 'Rules checked against SRD 5.2'],
  },
  sheetsSection: {
    h2: '5e 2024 character sheet PDFs',
    intro:
      'These 2024 5e character sheets are printable and editable PDFs, sold on Etsy as instant downloads. Print and fill in by hand, or type into the form fields and save.',
    empty: 'New 2024 character sheets are coming soon.',
  },
  changes: {
    h2: 'What changed on the 2024 character sheet?',
    answer:
      'The new 5e character sheet looks familiar: ability scores, skills, saving throws and proficiency bonus are unchanged. What changed is where your ability increases come from, the species box, a level 1 Origin feat, Weapon Mastery, Heroic Inspiration and the level you pick a subclass.',
    columns: { box: 'Sheet box', old: '2014 rules', now: '2024 rules' },
    rows: [
      { box: 'Ability score increases', old: 'From your race', now: 'From your background: +2 and +1, or +1 to all three of its listed abilities' },
      { box: 'Race or species', old: 'Race', now: 'Species, with traits but no ability score increases' },
      { box: 'Starting feat', old: 'Only through optional rules, such as the variant human', now: 'Every character gets an Origin feat from their background' },
      { box: 'Weapon Mastery', old: 'Not in the rules', now: 'Barbarian, Fighter, Paladin, Ranger and Rogue' },
      { box: 'Inspiration', old: 'Inspiration: advantage on one attack roll, saving throw or ability check', now: 'Heroic Inspiration: reroll any die and use the new roll' },
      { box: 'Subclass', old: 'Level 1, 2 or 3, depending on class', now: 'Level 3 for every class' },
      { box: 'Feats', old: 'One list of feats', now: 'Origin, General, Fighting Style and Epic Boon feats' },
      { box: 'Languages', old: 'From your race and background', now: 'Common plus two languages you choose' },
      { box: 'Exhaustion', old: 'Six levels, each with a different effect', now: '−2 to d20 tests and −5 feet of speed per level' },
      { box: 'Proficiency bonus', old: '+2 at levels 1 to 4', now: '+2 at levels 1 to 4 (unchanged)' },
    ],
    note: "The 2024 rules are the 2024 Player's Handbook and the SRD 5.2. Check with your DM which rules your table uses.",
  },
  newBoxes: {
    h2: 'Which boxes are new on a 2024 character sheet?',
    answer:
      'Six boxes are new or work differently. Each card shows what to write and where it goes.',
    items: [
      {
        label: 'Species',
        example: 'Orc',
        where: 'Header, where Race used to be',
        desc: 'Write your species, then copy its traits, such as darkvision and speed, into your features. It gives no ability score increases.',
      },
      {
        label: 'Background',
        example: 'Soldier',
        where: 'Header, next to species',
        desc: 'Your background gives your ability score increases, two skill proficiencies, a tool proficiency and your Origin feat.',
      },
      {
        label: 'Origin feat',
        example: 'Savage Attacker',
        where: 'Features and feats box',
        desc: 'Every level 1 character gets one from their background. Humans get a second one from their Versatile trait.',
      },
      {
        label: 'Weapon Mastery',
        example: 'Greatsword: Graze',
        where: 'Next to each weapon in your attacks',
        desc: 'Barbarians, Fighters, Paladins, Rangers and Rogues write the mastery property of each weapon they have mastered.',
      },
      {
        label: 'Heroic Inspiration',
        example: 'Checked or empty',
        where: 'Its own checkbox, near your combat stats',
        desc: 'You have it or you do not, and it does not stack. Spend it to reroll any die. Humans gain it after each long rest.',
      },
      {
        label: 'Subclass',
        example: 'Champion (level 3)',
        where: 'Header, next to class and level',
        desc: 'Every class now picks its subclass at level 3, so leave this blank until then.',
      },
    ],
  },
  howTo: {
    h2: 'How do you fill out a 2024 character sheet?',
    answer:
      "Follow the 2024 Player's Handbook order: class, then origin (background and species), then ability scores, then the numbers. It takes six steps.",
    steps: [
      {
        title: 'Choose a class',
        desc: 'It sets your hit die, saving throws and armor and weapon training. Martial classes also pick their Weapon Mastery weapons.',
      },
      {
        title: 'Choose a background',
        desc: 'Write it in the header. Mark its two skills and tool, and add its Origin feat to your features.',
      },
      {
        title: 'Choose a species',
        desc: 'Record your size, speed and traits. Then pick two languages to go with Common.',
      },
      {
        title: 'Set ability scores',
        desc: 'Use the standard array (15, 14, 13, 12, 10, 8) or point buy. Add your background increases: +2 and +1, or +1 to three.',
      },
      {
        title: 'Work out the numbers',
        desc: 'Fill in modifiers, proficiency bonus (+2 at level 1), hit points, Armor Class, initiative and attack bonuses.',
      },
      {
        title: 'Add the 2024 details',
        desc: 'Note each mastery property next to its weapon, leave Heroic Inspiration ready to check, and list your equipment.',
      },
    ],
    guideLink: {
      lead: 'Want a box-by-box walkthrough?',
      label: 'How to fill out a 5e character sheet, with a filled-out example',
      href: '/how-to-fill-out-a-character-sheet/',
    },
  },
  oldSheet: {
    h2: 'Can I use my old 5e character sheet for the 2024 rules?',
    answer:
      'Yes. A 2014 sheet still works, because the core boxes are the same. You just have to put the new 2024 details in boxes meant for something else:',
    mapping: [
      { from: 'Race box', to: 'Write your species' },
      { from: 'Inspiration box', to: 'Track Heroic Inspiration' },
      { from: 'Features and traits', to: 'Add your Origin feat and species traits' },
      { from: 'Attacks and spellcasting', to: 'Add the mastery property after each weapon' },
      { from: 'Ability scores', to: 'Add background increases, not race increases' },
    ],
    link: {
      lead: 'Want a sheet with the 2024 boxes built in?',
      label: 'Browse the 5e character sheet PDFs',
      href: '/',
    },
  },
  premium: {
    eyebrow: 'QuillnBramble on Etsy',
    h2: 'Which 2024 character sheet set should I get?',
    body:
      'Celestial Character Sheets cover all 12 classes with a level 1-20 page for each, or you can buy one class. The Fantasy Character Journal Bundle pairs 12 class sheets with a 20-page character journal for an A5 binder.',
    bullets: [
      '2024 rules (SRD 5.2), 5e compatible',
      'Trackers for class resources, conditions and 2024 exhaustion',
      'A5, Half Letter and US Letter',
      'Instant digital download through Etsy',
    ],
    cta: 'Visit the QuillnBramble shop on Etsy',
    campaign: '2024-cta',
  },
  related: {
    h2: 'Need a different sheet or help with the rules?',
    intro: 'Pick the sheet that matches your game, or read up on the 2024 options before you build.',
    links: [
      {
        title: 'Fillable 5e character sheet',
        desc: 'Type into the PDF on a computer, tablet or phone, save it and print it.',
        href: '/fillable-character-sheet/',
      },
      {
        title: 'Class character sheets',
        desc: 'What each class needs to track, from Weapon Mastery to spell slots.',
        href: '/class-character-sheets/',
      },
      {
        title: 'D&D classes',
        desc: 'All 12 classes compared by role, hit die and saving throws, plus what changed in 2024.',
        href: '/dnd-classes/',
      },
      {
        title: 'D&D species',
        desc: 'Size, speed and traits for each species in the 2024 rules.',
        href: '/dnd-species/',
      },
      {
        title: 'D&D feats',
        desc: 'Origin, General, Fighting Style and Epic Boon feats explained.',
        href: '/dnd-feats/',
      },
      {
        title: 'How to fill out a character sheet',
        desc: 'A box-by-box guide with a filled-out example of a level 1 character.',
        href: '/how-to-fill-out-a-character-sheet/',
      },
    ],
  },
  faq: {
    h2: '2024 character sheet FAQ',
    items: [
      {
        q: 'Is there an official 2024 character sheet?',
        a: "Yes. The 2024 Player's Handbook includes its own character sheet. 5e Character Sheets is an independent alternative built for the same rules, with a fillable and printable sheet for each class.",
      },
      {
        q: 'Is 2024 D&D still 5e?',
        a: 'Yes. The 2024 rules are a revision of fifth edition, not a new edition. Players call it 5e 2024 or 5.5e, and it works with most existing 5e adventures.',
      },
      {
        q: 'What is a One D&D character sheet?',
        a: "It is a 2024 character sheet. One D&D was the name used during the public playtest for the rules that became the 2024 Player's Handbook.",
      },
      {
        q: 'Is there a fillable 5e 2024 character sheet?',
        a: 'Yes. Every 2024 sheet from 5e Character Sheets is a form-fillable PDF, sold on Etsy. Type into it in Adobe Acrobat Reader or a desktop browser, save it, or print it blank and fill it in by hand.',
      },
      {
        q: 'Can I use a 2014 character sheet for 2024 characters?',
        a: 'Yes. Write your species in the Race box, track Heroic Inspiration in the Inspiration box, and add your Origin feat and Weapon Mastery in the features and attacks sections.',
      },
      {
        q: 'Where does Weapon Mastery go on a character sheet?',
        a: 'Next to the weapon in your attacks section, for example "Greatsword: Graze". If your sheet has no column for it, list your mastered weapons in the features box.',
      },
    ],
  },
};
