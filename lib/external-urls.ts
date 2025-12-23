// filepath: /opt/dev/DevX/lib/external-urls.ts
/**
 * 外部 API URL 配置
 * 这个文件集中管理所有需要在 CSP (Content Security Policy) 中允许的外部 URL
 */

// IP 地址查询 API
export const ipLookupApis = [
  "https://ipapi.co",
  "http://ip-api.com", 
  "https://ipinfo.io"
]

// 统计分析服务
export const analyticsApis = [
  "https://www.google-analytics.com",
  "https://www.googletagmanager.com"
]

// 其他外部 API（根据需要添加）
export const otherApis: string[] = []

/**
 * 获取所有需要在 CSP connect-src 中允许的 URL
 */
export function getConnectSrcUrls(): string[] {
  return [
    "'self'", 
    ...analyticsApis,
    ...ipLookupApis,
    ...otherApis
  ]
}

/**
 * 获取所有需要在 CSP script-src 中允许的 URL
 */
export function getScriptSrcUrls(): string[] {
  return [
    "'self'", 
    "'unsafe-inline'", 
    "'unsafe-eval'", 
    ...analyticsApis.filter(url => url.includes("googletagmanager"))
  ]
}

/**
 * 获取所有需要在 CSP img-src 中允许的 URL
 */
export function getImgSrcUrls(): string[] {
  return [
    "'self'", 
    "data:",
    ...analyticsApis.filter(url => url.includes("google-analytics"))
  ]
}
