"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { copyTextToClipboard } from "@/lib/utils"

interface RegexMatch {
  text: string
  index: number
  groups: string[]
}

export default function RegexTester() {
  const { toast } = useToast()
  const [pattern, setPattern] = useState<string>("")
  const [flags, setFlags] = useState<string>("g")
  const [testText, setTestText] = useState<string>("")
  const [replaceText, setReplaceText] = useState<string>("")
  const [replacedText, setReplacedText] = useState<string>("")
  const [matches, setMatches] = useState<RegexMatch[]>([])
  const [isValid, setIsValid] = useState<boolean>(true)
  const [errorMessage, setErrorMessage] = useState<string>("")
  const [copied, setCopied] = useState<string>("")
  const [activeTab, setActiveTab] = useState<"match" | "replace">("match")

  // 标志位状态
  const [flagGlobal, setFlagGlobal] = useState<boolean>(true)
  const [flagCaseInsensitive, setFlagCaseInsensitive] = useState<boolean>(false)
  const [flagMultiline, setFlagMultiline] = useState<boolean>(false)
  const [flagDotAll, setFlagDotAll] = useState<boolean>(false)
  const [flagUnicode, setFlagUnicode] = useState<boolean>(false)
  const [flagStickyY, setFlagStickyY] = useState<boolean>(false)

  // 更新标志位
  useEffect(() => {
    let newFlags = ""
    if (flagGlobal) newFlags += "g"
    if (flagCaseInsensitive) newFlags += "i"
    if (flagMultiline) newFlags += "m"
    if (flagDotAll) newFlags += "s"
    if (flagUnicode) newFlags += "u"
    if (flagStickyY) newFlags += "y"
    setFlags(newFlags)
  }, [flagGlobal, flagCaseInsensitive, flagMultiline, flagDotAll, flagUnicode, flagStickyY])

  // 测试正则表达式
  const testRegex = () => {
    if (!pattern) {
      setMatches([])
      setIsValid(true)
      setErrorMessage("")
      return
    }

    try {
      const regex = new RegExp(pattern, flags)
      setIsValid(true)
      setErrorMessage("")

      if (activeTab === "match") {
        // 匹配模式
        const matchResults: RegexMatch[] = []
        let match

        if (flags.includes("g")) {
          while ((match = regex.exec(testText)) !== null) {
            matchResults.push({
              text: match[0],
              index: match.index,
              groups: match.slice(1),
            })
          }
        } else {
          match = regex.exec(testText)
          if (match) {
            matchResults.push({
              text: match[0],
              index: match.index,
              groups: match.slice(1),
            })
          }
        }

        setMatches(matchResults)
      } else {
        // 替换模式
        const result = testText.replace(regex, replaceText)
        setReplacedText(result)
      }
    } catch (error) {
      setIsValid(false)
      setErrorMessage((error as Error).message)
      setMatches([])
      setReplacedText("")
    }
  }

  // 当输入改变时测试正则表达式
  useEffect(() => {
    testRegex()
  }, [pattern, flags, testText, replaceText, activeTab])

  const copyToClipboard = async (text: string, type: string) => {
    if (!text) return
    try {
      await copyTextToClipboard(text)
      setCopied(type)
      setTimeout(() => setCopied(""), 2000)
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

  const loadExample = () => {
    setPattern("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b")
    setTestText("联系我们：support@example.com 或 sales@company.co.uk\n更多信息请访问 https://www.example.com")
    setReplaceText("[EMAIL]")
    setFlagGlobal(true)
    setFlagCaseInsensitive(false)
    setFlagMultiline(false)
    setFlagDotAll(false)
    setFlagUnicode(false)
    setFlagStickyY(false)
  }

  // 高亮显示匹配结果
  const highlightMatches = () => {
    if (!isValid || matches.length === 0 || !testText) {
      return testText
    }

    let result = testText
    let offset = 0

    // 按索引排序匹配结果
    const sortedMatches = [...matches].sort((a, b) => a.index - b.index)

    for (const match of sortedMatches) {
      const start = match.index + offset
      const end = start + match.text.length
      const highlighted = `<mark class="bg-yellow-200 dark:bg-yellow-800">${match.text}</mark>`
      result = result.substring(0, start) + highlighted + result.substring(end)
      offset += highlighted.length - match.text.length
    }

    return result
  }

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">正则表达式测试工具</h1>
          <p className="text-muted-foreground">在线测试和调试正则表达式</p>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>正则表达式</CardTitle>
              <CardDescription>输入正则表达式模式和标志位</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="pattern" className="mb-2 block">
                    模式
                  </Label>
                  <div className="flex gap-2">
                    <div className="flex-1 flex items-center">
                      <span className="text-muted-foreground mr-1">/</span>
                      <Input
                        id="pattern"
                        value={pattern}
                        onChange={(e) => setPattern(e.target.value)}
                        placeholder="正则表达式模式"
                        className={`flex-1 font-mono ${!isValid ? "border-red-500" : ""}`}
                      />
                      <span className="text-muted-foreground ml-1">/</span>
                    </div>
                    <Input
                      value={flags}
                      readOnly
                      className="w-20 font-mono text-center"
                      title="标志位由下方开关自动生成"
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <Button variant="outline" onClick={loadExample}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    加载示例
                  </Button>
                </div>
              </div>

              {!isValid && <p className="text-red-500 text-sm">{errorMessage}</p>}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch id="flag-g" checked={flagGlobal} onCheckedChange={setFlagGlobal} />
                  <Label htmlFor="flag-g" className="cursor-pointer">
                    全局匹配 (g)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="flag-i" checked={flagCaseInsensitive} onCheckedChange={setFlagCaseInsensitive} />
                  <Label htmlFor="flag-i" className="cursor-pointer">
                    忽略大小写 (i)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="flag-m" checked={flagMultiline} onCheckedChange={setFlagMultiline} />
                  <Label htmlFor="flag-m" className="cursor-pointer">
                    多行模式 (m)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="flag-s" checked={flagDotAll} onCheckedChange={setFlagDotAll} />
                  <Label htmlFor="flag-s" className="cursor-pointer">
                    点匹配所有 (s)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="flag-u" checked={flagUnicode} onCheckedChange={setFlagUnicode} />
                  <Label htmlFor="flag-u" className="cursor-pointer">
                    Unicode (u)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="flag-y" checked={flagStickyY} onCheckedChange={setFlagStickyY} />
                  <Label htmlFor="flag-y" className="cursor-pointer">
                    粘性匹配 (y)
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs
            defaultValue="match"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as "match" | "replace")}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="match">匹配模式</TabsTrigger>
              <TabsTrigger value="replace">替换模式</TabsTrigger>
            </TabsList>

            <TabsContent value="match">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>测试文本</CardTitle>
                    <CardDescription>输入需要测试的文本内容</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={testText}
                      onChange={(e) => setTestText(e.target.value)}
                      placeholder="在此输入要测试的文本..."
                      className="min-h-[150px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>匹配结果</CardTitle>
                    <CardDescription>
                      {matches.length > 0
                        ? `找到 ${matches.length} 个匹配项`
                        : isValid
                          ? "没有找到匹配项"
                          : "正则表达式无效"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted rounded-md p-4 min-h-[100px] whitespace-pre-wrap">
                      {isValid ? (
                        <div dangerouslySetInnerHTML={{ __html: highlightMatches() }} />
                      ) : (
                        <div className="text-red-500">请修正正则表达式中的错误</div>
                      )}
                    </div>

                    {matches.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium">详细匹配信息</h3>
                        <div className="space-y-2">
                          {matches.map((match, index) => (
                            <div key={index} className="bg-muted rounded-md p-3">
                              <div className="flex justify-between items-center mb-2">
                                <Badge variant="outline">匹配 #{index + 1}</Badge>
                                <Badge variant="secondary">位置: {match.index}</Badge>
                              </div>
                              <div className="font-mono bg-background p-2 rounded-md mb-2 break-all">{match.text}</div>
                              {match.groups.length > 0 && (
                                <div className="space-y-1">
                                  <div className="text-sm font-medium">捕获组:</div>
                                  {match.groups.map((group, groupIndex) => (
                                    <div key={groupIndex} className="flex items-center gap-2">
                                      <Badge variant="outline" className="min-w-[40px] text-center">
                                        ${groupIndex + 1}
                                      </Badge>
                                      <div className="font-mono bg-background p-1 rounded-md flex-1 break-all">
                                        {group}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="replace">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>测试文本</CardTitle>
                    <CardDescription>输入需要替换的文本内容</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={testText}
                      onChange={(e) => setTestText(e.target.value)}
                      placeholder="在此输入要替换的文本..."
                      className="min-h-[150px]"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>替换文本</CardTitle>
                    <CardDescription>输入替换模式（可使用$1, $2等引用捕获组）</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Input
                      value={replaceText}
                      onChange={(e) => setReplaceText(e.target.value)}
                      placeholder="替换文本，例如: $1-replacement"
                      className="font-mono"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>替换结果</CardTitle>
                    <CardDescription>{isValid ? "替换后的文本内容" : "正则表达式无效"}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted rounded-md p-4 min-h-[100px] whitespace-pre-wrap">
                      {isValid ? (
                        replacedText || <span className="text-muted-foreground">替换后的内容将显示在这里</span>
                      ) : (
                        <div className="text-red-500">请修正正则表达式中的错误</div>
                      )}
                    </div>

                    {isValid && replacedText && (
                      <div className="flex justify-end">
                        <Button variant="outline" onClick={() => copyToClipboard(replacedText, "replaced")}>
                          {copied === "replaced" ? (
                            <Check className="h-4 w-4 mr-2" />
                          ) : (
                            <Copy className="h-4 w-4 mr-2" />
                          )}
                          复制结果
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
