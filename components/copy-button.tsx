"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { copyTextToClipboard } from "@/lib/utils"

interface CopyButtonProps {
  text: string
  label?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

export function CopyButton({ text, label = "复制", variant = "outline", size = "icon" }: CopyButtonProps) {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!text) return

    try {
      await copyTextToClipboard(text)

      setCopied(true)
      setTimeout(() => setCopied(false), 2000)

      toast({
        title: "已复制",
        description: "内容已复制到剪贴板",
      })
    } catch (error) {
      toast({
        title: "复制失败",
        description: error instanceof Error ? error.message : "无法访问剪贴板，请手动复制",
        variant: "destructive",
      })
    }
  }

  if (size === "icon") {
    return (
      <Button variant={variant} size="icon" onClick={handleCopy} disabled={!text}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </Button>
    )
  }

  return (
    <Button variant={variant} size={size} onClick={handleCopy} disabled={!text}>
      {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
      {label}
    </Button>
  )
}
