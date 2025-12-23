"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Upload, Trash, ArrowDown, Check, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { copyTextToClipboard } from "@/lib/utils"

export default function CodeFormatter() {
  const { toast } = useToast()
  const [inputCode, setInputCode] = useState<string>("")
  const [outputCode, setOutputCode] = useState<string>("")
  const [language, setLanguage] = useState<string>("html")
  const [indentSize, setIndentSize] = useState<string>("2")
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string>("")

  const formatCode = () => {
    if (!inputCode) {
      setOutputCode("")
      setError("")
      return
    }

    try {
      let formatted = ""
      const spaces = " ".repeat(Number(indentSize))

      // 简单的格式化逻辑
      switch (language) {
        case "html":
          formatted = formatHTML(inputCode, spaces)
          break
        case "css":
          formatted = formatCSS(inputCode, spaces)
          break
        case "js":
          formatted = formatJS(inputCode, spaces)
          break
        case "json":
          formatted = formatJSON(inputCode, spaces)
          break
        default:
          formatted = inputCode
      }

      setOutputCode(formatted)
      setError("")
    } catch (err) {
      setError(`格式化错误: ${(err as Error).message}`)
      setOutputCode("")
    }
  }

  // 简单的HTML格式化
  const formatHTML = (code: string, indent: string): string => {
    try {
      let formatted = ""
      let indentLevel = 0
      let inTag = false
      let inContent = false
      let inComment = false
      let tagContent = ""

      for (let i = 0; i < code.length; i++) {
        const char = code[i]
        const nextChar = code[i + 1] || ""

        // 处理注释
        if (char === "<" && nextChar === "!" && code.substr(i, 4) === "<!--") {
          inComment = true
          formatted += "\n" + indent.repeat(indentLevel) + "<!--"
          i += 3
          continue
        }

        if (inComment) {
          if (char === "-" && nextChar === "-" && code[i + 2] === ">") {
            inComment = false
            formatted += "-->"
            i += 2
            continue
          }
          formatted += char
          continue
        }

        // 处理标签
        if (char === "<" && !inTag) {
          inTag = true
          inContent = false
          if (nextChar === "/") {
            indentLevel = Math.max(0, indentLevel - 1)
          }
          formatted += "\n" + indent.repeat(indentLevel) + "<"
          if (nextChar !== "/" && nextChar !== "!" && nextChar !== "?") {
            tagContent = nextChar
          }
        } else if (char === ">" && inTag) {
          inTag = false
          formatted += ">"
          if (nextChar !== "<" && nextChar !== undefined) {
            inContent = true
          }
          if (
            code[i - 1] !== "/" &&
            code[i - 1] !== "?" &&
            !["br", "hr", "img", "input", "link", "meta"].includes(tagContent)
          ) {
            indentLevel++
          }
        } else {
          formatted += char
        }
      }

      return formatted.trim()
    } catch (error) {
      throw new Error("HTML格式化失败")
    }
  }

  // 简单的CSS格式化
  const formatCSS = (code: string, indent: string): string => {
    try {
      code = code.replace(/\s+/g, " ").trim()
      code = code.replace(/\s*{\s*/g, " {\n" + indent)
      code = code.replace(/\s*}\s*/g, "\n}\n")
      code = code.replace(/\s*;\s*/g, ";\n" + indent)
      code = code.replace(/\s*:\s*/g, ": ")
      return code.trim()
    } catch (error) {
      throw new Error("CSS格式化失败")
    }
  }

  // 简单的JS格式化 (非常基础，实际应用中应使用专业库)
  const formatJS = (code: string, indent: string): string => {
    try {
      // 这只是一个非常简单的实现，实际上应该使用专业的解析器
      code = code.replace(/\s+/g, " ").trim()
      code = code.replace(/\s*{\s*/g, " {\n" + indent)
      code = code.replace(/\s*}\s*/g, "\n}\n")
      code = code.replace(/\s*;\s*/g, ";\n")
      code = code.replace(/\s*,\s*/g, ", ")
      return code.trim()
    } catch (error) {
      throw new Error("JavaScript格式化失败")
    }
  }

  // JSON格式化
  const formatJSON = (code: string, indent: string): string => {
    try {
      const obj = JSON.parse(code)
      return JSON.stringify(obj, null, Number(indentSize))
    } catch (error) {
      throw new Error("JSON解析失败，请检查JSON格式是否正确")
    }
  }

  const minifyCode = () => {
    if (!inputCode) {
      setOutputCode("")
      setError("")
      return
    }

    try {
      let minified = ""

      switch (language) {
        case "html":
          minified = inputCode
            .replace(/\s+/g, " ")
            .replace(/>\s+</g, "><")
            .replace(/\s+>/g, ">")
            .replace(/<\s+/g, "<")
            .trim()
          break
        case "css":
          minified = inputCode
            .replace(/\/\*[\s\S]*?\*\//g, "")
            .replace(/\s+/g, " ")
            .replace(/\s*{\s*/g, "{")
            .replace(/\s*}\s*/g, "}")
            .replace(/\s*;\s*/g, ";")
            .replace(/\s*:\s*/g, ":")
            .replace(/\s*,\s*/g, ",")
            .trim()
          break
        case "js":
          // 简单的JS压缩，实际应使用专业工具
          minified = inputCode
            .replace(/\/\/.*$/gm, "")
            .replace(/\/\*[\s\S]*?\*\//g, "")
            .replace(/\s+/g, " ")
            .replace(/\s*{\s*/g, "{")
            .replace(/\s*}\s*/g, "}")
            .replace(/\s*;\s*/g, ";")
            .replace(/\s*:\s*/g, ":")
            .replace(/\s*,\s*/g, ",")
            .trim()
          break
        case "json":
          minified = JSON.stringify(JSON.parse(inputCode))
          break
        default:
          minified = inputCode.replace(/\s+/g, " ").trim()
      }

      setOutputCode(minified)
      setError("")
    } catch (err) {
      setError(`压缩错误: ${(err as Error).message}`)
      setOutputCode("")
    }
  }

  const clearAll = () => {
    setInputCode("")
    setOutputCode("")
    setError("")
  }

  const copyToClipboard = async (text: string) => {
    if (!text) return
    try {
      await copyTextToClipboard(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast({
        title: "已复制",
        description: "代码已复制到剪贴板",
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
      setInputCode(content)

      // 根据文件扩展名自动选择语言
      const extension = file.name.split(".").pop()?.toLowerCase() || ""
      if (extension === "html" || extension === "htm") {
        setLanguage("html")
      } else if (extension === "css") {
        setLanguage("css")
      } else if (extension === "js") {
        setLanguage("js")
      } else if (extension === "json") {
        setLanguage("json")
      }
    }
    reader.readAsText(file)

    // Reset the input value so the same file can be selected again
    e.target.value = ""
  }

  const downloadCode = () => {
    if (!outputCode) {
      toast({
        title: "无内容可下载",
        description: "请先格式化或压缩代码",
        variant: "destructive",
      })
      return
    }

    const extensions: Record<string, string> = {
      html: "html",
      css: "css",
      js: "js",
      json: "json",
    }

    const blob = new Blob([outputCode], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `formatted.${extensions[language] || "txt"}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">代码格式化工具</h1>
          <p className="text-muted-foreground">HTML、CSS、JavaScript等代码格式化工具</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>输入代码</CardTitle>
              <CardDescription>粘贴或输入需要格式化的代码</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4 flex-wrap">
                <div className="min-w-[150px]">
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择语言" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="css">CSS</SelectItem>
                      <SelectItem value="js">JavaScript</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="min-w-[150px]">
                  <Select value={indentSize} onValueChange={setIndentSize}>
                    <SelectTrigger>
                      <SelectValue placeholder="缩进空格数" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2空格缩进</SelectItem>
                      <SelectItem value="4">4空格缩进</SelectItem>
                      <SelectItem value="8">8空格缩进</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Textarea
                placeholder={`在此输入${language.toUpperCase()}代码...`}
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                className="min-h-[300px] font-mono text-sm"
              />

              <div className="flex justify-between">
                <Button variant="outline" size="icon" asChild>
                  <label>
                    <Upload className="h-4 w-4" />
                    <input type="file" className="hidden" onChange={handleFileUpload} />
                    <span className="sr-only">上传文件</span>
                  </label>
                </Button>

                <Button variant="outline" size="icon" onClick={clearAll} disabled={!inputCode && !outputCode}>
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Tabs defaultValue="format" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="format">格式化</TabsTrigger>
                <TabsTrigger value="minify">压缩</TabsTrigger>
              </TabsList>

              <TabsContent value="format">
                <Button onClick={formatCode} className="w-full">
                  <ArrowDown className="h-4 w-4 mr-2" />
                  格式化代码
                </Button>
              </TabsContent>

              <TabsContent value="minify">
                <Button onClick={minifyCode} className="w-full">
                  <ArrowDown className="h-4 w-4 mr-2" />
                  压缩代码
                </Button>
              </TabsContent>
            </Tabs>

            <Card className="h-full">
              <CardHeader>
                <CardTitle>输出结果</CardTitle>
                <CardDescription>处理后的代码</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {error ? (
                  <div className="bg-destructive/10 text-destructive p-4 rounded-md">{error}</div>
                ) : (
                  <Textarea
                    value={outputCode}
                    readOnly
                    className="min-h-[300px] font-mono text-sm"
                    placeholder="处理后的代码将显示在这里"
                  />
                )}

                {outputCode && !error && (
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => copyToClipboard(outputCode)}>
                      {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                      复制
                    </Button>

                    <Button variant="outline" onClick={downloadCode}>
                      <Download className="h-4 w-4 mr-2" />
                      下载
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
