import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

initOpenNextCloudflareForDev({ configPath: "/.wrangler.jsonc" });

const nextConfig: NextConfig = {};

export default nextConfig;
