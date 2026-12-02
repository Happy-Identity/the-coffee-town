/** @type {import('next').NextConfig} */
// On GitHub Pages the site lives at https://<user>.github.io/<repo>/ — the publishing workflow sets this.
const basePath = process.env.PAGES_BASE_PATH || '';

const nextConfig = {
  basePath,
  assetPrefix: basePath || undefined,
  // Builds a fully static site into the "out" folder (works on Vercel, Netlify and GitHub Pages).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Hide the small "N" Next.js badge that shows in the corner while running npm run dev.
  devIndicators: false,
};
export default nextConfig;
