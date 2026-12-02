import fs from 'fs';
import path from 'path';

/*
  Images come from /public/images when the file is there,
  otherwise straight from the Shopify CDN (where the store's photos live today).
  Run `npm run images` once to download every photo into /public/images,
  so the site no longer depends on Shopify.
*/
const CDN = 'https://cdn.shopify.com/s/files/1/0965/8872/6573/files/';
const isLocal = (file) => fs.existsSync(path.join(process.cwd(), 'public', 'images', file));

export function img(file, width) {
  if (isLocal(file)) return '/images/' + encodeURIComponent(file);
  return CDN + encodeURIComponent(file) + (width ? `?width=${width}` : '');
}

export function srcset(file, widths) {
  if (isLocal(file)) return undefined;
  return widths.map((w) => `${CDN}${encodeURIComponent(file)}?width=${w} ${w}w`).join(', ');
}
