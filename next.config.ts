import type { NextConfig } from "next";

// Web build (default): server mode with API routes — used by the preview/hosting.
// APK build (BUILD_FOR_APK=true): static export for Capacitor — used by GitHub Actions.
const isApkBuild = process.env.BUILD_FOR_APK === "true";

const nextConfig: NextConfig = {
  ...(isApkBuild ? { output: "export" as const } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
