"use client"

import { useEffect } from "react"
import { onCLS, onFID, onLCP, onFCP, onTTFB } from "web-vitals"

type SendMetricFn = (metric: {
  id: string
  name: string
  value: number
  delta?: number
}) => void

export function WebVitals() {
  useEffect(() => {
    const sendMetric: SendMetricFn = (metric) => {
      // 在开发环境中打印指标
      if (process.env.NODE_ENV === "development") {
        console.log(metric)
      }

      // 在生产环境中发送到分析服务
      if (process.env.NODE_ENV === "production") {
        const body = JSON.stringify(metric)
        // 可以发送到自己的分析服务
        // fetch('/api/vitals', { body, method: 'POST', keepalive: true })

        // 或者发送到 Google Analytics
        if (window.gtag) {
          window.gtag("event", "web-vitals", {
            event_category: "Web Vitals",
            event_label: metric.id,
            value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
            non_interaction: true,
          })
        }
      }
    }

    // 监控所有 Web Vitals 指标
    onCLS(sendMetric)
    onFID(sendMetric)
    onLCP(sendMetric)
    onFCP(sendMetric)
    onTTFB(sendMetric)
  }, [])

  return null
}
