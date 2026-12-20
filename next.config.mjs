
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/portifolio-w5',
  trailingSlash: true,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
}

export default nextConfig
