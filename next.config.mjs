/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "c10.patreonusercontent.com",
      },
      {
        protocol:"https",
        hostname:"encrypted-tbn0.gstatic.com",
      }
    ],
  },
};

export default nextConfig;


