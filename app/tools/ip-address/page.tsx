"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Copy, Network, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { copyTextToClipboard } from "@/lib/utils"

interface IpInfo {
  ip: string
  type: string
  city?: string
  region?: string
  org?: string
  country?: string
}

export default function IpAddressInfo() {
  const { toast } = useToast()
  const [ipv4, setIpv4] = useState<IpInfo | null>(null)
  const [ipv6, setIpv6] = useState<IpInfo | null>(null)
  const [ipv4Loading, setIpv4Loading] = useState<boolean>(true)
  const [ipv6Loading, setIpv6Loading] = useState<boolean>(true)
  const [ipv4Error, setIpv4Error] = useState<string>("")
  const [ipv6Error, setIpv6Error] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [copied, setCopied] = useState<"ipv4" | "ipv6" | "">("")
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fetchIPv4 = useCallback(async () => {
    setIpv4Loading(true)
    setIpv4(null)
    setIpv4Error("")

    let lastError: unknown = null

    try {
      let ipv4Data: { ip: string; city?: string; region?: string; org?: string; country?: string } | null = null

      try {
        const response = await fetch("https://ipapi.co/json/")
        if (response.ok) {
          const data = await response.json()
          if (data.ip) {
            ipv4Data = {
              ip: data.ip,
              city: data.city || undefined,
              region: data.region || undefined,
              org: data.org || data.asn || undefined,
              country: data.country_name || data.country || undefined,
            }
          }
        }
      } catch (err) {
        lastError = err
      }

      if (!ipv4Data) {
        try {
          const response = await fetch("https://ipinfo.io/json")
          if (response.ok) {
            const data = await response.json()
            if (data.ip) {
              ipv4Data = {
                ip: data.ip,
                city: data.city || undefined,
                region: data.region || undefined,
                org: data.org || undefined,
                country: data.country || undefined,
              }
            }
          }
        } catch (err) {
          lastError = err
        }
      }

      if (ipv4Data) {
        setIpv4({
          ip: ipv4Data.ip,
          type: "IPv4",
          city: ipv4Data.city,
          region: ipv4Data.region,
          org: ipv4Data.org,
          country: ipv4Data.country,
        })
        return true
      }

      const errorMessage =
        "无法获取IPv4地址" + (lastError ? `: ${lastError instanceof Error ? lastError.message : String(lastError)}` : "")
      setIpv4Error(errorMessage)
      return false
    } finally {
      setIpv4Loading(false)
    }
  }, [])

  const fetchIPv6 = useCallback(async () => {
    setIpv6Loading(true)
    setIpv6(null)
    setIpv6Error("")

    try {
      const response = await fetch("https://api6.ipify.org?format=json")
      if (response.ok) {
        const data = await response.json()
        if (data.ip && data.ip.includes(":")) {
          setIpv6({ ip: data.ip, type: "IPv6" })
          return true
        }
      }

      setIpv6Error("IPv6地址不可用或网络不支持IPv6")
      return false
    } catch (err) {
      setIpv6Error(
        `无法获取IPv6地址: ${err instanceof Error ? err.message : String(err)}`
      )
      return false
    } finally {
      setIpv6Loading(false)
    }
  }, [])

  const fetchIpInfo = useCallback(async () => {
    setError("")
    try {
      const [ipv4Success, ipv6Success] = await Promise.all([fetchIPv4(), fetchIPv6()])
      if (!ipv4Success && !ipv6Success) {
        setError("获取IP信息失败: IPv4和IPv6地址不可用")
      }
    } catch (err) {
      setError(`获取IP信息失败: ${err instanceof Error ? err.message : String(err)}`)
    }
  }, [fetchIPv4, fetchIPv6])

  useEffect(() => {
    fetchIpInfo()
  }, [fetchIpInfo])

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const copyToClipboard = async (text: string, field: "ipv4" | "ipv6") => {
    try {
      await copyTextToClipboard(text)
      toast({
        title: "已复制",
        description: "IP地址已复制到剪贴板",
      })
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
      setCopied(field)
      copyTimeoutRef.current = setTimeout(() => {
        setCopied("")
        copyTimeoutRef.current = null
      }, 2000)
    } catch (error) {
      toast({
        title: "复制失败",
        description: error instanceof Error ? error.message : "无法访问剪贴板，请手动复制",
        variant: "destructive",
      })
    }
  }

  const isRefreshing = ipv4Loading || ipv6Loading

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">IP地址查询工具</h1>
          <p className="text-muted-foreground">获取本机IPv4、IPv6地址信息</p>
        </div>

        <div className="flex justify-end mb-4">
          <Button variant="outline" onClick={fetchIpInfo} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            刷新
          </Button>
        </div>

        {error && <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-6">{error}</div>}

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>IPv4 地址</CardTitle>
              <CardDescription>您的公网IPv4地址</CardDescription>
            </CardHeader>
            <CardContent>
              {ipv4Loading ? (
                <Skeleton className="h-10 w-full" />
              ) : ipv4 ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="bg-muted p-3 rounded-md flex-1 font-mono">{ipv4.ip}</div>
                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(ipv4.ip, "ipv4")}>
                      {copied === "ipv4" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                  {(ipv4.region || ipv4.city || ipv4.org || ipv4.country) && (
                    <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                      {ipv4.country && <div>国家：{ipv4.country}</div>}
                      {(ipv4.region || ipv4.city) && (
                        <div>
                          所在地：
                          {[ipv4.region, ipv4.city].filter(Boolean).join(" / ")}
                        </div>
                      )}
                      {ipv4.org && <div>运营商：{ipv4.org}</div>}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-muted-foreground">{ipv4Error || "无法获取IPv4地址"}</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>IPv6 地址</CardTitle>
              <CardDescription>您的公网IPv6地址（如果可用）</CardDescription>
            </CardHeader>
            <CardContent>
              {ipv6Loading ? (
                <Skeleton className="h-10 w-full" />
              ) : ipv6 ? (
                <div className="flex items-center gap-2">
                  <div className="bg-muted p-3 rounded-md flex-1 font-mono overflow-x-auto">{ipv6.ip}</div>
                  <Button variant="outline" size="icon" onClick={() => copyToClipboard(ipv6.ip, "ipv6")}>
                    {copied === "ipv6" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              ) : (
                <div className="text-muted-foreground">{ipv6Error || "IPv6地址不可用或网络不支持IPv6"}</div>
              )}
            </CardContent>
          </Card>

          {/* <Card>
            <CardHeader>
              <CardTitle>本地网络信息</CardTitle>
              <CardDescription>您的本地IP地址和网络接口信息</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Network className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">本地网络接口信息仅在客户端可见，不会被发送到服务器</span>
                </div>
                <div className="text-xs text-muted-foreground mb-2">
                  如需显示本地局域网IP，请允许麦克风权限（不会录音，仅用于获取网络信息）。
                </div>
                <div id="local-network-info" className="bg-muted p-3 rounded-md font-mono text-sm whitespace-pre-wrap">
                  <LocalNetworkInfo />
                </div>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </div>
  )
}

// 客户端组件用于获取本地网络信息
function LocalNetworkInfo() {
  const [networkInfo, setNetworkInfo] = useState<string>("加载中...")

  useEffect(() => {
    const getLocalNetworkInfo = async () => {
      try {
        // 这个功能需要安全上下文（HTTPS或localhost）
        if (!navigator.mediaDevices) {
          return "无法获取本地网络信息。请确保您使用的是HTTPS或localhost。"
        }

        // 请求临时权限以枚举网络接口
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        stream.getTracks().forEach((track) => track.stop())

        // 使用RTCPeerConnection API获取本地IP地址
        const pc = new RTCPeerConnection({
          iceServers: [],
        })

        pc.createDataChannel("")
        await pc.createOffer().then((offer) => pc.setLocalDescription(offer))

        let info = ""

        // 等待收集候选项
        await new Promise<void>((resolve) => {
          setTimeout(() => resolve(), 1000)
        })

        // 解析SDP中的候选项以获取IP地址
        const regex = /candidate:(\d+) \d+ (udp|tcp) (\d+) ([0-9.]+|[a-f0-9:]+) \d+ typ (host|srflx|prflx|relay)/gi
        const sdp = pc.localDescription?.sdp || ""
        let matches
        const ips = new Set<string>()

        while ((matches = regex.exec(sdp)) !== null) {
          const ip = matches[4]
          const type = matches[5]

          if (type === "host" && !ips.has(ip)) {
            ips.add(ip)
            const isIPv6 = ip.includes(":")
            info += `${isIPv6 ? "IPv6" : "IPv4"}: ${ip}\n`
          }
        }

        pc.close()

        if (info === "") {
          info = "未检测到本地网络接口"
        }

        setNetworkInfo(info)
      } catch (error) {
        setNetworkInfo(`无法获取本地网络信息: ${(error as Error).message}`)
      }
    }

    getLocalNetworkInfo()
  }, [])

  return <>{networkInfo}</>
}
