import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  headers: async () => [
    {
      // The resume carries a phone number and email: keep it out of search results.
      source: "/:file*.pdf",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
};

export default nextConfig;
