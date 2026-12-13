import type { NextConfig } from "next";
import images from "./config/cloudinary-images.json";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.31.28:3000", "192.168.31.28"],
  async redirects() {
    // Keep existing links to the old public files working.
    return Object.entries(images).map(([path, file]) => ({
      source: encodeURI(path).replace(/[()]/g, "\\$&"),
      destination: `https://res.cloudinary.com/ueubhtqx/image/upload/${file}`,
      permanent: false,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/ueubhtqx/image/upload/**",
      },
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/kmgkmgnr7/**",
      },
    ],
  },
};

export default nextConfig;
