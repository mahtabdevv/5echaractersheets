# 5echaractersheets.com: Astro site

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in /dist
```

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`
- Custom domain: 5echaractersheets.com

## Adding your character sheet PDFs
1. Put the PDFs (and optional preview .jpg/.webp images) in `public/sheets/`
2. Edit `src/data/sheets.ts`: one entry per PDF, with `file: '/sheets/your-file.pdf'`
3. `categories` decides which pages show the sheet:
   - `printable` → homepage `/`
   - `fillable` → `/fillable-character-sheet/`
   - `2024` → `/2024-character-sheet/`
   - `class` + `classSlug: 'wizard'` → `/class-character-sheets/#wizard`

## Site map & keyword targets
| URL | Main keywords | US volume (cluster) |
|---|---|---|
| `/` | dnd 5e character sheet, 5e character sheet, ... pdf / printable / blank | ~47.5K |
| `/fillable-character-sheet/` | fillable / editable / form fillable 5e character sheet | ~3.1K |
| `/2024-character-sheet/` | dnd 5e 2024 character sheet | ~500 |
| `/how-to-fill-out-a-character-sheet/` | how to fill out, 5e character sheet example | ~560 |
| `/class-character-sheets/` | wizard / monk / rogue ... 5e character sheet | ~350 |
| `/dnd-classes/`, `/dnd-species/`, `/dnd-feats/`, `/wild-shape-5e/`, `/dnd-dice-guide/`, `/dice-roller/` | supporting content (topical authority, from dndden.com gap) | |

Full mapping: `keyword-map-5echaractersheets.csv` (2,603 keywords) and `keyword-map.csv` (dndden.com competitor keywords).

## Planned next
- `/character-sheet-maker/`: online sheet builder/generator (~1.3K vol, KD 30–49)
- `/spell-sheet/`, `/npc-character-sheet/`
- Artificer section on class sheets page

## Legal
Class/species/feat data is from SRD 5.2 (CC BY 4.0); attribution is in the footer and `/legal/`. Descriptions are original writing.
