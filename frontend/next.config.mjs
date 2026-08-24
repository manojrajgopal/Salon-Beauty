/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Emit each route as `route/index.html` so any static host (Render,
  // Netlify, S3, GitHub Pages…) serves deep links and refreshes without 404s.
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // Required for `output: "export"` — the default image optimizer
    // needs a server. Unsplash already serves sized/optimized images
    // via our URL query params, so this is lossless for us.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  transpilePackages: ["three"],
  experimental: {
    optimizePackageImports: ["motion", "@react-three/drei"],
  },
};

export default nextConfig;
