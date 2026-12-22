// How to Fill Out a Character Sheet page copy. CONTENT lives here; LAYOUT lives in
// src/pages/how-to-fill-out-a-character-sheet.astro. Keep every key — the layout depends on this shape.
//
// Primary keywords (US/mo, keyword-map-5echaractersheets.csv): dnd 5e character sheet example (60),
// 5e character sheet example (50), example 5e character sheet (30), dnd 5e character sheet filled out (30),
// how to fill out 5e character sheet (30), how to fill out a dnd 5e character sheet (20),
// how to fill out a 5e character sheet (20), filled out character sheet 5e (20), d&d 5e character sheet explained (20),
// plus long-tail variants: "sample character sheet 5e", "filled out 5e character sheet", "how to make a character
// sheet dnd 5e", "dnd 5e character sheet guide", "how to fill out dnd character sheet". Used once or twice each, naturally.
//
// Fact rules: rules follow the 2024 Player's Handbook / SRD 5.2 and stay conservative. Hit dice match
// src/data/classes.ts. Product facts only from src/data/products.ts; no prices. No external links
// (Etsy only, via PremiumBand). All sheets are premium Etsy downloads; this guide stays free.
//
// Worked example (level 1 Human Fighter, Soldier background, standard array), every number derived:
//   Standard array: STR 15, CON 14, DEX 13, WIS 12, CHA 10, INT 8. Soldier (Str/Dex/Con): +2 STR, +1 CON.
//   Scores 17/13/15/8/12/10 → modifiers +3/+1/+2/−1/+1/+0. Proficiency +2.
//   Saves: Fighter = Str, Con → STR +5, CON +4.
//   Skills: Soldier = Athletics, Intimidation; Fighter picks Perception, Survival; Human Skillful = Insight.
//   HP: d10 max 10 + CON 2 + Tough (Human Versatile Origin feat, +2 × level) 2 = 14.
//   AC: chain mail 16 (heavy, no Dex, Str 13 met) + Defense Fighting Style 1 = 17. Initiative = DEX +1. Speed 30.
//   Attacks (STR): +3 + 2 = +5. Greatsword 2d6+3 (Graze), Flail 1d8+3 (Sap), Javelin 1d6+3 (Slow).
//   Gold: Fighter option A 4 GP + Soldier option B 50 GP = 54 GP. Passive Perception 10 + 3 = 13.

export interface HowToStep {
  id: string; // anchor: step-1 … step-10
  nav: string; // short name for the step nav and HowTo schema
  h2: string; // question-shaped heading
  answer: string; // 1–2 sentence direct answer
  fills: string[]; // sheet boxes this step fills
  detail: string;
  formulas?: string[]; // one formula per line
  options?: { label: string; text: string }[];
  table?: { caption: string; head: [string, string]; rows: [string, string][] };
  example: string; // what the worked-example Fighter writes
  link?: { label: string; href: string };
}

export interface HowToContent {
  updated: string; // ISO date: "Updated Month Year" + dateModified
  totalTime: string; // ISO 8601 duration for HowTo schema
  timeLabel: string;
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
  need: {
    h2: string;
    answer: string;
    items: { title: string; text: string; link?: { label: string; href: string } }[];
  };
  stepsSection: {
    h2: string;
    answer: string;
    navLabel: string;
    fillsLabel: string;
    exampleLabel: string;
  };
  steps: HowToStep[];
  modifiers: {
    h2: string;
    answer: string;
    formula: string;
    rows: [string, string][]; // score range → modifier
    note: string;
  };
  example: {
    h2: string;
    answer: string;
    identity: { label: string; value: string }[];
    abilities: {
      h3: string;
      columns: { ability: string; base: string; bonus: string; score: string; mod: string; save: string };
      rows: { ability: string; base: string; bonus: string; score: string; mod: string; save: string; proficient: boolean }[];
    };
    skills: {
      h3: string;
      columns: { skill: string; source: string; bonus: string };
      rows: { skill: string; source: string; bonus: string }[];
      others: string;
    };
    combat: {
      h3: string;
      columns: { box: string; value: string; how: string };
      rows: { box: string; value: string; how: string }[];
    };
    attacks: {
      h3: string;
      columns: { weapon: string; attack: string; damage: string; mastery: string };
      rows: { weapon: string; attack: string; damage: string; mastery: string }[];
      note: string;
    };
    features: { h3: string; items: { label: string; text: string }[] };
  };
  mistakes: { h2: string; answer: string; items: { title: string; text: string }[] };
  premium: { eyebrow: string; h2: string; body: string; bullets: string[]; cta: string; campaign: string };
  related: { h2: string; intro: string; links: { title: string; desc: string; href: string }[] };
  faq: { h2: string; items: { q: string; a: string }[] };
}

export const HOWTO: HowToContent = {
  updated: '2026-12-22',
  totalTime: 'PT30M',
  timeLabel: 'About 30 minutes',
  seo: {
    title: 'How to Fill Out a 5e Character Sheet: 10 Steps + Example',
    description:
      'How to fill out a 5e character sheet in 10 steps with the 2024 rules: ability scores, modifiers, hit points, AC and attacks, plus a filled-out example.',
  },
  breadcrumb: 'How to Fill Out a Character Sheet',
  hero: {
    eyebrow: 'Character sheet guide',
    h1: 'How to Fill Out a 5e Character Sheet',
    answer:
      'To fill out a 5e character sheet, choose your class, then your background and species, and set your six ability scores. Next work out modifiers, proficiency bonus (+2 at level 1), saves and skills, hit points, Armor Class, attacks and spells. 5e Character Sheets walks through all ten steps with a filled-out example.',
    primaryCta: { label: 'Start step 1', href: '#step-1' },
    secondaryCta: { label: 'Browse the sheets', href: '/#sheets' },
    trustPoints: ['2024 rules, checked against SRD 5.2', 'Every number shown with its formula', 'Works with any 5e sheet'],
  },
  need: {
    h2: 'What do you need to fill out a character sheet?',
    answer: 'Four things: a blank sheet, a pencil, dice and the rules for your class, species and background.',
    items: [
      { title: 'A blank 5e sheet', text: 'Printed, or the fillable PDF if you want to type.', link: { label: 'Browse our sheets', href: '/#sheets' } },
      { title: 'A pencil and eraser', text: 'Hit points, gold and spell slots change every session.' },
      { title: 'Dice', text: 'A d20 plus a d4, d6, d8, d10 and d12, or a roller in your browser.', link: { label: 'Open the dice roller', href: '/dice-roller/' } },
      { title: 'Your rules', text: 'The 2024 Player\'s Handbook or the free SRD 5.2, open to your class, species and background.', link: { label: 'Browse the classes', href: '/dnd-classes/' } },
    ],
  },
  stepsSection: {
    h2: 'How do you fill out a D&D character sheet, step by step?',
    answer:
      "Fill it out in the order the 2024 Player's Handbook builds a character: choices first, then the numbers that depend on them. Each step names the boxes it fills and shows what our example Fighter writes.",
    navLabel: 'The 10 steps',
    fillsLabel: 'Fills',
    exampleLabel: 'Example',
  },
  steps: [
    {
      id: 'step-1',
      nav: 'Choose a class',
      h2: 'Step 1: Which class should you choose?',
      answer:
        'Pick the class that matches how you want to play, because it sets your hit die, saving throws and armor and weapon training. New players do well with Fighter, Barbarian or Rogue.',
      fills: ['Class & Level', 'Hit Dice', 'Class Features'],
      detail:
        'Write your class and level 1 in the header. Copy your level 1 class features into the features box. Leave Subclass blank: every class picks one at level 3.',
      example: 'Fighter 1. Hit die d10, Strength and Constitution saves, all armor and weapons.',
      link: { label: 'Compare all 12 classes', href: '/dnd-classes/' },
    },
    {
      id: 'step-2',
      nav: 'Choose a background and species',
      h2: 'Step 2: What do your background and species give you?',
      answer:
        'Your background gives ability score increases, two skills, a tool, an Origin feat and starting equipment. Your species gives your size, speed and special traits.',
      fills: ['Background', 'Species', 'Size & Speed', 'Feats', 'Languages'],
      detail:
        'Write both in the header. Note the background\'s Origin feat in your features, and mark its two skills and tool. Add the species traits, then write Common plus two languages you choose.',
      example: 'Soldier background (Savage Attacker feat, Athletics, Intimidation, a gaming set). Human species, speed 30 ft.',
      link: { label: 'See every species', href: '/dnd-species/' },
    },
    {
      id: 'step-3',
      nav: 'Set ability scores',
      h2: 'Step 3: How do you set ability scores?',
      answer:
        'Generate six scores with the standard array, point buy or dice, and assign them to Strength, Dexterity, Constitution, Intelligence, Wisdom and Charisma. Then add your background increases.',
      fills: ['Ability Scores'],
      detail:
        'Put your highest score in your class\'s main ability. Your background lists three abilities: add +2 to one and +1 to another, or +1 to all three. No score can go above 20.',
      options: [
        { label: 'Standard array', text: '15, 14, 13, 12, 10 and 8. The fastest and fairest option.' },
        { label: 'Point buy', text: 'Spend 27 points on scores from 8 to 15. Each point above 8 costs 1 up to 13; a 14 costs 7 and a 15 costs 9.' },
        { label: 'Roll', text: 'Roll 4d6 and drop the lowest die. Do it six times.' },
      ],
      example: 'Standard array, then Soldier +2 Strength and +1 Constitution: STR 17, DEX 13, CON 15, INT 8, WIS 12, CHA 10.',
    },
    {
      id: 'step-4',
      nav: 'Work out modifiers',
      h2: 'Step 4: How do you calculate ability modifiers?',
      answer:
        'Subtract 10 from the score, divide by 2 and round down. You add the modifier, not the score, to almost every roll.',
      fills: ['Ability Modifiers'],
      detail:
        'Write each modifier in the big box of its ability, with a plus or minus sign. A 10 or 11 is +0, and every 2 points above or below moves it by 1.',
      formulas: ['Modifier = (score − 10) ÷ 2, rounded down'],
      example: 'STR 17 → +3, DEX 13 → +1, CON 15 → +2, INT 8 → −1, WIS 12 → +1, CHA 10 → +0.',
      link: { label: 'Jump to the full modifier table', href: '#modifier-table' },
    },
    {
      id: 'step-5',
      nav: 'Proficiency, saves and skills',
      h2: 'Step 5: How do proficiency bonus, saving throws and skills work?',
      answer:
        'Your proficiency bonus is +2 at levels 1 to 4. Add it to every saving throw and skill you are proficient in; all the others use the plain ability modifier.',
      fills: ['Proficiency Bonus', 'Saving Throws', 'Skills', 'Passive Perception'],
      detail:
        'Fill in the bubble of each proficient save and skill. Your class gives two saves and a choice of skills, your background two more skills, and some species add one.',
      formulas: ['Proficient save or skill = ability modifier + proficiency bonus'],
      table: {
        caption: 'Proficiency bonus by level',
        head: ['Level', 'Proficiency bonus'],
        rows: [['1–4', '+2'], ['5–8', '+3'], ['9–12', '+4'], ['13–16', '+5'], ['17–20', '+6']],
      },
      example: 'Strength save +5, Constitution save +4, Athletics +5, Perception +3. Passive Perception 10 + 3 = 13.',
    },
    {
      id: 'step-6',
      nav: 'Calculate hit points',
      h2: 'Step 6: How do you calculate hit points at level 1?',
      answer:
        'Take the highest number on your class\'s hit die and add your Constitution modifier. Do not roll at level 1.',
      fills: ['Hit Point Maximum', 'Current Hit Points', 'Hit Dice'],
      detail:
        'Write the same number as your current hit points. Add one hit die of your class to Hit Dice; you spend them to heal on a short rest.',
      formulas: ['Level 1 HP = hit die maximum + Constitution modifier'],
      table: {
        caption: 'Hit die by class',
        head: ['Hit die', 'Classes'],
        rows: [
          ['d6', 'Sorcerer, Wizard'],
          ['d8', 'Bard, Cleric, Druid, Monk, Rogue, Warlock'],
          ['d10', 'Fighter, Paladin, Ranger'],
          ['d12', 'Barbarian'],
        ],
      },
      example: '10 (d10) + 2 (Constitution) + 2 (Tough feat) = 14 hit points, 1d10 hit dice.',
    },
    {
      id: 'step-7',
      nav: 'Armor Class, Initiative, Speed',
      h2: 'Step 7: How do you work out Armor Class, Initiative and Speed?',
      answer:
        'Armor Class depends on your armor, Initiative is your Dexterity modifier, and Speed comes from your species. Most species have a speed of 30 feet.',
      fills: ['Armor Class', 'Initiative', 'Speed', 'Shield'],
      detail:
        'Check your armor type before you add Dexterity. A shield adds +2 on top of any of these if you are trained with shields.',
      formulas: ['No armor: AC = 10 + Dexterity modifier'],
      table: {
        caption: 'Armor Class by armor type',
        head: ['Armor', 'Armor Class'],
        rows: [
          ['None', '10 + Dex modifier'],
          ['Light', 'Armor base + Dex modifier'],
          ['Medium', 'Armor base + Dex modifier (max +2)'],
          ['Heavy', 'Armor base only, no Dex'],
        ],
      },
      example: 'Chain mail 16 + 1 (Defense Fighting Style) = AC 17. Initiative +1. Speed 30 ft.',
    },
    {
      id: 'step-8',
      nav: 'Fill in attacks',
      h2: 'Step 8: How do you calculate attack and damage bonuses?',
      answer:
        'Attack bonus is your ability modifier plus your proficiency bonus, if you are proficient with the weapon. Damage is the weapon\'s die plus the same modifier, with no proficiency bonus.',
      fills: ['Weapons & Damage', 'Weapon Mastery'],
      detail:
        'Melee weapons use Strength and ranged weapons use Dexterity; finesse weapons can use either. Barbarians, Fighters, Paladins, Rangers and Rogues also note the mastery property of each weapon they have mastered.',
      formulas: ['Attack bonus = ability modifier + proficiency bonus', 'Damage = weapon die + ability modifier'],
      example: 'Greatsword: +5 to hit (3 + 2), 2d6 + 3 slashing, mastery Graze.',
    },
    {
      id: 'step-9',
      nav: 'Add spells',
      h2: 'Step 9: How do you fill out the spellcasting section?',
      answer:
        'If your class casts spells, find its spellcasting ability, then work out your spell save DC and spell attack bonus. Then list your cantrips, prepared spells and spell slots.',
      fills: ['Spellcasting Ability', 'Spell Save DC', 'Spell Attack Bonus', 'Spell Slots'],
      detail:
        'Your class table shows how many cantrips, prepared spells and slots you have at level 1. Classes without spells skip this step.',
      formulas: ['Spell save DC = 8 + proficiency bonus + ability modifier', 'Spell attack bonus = proficiency bonus + ability modifier'],
      table: {
        caption: 'Spellcasting ability by class',
        head: ['Ability', 'Classes'],
        rows: [
          ['Intelligence', 'Wizard'],
          ['Wisdom', 'Cleric, Druid, Ranger'],
          ['Charisma', 'Bard, Paladin, Sorcerer, Warlock'],
        ],
      },
      example: 'Our Fighter skips it. A level 1 Wizard with Intelligence 16 (+3) has save DC 13 (8 + 2 + 3) and spell attack +5.',
    },
    {
      id: 'step-10',
      nav: 'Equipment and personality',
      h2: 'Step 10: What goes in equipment and personality?',
      answer:
        'List the starting equipment from your class and background, or take gold instead. Then add a name, alignment, appearance and a few lines of backstory.',
      fills: ['Equipment', 'Coins', 'Character Name', 'Alignment', 'Backstory'],
      detail:
        'Each class and background offers a set of items or gold to buy your own. Keep the backstory short; your DM only needs a few hooks to tie you into the story.',
      example: 'Chain mail, greatsword, flail, 8 javelins, a dungeoneer\'s pack and 54 GP: 4 GP from the Fighter kit, plus 50 GP the Soldier takes instead of its items.',
    },
  ],
  modifiers: {
    h2: 'What is the ability modifier for each score?',
    answer:
      'A score of 10 or 11 gives a +0 modifier. Each 2 points above adds +1, and each 2 points below subtracts 1, from −5 at a score of 1 to +10 at 30.',
    formula: 'Modifier = (score − 10) ÷ 2, rounded down',
    rows: [
      ['1', '−5'], ['2–3', '−4'], ['4–5', '−3'], ['6–7', '−2'],
      ['8–9', '−1'], ['10–11', '+0'], ['12–13', '+1'], ['14–15', '+2'],
      ['16–17', '+3'], ['18–19', '+4'], ['20–21', '+5'], ['22–23', '+6'],
      ['24–25', '+7'], ['26–27', '+8'], ['28–29', '+9'], ['30', '+10'],
    ],
    note: 'Player character scores usually run from 3 to 20. Going above 20 takes a special feature, such as an Epic Boon; higher scores mostly belong to monsters.',
  },
  example: {
    h2: 'Example: a filled-out level 1 Fighter',
    answer:
      'This filled-out 5e character sheet is a level 1 Human Fighter with the Soldier background, built with the standard array and the 2024 rules. Use this D&D character sheet example to check your own numbers box by box.',
    identity: [
      { label: 'Name', value: 'Aldric' },
      { label: 'Class & level', value: 'Fighter 1' },
      { label: 'Species', value: 'Human' },
      { label: 'Background', value: 'Soldier' },
    ],
    abilities: {
      h3: 'Ability scores, modifiers and saving throws',
      columns: { ability: 'Ability', base: 'Standard array', bonus: 'Soldier', score: 'Score', mod: 'Modifier', save: 'Saving throw' },
      rows: [
        { ability: 'Strength', base: '15', bonus: '+2', score: '17', mod: '+3', save: '+5', proficient: true },
        { ability: 'Dexterity', base: '13', bonus: '—', score: '13', mod: '+1', save: '+1', proficient: false },
        { ability: 'Constitution', base: '14', bonus: '+1', score: '15', mod: '+2', save: '+4', proficient: true },
        { ability: 'Intelligence', base: '8', bonus: '—', score: '8', mod: '−1', save: '−1', proficient: false },
        { ability: 'Wisdom', base: '12', bonus: '—', score: '12', mod: '+1', save: '+1', proficient: false },
        { ability: 'Charisma', base: '10', bonus: '—', score: '10', mod: '+0', save: '+0', proficient: false },
      ],
    },
    skills: {
      h3: 'Proficient skills',
      columns: { skill: 'Skill', source: 'Where it comes from', bonus: 'Bonus' },
      rows: [
        { skill: 'Athletics (Str)', source: 'Soldier background', bonus: '+5' },
        { skill: 'Intimidation (Cha)', source: 'Soldier background', bonus: '+2' },
        { skill: 'Perception (Wis)', source: 'Fighter skill choice', bonus: '+3' },
        { skill: 'Survival (Wis)', source: 'Fighter skill choice', bonus: '+3' },
        { skill: 'Insight (Wis)', source: 'Human Skillful trait', bonus: '+3' },
      ],
      others:
        'Every other skill uses the plain modifier: Acrobatics, Sleight of Hand and Stealth +1 (Stealth with disadvantage in chain mail); Animal Handling and Medicine +1; Deception, Performance and Persuasion +0; Arcana, History, Investigation, Nature and Religion −1.',
    },
    combat: {
      h3: 'Combat boxes',
      columns: { box: 'Box', value: 'Value', how: 'How it is worked out' },
      rows: [
        { box: 'Proficiency bonus', value: '+2', how: 'Level 1 (levels 1–4)' },
        { box: 'Hit point maximum', value: '14', how: '10 (d10 max) + 2 (Constitution) + 2 (Tough: 2 × level)' },
        { box: 'Hit dice', value: '1d10', how: 'One Fighter hit die per level' },
        { box: 'Armor Class', value: '17', how: 'Chain mail 16 + 1 Defense; heavy armor adds no Dexterity' },
        { box: 'Initiative', value: '+1', how: 'Dexterity modifier' },
        { box: 'Speed', value: '30 ft', how: 'Human speed' },
        { box: 'Passive Perception', value: '13', how: '10 + Perception bonus (+3)' },
        { box: 'Heroic Inspiration', value: 'Checked', how: 'Human Resourceful trait: regained after each long rest' },
        { box: 'Second Wind', value: '2 uses', how: 'Bonus action: regain 1d10 + 1 hit points' },
      ],
    },
    attacks: {
      h3: 'Weapons and Weapon Mastery',
      columns: { weapon: 'Weapon', attack: 'Attack', damage: 'Damage', mastery: 'Mastery' },
      rows: [
        { weapon: 'Greatsword', attack: '+5', damage: '2d6 + 3 slashing', mastery: 'Graze' },
        { weapon: 'Flail', attack: '+5', damage: '1d8 + 3 bludgeoning', mastery: 'Sap' },
        { weapon: 'Javelin (thrown, 30/120 ft)', attack: '+5', damage: '1d6 + 3 piercing', mastery: 'Slow' },
      ],
      note: 'All three use Strength (+3) plus proficiency (+2) to hit. Javelins are thrown weapons, so they also use Strength.',
    },
    features: {
      h3: 'Features, proficiencies and equipment',
      items: [
        { label: 'Feats', text: 'Savage Attacker (Soldier Origin feat), Tough (Human Versatile trait), Defense (Fighting Style feat)' },
        { label: 'Class features', text: 'Fighting Style, Second Wind, Weapon Mastery (greatsword, flail, javelin)' },
        { label: 'Species traits', text: 'Resourceful, Skillful, Versatile' },
        { label: 'Proficiencies', text: 'All armor and shields, simple and martial weapons, one gaming set (dice)' },
        { label: 'Languages', text: 'Common plus two of your choice, such as Dwarvish and Halfling' },
        { label: 'Equipment', text: "Chain mail, greatsword, flail, 8 javelins, dungeoneer's pack, 54 GP (Fighter kit + Soldier's 50 GP option)" },
      ],
    },
  },
  mistakes: {
    h2: 'What are the most common character sheet mistakes?',
    answer: 'Most errors come from mixing up scores and modifiers or carrying over habits from the 2014 rules. Check these before your first session.',
    items: [
      { title: 'Adding the score, not the modifier', text: 'Rolls use the modifier. A Strength of 17 adds +3 to an attack, never 17.' },
      { title: 'Forgetting the proficiency bonus', text: 'Add it to every proficient save, skill and weapon attack, and to your spell save DC.' },
      { title: 'Adding proficiency to damage', text: 'Damage is the weapon die plus your ability modifier. Proficiency only helps you hit.' },
      { title: 'Adding Dexterity in heavy armor', text: 'Heavy armor ignores Dexterity, and medium armor caps it at +2.' },
      { title: 'Taking ability increases from species', text: 'In the 2024 rules they come from your background, not your species.' },
      { title: 'Missing your Origin feat', text: 'Every level 1 character gets one from their background. Humans get a second one.' },
      { title: 'Rolling hit points at level 1', text: 'Level 1 always uses the highest number on your hit die, plus Constitution.' },
      { title: 'Writing changing numbers in pen', text: 'Hit points, coins and spell slots change every session. Use pencil or a fillable PDF.' },
    ],
  },
  premium: {
    eyebrow: 'QuillnBramble on Etsy',
    h2: 'Want a sheet worth keeping for this character?',
    body:
      'Any 5e sheet works for the steps above. Our Celestial sheets are laid out for each of the 12 classes, with your saving throws and hit die pre-marked and a tracker for your class resource, so there is less to copy by hand.',
    bullets: [
      'Fillable and printable PDFs, 2024 rules',
      'A5, Half Letter and US Letter',
      'Midnight edition for screens, low-ink Print edition for paper',
      'Instant digital download through Etsy',
    ],
    cta: 'Visit the QuillnBramble shop on Etsy',
    campaign: 'howto-cta',
  },
  related: {
    h2: 'What should you read next?',
    intro: 'Find the sheet that fits your game, or read up on the choices from steps 1 and 2.',
    links: [
      { title: 'Printable 5e character sheet', desc: 'Class-optimized PDFs to print and fill out by hand.', href: '/' },
      { title: 'Fillable 5e character sheet', desc: 'Type into the PDF on a computer, tablet or phone, then save it.', href: '/fillable-character-sheet/' },
      { title: '2024 character sheet', desc: 'Boxes for species, Origin feat, Weapon Mastery and Heroic Inspiration.', href: '/2024-character-sheet/' },
      { title: 'Class character sheets', desc: 'What each class needs to track, from Rage to spell slots.', href: '/class-character-sheets/' },
      { title: 'D&D classes', desc: 'All 12 classes compared by role, hit die and saving throws.', href: '/dnd-classes/' },
      { title: 'D&D species', desc: 'Size, speed and traits for each species in the 2024 rules.', href: '/dnd-species/' },
      { title: 'D&D feats', desc: 'Origin, General, Fighting Style and Epic Boon feats explained.', href: '/dnd-feats/' },
      { title: 'Dice roller', desc: 'Roll ability scores (4d6, drop the lowest) or any attack in your browser.', href: '/dice-roller/' },
    ],
  },
  faq: {
    h2: 'Filling out a character sheet: FAQ',
    items: [
      {
        q: 'What order do you fill out a 5e character sheet in?',
        a: 'Class first, then background and species, then ability scores. After that come modifiers, proficiency, saves and skills, hit points, Armor Class, attacks, spells and finally equipment and personality.',
      },
      {
        q: 'How long does it take to fill out a character sheet?',
        a: 'About 30 minutes with this guide. Plan on longer if you are reading your class and species rules for the first time, and about 15 minutes once you know the steps.',
      },
      {
        q: 'How do I calculate ability modifiers?',
        a: 'Subtract 10 from the score, divide by 2 and round down. A 10 or 11 is +0, a 16 or 17 is +3, and an 8 or 9 is −1.',
      },
      {
        q: 'What is my proficiency bonus at level 1?',
        a: 'Your proficiency bonus is +2 at level 1 and stays +2 until level 5, when it becomes +3. It rises again at levels 9, 13 and 17.',
      },
      {
        q: 'How do I calculate initiative?',
        a: 'Initiative is your Dexterity modifier. Some features add to it, such as the Alert feat, which adds your proficiency bonus.',
      },
      {
        q: 'Should I fill out my character sheet in pen or pencil?',
        a: 'Pencil. Hit points, coins, spell slots and equipment change during play. For a tidy record you can update, use a fillable PDF instead.',
      },
    ],
  },
};
