"use client"

import Link from "next/link"
import Image from "next/image"
import { ModeToggle } from "@/components/mode-toggle"
import { siteConfig } from "@/lib/site-config"
import { useTheme } from "next-themes"

export function SiteHeader() {
  const { theme } = useTheme()
  const logoSrc = theme === "dark" ? siteConfig.logo.dark : siteConfig.logo.default

  return (
    <header className="border-b">
      <div className="container mx-auto py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10 overflow-hidden">
              <Image
                src={logoSrc || "/placeholder.svg"}
                alt={siteConfig.name}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="text-2xl font-bold">{siteConfig.name}</span>
          </Link>
          <div className="flex items-center gap-4">
            {siteConfig.navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium hover:underline">
                {link.label}
              </Link>
            ))}
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
