"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RefreshCw } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { ToolPageLayout } from "@/components/tool-page-layout"
import { CopyButton } from "@/components/copy-button"
import { useToast } from "@/hooks/use-toast"

type TimestampUnit = "seconds" | "milliseconds"

export default function TimestampConverter() {
  const { toast } = useToast()
  const [currentTimestamp, setCurrentTimestamp] = useState<number>(0)
  const [currentTimestampMs, setCurrentTimestampMs] = useState<number>(0)
  const [dateTime, setDateTime] = useState<string>("")
  const [timestamp, setTimestamp] = useState<string>("")
  const [convertedDateTime, setConvertedDateTime] = useState<string>("")
  const [convertedTimestamp, setConvertedTimestamp] = useState<string>("")
  const [timestampUnit, setTimestampUnit] = useState<TimestampUnit>("seconds")
  const [isInvalidDate, setIsInvalidDate] = useState(false)
  const [isInvalidTimestamp, setIsInvalidTimestamp] = useState(false)

  useEffect(() => {
    const updateCurrentTime = () => {
      const now = new Date()
      setCurrentTimestamp(Math.floor(now.getTime() / 1000))
      setCurrentTimestampMs(now.getTime())

      // Format current date for the input
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, "0")
      const day = String(now.getDate()).padStart(2, "0")
      const hours = String(now.getHours()).padStart(2, "0")
      const minutes = String(now.getMinutes()).padStart(2, "0")
      const seconds = String(now.getSeconds()).padStart(2, "0")

      setDateTime(`${year}-${month}-${day}T${hours}:${minutes}:${seconds}`)
    }

    updateCurrentTime()
    const interval = setInterval(updateCurrentTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const convertToTimestamp = () => {
    try {
      const date = new Date(dateTime)
      if (isNaN(date.getTime())) {
        setIsInvalidDate(true)
        throw new Error("无效的日期时间")
      }

      setIsInvalidDate(false)
      if (timestampUnit === "seconds") {
        setConvertedTimestamp(Math.floor(date.getTime() / 1000).toString())
      } else {
        setConvertedTimestamp(date.getTime().toString())
      }
    } catch (error) {
      toast({
        title: "转换错误",
        description: "请输入有效的日期时间",
        variant: "destructive",
      })
    }
  }

  const convertToDateTime = () => {
    try {
      let ts = Number.parseInt(timestamp)
      if (isNaN(ts)) {
        setIsInvalidTimestamp(true)
        throw new Error("无效的时间戳")
      }

      // 如果是秒级时间戳，转换为毫秒
      if (timestampUnit === "seconds" && ts < 10000000000) {
        ts = ts * 1000
      } else if (timestampUnit === "milliseconds" && ts < 10000000000) {
        // 如果用户选择了毫秒但输入的可能是秒级时间戳（小于10位数）
        toast({
          title: "提示",
          description: "检测到可能是秒级时间戳，已自动转换为毫秒",
        })
        ts = ts * 1000
      }

      const date = new Date(ts)
      if (isNaN(date.getTime())) {
        setIsInvalidTimestamp(true)
        throw new Error("无效的时间戳")
      }

      setIsInvalidTimestamp(false)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, "0")
      const day = String(date.getDate()).padStart(2, "0")
      const hours = String(date.getHours()).padStart(2, "0")
      const minutes = String(date.getMinutes()).padStart(2, "0")
      const seconds = String(date.getSeconds()).padStart(2, "0")
      const milliseconds = String(date.getMilliseconds()).padStart(3, "0")

      setConvertedDateTime(`${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`)
    } catch (error) {
      toast({
        title: "转换错误",
        description: "请输入有效的时间戳",
        variant: "destructive",
      })
    }
  }

  // 自动转换当日期时间变化时
  useEffect(() => {
    if (dateTime) {
      convertToTimestamp()
    }
  }, [dateTime, timestampUnit])

  // 自动转换当时间戳变化时
  useEffect(() => {
    if (timestamp) {
      convertToDateTime()
    }
  }, [timestamp, timestampUnit])

  return (
    <ToolPageLayout title="时间戳转换工具" description="Unix时间戳与日期时间的互相转换工具">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>当前时间</CardTitle>
          <CardDescription>实时更新的当前时间和对应的Unix时间戳</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <div className="text-sm font-medium">本地时间</div>
              <div className="flex items-center gap-2">
                <div className="bg-muted p-3 rounded-md flex-1 font-mono">{new Date().toLocaleString()}</div>
                <CopyButton text={new Date().toLocaleString()} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Unix时间戳 (秒)</div>
              <div className="flex items-center gap-2">
                <div className="bg-muted p-3 rounded-md flex-1 font-mono">{currentTimestamp}</div>
                <CopyButton text={currentTimestamp.toString()} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium">Unix时间戳 (毫秒)</div>
              <div className="flex items-center gap-2">
                <div className="bg-muted p-3 rounded-md flex-1 font-mono">{currentTimestampMs}</div>
                <CopyButton text={currentTimestampMs.toString()} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="to-timestamp" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="to-timestamp">日期时间 → 时间戳</TabsTrigger>
          <TabsTrigger value="to-datetime">时间戳 → 日期时间</TabsTrigger>
        </TabsList>

        <TabsContent value="to-timestamp">
          <Card>
            <CardHeader>
              <CardTitle>日期时间转时间戳</CardTitle>
              <CardDescription>将日期时间转换为Unix时间戳</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">输入日期时间</label>
                <div className="flex gap-2">
                  <Input
                    type="datetime-local"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                    className={`flex-1 ${isInvalidDate ? "border-red-500" : ""}`}
                  />
                  <Button variant="outline" onClick={() => setDateTime(new Date().toISOString().slice(0, 19))}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    当前
                  </Button>
                </div>
                {isInvalidDate && <p className="text-sm text-red-500">请输入有效的日期时间</p>}
              </div>

              <RadioGroup
                defaultValue="seconds"
                value={timestampUnit}
                onValueChange={(value) => setTimestampUnit(value as TimestampUnit)}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="seconds" id="seconds" />
                  <Label htmlFor="seconds">秒级时间戳</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="milliseconds" id="milliseconds" />
                  <Label htmlFor="milliseconds">毫秒级时间戳</Label>
                </div>
              </RadioGroup>

              {convertedTimestamp && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Unix时间戳 ({timestampUnit === "seconds" ? "秒" : "毫秒"})
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="bg-muted p-3 rounded-md flex-1 font-mono">{convertedTimestamp}</div>
                    <CopyButton text={convertedTimestamp} />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="to-datetime">
          <Card>
            <CardHeader>
              <CardTitle>时间戳转日期时间</CardTitle>
              <CardDescription>将Unix时间戳转换为日期时间</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">输入时间戳</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder={timestampUnit === "seconds" ? "例如: 1617183600" : "例如: 1617183600000"}
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}
                    className={`flex-1 ${isInvalidTimestamp ? "border-red-500" : ""}`}
                  />
                  <Button
                    variant="outline"
                    onClick={() =>
                      setTimestamp(
                        timestampUnit === "seconds" ? Math.floor(Date.now() / 1000).toString() : Date.now().toString(),
                      )
                    }
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    当前
                  </Button>
                </div>
                {isInvalidTimestamp && <p className="text-sm text-red-500">请输入有效的时间戳</p>}
              </div>

              <RadioGroup
                defaultValue="seconds"
                value={timestampUnit}
                onValueChange={(value) => setTimestampUnit(value as TimestampUnit)}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="seconds" id="seconds-to-date" />
                  <Label htmlFor="seconds-to-date">秒级时间戳</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="milliseconds" id="milliseconds-to-date" />
                  <Label htmlFor="milliseconds-to-date">毫秒级时间戳</Label>
                </div>
              </RadioGroup>

              {convertedDateTime && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">日期时间</label>
                  <div className="flex items-center gap-2">
                    <div className="bg-muted p-3 rounded-md flex-1 font-mono">{convertedDateTime}</div>
                    <CopyButton text={convertedDateTime} />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </ToolPageLayout>
  )
}
