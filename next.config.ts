import { withNextVideo } from "next-video/process";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default withNextVideo(nextConfig);
module.exports = {
  images: {
    domains: ["cdn.prod.website-files.com"],
  },
};
