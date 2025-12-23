import type React from "react"
import { siteConfig } from "@/lib/site-config"

interface ToolPageLayoutProps {
  title: string
  description: string
  children: React.ReactNode
  fullscreen?: boolean
}

export function ToolPageLayout({ title, description, children, fullscreen }: ToolPageLayoutProps) {
  const pageTitle = `${title} | ${siteConfig.name}`

  if (fullscreen) {
    return (
      <div className="container mx-auto p-4 h-[calc(100vh-80px)] flex flex-col">
        <div className="mb-4 flex-none">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {title}
            <span className="text-sm font-normal text-muted-foreground ml-2 hidden sm:inline-block">
              {description}
            </span>
          </h1>
        </div>
        <div className="flex-1 min-h-0 border rounded-lg bg-background shadow-sm overflow-hidden">
          {children}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="container mx-auto py-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </>
  )
}
