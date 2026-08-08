import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/lib/supabase-image-loader.ts",
    deviceSizes: [640, 750, 828, 1080, 1280, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "epesoncmxadqeznheycq.supabase.co",
        pathname: "/storage/v1/object/public/images/**",
      },
    ],
  },
};

export default nextConfig;
