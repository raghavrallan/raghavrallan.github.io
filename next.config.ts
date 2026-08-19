import path from "node:path";
import type { NextConfig } from "next";

// GitHub Pages needs a static export; Vercel and Render run the Node server.
// Opt in with NEXT_OUTPUT=export so one codebase targets all three.
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? { output: "export" as const, images: { unoptimized: true } }
    : {}),
  // Pin the workspace root so a stray lockfile in the home directory is ignored.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
