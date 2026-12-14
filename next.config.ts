// @/next.config.ts

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Dockerfile builds a self-contained server (.next/standalone); the
  // PM2 setup (deploy/update.sh, next start) builds as before.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  allowedDevOrigins: ["admin-local.sofi-beso.et"],
};

export default nextConfig;