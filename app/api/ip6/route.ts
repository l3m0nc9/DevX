import { NextRequest, NextResponse } from "next/server"
// import { getClientIP, isIPv6, parseIP } from "../ip/utils"
import { getClientIP, isIPv6 } from "../ip/utils"

export async function GET(request: NextRequest) {
  try {
    const clientIP = getClientIP(request)
    const { searchParams } = new URL(request.url)
    const language = searchParams.get('lang') as 'cn' | 'en' | null

    if (!clientIP) {
      return NextResponse.json(
        { 
          ip: null
        },
      )
    }

    if (!isIPv6(clientIP)) {
        return NextResponse.json(
        { 
            ip: null
        },
        )
    }

    // 获取IP地理位置信息
    // const locationInfo = await parseIP(clientIP, language || undefined)

    const response = {
      ip: clientIP,
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { 
        ip: null,
      },
    )
  }
}