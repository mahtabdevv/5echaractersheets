// Class Character Sheets page copy. CONTENT lives here; LAYOUT lives in src/pages/class-character-sheets.astro.
// Keep every key — the layout depends on this shape.
//
// Primary keywords (US/mo): artificer 5e character sheet (60), dnd 5e artificer character sheet (10),
// d&d / dnd 5e rogue character sheet (20 each), dnd 5e fighter character sheet (20), fighter character sheet 5e (20),
// dnd 5e wizard character sheet (20), wizard character sheet 5e (20), 5e wizard character sheet (10),
// dnd 5e monk character sheet (20), monk 5e character sheet (20), dnd 5e monk character sheet pdf (10),
// cleric 5e / cleric character sheet 5e (10 each), druid character sheet 5e (10), dnd 5e paladin character sheet (10),
// warlock character sheet 5e (10), bard character sheet 5e (10), plus ~200 zero-volume variants
// (ranger, sorcerer, barbarian, "pdf", "fillable", "printable", subclass and species + class combos).
// Each class card's H2 is "{Class} 5e character sheet"; no keyword stuffing beyond that.
//
// Fact rules: the 12 core classes follow the 2024 Player's Handbook / SRD 5.2 and stay conservative.
// The Artificer is NOT in SRD 5.2: it comes from Tasha's Cauldron of Everything (d8, Intelligence,
// Con/Int saves, half caster, thieves' and tinker's tools); later features are described only generically.
// Hit die and saves match src/data/classes.ts. Product facts only from src/data/products.ts; no prices.
// All sheets are premium Etsy downloads; this guide stays free.
// No external links (Etsy only, via PremiumBand).

export interface ClassSheetEntry {
  slug: string; // section id; matches CLASSES slug and Sheet.classSlug
  name: string;
  tileRole: string; // short role under the picker tile
  hitDie: string;
  keyAbility: string;
  saves: string;
  spellcasting: string;
  track: string; // table: the 1–2 class-specific boxes
  h2: string;
  answer: string; // 1–2 sentence direct answer
  boxes: { label: string; detail: string }[];
  guideHref?: string; // /dnd-classes/{slug}/ — none for the Artificer
  note?: string; // small print in the card footer
  extraLink?: { label: string; href: string };
}

export interface ClassSheetsContent {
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
  picker: { h2: string; intro: string };
  track: {
    h2: string;
    answer: string;
    columns: { cls: string; hitDie: string; key: string; saves: string; spells: string; track: string };
    note: string;
  };
  sections: {
    label: string; // aria-label for the wrapper
    intro: string;
    boxesLabel: string;
    sheetsLabel: string;
    empty: { lead: string; label: string; href: string; tail: string }; // "{lead} <a>{label}</a> {tail}", shown when a class has no sheet
    guideLabel: string; // "Read the {class} class guide"
    noSpellsLabel: string; // fact chip for classes with no spellcasting
  };
  classes: ClassSheetEntry[];
  spellSheet: {
    h2: string;
    answer: string;
    mapping: { from: string; to: string }[];
    link: { lead: string; label: string; href: string };
  };
  premium: { eyebrow: string; h2: string; body: string; bullets: string[]; cta: string; campaign: string };
  related: { h2: string; intro: string; links: { title: string; desc: string; href: string }[] };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const CLASS_SHEETS: ClassSheetsContent = {
  updated: '2026-12-22',
  seo: {
    title: '5e Class Character Sheets: Artificer, Wizard, Rogue & More',
    description:
      'Class-optimized 5e character sheet PDFs for all 12 classes, plus what each class tracks, from Wizard spell slots to Rogue Sneak Attack. 2024 rules.',
  },
  breadcrumb: 'Class Character Sheets',
  hero: {
    eyebrow: 'Character sheets by class',
    h1: '5e Class Character Sheets',
    answer:
      "A class character sheet is a 5e sheet that keeps your class's own boxes in reach: spell slots for a Wizard, Sneak Attack dice for a Rogue, Action Surge for a Fighter. 5e Character Sheets sells fillable, printable sheets for all 12 classes on Etsy, and this free guide shows what every class tracks.",
    primaryCta: { label: 'Pick your class', href: '#classes' },
    secondaryCta: { label: 'Shop the sheets', href: '/premium-character-sheets/' },
    trustPoints: ['A sheet for each of the 12 classes', 'Fillable and printable PDFs', 'Class rules checked against SRD 5.2', 'Artificer notes included'],
  },
  picker: {
    h2: 'Which class are you playing?',
    intro: 'Pick your class to jump to the boxes it needs and the sheets that fit it.',
  },
  track: {
    h2: 'What should a class character sheet track?',
    answer:
      'Every class shares the same core boxes: ability scores, skills, saving throws, hit points and attacks. A class character sheet adds the resources only your class has, such as Rage uses or Sorcery Points, plus a spell page if your class casts spells.',
    columns: { cls: 'Class', hitDie: 'Hit die', key: 'Key ability', saves: 'Saving throws', spells: 'Spellcasting', track: 'Class boxes to track' },
    note:
      "The 12 core classes follow the 2024 Player's Handbook and SRD 5.2. The Artificer is not in SRD 5.2; its rules come from Tasha's Cauldron of Everything, so check with your DM before you use it.",
  },
  sections: {
    label: 'Character sheet notes for each class',
    intro: "Each card answers what is different about that class's sheet and lists the boxes to keep an eye on at the table.",
    boxesLabel: 'Boxes to track',
    sheetsLabel: 'Sheets for this class',
    empty: {
      lead: 'No dedicated sheet yet:',
      label: 'any 5e sheet with a spell page works',
      href: '#spell-sheet',
      tail: '',
    },
    guideLabel: 'class guide',
    noSpellsLabel: 'No spells',
  },
  classes: [
    {
      slug: 'barbarian',
      name: 'Barbarian',
      tileRole: 'Rage-fueled tank',
      hitDie: 'd12',
      keyAbility: 'Strength',
      saves: 'Strength, Constitution',
      spellcasting: 'None',
      track: 'Rage uses and Rage Damage bonus',
      h2: 'Barbarian 5e character sheet',
      answer:
        "A Barbarian sheet skips the spell page and puts Rage first: uses left, damage bonus and an Unarmored Defense AC.",
      boxes: [
        { label: 'Rage uses', detail: '2 at level 1. Regain one on a short rest and all on a long rest.' },
        { label: 'Rage Damage', detail: '+2 to Strength-based damage while raging, rising at levels 9 and 16.' },
        { label: 'Unarmored Defense', detail: 'AC 10 + Dexterity modifier + Constitution modifier with no armor.' },
      ],
      guideHref: '/dnd-classes/barbarian/',
    },
    {
      slug: 'bard',
      name: 'Bard',
      tileRole: 'Support caster',
      hitDie: 'd8',
      keyAbility: 'Charisma',
      saves: 'Dexterity, Charisma',
      spellcasting: 'Full caster (Charisma)',
      track: 'Bardic Inspiration uses and die',
      h2: 'Bard 5e character sheet',
      answer:
        'A Bard sheet needs a full spell page plus a tracker for Bardic Inspiration, the die you hand to allies.',
      boxes: [
        { label: 'Bardic Inspiration', detail: 'Uses equal your Charisma modifier (minimum 1). A d6, then d8 at level 5, d10 at 10 and d12 at 15.' },
        { label: 'Spell slots', detail: 'Two 1st-level slots at level 1. Charisma sets your save DC and spell attack.' },
        { label: 'Expertise', detail: 'Double proficiency in two skills from level 2.' },
      ],
      guideHref: '/dnd-classes/bard/',
    },
    {
      slug: 'cleric',
      name: 'Cleric',
      tileRole: 'Divine healer',
      hitDie: 'd8',
      keyAbility: 'Wisdom',
      saves: 'Wisdom, Charisma',
      spellcasting: 'Full caster (Wisdom)',
      track: 'Channel Divinity uses, prepared spells',
      h2: 'Cleric 5e character sheet',
      answer:
        "A Cleric sheet is a full spellcaster sheet for a character in armor, plus a tracker for Channel Divinity.",
      boxes: [
        { label: 'Prepared spells', detail: '4 at level 1, more as you level. Change the list after a long rest.' },
        { label: 'Channel Divinity', detail: '2 uses from level 2. Regain one on a short rest and all on a long rest.' },
        { label: 'Divine Order', detail: 'Protector (heavy armor, martial weapons) or Thaumaturge (an extra cantrip and a bonus on Arcana and Religion checks).' },
      ],
      guideHref: '/dnd-classes/cleric/',
    },
    {
      slug: 'druid',
      name: 'Druid',
      tileRole: 'Shapeshifting caster',
      hitDie: 'd8',
      keyAbility: 'Wisdom',
      saves: 'Intelligence, Wisdom',
      spellcasting: 'Full caster (Wisdom)',
      track: 'Wild Shape uses and known forms',
      h2: 'Druid 5e character sheet',
      answer:
        "A Druid sheet needs a spell page and room for Wild Shape: uses left and the beast forms you know.",
      boxes: [
        { label: 'Wild Shape uses', detail: '2 from level 2. Regain one on a short rest and all on a long rest.' },
        { label: 'Known forms', detail: '4 beast forms at level 2, up to Challenge Rating 1/4 and with no fly speed.' },
        { label: 'Temporary hit points', detail: 'Equal to your Druid level each time you transform.' },
      ],
      guideHref: '/dnd-classes/druid/',
      extraLink: { label: 'Wild Shape guide', href: '/wild-shape-5e/' },
    },
    {
      slug: 'fighter',
      name: 'Fighter',
      tileRole: 'Weapon master',
      hitDie: 'd10',
      keyAbility: 'Strength or Dexterity',
      saves: 'Strength, Constitution',
      spellcasting: 'None',
      track: 'Second Wind and Action Surge uses',
      h2: 'Fighter 5e character sheet',
      answer:
        "A Fighter sheet has no spell page. It tracks Second Wind, Action Surge and the mastery property of each weapon.",
      boxes: [
        { label: 'Second Wind', detail: '2 uses at level 1, healing 1d10 + your Fighter level. Regain one on a short rest and all on a long rest.' },
        { label: 'Action Surge', detail: '1 use from level 2 and 2 from level 17. Regain uses on a short or long rest.' },
        { label: 'Weapon Mastery', detail: '3 weapons at level 1, more as you level.' },
      ],
      guideHref: '/dnd-classes/fighter/',
    },
    {
      slug: 'monk',
      name: 'Monk',
      tileRole: 'Martial artist',
      hitDie: 'd8',
      keyAbility: 'Dexterity and Wisdom',
      saves: 'Strength, Dexterity',
      spellcasting: 'None',
      track: 'Focus Points and Martial Arts die',
      h2: 'Monk 5e character sheet',
      answer:
        "A Monk sheet has no spell page. It tracks Focus Points, your Martial Arts die and an AC that adds Wisdom.",
      boxes: [
        { label: 'Focus Points', detail: 'Equal to your Monk level from level 2. All return on a short or long rest.' },
        { label: 'Martial Arts die', detail: 'd6 at level 1, d8 at 5, d10 at 11 and d12 at 17.' },
        { label: 'Unarmored Defense', detail: 'AC 10 + Dexterity modifier + Wisdom modifier with no armor or shield.' },
      ],
      guideHref: '/dnd-classes/monk/',
    },
    {
      slug: 'paladin',
      name: 'Paladin',
      tileRole: 'Holy warrior',
      hitDie: 'd10',
      keyAbility: 'Strength and Charisma',
      saves: 'Wisdom, Charisma',
      spellcasting: 'Half caster (Charisma)',
      track: 'Lay on Hands pool, Channel Divinity',
      h2: 'Paladin 5e character sheet',
      answer:
        "A Paladin sheet pairs a warrior's front page with a small spell page and a Lay on Hands pool.",
      boxes: [
        { label: 'Lay on Hands', detail: 'A healing pool of 5 × your Paladin level. It refills on a long rest.' },
        { label: 'Spell slots', detail: 'Two 1st-level slots at level 1. Divine Smite is always prepared from level 2.' },
        { label: 'Channel Divinity', detail: '2 uses from level 3. Regain one on a short rest and all on a long rest.' },
      ],
      guideHref: '/dnd-classes/paladin/',
    },
    {
      slug: 'ranger',
      name: 'Ranger',
      tileRole: 'Hunter and scout',
      hitDie: 'd10',
      keyAbility: 'Dexterity and Wisdom',
      saves: 'Strength, Dexterity',
      spellcasting: 'Half caster (Wisdom)',
      track: "Free Hunter's Mark casts",
      h2: 'Ranger 5e character sheet',
      answer:
        "A Ranger sheet needs a small spell page and a tracker for the free Hunter's Mark casts from Favored Enemy.",
      boxes: [
        { label: "Hunter's Mark", detail: 'Always prepared, with 2 free casts per long rest at level 1, more as you level.' },
        { label: 'Spell slots', detail: 'Two 1st-level slots at level 1, cast with Wisdom.' },
        { label: 'Weapon Mastery', detail: '2 weapons. Write each mastery property next to the weapon.' },
      ],
      guideHref: '/dnd-classes/ranger/',
    },
    {
      slug: 'rogue',
      name: 'Rogue',
      tileRole: 'Skill expert',
      hitDie: 'd8',
      keyAbility: 'Dexterity',
      saves: 'Dexterity, Intelligence',
      spellcasting: 'None',
      track: 'Sneak Attack dice, Expertise',
      h2: 'Rogue 5e character sheet',
      answer:
        "A Rogue sheet has no spell page. Its key box is Sneak Attack, followed by your Expertise skills.",
      boxes: [
        { label: 'Sneak Attack', detail: '1d6 at level 1, plus 1d6 at every odd level, up to 10d6 at level 19. Once per turn.' },
        { label: 'Expertise', detail: 'Double proficiency in two skills at level 1 and two more at level 6.' },
        { label: 'Cunning Strike', detail: 'From level 5, trade Sneak Attack dice for effects such as Poison or Trip.' },
      ],
      guideHref: '/dnd-classes/rogue/',
    },
    {
      slug: 'sorcerer',
      name: 'Sorcerer',
      tileRole: 'Innate spellcaster',
      hitDie: 'd6',
      keyAbility: 'Charisma',
      saves: 'Constitution, Charisma',
      spellcasting: 'Full caster (Charisma)',
      track: 'Sorcery Points and Metamagic',
      h2: 'Sorcerer 5e character sheet',
      answer:
        'A Sorcerer sheet needs a spell page and a Sorcery Point tracker, because points and spell slots convert back and forth.',
      boxes: [
        { label: 'Sorcery Points', detail: 'Equal to your Sorcerer level from level 2. All return on a long rest.' },
        { label: 'Innate Sorcery', detail: '2 uses per long rest from level 1.' },
        { label: 'Metamagic', detail: '2 options at level 2, more at levels 10 and 17.' },
      ],
      guideHref: '/dnd-classes/sorcerer/',
    },
    {
      slug: 'warlock',
      name: 'Warlock',
      tileRole: 'Pact caster',
      hitDie: 'd8',
      keyAbility: 'Charisma',
      saves: 'Wisdom, Charisma',
      spellcasting: 'Pact Magic (Charisma)',
      track: 'Pact Magic slots, Eldritch Invocations',
      h2: 'Warlock 5e character sheet',
      answer:
        "A Warlock sheet needs a different spell page: Pact Magic slots are all one level and return on a short rest.",
      boxes: [
        { label: 'Pact Magic slots', detail: '1 slot at level 1 and 2 at level 2, all cast at your highest slot level.' },
        { label: 'Eldritch Invocations', detail: '1 at level 1 and 3 at level 2, more as you level.' },
        { label: 'Mystic Arcanum', detail: 'From level 11, one high-level spell per long rest without a slot.' },
      ],
      guideHref: '/dnd-classes/warlock/',
    },
    {
      slug: 'wizard',
      name: 'Wizard',
      tileRole: 'Arcane scholar',
      hitDie: 'd6',
      keyAbility: 'Intelligence',
      saves: 'Intelligence, Wisdom',
      spellcasting: 'Full caster (Intelligence)',
      track: 'Spellbook, prepared spells, Arcane Recovery',
      h2: 'Wizard 5e character sheet',
      answer:
        "A Wizard sheet needs the most spell space of any class, with your spellbook kept apart from your prepared spells.",
      boxes: [
        { label: 'Spellbook', detail: 'Six 1st-level spells at level 1, plus two more each time you level up.' },
        { label: 'Prepared spells', detail: '4 at level 1, rising with level as shown on the Wizard table.' },
        { label: 'Arcane Recovery', detail: 'Once a day after a short rest, regain slots totaling up to half your Wizard level, rounded up.' },
      ],
      guideHref: '/dnd-classes/wizard/',
    },
    {
      slug: 'artificer',
      name: 'Artificer',
      tileRole: 'Magical inventor',
      hitDie: 'd8',
      keyAbility: 'Intelligence',
      saves: 'Constitution, Intelligence',
      spellcasting: 'Half caster (Intelligence)',
      track: 'Tool proficiencies, magic items you make',
      h2: 'Artificer 5e character sheet',
      answer:
        "Any 5e sheet with a spell page works for an Artificer, an Intelligence-based half caster who leans on tools.",
      boxes: [
        { label: 'Spellcasting', detail: 'Intelligence-based half caster with spell slots from level 1.' },
        { label: 'Tools', detail: "Thieves' tools, tinker's tools and one type of artisan's tools." },
        { label: 'Crafted items', detail: 'Magical Tinkering at level 1, then the magic items you create as you level. List each one and its effect.' },
      ],
      note: "From Tasha's Cauldron of Everything, not SRD 5.2.",
    },
  ],
  spellSheet: {
    h2: 'Do spellcasters need a separate spell sheet?',
    answer:
      'Most do. Full casters fill a spell page from level 1, half casters need a smaller one, and Barbarians, Fighters, Monks and Rogues can skip it unless their subclass casts spells.',
    mapping: [
      { from: 'Bard, Cleric, Druid, Sorcerer, Wizard', to: 'A full spell page from level 1, with slots up to 9th level' },
      { from: 'Paladin, Ranger, Artificer', to: 'A smaller spell page, with slots up to 5th level' },
      { from: 'Warlock', to: 'Pact Magic: a few slots of one level that return on a short rest' },
      { from: 'Barbarian, Fighter, Monk, Rogue', to: 'No spell page, unless a subclass such as the Eldritch Knight or Arcane Trickster casts spells' },
    ],
    link: {
      lead: 'Every caster sheet in our Celestial set has spellcasting and spellbook pages.',
      label: 'Browse the 5e character sheet PDFs',
      href: '/#sheets',
    },
  },
  premium: {
    eyebrow: 'QuillnBramble on Etsy',
    h2: 'Want a sheet built for your class?',
    body:
      'Each Celestial class sheet pre-marks your saving throws and hit die and adds a tracker for your class resource, plus combat, features and level 1-20 pages. Buy one class, or all 12 in one set.',
    bullets: [
      'Fillable on computer, tablet or phone, or print and write by hand',
      'A5, Half Letter and US Letter',
      'Midnight edition for screens, low-ink Print edition for paper',
      'Instant digital download through Etsy',
    ],
    cta: 'Visit the QuillnBramble shop on Etsy',
    campaign: 'class-cta',
  },
  related: {
    h2: 'Need a different sheet or help with your class?',
    intro: 'Pick the sheet that matches your game, or read up on your class before you build.',
    links: [
      {
        title: 'Printable 5e character sheet',
        desc: 'Class-optimized sheet PDFs to print at home, in A5, Half Letter and US Letter.',
        href: '/',
      },
      {
        title: 'Fillable 5e character sheet',
        desc: 'Type into the PDF on a computer, tablet or phone, save it and print it.',
        href: '/fillable-character-sheet/',
      },
      {
        title: '2024 character sheet',
        desc: "Boxes for species, Origin feat and Weapon Mastery from the 2024 Player's Handbook.",
        href: '/2024-character-sheet/',
      },
      {
        title: 'How to fill out a character sheet',
        desc: 'A box-by-box guide with a filled-out example of a level 1 character.',
        href: '/how-to-fill-out-a-character-sheet/',
      },
      {
        title: 'D&D classes',
        desc: 'All 12 classes compared by role, hit die and saving throws.',
        href: '/dnd-classes/',
      },
      {
        title: 'Wild Shape guide',
        desc: 'Known forms, Challenge Rating limits and temporary hit points for Druids.',
        href: '/wild-shape-5e/',
      },
    ],
  },
  faq: {
    h2: 'Class character sheet FAQ',
    items: [
      {
        q: 'Is there an Artificer 5e character sheet?',
        a: 'Yes. Any 5e character sheet with a spell page works for an Artificer. Write your Intelligence-based spells on the spell page and list your tool proficiencies and the magic items you make in the features box.',
      },
      {
        q: 'Do I need a different character sheet for each class?',
        a: 'No. A standard 5e character sheet covers all 12 classes and the Artificer. A class character sheet just gives your class resources, such as Rage or Focus Points, their own boxes.',
      },
      {
        q: 'What goes on a Wizard character sheet?',
        a: 'Your spellbook, prepared spells, spell slots by level, spell save DC (8 + proficiency bonus + Intelligence modifier) and Arcane Recovery. Everything else matches any other 5e sheet.',
      },
      {
        q: 'Is there a fillable Monk character sheet PDF?',
        a: 'Yes. 5e Character Sheets sells a fillable Celestial Monk sheet on Etsy with a Focus Points tracker. On any other fillable sheet, type your Focus Points and Martial Arts die into the features box and your Unarmored Defense AC into Armor Class.',
      },
      {
        q: 'Which class has the simplest character sheet?',
        a: 'Barbarian, Fighter and Rogue have the simplest sheets. They cast no spells, so they skip the spell page and track only a few resources.',
      },
      {
        q: 'Where do class features go on a character sheet?',
        a: 'In the features and traits box. Write each feature with its uses, for example "Rage: 2 uses", and tick the uses off as you spend them.',
      },
    ],
  },
};
