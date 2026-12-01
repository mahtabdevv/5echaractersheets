// Class data based on SRD 5.2 (2024 rules). Descriptions are original writing.
export interface DndClass {
  slug: string;
  name: string;
  role: string;
  short: string;
  hitDie: string;
  primary: string;
  saves: string;
  armor: string;
  weapons: string;
  complexity: 'Low' | 'Medium' | 'High';
  caster: 'None' | 'Half' | 'Full' | 'Pact';
  srdSubclass: string;
  intro: string;
  features: { level: number; name: string; text: string }[];
  playstyle: string[];
  goodFor: string;
  extraSection?: { title: string; body: string };
  faq: { q: string; a: string }[];
}

export const CLASSES: DndClass[] = [
  {
    slug: 'barbarian',
    name: 'Barbarian',
    role: 'Tank / melee damage',
    short: 'A furious frontline warrior who shrugs off hits and swings hard while raging.',
    hitDie: 'd12',
    primary: 'Strength',
    saves: 'Strength, Constitution',
    armor: 'Light, medium, shields',
    weapons: 'Simple and martial',
    complexity: 'Low',
    caster: 'None',
    srdSubclass: 'Path of the Berserker',
    intro:
      'The Barbarian is the easiest class to pick up and one of the toughest to bring down. You have the biggest hit die in the game, and your Rage gives you resistance to the most common weapon damage, so you can stand in the front line and soak attacks that would drop anyone else. Turn after turn the decision is simple: rage, hit something, and keep your friends safe.',
    features: [
      { level: 1, name: 'Rage', text: 'A bonus action that adds damage to Strength attacks and gives resistance to bludgeoning, piercing and slashing damage.' },
      { level: 1, name: 'Unarmored Defense', text: 'Without armor your AC is 10 + Dexterity + Constitution modifiers.' },
      { level: 1, name: 'Weapon Mastery', text: 'Unlock the special mastery properties of a few chosen weapons.' },
      { level: 2, name: 'Reckless Attack', text: 'Attack with advantage, at the cost of enemies getting advantage against you.' },
      { level: 2, name: 'Danger Sense', text: 'Advantage on Dexterity saving throws while you are not incapacitated.' },
      { level: 3, name: 'Primal Path', text: 'Choose your subclass, such as the Path of the Berserker.' },
      { level: 5, name: 'Extra Attack & Fast Movement', text: 'Attack twice per Attack action and move faster when not in heavy armor.' },
    ],
    playstyle: [
      'Open every fight with Rage as a bonus action, then attack.',
      'Use Reckless Attack when you need hits to land, and skip it when you are low on hit points.',
      'Put your highest score in Strength and your second in Constitution.',
    ],
    goodFor: 'New players, anyone who wants simple and satisfying turns, and groups that need someone to stand at the front.',
    faq: [
      { q: 'Is the Barbarian good for beginners?', a: 'Yes. It has very few resources to track, a large hit point pool and a clear job: get into melee and keep enemies busy.' },
      { q: 'Can a Barbarian wear heavy armor?', a: 'Not by default. Barbarians are trained in light and medium armor and shields, and many skip armor entirely to use Unarmored Defense.' },
    ],
  },
  {
    slug: 'bard',
    name: 'Bard',
    role: 'Support / face / utility caster',
    short: 'A charismatic performer whose music and words inspire allies and bend enemies.',
    hitDie: 'd8',
    primary: 'Charisma',
    saves: 'Dexterity, Charisma',
    armor: 'Light',
    weapons: 'Simple',
    complexity: 'Medium',
    caster: 'Full',
    srdSubclass: 'College of Lore',
    intro:
      'Bards are the jack of all trades of the party. They cast real spells, heal, talk their way past guards and hand out Bardic Inspiration dice that turn a failed roll into a success. If you like being the person the whole table relies on, both in and out of combat, the Bard is a natural fit.',
    features: [
      { level: 1, name: 'Bardic Inspiration', text: 'Give an ally a die they can add to a failed roll. Uses equal your Charisma modifier.' },
      { level: 1, name: 'Spellcasting', text: 'A full caster using Charisma, with a spell list full of charm, healing and illusion.' },
      { level: 2, name: 'Expertise', text: 'Double your proficiency bonus on two skills of your choice.' },
      { level: 2, name: 'Jack of All Trades', text: 'Add half your proficiency bonus to ability checks you are not proficient in.' },
      { level: 3, name: 'Bard College', text: 'Choose your subclass, such as the College of Lore.' },
      { level: 5, name: 'Font of Inspiration', text: 'Regain Bardic Inspiration on a short rest.' },
    ],
    playstyle: [
      'Spend Bardic Inspiration early. Unused dice do nothing.',
      'Take control spells that remove enemies from the fight instead of chasing damage.',
      'Lead conversations. Persuasion and Deception are where you shine.',
    ],
    goodFor: 'Players who enjoy roleplay, helping others succeed and having an answer for almost every situation.',
    faq: [
      { q: 'Is the Bard a healer?', a: 'Bards can heal well, but they are better thought of as all-round support who can heal, control and talk.' },
      { q: 'What is the best ability score for a Bard?', a: 'Charisma, followed by Dexterity for armor class and Constitution for hit points.' },
    ],
  },
  {
    slug: 'cleric',
    name: 'Cleric',
    role: 'Healer / support / divine caster',
    short: 'A priest who channels divine power to heal friends and smite foes.',
    hitDie: 'd8',
    primary: 'Wisdom',
    saves: 'Wisdom, Charisma',
    armor: 'Light, medium, shields',
    weapons: 'Simple',
    complexity: 'Medium',
    caster: 'Full',
    srdSubclass: 'Life Domain',
    intro:
      'Clerics are full spellcasters who can also wear armor and stand near the front. Their god or ideal grants them healing, protection and powerful radiant magic. A Cleric keeps the party alive, but with the right spells they also hit surprisingly hard.',
    features: [
      { level: 1, name: 'Spellcasting', text: 'Prepare Wisdom-based divine spells, including the best healing in the game.' },
      { level: 1, name: 'Divine Order', text: 'Choose Protector for heavy armor and martial weapons, or Thaumaturge for extra magic.' },
      { level: 2, name: 'Channel Divinity', text: 'Divine Spark to heal or harm, and Turn Undead to scatter the dead.' },
      { level: 3, name: 'Cleric Subclass', text: 'Choose a domain, such as the Life Domain.' },
      { level: 5, name: 'Sear Undead', text: 'Turn Undead also deals radiant damage.' },
    ],
    playstyle: [
      'Heal when someone drops to 0 hit points, not after every scratch.',
      'Concentration spells like Bless and Spirit Guardians win fights.',
      'Wisdom first, then Constitution so you can hold concentration.',
    ],
    goodFor: 'Players who like to keep the party standing and enjoy a sturdy caster with lots of options.',
    faq: [
      { q: 'Do Clerics have to heal?', a: 'No. Healing is one tool. Many Clerics focus on buffs like Bless and damage spells like Spirit Guardians.' },
      { q: 'Can a Cleric wear heavy armor?', a: 'Yes, if you choose the Protector Divine Order at level 1, or through some subclasses.' },
    ],
  },
  {
    slug: 'druid',
    name: 'Druid',
    role: 'Nature caster / shapeshifter',
    short: 'A guardian of nature who casts primal magic and turns into animals.',
    hitDie: 'd8',
    primary: 'Wisdom',
    saves: 'Intelligence, Wisdom',
    armor: 'Light, shields',
    weapons: 'Simple',
    complexity: 'High',
    caster: 'Full',
    srdSubclass: 'Circle of the Land',
    intro:
      'Druids draw on the power of the natural world. They cast spells that call storms, entangle enemies and heal allies, and from level 2 they can use Wild Shape to become beasts. It is a flexible class with a lot to learn, which is exactly what makes it fun.',
    features: [
      { level: 1, name: 'Druidic', text: 'You know the secret language of druids and always have Speak with Animals prepared.' },
      { level: 1, name: 'Primal Order', text: 'Choose Magician for extra cantrips and lore, or Warden for martial weapons and medium armor.' },
      { level: 1, name: 'Spellcasting', text: 'A full Wisdom-based caster with nature, control and healing spells.' },
      { level: 2, name: 'Wild Shape', text: 'Turn into a beast you know as a bonus action. See our Wild Shape guide.' },
      { level: 2, name: 'Wild Companion', text: 'Spend a Wild Shape use or a spell slot to cast Find Familiar.' },
      { level: 3, name: 'Druid Circle', text: 'Choose a subclass, such as the Circle of the Land.' },
    ],
    playstyle: [
      'Use Wild Shape for scouting and as a buffer of extra hit points.',
      'Concentration spells like Entangle are often worth more than damage.',
      'Learn a short list of useful beast forms rather than every animal.',
    ],
    goodFor: 'Players who enjoy flexibility, creative problem solving and nature-themed characters.',
    extraSection: {
      title: 'Wild Shape at a glance',
      body: 'Druids gain Wild Shape at level 2. Under the 2024 rules you know a set number of beast forms, you gain temporary hit points equal to your Druid level when you transform, and your maximum Challenge Rating rises at levels 4 and 8. Read the full list of forms and rules in our Wild Shape guide.',
    },
    faq: [
      { q: 'At what level do Druids get Wild Shape?', a: 'Level 2.' },
      { q: 'Can Druids wear metal armor?', a: 'Druids are trained in light armor and shields. The Warden Primal Order adds medium armor.' },
    ],
  },
  {
    slug: 'fighter',
    name: 'Fighter',
    role: 'Weapon master / frontline',
    short: 'A trained warrior who masters every weapon and attacks more often than anyone.',
    hitDie: 'd10',
    primary: 'Strength or Dexterity',
    saves: 'Strength, Constitution',
    armor: 'All armor, shields',
    weapons: 'Simple and martial',
    complexity: 'Low',
    caster: 'None',
    srdSubclass: 'Champion',
    intro:
      'The Fighter is the purest weapon user in the game. Fighters wear any armor, wield any weapon and gain more attacks than any other class. They can be sword-and-board knights, archers or two-weapon duelists. Simple to learn, deep to master.',
    features: [
      { level: 1, name: 'Fighting Style', text: 'Pick a fighting style feat such as Archery, Defense or Great Weapon Fighting.' },
      { level: 1, name: 'Second Wind', text: 'A bonus action to regain hit points, usable a few times per rest.' },
      { level: 1, name: 'Weapon Mastery', text: 'Use the mastery properties of several weapons.' },
      { level: 2, name: 'Action Surge', text: 'Take one extra action on your turn.' },
      { level: 2, name: 'Tactical Mind', text: 'Spend Second Wind to boost a failed ability check.' },
      { level: 3, name: 'Fighter Subclass', text: 'Choose an archetype, such as the Champion.' },
      { level: 5, name: 'Extra Attack', text: 'Attack twice per Attack action, rising to four attacks at level 20.' },
    ],
    playstyle: [
      'Save Action Surge for the turn that matters most.',
      'Choose Strength for heavy weapons or Dexterity for bows and finesse weapons.',
      'Fighters get extra feats, so use them to customize your build.',
    ],
    goodFor: 'Beginners and veterans alike. Ideal if you like reliable damage and clean, tactical turns.',
    faq: [
      { q: 'Is Fighter the best class for new players?', a: 'It is one of the best. The rules are straightforward and the class is hard to build badly.' },
      { q: 'How many attacks does a Fighter get?', a: 'Two from level 5, three from level 11 and four at level 20, plus Action Surge for more.' },
    ],
  },
  {
    slug: 'monk',
    name: 'Monk',
    role: 'Mobile striker / skirmisher',
    short: 'A martial artist who fights with fists and focus, moving faster than anyone.',
    hitDie: 'd8',
    primary: 'Dexterity and Wisdom',
    saves: 'Strength, Dexterity',
    armor: 'None',
    weapons: 'Simple and martial weapons with the Light property',
    complexity: 'Medium',
    caster: 'None',
    srdSubclass: 'Warrior of the Open Hand',
    intro:
      'Monks turn their body into a weapon. They hit several times a turn with unarmed strikes, run across the battlefield and spend Focus Points on flurries of blows, defensive moves and sudden bursts of speed. The 2024 version of the Monk is noticeably stronger and smoother to play.',
    features: [
      { level: 1, name: 'Martial Arts', text: 'Use Dexterity for unarmed strikes and Monk weapons, and make a bonus action unarmed strike.' },
      { level: 1, name: 'Unarmored Defense', text: 'AC equals 10 + Dexterity + Wisdom modifiers without armor.' },
      { level: 2, name: "Monk's Focus", text: 'Focus Points fuel Flurry of Blows, Patient Defense and Step of the Wind.' },
      { level: 2, name: 'Unarmored Movement', text: 'Your speed increases while you are not wearing armor.' },
      { level: 3, name: 'Deflect Attacks', text: 'Reduce incoming attack damage and possibly redirect it.' },
      { level: 3, name: 'Monk Subclass', text: 'Choose a tradition, such as the Warrior of the Open Hand.' },
    ],
    playstyle: [
      'Hit the enemy spellcaster in the back line. Your speed makes it possible.',
      'Spend Focus Points freely, since they return on a short rest.',
      'Dexterity first, Wisdom second.',
    ],
    goodFor: 'Players who like fast, aggressive characters and lots of attacks per turn.',
    faq: [
      { q: 'What changed for the Monk in 2024?', a: 'Focus Points replace Ki, Martial Arts dice are larger, and features like Deflect Attacks and Heightened Focus make the class more reliable.' },
      { q: 'Can Monks wear armor?', a: 'They can, but they lose Unarmored Defense and several Monk features, so it is rarely a good idea.' },
    ],
  },
  {
    slug: 'paladin',
    name: 'Paladin',
    role: 'Holy warrior / burst damage / support',
    short: 'An oath-bound knight with heavy armor, healing hands and devastating smites.',
    hitDie: 'd10',
    primary: 'Strength and Charisma',
    saves: 'Wisdom, Charisma',
    armor: 'All armor, shields',
    weapons: 'Simple and martial',
    complexity: 'Medium',
    caster: 'Half',
    srdSubclass: 'Oath of Devotion',
    intro:
      'Paladins are warriors who draw power from a sacred oath. They wear heavy armor, heal with Lay on Hands, protect allies with a powerful aura and deliver huge bursts of radiant damage. Few classes do as many things well.',
    features: [
      { level: 1, name: 'Lay on Hands', text: 'A pool of healing you can spend as a bonus action.' },
      { level: 1, name: 'Spellcasting', text: 'A half caster using Charisma, with smite spells and support magic.' },
      { level: 1, name: 'Weapon Mastery', text: 'Use the mastery properties of two weapons.' },
      { level: 2, name: 'Fighting Style & Divine Smite', text: 'Gain a fighting style and always have Divine Smite prepared.' },
      { level: 3, name: 'Sacred Oath', text: 'Choose a subclass, such as the Oath of Devotion.' },
      { level: 6, name: 'Aura of Protection', text: 'You and nearby allies add your Charisma modifier to saving throws.' },
    ],
    playstyle: [
      'Save Divine Smite for critical hits and dangerous enemies.',
      'Stay close to allies so they benefit from your aura.',
      'Strength and Charisma come first, Constitution third.',
    ],
    goodFor: 'Players who want to be tough, heroic and helpful, with big damage moments.',
    faq: [
      { q: 'Is Paladin good for beginners?', a: 'Yes. It is durable and forgiving, though managing spell slots takes a little practice.' },
      { q: 'Is Divine Smite a spell in 2024?', a: 'Yes. In the 2024 rules Divine Smite is a spell cast as a bonus action after you hit, and it is always prepared.' },
    ],
  },
  {
    slug: 'ranger',
    name: 'Ranger',
    role: 'Ranged / skirmisher / explorer',
    short: 'A hunter and tracker who mixes weapon skill with nature magic.',
    hitDie: 'd10',
    primary: 'Dexterity and Wisdom',
    saves: 'Strength, Dexterity',
    armor: 'Light, medium, shields',
    weapons: 'Simple and martial',
    complexity: 'Medium',
    caster: 'Half',
    srdSubclass: 'Hunter',
    intro:
      'Rangers live at the edge of civilization. They track prey, survive in the wild and fight with bows or twin blades, backed by nature spells. In the 2024 rules Hunter\'s Mark sits at the core of the class, giving Rangers steady, reliable damage.',
    features: [
      { level: 1, name: 'Spellcasting', text: 'A Wisdom-based half caster with nature and hunting spells.' },
      { level: 1, name: 'Favored Enemy', text: "Hunter's Mark is always prepared, with free casts per long rest." },
      { level: 1, name: 'Weapon Mastery', text: 'Use the mastery properties of two weapons.' },
      { level: 2, name: 'Deft Explorer & Fighting Style', text: 'Gain Expertise, extra languages and a fighting style.' },
      { level: 3, name: 'Ranger Subclass', text: 'Choose a conclave, such as the Hunter.' },
      { level: 5, name: 'Extra Attack', text: 'Attack twice per Attack action.' },
    ],
    playstyle: [
      "Cast Hunter's Mark at the start of a fight and move it when the target drops.",
      'Longbow plus the Archery fighting style is a strong, simple build.',
      'Dexterity first, Wisdom second.',
    ],
    goodFor: 'Players who love archers, scouts and wilderness heroes.',
    faq: [
      { q: 'Is the Ranger weak?', a: "The 2024 Ranger is solid. Free uses of Hunter's Mark and Weapon Mastery give it dependable damage." },
      { q: 'Should a Ranger use a bow or two weapons?', a: 'Both work. A bow keeps you safe; two weapons suit an aggressive melee character.' },
    ],
  },
  {
    slug: 'rogue',
    name: 'Rogue',
    role: 'Skill expert / precision striker',
    short: 'A cunning specialist who lands one big Sneak Attack and slips away.',
    hitDie: 'd8',
    primary: 'Dexterity',
    saves: 'Dexterity, Intelligence',
    armor: 'Light',
    weapons: 'Simple, and martial weapons with the Finesse or Light property',
    complexity: 'Low',
    caster: 'None',
    srdSubclass: 'Thief',
    intro:
      'Rogues win through precision and skill. They have more expertise than anyone, they pick locks and disarm traps, and once per turn they deal heavy Sneak Attack damage. Cunning Action lets them dash, disengage or hide as a bonus action, so they are hard to pin down.',
    features: [
      { level: 1, name: 'Expertise', text: 'Double proficiency on two skills, and two more later.' },
      { level: 1, name: 'Sneak Attack', text: 'Once per turn, add extra damage dice when you have advantage or an ally is next to the target.' },
      { level: 1, name: "Thieves' Cant", text: 'A secret mix of dialect, jargon and code.' },
      { level: 1, name: 'Weapon Mastery', text: 'Use the mastery properties of two weapons.' },
      { level: 2, name: 'Cunning Action', text: 'Dash, Disengage or Hide as a bonus action.' },
      { level: 3, name: 'Rogue Subclass & Steady Aim', text: 'Choose a subclass, such as the Thief, and gain advantage by staying still.' },
      { level: 5, name: 'Cunning Strike & Uncanny Dodge', text: 'Trade Sneak Attack dice for effects, and halve damage from one attack.' },
    ],
    playstyle: [
      'Make sure you get Sneak Attack every turn: fight next to allies or attack from hiding.',
      'Use Cunning Action to get out of melee after you strike.',
      'Dexterity is everything. Put your best score there.',
    ],
    goodFor: 'Players who like stealth, skills and one big hit per turn.',
    extraSection: {
      title: 'How Sneak Attack works',
      body: 'Once per turn, when you hit with a Finesse or Ranged weapon, you add extra damage if you have advantage on the roll, or if another enemy of the target is within 5 feet of it and you do not have disadvantage. The damage starts at 1d6 and increases by 1d6 at every odd Rogue level, reaching 10d6 at level 19. Sneak Attack works once per turn, not once per round, so a reaction attack on another creature\'s turn can trigger it again.',
    },
    faq: [
      { q: 'How much damage does Sneak Attack do?', a: '1d6 at level 1, plus 1d6 at every odd level, up to 10d6 at level 19.' },
      { q: 'Can Sneak Attack be used with a crossbow?', a: 'Yes. Any ranged weapon or any Finesse weapon qualifies.' },
    ],
  },
  {
    slug: 'sorcerer',
    name: 'Sorcerer',
    role: 'Blaster / arcane caster',
    short: 'A born spellcaster who reshapes spells with raw, innate magic.',
    hitDie: 'd6',
    primary: 'Charisma',
    saves: 'Constitution, Charisma',
    armor: 'None',
    weapons: 'Simple',
    complexity: 'Medium',
    caster: 'Full',
    srdSubclass: 'Draconic Sorcery',
    intro:
      'Sorcerers do not study magic, they are magic. They know fewer spells than Wizards but can bend them with Metamagic: casting twice, extending range or hiding a spell entirely. Innate Sorcery lets them unleash bursts of extra power.',
    features: [
      { level: 1, name: 'Spellcasting', text: 'A full Charisma-based arcane caster.' },
      { level: 1, name: 'Innate Sorcery', text: 'A bonus action that boosts your spell save DC and gives advantage on spell attacks for a minute.' },
      { level: 2, name: 'Font of Magic', text: 'Sorcery Points you can turn into spell slots and back.' },
      { level: 2, name: 'Metamagic', text: 'Twin, Quicken, Subtle and more ways to modify spells.' },
      { level: 3, name: 'Sorcerer Subclass', text: 'Choose an origin, such as Draconic Sorcery.' },
    ],
    playstyle: [
      'Quickened and Twinned Spell are the strongest Metamagic picks for most builds.',
      'Pick spells that scale well, because you know relatively few.',
      'Charisma first, then Constitution to hold concentration.',
    ],
    goodFor: 'Players who want flashy magic and enjoy tuning a small, powerful spell list.',
    faq: [
      { q: 'Sorcerer or Wizard?', a: 'Wizards learn many spells and prepare different ones each day. Sorcerers know fewer but can reshape them with Metamagic.' },
      { q: 'What is the best Sorcerer subclass for beginners?', a: 'Draconic Sorcery adds hit points and natural armor, which makes the fragile Sorcerer much sturdier.' },
    ],
  },
  {
    slug: 'warlock',
    name: 'Warlock',
    role: 'Pact caster / ranged damage',
    short: 'A seeker of hidden lore who gains power from a pact with a mighty patron.',
    hitDie: 'd8',
    primary: 'Charisma',
    saves: 'Wisdom, Charisma',
    armor: 'Light',
    weapons: 'Simple',
    complexity: 'Medium',
    caster: 'Pact',
    srdSubclass: 'Fiend Patron',
    intro:
      'Warlocks bargain with otherworldly patrons for magic. They have only a few spell slots, but those slots are always cast at the highest level and come back on a short rest. Eldritch Invocations let you customize everything from your blasts to your weapons, and in the 2024 rules even the pact boons are chosen as invocations.',
    features: [
      { level: 1, name: 'Eldritch Invocations', text: 'Choose magical upgrades such as Pact of the Blade or Agonizing Blast.' },
      { level: 1, name: 'Pact Magic', text: 'Few spell slots, always at your highest level, recovered on a short rest.' },
      { level: 2, name: 'Magical Cunning', text: 'Recover some Pact Magic slots with a short ritual.' },
      { level: 3, name: 'Warlock Subclass', text: 'Choose a patron, such as the Fiend.' },
      { level: 11, name: 'Mystic Arcanum', text: 'Cast one high-level spell per long rest without a slot.' },
    ],
    playstyle: [
      'Eldritch Blast with Agonizing Blast is your reliable damage every turn.',
      'Ask for short rests. Your slots depend on them.',
      'Charisma first, Constitution or Dexterity second.',
    ],
    goodFor: 'Players who like customization and a character with a dramatic backstory.',
    extraSection: {
      title: 'Warlock in the 2024 rules',
      body: 'The 2024 Warlock gains Eldritch Invocations at level 1, chooses its pact (Blade, Chain or Tome) as an invocation, and adds Magical Cunning at level 2 to regain slots. Subclasses now start at level 3 for every class, including the Warlock.',
    },
    faq: [
      { q: 'What changed for Warlocks in 2024?', a: 'Pact boons became invocations, Magical Cunning was added, and the subclass now arrives at level 3.' },
      { q: 'Is the Hexblade in the 2024 rules?', a: 'The Hexblade is not part of the SRD 5.2. Many tables still allow older subclasses with DM approval.' },
    ],
  },
  {
    slug: 'wizard',
    name: 'Wizard',
    role: 'Arcane scholar / control caster',
    short: 'A scholar of the arcane with the largest spell list in the game.',
    hitDie: 'd6',
    primary: 'Intelligence',
    saves: 'Intelligence, Wisdom',
    armor: 'None',
    weapons: 'Simple',
    complexity: 'High',
    caster: 'Full',
    srdSubclass: 'Evoker',
    intro:
      'Wizards learn magic through study, collecting spells in a spellbook. They have the widest choice of spells of any class, so a prepared Wizard has an answer for almost anything: walls of fire, teleportation, invisibility or simply making the problem go to sleep.',
    features: [
      { level: 1, name: 'Spellcasting', text: 'A full Intelligence-based caster that prepares spells from a spellbook.' },
      { level: 1, name: 'Ritual Adept', text: 'Cast ritual spells from your spellbook without preparing them.' },
      { level: 1, name: 'Arcane Recovery', text: 'Regain some spell slots on a short rest once per day.' },
      { level: 2, name: 'Scholar', text: 'Gain Expertise in one knowledge skill.' },
      { level: 3, name: 'Wizard Subclass', text: 'Choose a school, such as the Evoker.' },
      { level: 5, name: 'Memorize Spell', text: 'Swap one prepared spell on a short rest.' },
    ],
    playstyle: [
      'Copy every spell scroll you find into your spellbook.',
      'Stay at range and let the front line protect you.',
      'Intelligence first, then Constitution and Dexterity.',
    ],
    goodFor: 'Players who love options, planning ahead and solving problems with magic.',
    faq: [
      { q: 'Is the Wizard hard for beginners?', a: 'It has the most choices to make, so it suits players who enjoy reading spells. Starting with the Evoker keeps it simpler.' },
      { q: 'How many spells can a Wizard prepare?', a: 'In the 2024 rules the number is shown on the Wizard table and grows with level, rather than being worked out from Intelligence.' },
    ],
  },
];

export const CLASS_FAQ = [
  { q: 'How many classes are there in D&D?', a: 'The 2024 Player\'s Handbook and SRD 5.2 include 12 classes: Barbarian, Bard, Cleric, Druid, Fighter, Monk, Paladin, Ranger, Rogue, Sorcerer, Warlock and Wizard. The Artificer appears in other books.' },
  { q: 'What is the best D&D class for beginners?', a: 'Fighter, Barbarian and Rogue are the easiest to learn. Cleric and Paladin are good choices if you want some magic without too much complexity.' },
  { q: 'What is a class in D&D?', a: 'Your class is your character\'s main calling. It decides your hit points, skills, combat style and special features as you level up.' },
  { q: 'Can I have more than one class?', a: 'Yes. Multiclassing lets you take levels in another class if you meet its ability score requirements, with your DM\'s permission.' },
  { q: 'What changed for classes in 2024?', a: 'Every class gets its subclass at level 3, martial classes gained Weapon Mastery, and many classes such as Monk, Ranger and Warlock were reworked.' },
];
