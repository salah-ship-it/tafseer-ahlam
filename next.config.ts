import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Blog posts are read from data/blog on the live site too (see lib/posts.ts).
  outputFileTracingIncludes: { "/**": ["./data/blog/**/*"] },
  async redirects() {
    // Posts taken down Dec 2026 (they quoted a living sheikh with words he didn't say).
    return [
      { source: "/blog/tfsyr-hlm-rwya-shra-alkhbz-fy-almnam-asmaayl-aljabyry", destination: "/blog", permanent: true },
      { source: "/blog/tfsyr-hlm-rwya-albraz-fy-almnam-asmaayl-aljabyry", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
