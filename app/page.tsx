"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ToolsGrid } from "@/components/tools-grid"
import { searchTools, categoryNames } from "@/lib/tools-data"
import { siteConfig } from "@/lib/site-config"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")

  // 根据搜索关键词过滤工具
  const filteredTools = useMemo(() => {
    return searchTools(searchQuery)
  }, [searchQuery])

  // 按类别分组工具
  const toolsByCategory = useMemo(() => {
    const result: Record<string, typeof filteredTools> = {}

    // 初始化所有类别为空数组
    Object.keys(categoryNames).forEach((category) => {
      result[category] = []
    })

    // 填充过滤后的工具
    filteredTools.forEach((tool) => {
      if (!result[tool.category]) {
        result[tool.category] = []
      }
      result[tool.category].push(tool)
    })

    return result
  }, [filteredTools])

  // 处理搜索输入
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  // 是否显示"无搜索结果"消息
  const showNoResults = searchQuery.trim() !== "" && filteredTools.length === 0

  return (
    <div className="bg-background">
      <div className="container mx-auto py-6">
        <div className="text-center space-y-3 py-6">
          <h1 className="text-3xl font-extrabold tracking-tight lg:text-4xl">{siteConfig.homePage.heroTitle}</h1>
          <p className="text-muted-foreground max-w-[700px] mx-auto">{siteConfig.homePage.heroDescription}</p>
        </div>

        <div className="relative max-w-md mx-auto w-full mb-10">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="搜索工具..."
            className="pl-10 w-full"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        {showNoResults ? (
          <div className="text-center py-10">
            <p className="text-muted-foreground">没有找到匹配的工具，请尝试其他关键词</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {Object.entries(toolsByCategory).map(([category, tools]) => (
              <ToolsGrid key={category} title={categoryNames[category]} tools={tools} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
