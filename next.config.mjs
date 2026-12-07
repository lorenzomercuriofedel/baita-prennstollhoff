/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/it' },
        { source: '/privacy-policy', destination: '/it/privacy-policy' },
        { source: '/cookie-policy', destination: '/it/cookie-policy' },
      ],
    };
  },
};

export default nextConfig;
