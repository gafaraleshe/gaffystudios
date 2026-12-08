import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/portfolio", destination: "/", permanent: false },
      { source: "/info", destination: "/contact", permanent: false },
      {
        source: "/:section(commercial|music-video|narrative|events)",
        destination: "/",
        permanent: false,
      },
      {
        source: "/:page(faq|terms)",
        destination: "https://www.shotbygafar.com/:page",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "https://www.gafaraleshe.com/shop",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
