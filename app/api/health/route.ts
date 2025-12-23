import { NextResponse } from "next/server"

export async function GET() {
  // 可以在这里添加更多的健康检查逻辑
  // 例如检查数据库连接、外部服务等

  const healthcheck = {
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
    version: process.env.npm_package_version || "1.0.0",
  }

  return NextResponse.json(healthcheck)
}
