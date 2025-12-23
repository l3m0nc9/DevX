"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { copyTextToClipboard } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Upload, Trash, ArrowRight, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface DiffResult {
  type: "added" | "removed" | "unchanged"
  value: string
}

export default function TextDiff() {
  const { toast } = useToast()
  const [textA, setTextA] = useState<string>("")
  const [textB, setTextB] = useState<string>("")
  const [diffResult, setDiffResult] = useState<DiffResult[]>([])
  const [copied, setCopied] = useState(false)
  const [ignoreCase, setIgnoreCase] = useState(false)
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false)

  // 计算文本差异
  useEffect(() => {
    if (!textA && !textB) {
      setDiffResult([])
      return
    }

    // 简单的差异比较算法
    const compareTexts = () => {
      let a = textA
      let b = textB

      if (ignoreCase) {
        a = a.toLowerCase()
        b = b.toLowerCase()
      }

      if (ignoreWhitespace) {
        a = a.replace(/\s+/g, " ").trim()
        b = b.replace(/\s+/g, " ").trim()
      }

      const linesA = a.split("\n")
      const linesB = b.split("\n")
      const result: DiffResult[] = []

      // 使用简化的差异算法
      const maxLines = Math.max(linesA.length, linesB.length)

      for (let i = 0; i < maxLines; i++) {
        const lineA = i < linesA.length ? linesA[i] : ""
        const lineB = i < linesB.length ? linesB[i] : ""

        if (!lineA) {
          result.push({ type: "added", value: lineB })
        } else if (!lineB) {
          result.push({ type: "removed", value: lineA })
        } else if (lineA === lineB) {
          result.push({ type: "unchanged", value: lineA })
        } else {
          result.push({ type: "removed", value: lineA })
          result.push({ type: "added", value: lineB })
        }
      }

      setDiffResult(result)
    }

    compareTexts()
  }, [textA, textB, ignoreCase, ignoreWhitespace])

  const clearAll = () => {
    setTextA("")
    setTextB("")
    setDiffResult([])
  }

  const copyToClipboard = async (text: string) => {
    if (!text) return
    try {
      await copyTextToClipboard(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast({
        title: "已复制",
        description: "差异结果已复制到剪贴板",
      })
    } catch (error) {
      toast({
        title: "复制失败",
        description: error instanceof Error ? error.message : "无法访问剪贴板，请手动复制",
        variant: "destructive",
      })
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: "A" | "B") => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result as string
      if (target === "A") {
        setTextA(content)
      } else {
        setTextB(content)
      }
    }
    reader.readAsText(file)

    // Reset the input value so the same file can be selected again
    e.target.value = ""
  }

  // 格式化差异结果为可复制的文本
  const formatDiffForCopy = () => {
    return diffResult
      .map((diff) => {
        const prefix = diff.type === "added" ? "+ " : diff.type === "removed" ? "- " : "  "
        return prefix + diff.value
      })
      .join("\n")
  }

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">文本对比工具</h1>
          <p className="text-muted-foreground">比较两段文本的差异</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <Switch id="ignore-case" checked={ignoreCase} onCheckedChange={setIgnoreCase} />
            <Label htmlFor="ignore-case">忽略大小写</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="ignore-whitespace" checked={ignoreWhitespace} onCheckedChange={setIgnoreWhitespace} />
            <Label htmlFor="ignore-whitespace">忽略空白字符</Label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>文本 A</CardTitle>
              <CardDescription>输入第一段文本</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="在此输入第一段文本..."
                value={textA}
                onChange={(e) => setTextA(e.target.value)}
                className="min-h-[300px]"
              />

              <div className="flex justify-between">
                <Button variant="outline" size="icon" asChild>
                  <label>
                    <Upload className="h-4 w-4" />
                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, "A")} />
                    <span className="sr-only">上传文件</span>
                  </label>
                </Button>

                <Button variant="outline" size="icon" onClick={() => setTextA("")} disabled={!textA}>
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>文本 B</CardTitle>
              <CardDescription>输入第二段文本</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="在此输入第二段文本..."
                value={textB}
                onChange={(e) => setTextB(e.target.value)}
                className="min-h-[300px]"
              />

              <div className="flex justify-between">
                <Button variant="outline" size="icon" asChild>
                  <label>
                    <Upload className="h-4 w-4" />
                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, "B")} />
                    <span className="sr-only">上传文件</span>
                  </label>
                </Button>

                <Button variant="outline" size="icon" onClick={() => setTextB("")} disabled={!textB}>
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center my-6">
          <ArrowRight className="h-6 w-6" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>差异结果</CardTitle>
            <CardDescription>两段文本的差异对比</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {diffResult.length > 0 ? (
              <div className="bg-muted rounded-md p-4 overflow-x-auto">
                <pre className="whitespace-pre-wrap">
                  {diffResult.map((diff, index) => (
                    <div
                      key={index}
                      className={`${
                        diff.type === "added"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                          : diff.type === "removed"
                            ? "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
                            : ""
                      }`}
                    >
                      <span className="select-none mr-2">
                        {diff.type === "added" ? "+" : diff.type === "removed" ? "-" : " "}
                      </span>
                      {diff.value || "\n"}
                    </div>
                  ))}
                </pre>
              </div>
            ) : (
              <div className="text-center text-muted-foreground p-8">输入两段文本以查看差异</div>
            )}

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => copyToClipboard(formatDiffForCopy())}
                disabled={diffResult.length === 0}
              >
                {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                复制差异
              </Button>

              <Button variant="outline" onClick={clearAll} disabled={!textA && !textB}>
                <Trash className="h-4 w-4 mr-2" />
                清除全部
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
