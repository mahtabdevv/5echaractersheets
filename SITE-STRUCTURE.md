# 5echaractersheets.com — Site Structure (SEO + AEO + GEO)

Goal: own the "5e character sheet" SERP (≈53.7K US/mo, KD 0–20), be the source AI answers (Google AI Overviews, ChatGPT, Perplexity, Claude) cite for character-sheet questions, and move sheet-seekers to premium sheets on the QuillnBramble Etsy shop.

## 1. Entity & positioning
- **Entity name:** 5e Character Sheets (always written exactly this way). Maker of premium D&D 5e / 2024 character sheets (sold on Etsy) and free guides.
- **Same-as:** https://www.etsy.com/shop/QuillnBramble (the shop that sells every sheet). Add socials (Pinterest is the #1 channel for printable sheets) when created.
- **One-line definition (reuse everywhere, AI engines quote consistent facts):** "5e Character Sheets makes premium, class-optimized D&D 5e and 2024 character sheets — fillable and printable PDFs in A5, Half Letter and US Letter — sold as instant downloads in the QuillnBramble Etsy shop, plus free guides to filling them out."

## 2. Customer journey
| Stage | Visitor intent | Page(s) | Next step we push |
|---|---|---|---|
| Discover | "5e character sheet pdf", "fillable 5e sheet" | `/`, `/fillable-character-sheet/`, `/2024-character-sheet/` | Browse sheets → View on Etsy |
| Use | "how to fill out", "spell save dc", "proficiency bonus" | `/guides/…` | Free guides → browse sheets, dice roller |
| Choose | "best class for beginners", "dnd species" | `/dnd-classes/`, `/dnd-species/` | Class sheet → premium class sheet |
| Upgrade | wants a nicer/themed sheet | `/premium-character-sheets/` | Etsy listing (UTM tagged) |
| Return | next character / next campaign | Home, guides | Bookmark, Pinterest, Etsy favourite |

Rule: every page has exactly one primary CTA and one secondary CTA. Sheet pages: primary "Browse the sheets" (#sheets), secondary "Shop the sheets" (/premium-character-sheets/) or an on-page guide anchor. No sheet is free (Dec 2026): never write "free download", "no sign-up" or "no email" about sheets. Guides and tools stay free and say so. Value-first: free guide content sits on every page before and after the Etsy cards.

## 3. URL architecture
```
/                                        HUB · 5e character sheet PDF (printable + blank)   [~47.5K]
├── /fillable-character-sheet/           fillable / editable / form-fillable                [~3.1K]
├── /2024-character-sheet/               2024 / One D&D sheet                               [~500]
├── /class-character-sheets/             class sheet hub                                    [~350]
│   └── /class-character-sheets/{class}/ (create only when that class has a real PDF)
├── /spell-sheet/                        (planned, when PDF exists)                          [~60]
├── /npc-character-sheet/                (planned)
├── /premium-character-sheets/           Etsy showcase / product landing (commercial)
├── /character-sheet-maker/              (planned tool, KD 30–49)                           [~1.3K]
│
├── /guides/                             guides hub
│   ├── /how-to-fill-out-a-character-sheet/   (keep current URL, linked from hub)            [~560]
│   ├── /guides/ability-scores-5e/            ability scores & modifiers   (validate volume)
│   ├── /guides/proficiency-bonus-5e/         proficiency bonus by level   (validate volume)
│   ├── /guides/armor-class-5e/               how to calculate AC          (validate volume)
│   └── /guides/spell-save-dc-5e/             spell save DC & attack bonus (validate volume)
│
├── /dnd-classes/  + 12 class pages      supporting authority (from dndden.com gap)
├── /dnd-species/  + 9 species pages
├── /dnd-feats/  /wild-shape-5e/  /dnd-dice-guide/  /dice-roller/
│
└── /about/  /editorial-policy/  /contact/  /legal/  /sitemap.xml  /llms.txt
```

## 4. Internal linking
- Hub ↔ every sheet page (nav + in-content).
- Every guide links to the hub sheet and to the field of the sheet it explains ("Box: Proficiency Bonus").
- Every class page links to its class sheet section and to `/premium-character-sheets/`.
- Anchor text = target keyword variant, never "click here".
- Breadcrumbs on every page except home (BreadcrumbList schema).

## 5. AEO / GEO page rules (apply on every page)
1. **Answer first.** Directly under the H1: a 40–60 word plain answer to the page's main question, containing the main keyword and the entity name.
2. **Question-shaped H2s** that match real queries ("Is there a fillable 5e character sheet?"), each followed by a 1–2 sentence direct answer, then detail.
3. **Facts in tables and lists** (pages, fields, editions, file size, paper size). AI engines lift tables and lists.
4. **Specific, verifiable numbers** (12 classes, 9–12 pages in A5 / Half Letter, A5 + Half Letter + US Letter, 72 PDFs, proficiency +2 at levels 1–4; product facts only from src/data/products.ts, never prices). No vague claims.
5. **Freshness:** visible "Updated {Month Year}" + `dateModified` in schema.
6. **E-E-A-T:** who made the sheet, that it was play-tested, editorial policy link, SRD 5.2 citation for rules facts.
7. **FAQ block** (4–6 real questions) with FAQPage schema.
8. **No fluff intros, no keyword stuffing**, one H1, short paragraphs (≤3 sentences).
9. **Schema per type:** Home/sheet pages → `ItemList` of `DigitalDocument` (+`Product` with `offers` for Etsy items); guides → `HowTo` or `Article`; all → `BreadcrumbList`, `Organization` with `sameAs`.
10. **llms.txt** at root listing the key pages with one-line descriptions.

## 6. Keyword → page map
See `keyword-map-5echaractersheets.csv` (2,603 keywords) and `keyword-map.csv` (dndden.com gap).

## 7. Launch order
1. Home + header/footer redesign + home copy (this sprint)
2. Fillable, 2024, how-to pages rewritten to the AEO rules
3. Real PDFs + Etsy product cards (`/premium-character-sheets/`)
4. Guides cluster (validate volumes first)
5. Character sheet maker tool
