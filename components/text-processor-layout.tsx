"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Trash } from "lucide-react"
import { CopyButton } from "@/components/copy-button"
import { FileUploadButton } from "@/components/file-upload-button"

interface TextProcessorLayoutProps {
  inputText: string
  outputText: string
  onInputChange: (text: string) => void
  onClear: () => void
  onFileUpload: (content: string) => void
  inputLabel: string
  outputLabel: string
  inputPlaceholder?: string
  outputPlaceholder?: string
  actionButton: React.ReactNode
  error?: string
  outputActions?: React.ReactNode
  inputActions?: React.ReactNode
  fileAccept?: string
}

export function TextProcessorLayout({
  inputText,
  outputText,
  onInputChange,
  onClear,
  onFileUpload,
  inputLabel,
  outputLabel,
  inputPlaceholder = "在此输入文本...",
  outputPlaceholder = "处理后的结果将显示在这里...",
  actionButton,
  error,
  outputActions,
  inputActions,
  fileAccept = "*/*",
}: TextProcessorLayoutProps) {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{inputLabel}</CardTitle>
          <CardDescription>输入需要处理的文本内容</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder={inputPlaceholder}
            value={inputText}
            onChange={(e) => onInputChange(e.target.value)}
            className="min-h-[150px] font-mono"
          />

          <div className="flex justify-between">
            <div className="flex gap-2">
              <FileUploadButton onFileUpload={onFileUpload} accept={fileAccept} />
              {inputActions}
            </div>

            <div className="flex gap-2">
              <CopyButton text={inputText} />
              <Button variant="outline" size="icon" onClick={onClear} disabled={!inputText && !outputText}>
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">{actionButton}</div>

      <Card>
        <CardHeader>
          <CardTitle>{outputLabel}</CardTitle>
          <CardDescription>处理后的结果</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error ? (
            <div className="bg-destructive/10 text-destructive p-4 rounded-md">{error}</div>
          ) : (
            <Textarea value={outputText} readOnly className="min-h-[150px] font-mono" placeholder={outputPlaceholder} />
          )}

          {outputText && !error && (
            <div className="flex justify-end gap-2">
              <CopyButton text={outputText} label="复制" size="default" />
              {outputActions}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
