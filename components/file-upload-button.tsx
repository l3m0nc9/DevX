"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface FileUploadButtonProps {
  onFileUpload: (content: string) => void
  accept?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
  label?: string
}

export function FileUploadButton({
  onFileUpload,
  accept = "*/*",
  variant = "outline",
  size = "icon",
  label = "上传文件",
}: FileUploadButtonProps) {
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string
        onFileUpload(content)
      } catch (err) {
        toast({
          title: "文件读取错误",
          description: (err as Error).message,
          variant: "destructive",
        })
      }
    }
    reader.readAsText(file)

    // Reset the input value so the same file can be selected again
    e.target.value = ""
  }

  if (size === "icon") {
    return (
      <Button variant={variant} size="icon" asChild>
        <label className="cursor-pointer">
          <Upload className="h-4 w-4" />
          <input type="file" accept={accept} className="hidden" onChange={handleFileChange} />
          <span className="sr-only">{label}</span>
        </label>
      </Button>
    )
  }

  return (
    <Button variant={variant} size={size} asChild>
      <label className="cursor-pointer flex items-center">
        <Upload className="h-4 w-4 mr-2" />
        <span>{label}</span>
        <input type="file" accept={accept} className="hidden" onChange={handleFileChange} />
      </label>
    </Button>
  )
}
