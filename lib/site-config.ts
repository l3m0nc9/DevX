export const siteConfig = {
  // 基本信息
  name: "DevX",
  description: "提升开发者体验的一站式工具集",

  // 元数据
  title: "DevX - 开发者工具集",
  metaDescription: "提升开发者体验的一站式工具集，帮助开发者提高工作效率",

  icp: "京ICP备2025140007号-1",
  mps: "京公安",
  mps_id: "12345678",

  // Logo配置
  logo: {
    default: "/logo.svg",
    dark: "/logo-dark.svg",
    favicon: "/favicon.svg",
    faviconDark: "/favicon-dark.svg",
    width: 40,
    height: 40,
  },

  // 导航链接
  navLinks: [
    {
      label: "工具首页",
      href: "/",
    },
    {
      label: "GitHub",
      href: "https://github.com/l3m0nc9/DevX", // 替换为你的GitHub仓库链接
    },
    {
      label: "关于",
      href: "/about", // 如果有关于页面
    },
  ],

  // 页脚信息
  footer: {
    // 移除硬编码的版权信息
    links: [
      {
        label: "隐私政策",
        href: "/privacy",
      },
      {
        label: "使用条款",
        href: "/terms",
      },
      {
        label: "联系我们",
        href: "/contact",
      },
    ],
  },

  // 社交媒体链接
  socialLinks: {
    github: "https://github.com/l3m0nc9/DevX", // 替换为你的GitHub仓库链接
    twitter: "https://x.com/", // 如果有Twitter账号
  },

  // 主页配置
  homePage: {
    heroTitle: "开发者工具集",
    heroDescription: "提升开发效率，优化开发体验的一站式工具平台",
  },

  // IP地理位置数据库配置
  // 注意：环境变量会覆盖此配置
  // 优先级：process.env.AWDB_*_PATH > siteConfig.awdb_config
  awdb_config: {
    ipv4_cn: './data/awdb/ipv4-cn.awdb',
    ipv4_en: './data/awdb/ipv4-en.awdb',
    ipv6_cn: './data/awdb/ipv6-cn.awdb',
    ipv6_en: './data/awdb/ipv6-en.awdb',
    default_language: 'cn', // 默认语言 cn 或 en
  },
}

// 类型定义
export type SiteConfig = typeof siteConfig
