"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { FileJson, Trash, Download, RotateCcw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToolPageLayout } from "@/components/tool-page-layout"
import { CopyButton } from "@/components/copy-button"
import { FileUploadButton } from "@/components/file-upload-button"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { useIsMobile } from "@/hooks/use-mobile"

export default function JsonFormatter() {
  const { toast } = useToast()
  const isMobile = useIsMobile()
  const [inputJson, setInputJson] = useState<string>("")
  const [outputJson, setOutputJson] = useState<string>("")
  const [indentSize, setIndentSize] = useState<string>("2")
  const [error, setError] = useState<string>("")

  const STORAGE_KEY = "json-formatter-input"
  const STORAGE_INDENT_KEY = "json-formatter-indent"

  // 从localStorage加载上次的输入
  useEffect(() => {
    try {
      const savedInput = localStorage.getItem(STORAGE_KEY)
      const savedIndent = localStorage.getItem(STORAGE_INDENT_KEY)
      
      if (savedInput) {
        setInputJson(savedInput)
      }
      
      if (savedIndent) {
        setIndentSize(savedIndent)
      }
    } catch (error) {
      console.warn("无法从localStorage读取数据:", error)
    }
  }, [])

  // 保存输入到localStorage（带防抖）
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        if (inputJson) {
          localStorage.setItem(STORAGE_KEY, inputJson)
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      } catch (error) {
        console.warn("无法保存到localStorage:", error)
      }
    }, 1000) // 1秒防抖

    return () => clearTimeout(timeoutId)
  }, [inputJson])

  // 保存缩进设置
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INDENT_KEY, indentSize)
    } catch (error) {
      console.warn("无法保存缩进设置:", error)
    }
  }, [indentSize])

  // 宽松的JSON解析，支持JS对象、MongoDB格式、Python字典等
  const looseJsonParse = (input: string) => {
    if (!input.trim()) return null

    try {
      // 1. 尝试标准JSON解析
      return JSON.parse(input)
    } catch (e) {
      // 忽略错误，尝试宽松解析
    }

    try {
      // 2. 使用Function构造器解析JS对象/MongoDB格式
      // 定义常见的MongoDB和Python数据类型存根
      const stubs = `
        const ObjectId = (id) => id;
        const ISODate = (d) => d;
        const NumberInt = (n) => n;
        const NumberLong = (n) => n;
        const BinData = (t, d) => d;
        const Timestamp = (t, i) => t;
        const DBRef = (r, i) => ({$ref: r, $id: i});
        const MinKey = () => "MinKey";
        const MaxKey = () => "MaxKey";
        
        const True = true;
        const False = false;
        const None = null;
      `
      
      // 尝试解析
      const func = new Function(stubs + " return " + input)
      const result = func()
      
      // 如果结果是undefined（比如输入是空或者注释），抛出错误
      if (result === undefined) {
        throw new Error("解析结果为空")
      }
      
      return result
    } catch (e) {
      // 3. 如果还是失败，尝试简单的正则替换（作为最后的手段）
      // 主要是处理一些Function构造器无法处理的边缘情况
      try {
        let fixed = input.trim()
        fixed = fixed.replace(/'/g, '"')
        fixed = fixed.replace(/\bTrue\b/g, 'true')
        fixed = fixed.replace(/\bFalse\b/g, 'false')
        fixed = fixed.replace(/\bNone\b/g, 'null')
        return JSON.parse(fixed)
      } catch (finalError) {
        throw new Error("无法解析内容，请检查格式")
      }
    }
  }

  const formatJson = () => {
    if (!inputJson.trim()) {
      setOutputJson("")
      setError("")
      return
    }

    try {
      const parsedJson = looseJsonParse(inputJson)
      const formattedJson = JSON.stringify(parsedJson, null, Number.parseInt(indentSize))
      setOutputJson(formattedJson)
      setError("")
      
      // 如果输入不是标准JSON（即JSON.parse失败但looseJsonParse成功），可以提示用户
      try {
        JSON.parse(inputJson)
      } catch {
        toast({
          title: "非标准JSON已格式化",
          description: "已自动处理MongoDB/JS对象/Python字典等格式",
          variant: "default",
        })
      }
    } catch (err) {
      setError(`解析错误: ${(err as Error).message}`)
    }
  }

  const minifyJson = () => {
    try {
      if (!inputJson.trim()) {
        setOutputJson("")
        setError("")
        return
      }

      const parsedJson = looseJsonParse(inputJson)
      const minifiedJson = JSON.stringify(parsedJson)
      setOutputJson(minifiedJson)
      
      try {
        JSON.parse(inputJson)
      } catch {
        toast({
          title: "非标准JSON已压缩",
          description: "已自动处理MongoDB/JS对象/Python字典等格式",
          variant: "default",
        })
      }
      
      setError("")
    } catch (err) {
      setError(`解析错误: ${(err as Error).message}`)
      setOutputJson("")
    }
  }

  const validateJson = () => {
    try {
      if (!inputJson.trim()) {
        toast({
          title: "请输入JSON",
          description: "请先输入需要验证的JSON内容",
          variant: "destructive",
        })
        return
      }

      looseJsonParse(inputJson)
      
      try {
        JSON.parse(inputJson)
        toast({
          title: "验证成功",
          description: "JSON格式有效",
          variant: "default",
        })
      } catch {
        toast({
          title: "验证成功（非标准格式）",
          description: "检测到MongoDB/JS对象/Python字典等格式，可转换为有效JSON",
          variant: "default",
        })
      }
      
      setError("")
    } catch (err) {
      setError(`验证错误: ${(err as Error).message}`)
      toast({
        title: "验证失败",
        description: `格式无效: ${(err as Error).message}`,
        variant: "destructive",
      })
    }
  }

  const clearAll = () => {
    setInputJson("")
    setOutputJson("")
    setError("")
    
    // 同时清除localStorage中的记忆
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.warn("无法清除localStorage数据:", error)
    }
  }

  const clearMemory = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(STORAGE_INDENT_KEY)
      toast({
        title: "记忆已清除",
        description: "已清除所有保存的输入记忆",
        variant: "default",
      })
    } catch (error) {
      toast({
        title: "清除失败",
        description: "无法清除记忆数据",
        variant: "destructive",
      })
    }
  }

  const handleFileUpload = (content: string) => {
    setInputJson(content)
    // 文件上传后立即保存到localStorage
    try {
      localStorage.setItem(STORAGE_KEY, content)
    } catch (error) {
      console.warn("无法保存文件内容到localStorage:", error)
    }
  }

  const downloadJson = () => {
    if (!outputJson) {
      toast({
        title: "无内容可下载",
        description: "请先格式化或压缩JSON",
        variant: "destructive",
      })
      return
    }

    const blob = new Blob([outputJson], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "formatted.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // 处理Tab键输入
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault()
      const target = e.target as HTMLTextAreaElement
      const start = target.selectionStart
      const end = target.selectionEnd
      
      // 插入Tab字符（使用2个空格代替Tab）
      const tabChar = "  "
      const newValue = inputJson.substring(0, start) + tabChar + inputJson.substring(end)
      
      setInputJson(newValue)
      
      // 设置光标位置
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + tabChar.length
      }, 0)
    }
  }

  // 简单的语法高亮
  const syntaxHighlight = (json: string) => {
    if (!json) return ""

    // 替换JSON语法元素为带有颜色的HTML
    json = json
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
        (match) => {
          let cls = "text-amber-600 dark:text-amber-400" // 数字
          if (/^"/.test(match)) {
            if (/:$/.test(match)) {
              cls = "text-blue-600 dark:text-blue-400" // 键
            } else {
              cls = "text-green-600 dark:text-green-400" // 字符串
            }
          } else if (/true|false/.test(match)) {
            cls = "text-purple-600 dark:text-purple-400" // 布尔值
          } else if (/null/.test(match)) {
            cls = "text-gray-600 dark:text-gray-400" // null
          }
          return `<span class="${cls}">${match}</span>`
        },
      )

    return json
  }

  return (
    <ToolPageLayout title="JSON格式化工具" description="在线JSON格式化、校验、美化工具" fullscreen>
      <div className="flex flex-col h-full">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between p-2 border-b bg-muted/30 gap-2 flex-none">
          <div className="flex items-center gap-2">
             <FileUploadButton onFileUpload={handleFileUpload} accept=".json,application/json" />
             <Button variant="ghost" size="icon" onClick={clearMemory} title="清除记忆">
                <RotateCcw className="h-4 w-4" />
             </Button>
             <Button variant="ghost" size="icon" onClick={clearAll} disabled={!inputJson && !outputJson} title="清空">
                <Trash className="h-4 w-4" />
             </Button>
          </div>

          <div className="flex items-center gap-2">
             <Select value={indentSize} onValueChange={setIndentSize}>
                <SelectTrigger className="w-[110px] h-8">
                  <SelectValue placeholder="缩进" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2空格</SelectItem>
                  <SelectItem value="4">4空格</SelectItem>
                  <SelectItem value="8">8空格</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" onClick={formatJson}><FileJson className="h-4 w-4 mr-2" />格式化</Button>
              <Button size="sm" variant="outline" onClick={minifyJson}>压缩</Button>
              <Button size="sm" variant="outline" onClick={validateJson}>验证</Button>
          </div>

          <div className="flex items-center gap-2">
             <CopyButton text={outputJson} size="sm" />
             <Button variant="ghost" size="icon" onClick={downloadJson} disabled={!outputJson} title="下载">
                <Download className="h-4 w-4" />
             </Button>
          </div>
        </div>

        {/* Main Content */}
        <ResizablePanelGroup direction={isMobile ? "vertical" : "horizontal"} className="flex-1 min-h-0">
          <ResizablePanel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col">
               <div className="p-2 text-xs font-medium text-muted-foreground bg-muted/10 border-b flex-none">输入 JSON</div>
               <Textarea
                  placeholder='{"example": "在此输入JSON内容"}'
                  value={inputJson}
                  onChange={(e) => setInputJson(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 resize-none border-0 rounded-none focus-visible:ring-0 p-4 font-mono text-sm leading-relaxed"
               />
            </div>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          <ResizablePanel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col bg-muted/5">
               <div className="p-2 text-xs font-medium text-muted-foreground bg-muted/10 border-b flex justify-between items-center flex-none">
                  <span>输出结果</span>
                  {error && <span className="text-destructive truncate max-w-[200px]" title={error}>{error}</span>}
               </div>
               <div className="flex-1 overflow-auto relative">
                  {outputJson ? (
                    <pre
                      className="p-4 text-sm font-mono whitespace-pre-wrap min-h-full"
                      dangerouslySetInnerHTML={{ __html: syntaxHighlight(outputJson) }}
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                      {error ? <span className="text-destructive p-4 text-center">{error}</span> : "准备就绪"}
                    </div>
                  )}
               </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </ToolPageLayout>
  )
}
