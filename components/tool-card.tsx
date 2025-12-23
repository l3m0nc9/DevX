"use client"

import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import * as LucideIcons from "lucide-react"

interface ToolCardProps {
  title: string
  description: string
  icon: string
  href: string
  color: string
}

export function ToolCard({ title, description, icon, href, color }: ToolCardProps) {
  // 动态获取 Lucide 图标组件
  const IconComponent = LucideIcons[icon as keyof typeof LucideIcons] || LucideIcons.Code
  
  // 使用类型断言确保IconComponent可以作为JSX组件使用
  const Icon = IconComponent as React.ElementType

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={`${color} p-2 rounded-md flex items-center justify-center`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-medium text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link href={href} className="text-sm font-medium flex items-center gap-1 hover:underline">
          立即使用
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  )
}
