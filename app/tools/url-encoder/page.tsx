"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Trash, ArrowDown, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { copyTextToClipboard } from "@/lib/utils"

export default function UrlEncoder() {
  const { toast } = useToast()
  const [inputText, setInputText] = useState<string>("")
  const [outputText, setOutputText] = useState<string>("")
  const [encodeMode, setEncodeMode] = useState<"component" | "uri">("uri")
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<"encode" | "decode">("encode")

  const encodeUrl = () => {
    try {
      if (!inputText) {
        setOutputText("")
        return
      }

      let encoded = ""
      if (encodeMode === "uri") {
        encoded = encodeURI(inputText)
      } else {
        encoded = encodeURIComponent(inputText)
      }

      setOutputText(encoded)
    } catch (error) {
      toast({
        title: "编码错误",
        description: (error as Error).message,
        variant: "destructive",
      })
    }
  }

  const decodeUrl = () => {
    try {
      if (!inputText) {
        setOutputText("")
        return
      }

      let decoded = ""
      if (encodeMode === "uri") {
        decoded = decodeURI(inputText)
      } else {
        decoded = decodeURIComponent(inputText)
      }

      setOutputText(decoded)
    } catch (error) {
      toast({
        title: "解码错误",
        description: "输入的不是有效的URL编码",
        variant: "destructive",
      })
    }
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value as "encode" | "decode")
    setOutputText("")
  }

  const handleConvert = () => {
    if (activeTab === "encode") {
      encodeUrl()
    } else {
      decodeUrl()
    }
  }

  const clearAll = () => {
    setInputText("")
    setOutputText("")
  }

  const copyToClipboard = async (text: string) => {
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

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">URL编解码工具</h1>
          <p className="text-muted-foreground">URL编码与解码转换工具</p>
        </div>

        <Tabs defaultValue="encode" className="w-full mb-6" onValueChange={handleTabChange}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="encode">编码 (文本 → URL编码)</TabsTrigger>
            <TabsTrigger value="decode">解码 (URL编码 → 文本)</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="mb-6">
          <RadioGroup
            defaultValue="uri"
            value={encodeMode}
            onValueChange={(value) => setEncodeMode(value as "component" | "uri")}
            className="flex flex-col space-y-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="uri" id="uri" />
              <Label htmlFor="uri" className="cursor-pointer">
                <span className="font-medium">encodeURI / decodeURI</span>
                <p className="text-sm text-muted-foreground">不编码 / 解码特殊URL字符，如 / ? : @ & = + $ #</p>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="component" id="component" />
              <Label htmlFor="component" className="cursor-pointer">
                <span className="font-medium">encodeURIComponent / decodeURIComponent</span>
                <p className="text-sm text-muted-foreground">编码 / 解码所有特殊字符，适用于URL参数</p>
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>{activeTab === "encode" ? "输入文本" : "输入URL编码"}</CardTitle>
              <CardDescription>
                {activeTab === "encode" ? "输入需要URL编码的文本" : "输入需要解码的URL编码字符串"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder={activeTab === "encode" ? "在此输入文本..." : "在此输入URL编码..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="min-h-[150px] font-mono"
              />

              <div className="flex justify-end gap-2">
                <Button variant="outline" size="icon" onClick={() => copyToClipboard(inputText)} disabled={!inputText}>
                  <Copy className="h-4 w-4" />
                </Button>

                <Button variant="outline" size="icon" onClick={clearAll} disabled={!inputText && !outputText}>
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button onClick={handleConvert} className="w-1/2">
              <ArrowDown className="h-4 w-4 mr-2" />
              {activeTab === "encode" ? "URL编码" : "URL解码"}
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{activeTab === "encode" ? "URL编码结果" : "URL解码结果"}</CardTitle>
              <CardDescription>{activeTab === "encode" ? "转换后的URL编码" : "解码后的文本内容"}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={outputText}
                readOnly
                className="min-h-[150px] font-mono"
                placeholder={activeTab === "encode" ? "URL编码将显示在这里..." : "解码后的文本将显示在这里..."}
              />

              {outputText && (
                <div className="flex justify-end">
                  <Button variant="outline" onClick={() => copyToClipboard(outputText)}>
                    {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                    复制
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
