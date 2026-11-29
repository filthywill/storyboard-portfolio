/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
  },
  // Pages from the old Hostinger site (willsamatis.com, which redirects here with the path kept).
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact", destination: "/about#contact", permanent: true },
    ]
  },
}

export default nextConfig
