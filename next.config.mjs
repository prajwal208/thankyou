import { PHOTO_WIDTHS } from "./scripts/photo-widths.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain static files: deploys unchanged to Vercel, Cloudflare Workers or any host.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/photo-loader.ts",
    imageSizes: PHOTO_WIDTHS.slice(0, 1),
    deviceSizes: PHOTO_WIDTHS.slice(1),
  },
};

export default nextConfig;
