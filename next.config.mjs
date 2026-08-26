/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  webpack: (config) => {
    // Handle Three.js and related packages
    config.externals = config.externals || [];
    return config;
  }
};

export default nextConfig;
