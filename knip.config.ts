import type { KnipConfig } from "knip";

const config: KnipConfig = {
  // Knip includes built-in support for Next.js,
  // identifying App Router segments (layout, page, error, etc.) automatically.
  next: {
    entry: [
      "next.config.{js,ts,mjs}",
      "src/app/**/*.{js,ts,jsx,tsx}",
      "src/middleware.ts",
    ],
  },

  // Files and dependencies to ignore
  ignore: ["**/*.d.ts"],

  // Ignore binary-only dependencies and Cloudflare integration tools
  ignoreBinaries: ["biome", "wrangler", "opennextjs-cloudflare", "lefthook"],

  // Mark specific dependencies as used if they are only used in config/CLI
  ignoreDependencies: [
    "@biomejs/biome",
    "wrangler",
    "@opennextjs/cloudflare",
    "postcss",
    "postcss-load-config",
    "tailwindcss",
    "@tailwindcss/postcss",
  ],
};

export default config;
