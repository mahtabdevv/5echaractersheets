import type { Sheet } from './sheets';
import { abs } from './schema';

// ItemList of the sheets shown on a page. Every sheet is a premium Etsy download, so each item
// points to its Etsy listing. No price or offers here: Etsy prices change and are not stored on this site.
export function sheetListSchema(sheets: Sheet[]) {
  const ready = sheets.filter((s) => s.file || s.etsyUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: ready.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'DigitalDocument',
        name: s.title,
        description: s.description,
        encodingFormat: 'application/pdf',
        url: s.etsyUrl ?? abs(s.file),
        ...(s.preview ? { thumbnailUrl: abs(s.preview) } : {}),
      },
    })),
  };
}
