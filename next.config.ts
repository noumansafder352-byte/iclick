import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` writes the deployable site to /out.
  output: "export",
  // Emits /index.html style paths, which suits most static hosts (Apache, Nginx, S3, Netlify).
  trailingSlash: true,
  images: {
    // The default image optimiser needs a server. Photos in /public/images are pre-sized instead.
    unoptimized: true,
  },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
