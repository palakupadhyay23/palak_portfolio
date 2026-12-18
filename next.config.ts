import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// The dev server blocks its scripts for any host but "localhost" unless the
// host is listed here; without them the page loads with no JavaScript
// (counters stuck, buttons that only reload the page). This allows 127.0.0.1
// and this computer's current network addresses (the "Network:" URL that
// `npm run dev` prints), which change when you switch Wi-Fi.
const lanAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((a) => a && a.family === "IPv4" && !a.internal)
  .map((a) => a!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", ...lanAddresses],
  cacheComponents: true,
  partialPrefetching: true,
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
