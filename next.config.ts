import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/* Jednoznačný kořen aplikace — bez toho Turbopack sahá po /Users/.../package-lock.json nad složkou projektu */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  /* Safari žádá tyto cesty ještě před načtením HTML — přesměrujeme na generovaný /apple-icon */
  async rewrites() {
    return [
      { source: "/apple-touch-icon.png", destination: "/apple-icon" },
      { source: "/apple-touch-icon-precomposed.png", destination: "/apple-icon" },
    ];
  },
};

export default nextConfig;
