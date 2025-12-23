"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowDown } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ToolPageLayout } from "@/components/tool-page-layout"
import { TextProcessorLayout } from "@/components/text-processor-layout"

export default function Base64Converter() {
  const [inputText, setInputText] = useState<string>("")
  const [outputText, setOutputText] = useState<string>("")
  const [isUrlSafe, setIsUrlSafe] = useState<boolean>(false)
  const [error, setError] = useState<string>("")
  const [activeTab, setActiveTab] = useState<"encode" | "decode">("encode")

  const encodeToBase64 = () => {
    try {
      if (!inputText) {
        setOutputText("")
        setError("")
        return
      }

      let encoded = btoa(unescape(encodeURIComponent(inputText)))

      if (isUrlSafe) {
        encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
      }

      setOutputText(encoded)
      setError("")
    } catch (error) {
      setError(`编码错误: ${(error as Error).message}`)
      setOutputText("")
    }
  }

  const decodeFromBase64 = () => {
    try {
      if (!inputText) {
        setOutputText("")
        setError("")
        return
      }

      let base64 = inputText

      // 如果是URL安全的Base64，先转回标准Base64
      if (isUrlSafe) {
        base64 = base64.replace(/-/g, "+").replace(/_/g, "/")
        // 添加回可能缺失的填充字符
        while (base64.length % 4) {
          base64 += "="
        }
      }

      const decoded = decodeURIComponent(escape(atob(base64)))
      setOutputText(decoded)
      setError("")
    } catch (error) {
      setError(`解码错误: 输入的不是有效的Base64编码`)
      setOutputText("")
    }
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value as "encode" | "decode")
    setOutputText("")
    setError("")
  }

  const handleConvert = () => {
    if (activeTab === "encode") {
      encodeToBase64()
    } else {
      decodeFromBase64()
    }
  }

  const clearAll = () => {
    setInputText("")
    setOutputText("")
    setError("")
  }

  return (
    <ToolPageLayout title="Base64编解码工具" description="文本与Base64编码的互相转换工具">
      <Tabs defaultValue="encode" className="w-full mb-6" onValueChange={handleTabChange}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="encode">编码 (文本 → Base64)</TabsTrigger>
          <TabsTrigger value="decode">解码 (Base64 → 文本)</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex items-center space-x-2 mb-6">
        <Switch id="url-safe" checked={isUrlSafe} onCheckedChange={setIsUrlSafe} />
        <Label htmlFor="url-safe">URL安全模式 (替换 + 为 - 和 / 为 _)</Label>
      </div>

      <TextProcessorLayout
        inputText={inputText}
        outputText={outputText}
        onInputChange={setInputText}
        onClear={clearAll}
        onFileUpload={setInputText}
        inputLabel={activeTab === "encode" ? "输入文本" : "输入Base64"}
        outputLabel={activeTab === "encode" ? "Base64结果" : "解码结果"}
        inputPlaceholder={activeTab === "encode" ? "在此输入文本..." : "在此输入Base64编码..."}
        outputPlaceholder={activeTab === "encode" ? "Base64编码将显示在这里..." : "解码后的文本将显示在这里..."}
        error={error}
        actionButton={
          <Button onClick={handleConvert} className="w-1/2">
            <ArrowDown className="h-4 w-4 mr-2" />
            {activeTab === "encode" ? "编码为Base64" : "从Base64解码"}
          </Button>
        }
      />
    </ToolPageLayout>
  )
}
