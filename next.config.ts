const buildTime = new Date().getTime().toString();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
    env: {
    NEXT_PUBLIC_BUILD_VERSION: buildTime,
  },
  devIndicators: false // 關閉next devtool
};

export default nextConfig;