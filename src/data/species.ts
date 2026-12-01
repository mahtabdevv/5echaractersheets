// Species data based on SRD 5.2 (2024 rules). Descriptions are original writing.
export interface Species {
  slug: string;
  name: string;
  size: string;
  speed: string;
  short: string;
  intro: string;
  traits: { name: string; text: string }[];
  bestClasses: string[];
  faq: { q: string; a: string }[];
}

export const SPECIES: Species[] = [
  {
    slug: 'dragonborn', name: 'Dragonborn', size: 'Medium', speed: '30 ft.',
    short: 'Proud draconic humanoids with a breath weapon and elemental resistance.',
    intro: 'Dragonborn carry the blood of dragons. Each one is linked to a draconic ancestry that sets the damage type of their breath weapon and their resistance. From level 5 they can even sprout spectral wings for a short flight.',
    traits: [
      { name: 'Draconic Ancestry', text: 'Choose a dragon type, which sets your damage type: acid, cold, fire, lightning or poison.' },
      { name: 'Breath Weapon', text: 'Replace an attack with a cone or line of elemental damage, a few times per long rest.' },
      { name: 'Damage Resistance', text: 'Resistance to the damage type of your ancestry.' },
      { name: 'Darkvision', text: 'See in dim light and darkness out to 60 feet.' },
      { name: 'Draconic Flight', text: 'From level 5, gain a temporary fly speed once per long rest.' },
    ],
    bestClasses: ['paladin', 'sorcerer', 'fighter'],
    faq: [{ q: 'Do Dragonborn have darkvision?', a: 'Yes, in the 2024 rules Dragonborn have darkvision out to 60 feet.' }],
  },
  {
    slug: 'dwarf', name: 'Dwarf', size: 'Medium', speed: '30 ft.',
    short: 'Tough, stubborn folk with superb darkvision and poison resistance.',
    intro: 'Dwarves are known for their toughness and their bond with stone. They see far in the dark, shrug off poison and gain extra hit points every level, which makes them a solid choice for any class that fights up close.',
    traits: [
      { name: 'Darkvision', text: 'See in darkness out to 120 feet.' },
      { name: 'Dwarven Resilience', text: 'Resistance to poison damage and advantage on saves against the poisoned condition.' },
      { name: 'Dwarven Toughness', text: 'Your hit point maximum increases by 1 per level.' },
      { name: 'Stonecunning', text: 'Gain tremorsense for a short time while touching stone, a few times per long rest.' },
    ],
    bestClasses: ['cleric', 'fighter', 'barbarian'],
    faq: [{ q: 'How far can Dwarves see in the dark?', a: '120 feet in the 2024 rules.' }],
  },
  {
    slug: 'elf', name: 'Elf', size: 'Medium', speed: '30 ft.',
    short: 'Graceful, long-lived people with keen senses and fey heritage.',
    intro: 'Elves are magical people with a strong connection to the Feywild. You choose an elven lineage, Drow, High Elf or Wood Elf, which grants extra spells or speed as you level up.',
    traits: [
      { name: 'Darkvision', text: 'See in darkness out to 60 feet (Drow extend this to 120 feet).' },
      { name: 'Elven Lineage', text: 'Choose Drow, High Elf or Wood Elf for a cantrip and spells at levels 3 and 5.' },
      { name: 'Fey Ancestry', text: 'Advantage on saves to avoid or end the charmed condition.' },
      { name: 'Keen Senses', text: 'Proficiency in Insight, Perception or Survival.' },
      { name: 'Trance', text: 'Finish a long rest in 4 hours while staying aware.' },
    ],
    bestClasses: ['wizard', 'ranger', 'rogue'],
    faq: [{ q: 'What are the Elf lineages?', a: 'Drow, High Elf and Wood Elf.' }],
  },
  {
    slug: 'gnome', name: 'Gnome', size: 'Small', speed: '30 ft.',
    short: 'Small, curious inventors and illusionists with strong mental defenses.',
    intro: 'Gnomes are energetic and inventive. Gnomish Cunning protects their minds against magic, and their lineage gives them either forest magic or a knack for tinkering.',
    traits: [
      { name: 'Darkvision', text: 'See in darkness out to 60 feet.' },
      { name: 'Gnomish Cunning', text: 'Advantage on Intelligence, Wisdom and Charisma saving throws.' },
      { name: 'Gnomish Lineage', text: 'Forest Gnome (Minor Illusion, Speak with Animals) or Rock Gnome (Mending, Prestidigitation, tiny devices).' },
    ],
    bestClasses: ['wizard', 'rogue', 'bard'],
    faq: [{ q: 'Are Gnomes good Wizards?', a: 'Yes. Their protection against mental saves keeps casters safe from charm and fear effects.' }],
  },
  {
    slug: 'goliath', name: 'Goliath', size: 'Medium', speed: '35 ft.',
    short: 'Towering descendants of giants with powerful supernatural boons.',
    intro: 'Goliaths are descended from giants and it shows. They are fast, strong, and they choose a giant ancestry that grants a special power, such as hurling foes or shrugging off damage. At level 5 they can briefly grow to Large size.',
    traits: [
      { name: 'Giant Ancestry', text: 'Choose a boon from a giant type, such as Stone\'s Endurance or Fire\'s Burn.' },
      { name: 'Large Form', text: 'From level 5, become Large for a short time once per long rest.' },
      { name: 'Powerful Build', text: 'Count as one size larger for carrying, and advantage to end the grappled condition.' },
    ],
    bestClasses: ['barbarian', 'fighter', 'paladin'],
    faq: [{ q: 'What speed does a Goliath have?', a: '35 feet, faster than most species.' }],
  },
  {
    slug: 'halfling', name: 'Halfling', size: 'Small', speed: '30 ft.',
    short: 'Small, brave and famously lucky adventurers.',
    intro: 'Halflings are cheerful and hard to scare. Their Luck trait lets them reroll natural 1s, and they can slip past larger creatures and hide behind them.',
    traits: [
      { name: 'Brave', text: 'Advantage on saves to avoid or end the frightened condition.' },
      { name: 'Halfling Nimbleness', text: 'Move through the space of any creature larger than you.' },
      { name: 'Luck', text: 'Reroll a 1 on a d20 test.' },
      { name: 'Naturally Stealthy', text: 'Hide even when only obscured by a larger creature.' },
    ],
    bestClasses: ['rogue', 'bard', 'ranger'],
    faq: [{ q: 'What does Halfling Luck do?', a: 'When you roll a 1 on a d20 test, you can reroll it and must use the new roll.' }],
  },
  {
    slug: 'human', name: 'Human', size: 'Medium or Small', speed: '30 ft.',
    short: 'Adaptable and ambitious, with an extra skill and a free Origin feat.',
    intro: 'Humans are the most widespread people in many worlds. Their strength is versatility: an extra skill, an extra Origin feat and Heroic Inspiration after every long rest.',
    traits: [
      { name: 'Resourceful', text: 'Gain Heroic Inspiration whenever you finish a long rest.' },
      { name: 'Skillful', text: 'Proficiency in one skill of your choice.' },
      { name: 'Versatile', text: 'Gain an Origin feat of your choice.' },
    ],
    bestClasses: ['fighter', 'wizard', 'cleric'],
    faq: [{ q: 'Are Humans good in 2024 D&D?', a: 'Yes. A free Origin feat and daily Heroic Inspiration make them strong for any class.' }],
  },
  {
    slug: 'orc', name: 'Orc', size: 'Medium', speed: '30 ft.',
    short: 'Hardy, determined warriors who refuse to fall.',
    intro: 'Orcs are driven and tough. They can dash as a bonus action, see far in darkness and, once per long rest, stay on their feet when a blow would knock them out.',
    traits: [
      { name: 'Adrenaline Rush', text: 'Dash as a bonus action and gain temporary hit points.' },
      { name: 'Darkvision', text: 'See in darkness out to 120 feet.' },
      { name: 'Relentless Endurance', text: 'Drop to 1 hit point instead of 0, once per long rest.' },
    ],
    bestClasses: ['barbarian', 'fighter', 'paladin'],
    faq: [{ q: 'Are Orcs a playable species in 2024?', a: 'Yes. The Orc is one of the core species in the 2024 Player\'s Handbook and SRD 5.2.' }],
  },
  {
    slug: 'tiefling', name: 'Tiefling', size: 'Medium or Small', speed: '30 ft.',
    short: 'Humanoids touched by the Lower Planes, with innate fiendish magic.',
    intro: 'Tieflings carry a fiendish legacy that grants innate spells and resistance. Choose an Abyssal, Chthonic or Infernal legacy to set your resistance and spells.',
    traits: [
      { name: 'Darkvision', text: 'See in darkness out to 60 feet.' },
      { name: 'Fiendish Legacy', text: 'Abyssal, Chthonic or Infernal: a resistance, a cantrip and spells at levels 3 and 5.' },
      { name: 'Otherworldly Presence', text: 'Know the Thaumaturgy cantrip.' },
    ],
    bestClasses: ['warlock', 'sorcerer', 'bard'],
    faq: [{ q: 'What are the Tiefling legacies?', a: 'Abyssal (poison), Chthonic (necrotic) and Infernal (fire).' }],
  },
];

export const SPECIES_FAQ = [
  { q: 'Are races now called species in D&D?', a: 'Yes. The 2024 rules use the word species instead of race. The traits work the same way, but ability score increases now come from your background.' },
  { q: 'How many species are in the 2024 rules?', a: 'The 2024 Player\'s Handbook and SRD 5.2 include ten species: Aasimar, Dragonborn, Dwarf, Elf, Gnome, Goliath, Halfling, Human, Orc and Tiefling. Nine of them are in the SRD.' },
  { q: 'Where do ability score increases come from in 2024?', a: 'From your background, not your species. That means any species works well with any class.' },
  { q: 'What is the best D&D species?', a: 'There is no single best. Human is flexible for any build, Goliath and Orc suit melee classes, and Gnome and Elf suit spellcasters.' },
];
