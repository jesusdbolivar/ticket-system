import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  redirects: async () => {
    return [
      {
        source: "/logout",
        destination: "/auth/logout",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
