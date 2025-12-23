import Link from "next/link"
import { siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  // 动态生成版权信息，使用当前年份和配置中的网站名称
  const copyright = `© ${new Date().getFullYear()} ${siteConfig.name}. 保留所有权利。`

  return (
    <footer className="border-t">
      <div className="container mx-auto py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">{copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:underline">
              {siteConfig.icp}
            </Link>
            {/* <Link href={`https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=${siteConfig.mps_id}`} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:underline">
              {siteConfig.mps}
            </Link> */}
            {siteConfig.footer.links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-muted-foreground hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
