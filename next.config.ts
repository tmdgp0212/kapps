import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // header의 authorization 헤더를 읽지 못하는 이슈 > proxy 설정
  async rewrites() {
    return [
      {
        source: "/v1/:path*",
        destination: "http://localhost:18080/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
