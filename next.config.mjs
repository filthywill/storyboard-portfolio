/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Vercel's optimizer resizes every <Image> to the width its `sizes` asks for and serves AVIF/WebP.
    formats: ["image/avif", "image/webp"],
    // Every quality the site's <Image>s use (default 75, cards/slideshow 85, modal pages 90).
    qualities: [75, 85, 90],
    // Originals rarely change; cache optimized variants for 31 days.
    minimumCacheTTL: 2678400,
  },
  // Pages from the old Hostinger site (willsamatis.com, which redirects here with the path kept).
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/contact", destination: "/about#contact", permanent: true },
      { source: "/storyboards.html", destination: "/storyboards", permanent: true },
      { source: "/animation.html", destination: "/animation", permanent: true },
      { source: "/fx.html", destination: "/animation", permanent: true },
      { source: "/illustration.html", destination: "/storyboards", permanent: true },
    ]
  },
}

export default nextConfig
