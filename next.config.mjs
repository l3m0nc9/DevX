/** @type {import('next').NextConfig} */
const nextConfig = {
  // allowedDevOrigins: [
  //   "*"
  // ],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
  output: 'standalone',
  trailingSlash: false,
  // 添加静态文件优化
  compress: true,
}

export default nextConfig
