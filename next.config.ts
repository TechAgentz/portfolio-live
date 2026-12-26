import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The bundled fonts never change under the same name (see src/app/fonts.css).
  headers: async () => [
    {
      source: "/fonts/:path*",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "randomuser.me" },
      // Supabase Storage (admin image uploads)
      { protocol: "https", hostname: "bznwnfglwvktivjvfnbj.supabase.co" },
    ],
  },
};

export default nextConfig;
