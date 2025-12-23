import { ToolCard } from "@/components/tool-card"
import type { Tool } from "@/lib/tools-data"

interface ToolsGridProps {
  title: string
  tools: Tool[]
}

export function ToolsGrid({ title, tools }: ToolsGridProps) {
  if (tools.length === 0) return null

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard
            key={tool.href}
            title={tool.title}
            description={tool.description}
            icon={tool.icon}
            href={tool.href}
            color={tool.color}
          />
        ))}
      </div>
    </div>
  )
}
