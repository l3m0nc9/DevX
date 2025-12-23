// 定义工具数据类型
export interface Tool {
  title: string
  description: string
  icon: string
  href: string
  color: string
  category: "common" | "encoding" | "text"
}

// 确保图标名称与 Lucide React 中的组件名称完全匹配（区分大小写）
export const allTools: Tool[] = [
  // 常用工具
  {
    title: "时间戳转换",
    description: "Unix时间戳与日期时间的互相转换工具",
    icon: "Clock",
    href: "/tools/timestamp",
    color: "bg-green-500 dark:bg-green-600",
    category: "common",
  },
  {
    title: "JSON格式化",
    description: "在线JSON格式化、校验、美化工具",
    icon: "Braces",
    href: "/tools/json-formatter",
    color: "bg-blue-500 dark:bg-blue-600",
    category: "common",
  },
  {
    title: "IP地址查询",
    description: "获取本机IPv4、IPv6地址信息",
    icon: "Network",
    href: "/tools/ip-address",
    color: "bg-purple-500 dark:bg-purple-600",
    category: "common",
  },
  // 编码转换
  {
    title: "Base64编解码",
    description: "文本与Base64编码的互相转换工具",
    icon: "Code",
    href: "/tools/base64",
    color: "bg-yellow-500 dark:bg-yellow-600",
    category: "encoding",
  },
  {
    title: "URL编解码",
    description: "URL编码与解码转换工具",
    icon: "Link",
    href: "/tools/url-encoder",
    color: "bg-red-500 dark:bg-red-600",
    category: "encoding",
  },
  {
    title: "MD5/SHA加密",
    description: "文本内容的MD5、SHA1、SHA256加密工具",
    icon: "Shield",
    href: "/tools/hash",
    color: "bg-indigo-500 dark:bg-indigo-600",
    category: "encoding",
  },
  // 文本处理
  {
    title: "正则表达式测试",
    description: "在线正则表达式测试与调试工具",
    icon: "FileCode2",
    href: "/tools/regex-tester",
    color: "bg-pink-500 dark:bg-pink-600",
    category: "text",
  },
  {
    title: "文本对比工具",
    description: "比较两段文本的差异",
    icon: "FileDiff",
    href: "/tools/text-diff",
    color: "bg-orange-500 dark:bg-orange-600",
    category: "text",
  },
  {
    title: "代码格式化",
    description: "HTML、CSS、JavaScript等代码格式化工具",
    icon: "FileCode",
    href: "/tools/code-formatter",
    color: "bg-cyan-500 dark:bg-cyan-600",
    category: "text",
  },
]

// 按类别获取工具
export function getToolsByCategory(category: string) {
  return allTools.filter((tool) => tool.category === category)
}

// 获取所有类别
export function getAllCategories() {
  const categories = new Set<string>()
  allTools.forEach((tool) => categories.add(tool.category))
  return Array.from(categories)
}

// 根据搜索关键词过滤工具
export function searchTools(query: string) {
  if (!query.trim()) return allTools

  const normalizedQuery = query.toLowerCase().trim()
  return allTools.filter(
    (tool) =>
      tool.title.toLowerCase().includes(normalizedQuery) || tool.description.toLowerCase().includes(normalizedQuery),
  )
}

// 类别名称映射
export const categoryNames: Record<string, string> = {
  common: "常用工具",
  encoding: "编码转换",
  text: "文本处理",
}
