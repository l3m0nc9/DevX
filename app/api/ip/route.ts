import { NextRequest, NextResponse } from "next/server"
import { getClientIP } from "./utils"

export async function GET(request: NextRequest) {
  try {
    const clientIP = getClientIP(request)
    const { searchParams } = new URL(request.url)
    
    if (!clientIP) {
      return NextResponse.json(
        {
          ip: null,
        },
      )
    }

    const response = {
      ip: clientIP,
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { 
        ip: null
      },
    )
  }
}