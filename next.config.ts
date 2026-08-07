import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/:path*",
        destination: "https://hayl-admin-panel.vercel.app/:path*",
      },
    ];
  },
};

export default nextConfig;
