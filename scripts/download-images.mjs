// Downloads the site's photos from the Shopify CDN into public/images (run: npm run images).
// After this, the site no longer needs Shopify at all. Rebuild afterwards (npm run build).
import fs from 'fs';
import path from 'path';

const CDN = 'https://cdn.shopify.com/s/files/1/0965/8872/6573/files/';
const FILES = [
  'Vector-1.png', 'Vector-2.png', 'Vector-3.png', 'Vector-4.png', 'Vector-5.png', 'Vector_4.png',
  'Vector-2_0db6d2a6-f6a1-45d8-a575-d67e015b867b.png', 'Vector-2_53a8d242-30d8-4789-98b5-6e2995cc30d2.png',
  'Vector-4_8a8ccf63-893d-4a55-8102-a5cb10ee8d15.png', 'Vector-6_fca30a7b-7919-416c-ac33-78f0a1617598.png',
  'Vector-7_141204f2-6fd1-4cb9-b754-7289f21007da.png', 'Vector_6e43f6ad-6902-4468-8fba-ca8e9326be41.png',
  'Vector_e37ef8a1-fa53-4d62-bda5-86e73445cf34.png',
];
const dir = path.join(process.cwd(), 'public', 'images');
fs.mkdirSync(dir, { recursive: true });
for (const f of FILES) {
  const out = path.join(dir, f);
  if (fs.existsSync(out)) { console.log('✓ already here  ', f); continue; }
  const res = await fetch(CDN + encodeURIComponent(f) + '?width=2400');
  if (!res.ok) { console.log('✗ failed (' + res.status + ')', f); continue; }
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log('↓ downloaded     ', f);
}
console.log('\nDone. Now run: npm run build');
