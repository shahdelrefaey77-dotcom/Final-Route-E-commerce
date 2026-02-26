import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ecommerce.routemisr.com",
        pathname: "/**", // you can use /*/** or /** depending on what you want
      },
    ],
  },

  async redirects() {
  return[{
  source: "/allorders",
  destination: "/orders",
  permanent: true,

  }
  ]
  }
};

export default nextConfig;
