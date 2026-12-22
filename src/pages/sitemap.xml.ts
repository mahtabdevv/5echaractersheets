import type { APIRoute } from 'astro';
import { SITE } from '../site.config';
import { CLASSES } from '../data/classes';
import { SPECIES } from '../data/species';

const STATIC = ['/', '/dnd-classes/', '/dnd-species/', '/dnd-feats/', '/fillable-character-sheet/', '/2024-character-sheet/', '/class-character-sheets/', '/premium-character-sheets/', '/how-to-fill-out-a-character-sheet/', '/dice-roller/', '/wild-shape-5e/', '/dnd-dice-guide/', '/about/', '/legal/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const paths = [...STATIC, ...CLASSES.map((c) => `/dnd-classes/${c.slug}/`), ...SPECIES.map((s) => `/dnd-species/${s.slug}/`)];
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
