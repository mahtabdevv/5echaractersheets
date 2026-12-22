// Change brand name, domain and colors here — everything else reads from this file.
export const SITE = {
  name: '5e Character Sheets',
  tagline: 'Premium D&D 5e character sheets, plus free guides & tools',
  url: 'https://5echaractersheets.com',
  email: 'hello@5echaractersheets.com',
  twitter: '',
};

// Etsy shop: premium sheets. UTM tags show Etsy-referred traffic from this site in Etsy Stats.
export const ETSY = {
  shop: 'QuillnBramble',
  url: 'https://www.etsy.com/shop/QuillnBramble',
  utm: 'utm_source=5echaractersheets&utm_medium=referral',
};
export const etsyLink = (campaign: string, url: string = ETSY.url) =>
  `${url}${url.includes('?') ? '&' : '?'}${ETSY.utm}&utm_campaign=${campaign}`;

// Primary navigation. An item with `children` renders as a dropdown (desktop) / expandable group (mobile).
export interface NavLink { label: string; href: string; desc?: string }
export interface NavItem extends NavLink { children?: NavLink[] }

// Google Tag Manager container
export const GTM_ID = 'GTM-5ZNSWLPJ';

export const NAV: NavItem[] = [
  {
    label: 'Character Sheets',
    href: '/',
    children: [
      { label: 'Printable 5e sheet (PDF)', href: '/', desc: 'Blank sheets to print and fill in by hand' },
      { label: 'Fillable sheet', href: '/fillable-character-sheet/', desc: 'Type into the PDF, save and reprint' },
      { label: '2024 character sheet', href: '/2024-character-sheet/', desc: 'Built for the 2024 Player\'s Handbook' },
      { label: 'Class sheets', href: '/class-character-sheets/', desc: 'Layouts made for each class' },
    ],
  },
  { label: 'Guides', href: '/how-to-fill-out-a-character-sheet/' },
  { label: 'Classes', href: '/dnd-classes/' },
  { label: 'Species', href: '/dnd-species/' },
  { label: 'Dice Roller', href: '/dice-roller/' },
  { label: 'Shop', href: '/premium-character-sheets/' },
];
