import type { Sheet } from './sheets';
import { abs } from './schema';

export function sheetListSchema(sheets: Sheet[]) {
  const ready = sheets.filter((s) => s.file);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: ready.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'DigitalDocument',
        name: s.title,
        encodingFormat: 'application/pdf',
        url: abs(s.file),
        isAccessibleForFree: true,
        ...(s.preview ? { thumbnailUrl: abs(s.preview) } : {}),
      },
    })),
  };
}
