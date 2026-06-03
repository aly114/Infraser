import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Prisma out of the bundle so its query-engine binary is traced and
  // shipped correctly on serverless (Vercel/Lambda).
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
