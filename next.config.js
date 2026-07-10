/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Local SVG placeholders live in /public/images. `unoptimized` lets
    // next/image serve them (and any future SVGs) directly without the
    // optimizer's SVG restrictions. When you swap in real raster images
    // (or a CMS), remove this line to re-enable optimization, and add any
    // remote hosts under `remotePatterns` — e.g. images.unsplash.com.
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

module.exports = nextConfig;
