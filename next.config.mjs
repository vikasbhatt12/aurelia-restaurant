/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 76, 78, 80],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2400],
    imageSizes: [240, 384, 576, 768],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
