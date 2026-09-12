import type { NextConfig } from "next";

const backendUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.BACKEND_URL ||
  "http://localhost:8000";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["10.12.45.75", "localhost", "127.0.0.1"],
  async rewrites() {
    const target = backendUrl.replace(/\/+$/, "");
    return [
      {
        source: "/api/v3/:path*",
        destination: `${target}/api/v3/:path*`,
      },
      {
        source: "/api/v2/:path*",
        destination: `${target}/api/v2/:path*`,
      },
      {
        source: "/api/v1/:path*",
        destination: `${target}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
