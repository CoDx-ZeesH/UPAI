import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // RSVP Supabase Storage — event banner images
        protocol: "https",
        hostname: "svazlgwzftcqxjwxixzm.supabase.co",
      },
    ],
  },
};

export default nextConfig;

