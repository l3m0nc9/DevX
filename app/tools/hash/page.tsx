"use client"

import type React from "react"

import { useState } from "react"
import CryptoJS from "crypto-js"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Upload, ArrowDown, Check, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"
import { copyTextToClipboard } from "@/lib/utils"

export default function HashGenerator() {
  const { toast } = useToast()
  const [inputText, setInputText] = useState<string>("")
  const [md5Hash, setMd5Hash] = useState<string>("")
  const [sha1Hash, setSha1Hash] = useState<string>("")
  const [sha256Hash, setSha256Hash] = useState<string>("")
  const [sha512Hash, setSha512Hash] = useState<string>("")
  const [copied, setCopied] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)

  const generateHashes = () => {
    if (!inputText) {
      setMd5Hash("")
      setSha1Hash("")
      setSha256Hash("")
      setSha512Hash("")
      return
    }

    setIsGenerating(true)

    try {
      // 使用 CryptoJS 进行哈希计算，确保各算法结果稳定
      const md5 = CryptoJS.MD5(inputText).toString(CryptoJS.enc.Hex)
      const sha1 = CryptoJS.SHA1(inputText).toString(CryptoJS.enc.Hex)
      const sha256 = CryptoJS.SHA256(inputText).toString(CryptoJS.enc.Hex)
      const sha512 = CryptoJS.SHA512(inputText).toString(CryptoJS.enc.Hex)

      setMd5Hash(md5)
      setSha1Hash(sha1)
      setSha256Hash(sha256)
      setSha512Hash(sha512)
    } catch (error) {
      toast({
        title: "计算错误",
        description: (error as Error).message,
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = async (text: string, type: string) => {
    if (!text) return
    try {
      await copyTextToClipboard(text)
      setCopied(type)
      setTimeout(() => setCopied(""), 2000)
      toast({
        title: "已复制",
        description: `${type}哈希值已复制到剪贴板`,
      })
    } catch (error) {
      toast({
        title: "复制失败",
        description: error instanceof Error ? error.message : "无法访问剪贴板，请手动复制",
        variant: "destructive",
      })
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string
      setInputText(content)
    }
    reader.readAsText(file)

    // Reset the input value so the same file can be selected again
    e.target.value = ""
  }

  const generateRandomString = () => {
    const length = 16
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    let result = ""
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setInputText(result)
  }

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">MD5/SHA加密工具</h1>
          <p className="text-muted-foreground">计算文本的MD5、SHA1、SHA256和SHA512哈希值</p>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>输入文本</CardTitle>
              <CardDescription>输入需要计算哈希值的文本</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="在此输入文本..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="min-h-[150px]"
              />

              <div className="flex justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <label>
                      <Upload className="h-4 w-4" />
                      <input type="file" className="hidden" onChange={handleFileUpload} />
                      <span className="sr-only">上传文件</span>
                    </label>
                  </Button>

                  <Button variant="outline" onClick={generateRandomString}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    随机字符串
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button onClick={generateHashes} className="w-1/2" disabled={isGenerating}>
              <ArrowDown className={`h-4 w-4 mr-2 ${isGenerating ? "animate-spin" : ""}`} />
              计算哈希值
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>哈希结果</CardTitle>
              <CardDescription>计算得到的各种哈希值</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>MD5</Label>
                  <div className="flex gap-2">
                    <Input value={md5Hash} readOnly className="font-mono text-sm" />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(md5Hash, "MD5")}
                      disabled={!md5Hash}
                    >
                      {copied === "MD5" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>SHA-1</Label>
                  <div className="flex gap-2">
                    <Input value={sha1Hash} readOnly className="font-mono text-sm" />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(sha1Hash, "SHA-1")}
                      disabled={!sha1Hash}
                    >
                      {copied === "SHA-1" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>SHA-256</Label>
                  <div className="flex gap-2">
                    <Input value={sha256Hash} readOnly className="font-mono text-sm" />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(sha256Hash, "SHA-256")}
                      disabled={!sha256Hash}
                    >
                      {copied === "SHA-256" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>SHA-512</Label>
                  <div className="flex gap-2">
                    <Input value={sha512Hash} readOnly className="font-mono text-sm" />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyToClipboard(sha512Hash, "SHA-512")}
                      disabled={!sha512Hash}
                    >
                      {copied === "SHA-512" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
