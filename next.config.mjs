/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds a fully static site into the "out" folder (works on Vercel, Netlify and GitHub Pages).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Hide the small "N" Next.js badge that shows in the corner while running npm run dev.
  devIndicators: false,
};
export default nextConfig;
