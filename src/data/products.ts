// Premium products sold on the QuillnBramble Etsy shop.
// Only list products that are LIVE on Etsy. Prices are not stored here on purpose:
// Etsy prices and sales change, so the site always sends shoppers to Etsy for the price.

export interface ProductImage { src: string; thumb: string; alt: string }

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  etsyUrl: string;
  images: ProductImage[];
  features: string[];
  facts: { label: string; value: string }[];
}

const img = (file: string, alt: string): ProductImage => ({
  src: `/premium/celestial/${file}.webp`,
  thumb: `/premium/celestial/${file}-600.webp`,
  alt,
});

export const CELESTIAL: Product = {
  slug: 'celestial-character-sheets',
  name: 'Celestial Character Sheets, Ink & Starlight Edition',
  shortName: 'Celestial Character Sheets (All 12 Classes)',
  summary: 'Ink-sketch celestial sheets for all 12 classes, each with its own constellation. Fillable and printable, 2024 rules.',
  etsyUrl: 'https://www.etsy.com/listing/4630020231/5e-character-sheet-2024-fillable-pdf-all',
  images: [
    img('celestial-character-sheets-hero', 'Celestial character sheets, Ink & Starlight edition: Cleric, Druid, Paladin and Wizard fillable PDF pages in an ink-sketch celestial style on a starry navy sky.'),
    img('celestial-all-12-classes', 'Grid of 12 original constellation emblems, one per class from Barbarian to Wizard, each with its constellation name.'),
    img('celestial-every-page', 'All 12 pages of the Wizard sheet: profile and combat, abilities, class resources, features, spellcasting, spellbook, inventory, story, session notes and level 1-20.'),
    img('celestial-fillable-printable', 'Wizard character sheet typed in on a tablet in the dark Midnight edition next to a printed white Print edition page.'),
    img('celestial-two-editions', 'Sorcerer sheet in both editions side by side: dark navy Midnight for screens and white low-ink Print for printing at home.'),
    img('celestial-three-sizes', 'Ranger sheets in three sizes drawn to scale: A5, Half Letter and US Letter.'),
    img('celestial-level-progression', 'Wizard level 1-20 progression page with class features, proficiency bonus, cantrips and spell slots.'),
    img('celestial-details', 'Close-ups of sheet details: orbit ability scores, moon-phase Rage tracker, conditions and exhaustion tracker, and spell slot moons.'),
    img('celestial-class-headers', 'Druid, Paladin and Rogue sheet headers with an engraved crescent moon, the class constellation, hit die and saving throws.'),
    img('celestial-whats-included', 'What is included: 3 ZIP files, one per size, each with 24 PDFs (12 classes, Midnight and Print), 72 PDFs in total.'),
  ],
  features: [
    'All 12 classes, each laid out around the features it actually uses',
    'Form-fillable PDF: type on a computer, tablet or phone, or print and write by hand',
    'Two editions: dark Midnight for screens and low-ink Print for paper',
    'Three sizes: A5, Half Letter and US Letter',
    'Spellcasting and spellbook pages for casters, plus inventory, story and session notes',
    'A level 1-20 progression page for every class',
    'Moon-phase trackers for class resources, conditions and 2024 exhaustion rules',
  ],
  facts: [
    { label: 'Rules', value: '2024 (SRD 5.2), 5e compatible' },
    { label: 'Classes', value: 'All 12' },
    { label: 'Files', value: '72 PDFs in 3 ZIP files' },
    { label: 'Pages', value: 'A5 and Half Letter: 9 (non-casters), 11 (casters), 12 (Wizard). US Letter: 4-6' },
    { label: 'Sizes', value: 'A5, Half Letter, US Letter' },
    { label: 'Editions', value: 'Midnight (dark) and Print (light)' },
    { label: 'Delivery', value: 'Instant digital download from Etsy' },
  ],
};

export interface ClassListing { classSlug: string; name: string; constellation: string; blurb: string; etsyUrl: string }

export const CELESTIAL_CLASSES: ClassListing[] = [
  { classSlug: 'barbarian', name: 'Barbarian', constellation: 'The Greataxe', blurb: "Rage tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630818093/barbarian-5e-character-sheet-2024' },
  { classSlug: 'bard', name: 'Bard', constellation: 'The Lute', blurb: "Bardic Inspiration tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630831021/bard-5e-character-sheet-2024-fillable' },
  { classSlug: 'cleric', name: 'Cleric', constellation: 'The Sun-Disc', blurb: "Channel Divinity tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630854547/cleric-5e-character-sheet-2024-fillable' },
  { classSlug: 'druid', name: 'Druid', constellation: 'The Wildleaf', blurb: "Wild Shape forms table, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630869916/druid-5e-character-sheet-2024-fillable' },
  { classSlug: 'fighter', name: 'Fighter', constellation: 'The Shield and Sword', blurb: "Weapon Mastery column, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630893422/fighter-5e-character-sheet-2024-fillable' },
  { classSlug: 'monk', name: 'Monk', constellation: 'The Still Wave', blurb: "Focus Points tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4630906386/monk-5e-character-sheet-2024-fillable' },
  { classSlug: 'paladin', name: 'Paladin', constellation: 'The Winged Sword', blurb: "Lay on Hands tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631196593/paladin-5e-character-sheet-2024-fillable' },
  { classSlug: 'ranger', name: 'Ranger', constellation: 'The Drawn Bow', blurb: "Hunter's Mark tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631205091/ranger-5e-character-sheet-2024-fillable' },
  { classSlug: 'rogue', name: 'Rogue', constellation: 'The Moonlit Dagger', blurb: "Sneak Attack tracker, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631211295/rogue-5e-character-sheet-2024-fillable' },
  { classSlug: 'sorcerer', name: 'Sorcerer', constellation: 'The Wildflame', blurb: "Sorcery Points and Font of Magic table, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631215519/sorcerer-5e-character-sheet-2024' },
  { classSlug: 'warlock', name: 'Warlock', constellation: 'The Pact Eye', blurb: "Pact Magic slots, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631230556/warlock-5e-character-sheet-2024-fillable' },
  { classSlug: 'wizard', name: 'Wizard', constellation: "The Sage's Hat", blurb: "Spellbook pages, class saves and hit die pre-marked, plus combat, features and level 1-20 pages.", etsyUrl: 'https://www.etsy.com/listing/4631637019/wizard-5e-character-sheet-2024-fillable' },
];

const fimg = (file: string, alt: string): ProductImage => ({
  src: `/premium/fantasy/${file}.webp`,
  thumb: `/premium/fantasy/${file}-600.webp`,
  alt,
});

export const FANTASY_JOURNAL: Product = {
  slug: 'fantasy-character-journal-bundle',
  name: 'Fantasy Character Journal Bundle (A5)',
  shortName: 'Fantasy Character Sheets + Journal Bundle',
  summary: 'Gold-framed high-fantasy sheets for all 12 classes plus a 20-page character journal, made to live together in one A5 binder. Fillable, 2024 rules.',
  etsyUrl: 'https://www.etsy.com/listing/4641099669/a5-dd-fantasy-character-journal-bundle',
  images: [
    fimg('fantasy-character-sheets-a5-binder', 'Fantasy class-optimized character sheet for a Paladin in an A5 ring binder, cream pages with gold scroll frames.'),
    fimg('fantasy-all-12-classes', 'All 12 Fantasy class character sheets, Barbarian to Wizard, in cream and gold.'),
    fimg('fantasy-fillable-printable', 'Fantasy Wizard sheet filled in on a tablet in the dark Midnight edition next to a printed ability and skills page.'),
    fimg('fantasy-class-trackers', 'Barbarian class features and resource tracker pages in an A5 binder.'),
    fimg('fantasy-spell-pages', 'Spell pages with spell slots, cantrips and prepared spell lines in an A5 binder.'),
    fimg('fantasy-gear-story-pages', 'Equipment and treasure page next to a portrait and backstory page in an A5 binder.'),
    fimg('fantasy-three-sizes', 'Fighter sheet in three sizes: US Letter, Half Letter and A5.'),
    fimg('fantasy-two-editions', 'Warlock sheet in the dark Midnight edition on a tablet and the light Print edition on paper.'),
  ],
  features: [
    '12 class-optimized character sheets with class resources, trackers and spell pages',
    '20-page character journal: profile, backstory prompts, allies and rivals, quest and session logs, magic items, level-up record 1-20, bestiary and more',
    'Form-fillable PDF for computer, tablet or phone; works with GoodNotes and Notability for stylus writing',
    'Midnight edition (navy and gold) for screens and Print edition for paper',
    'Three sizes: A5 for six-ring binders, Half Letter and US Letter',
    'Every class is its own PDF, so reprinting one page is easy',
  ],
  facts: [
    { label: 'Rules', value: '2024 (5e compatible)' },
    { label: 'Classes', value: 'All 12' },
    { label: 'Journal', value: '20 pages' },
    { label: 'Files', value: '78 PDFs plus a Start Here guide' },
    { label: 'Sizes', value: 'A5, Half Letter, US Letter' },
    { label: 'Editions', value: 'Midnight (dark) and Print (light)' },
    { label: 'Delivery', value: 'Instant digital download from Etsy' },
  ],
};

export const PRODUCTS: Product[] = [CELESTIAL, FANTASY_JOURNAL];
