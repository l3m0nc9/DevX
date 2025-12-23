import { NextRequest } from "next/server"

// 提取IPv4-mapped IPv6地址中的IPv4部分
function extractIPv4FromMappedIPv6(ip: string): string | null {
  // 匹配 ::ffff:x.x.x.x 格式
  const ipv4MappedRegex = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i
  const match = ip.match(ipv4MappedRegex)
  return match ? match[1] : null
}

// 规范化IP地址
function normalizeIP(ip: string): string {
  if (!ip) return ip
  
  // 处理IPv4-mapped IPv6地址
  const extractedIPv4 = extractIPv4FromMappedIPv6(ip)
  if (extractedIPv4) {
    return extractedIPv4
  }

  return ip
}

export function getClientIP(request: NextRequest): string | null {
  // 获取所有可能的IP headers
  const xRealIP = request.headers.get('x-real-ip')
  const xClientIP = request.headers.get('x-client-ip')
  const xForwardedFor = request.headers.get('x-forwarded-for')
  const cfConnectingIP = request.headers.get('cf-connecting-ip')

  // 1. 优先使用 CF-Connecting-IP (Cloudflare提供的真实客户端IP)
  if (cfConnectingIP) {
    const normalizedIP = normalizeIP(cfConnectingIP)
    return normalizedIP
  }

  // 2. 解析 X-Forwarded-For，找到第一个非代理IP
  if (xForwardedFor) {
    const ips = xForwardedFor.split(',').map(ip => ip.trim())
    console.log('X-Forwarded-For IPs:', ips)

    // 如果没有找到公网IP，返回第一个
    const firstIP = normalizeIP(ips[0])
    console.log('Using first IP from X-Forwarded-For:', firstIP)
    return firstIP
  }

  // 3. 检查 X-Real-IP (但要验证不是代理IP)
  if (xRealIP) {
      return normalizeIP(xRealIP)
  }

  // 4. 最后检查 X-Client-IP
  if (xClientIP) {
    const normalizedIP = normalizeIP(xClientIP)
    console.log('Using X-Client-IP:', normalizedIP)
    return normalizedIP
  }

  console.log('No valid IP found')
  return null
}

export function isIPv4(ip: string): boolean {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
  return ipv4Regex.test(ip)
}

export function isIPv6(ip: string): boolean {
  if (!ip) return false
  
  // 如果是IPv4-mapped IPv6地址，则不认为是IPv6
  if (extractIPv4FromMappedIPv6(ip)) {
    return false
  }
  
  // 更完整的 IPv6 正则表达式
  const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/
  return ipv6Regex.test(ip)
}
