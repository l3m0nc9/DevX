# DevX

<div align="center">
  <img src="public/logo.svg" alt="DevXTools Logo" width="200" height="200" />
</div>

DevX 是一个专注于提升开发者体验的工具集合，提供多种常用的开发工具，帮助开发者提高工作效率。

[![GitHub license](https://img.shields.io/github/license/l3m0nc9/DevX)](https://github.com/l3m0nc9/DevX/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/l3m0nc9/DevX)](https://github.com/l3m0nc9/DevX/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/l3m0nc9/DevX)](https://github.com/l3m0nc9/DevX/issues)
[![GitHub forks](https://img.shields.io/github/forks/l3m0nc9/DevX)](https://github.com/l3m0nc9/DevX/forks)

## 📚 目录

- [功能特点](#-功能特点)
- [在线演示](#-在线演示)
- [技术栈](#-技术栈)
- [安装与部署](#-安装与部署)
- [开发指南](#-开发指南)
- [项目结构](#-项目结构)
- [贡献指南](#-贡献指南)
- [许可证](#-许可证)

## ✨ 功能特点

DevX 提供以下工具和功能：

### 常用工具
- **时间戳转换器**：Unix 时间戳与日期时间的互相转换
- **JSON 格式化工具**：格式化、压缩和验证 JSON 数据
- **IP 地址查询**：获取本机 IPv4、IPv6 地址信息

### 编码转换
- **Base64 编解码**：文本与 Base64 编码的互相转换
- **URL 编解码**：URL 编码与解码转换
- **MD5/SHA 加密**：计算文本的 MD5、SHA1、SHA256 和 SHA512 哈希值

### 文本处理
- **正则表达式测试**：在线测试和调试正则表达式
- **文本对比工具**：比较两段文本的差异
- **代码格式化**：HTML、CSS、JavaScript 等代码格式化和压缩

### 特性
- 🌓 支持亮色/暗色主题切换
- 📱 响应式设计，适配各种设备
- 🔍 工具搜索功能
- 📋 一键复制结果
- 🔒 纯客户端处理，数据不会上传到服务器

## 🔗 在线演示

访问 [https://devx.org.cn](https://devx.org.cn) 体验在线版本。

## 🛠 技术栈

- **前端框架**：[Next.js](https://nextjs.org/) 16
- **UI 组件**：[shadcn/ui](https://ui.shadcn.com/)
- **样式**：[Tailwind CSS](https://tailwindcss.com/)
- **图标**：[Lucide React](https://lucide.dev/)
- **主题**：[next-themes](https://github.com/pacocoursey/next-themes)
- **部署**：Docker, Nginx
- **CI/CD**：GitHub Actions

## 📦 安装与部署

### 本地开发环境

环境要求：Node.js >= 22（建议搭配 npm 10+）

1. 克隆仓库
```bash
git clone https://github.com/l3m0nc9/DevX.git
cd DevX
```

2. 安装依赖（项目使用 npm）
```bash
npm install
```

3. 启动开发服务器
```bash
npm run dev
```

4. 打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 生产环境部署

#### 使用 Docker（推荐）

1. 克隆仓库
```bash
git clone https://github.com/l3m0nc9/DevX.git
cd DevX
```

2. 配置环境变量
```bash
cp .env.example .env
# 编辑 .env 设置所需变量
```

3. 启动服务
```bash
docker-compose up -d --build
```

#### 手动部署

1. 克隆仓库
```bash
git clone https://github.com/l3m0nc9/DevX.git
cd DevX
```

2. 安装依赖
```bash
npm install
```

3. 构建应用
```bash
npm run build
```

4. 启动应用
```bash
npm run start
```

5. 如需反向代理，请自行配置 Nginx/Traefik 等（仓库未提供示例配置）

## 💻 开发指南

### 添加新工具

1. 在 `lib/tools-data.ts` 中添加工具信息
```typescript
{
  title: "新工具名称",
  description: "新工具描述",
  icon: "icon-name", // 从 lucide-react 中选择图标
  href: "/tools/new-tool",
  color: "bg-emerald-500",
  category: "common", // 可选: common, encoding, text
}
```

2. 在 `app/tools/new-tool/` 目录下创建 `page.tsx`
```typescript
"use client"

import { useState } from "react"
import { ToolPageLayout } from "@/components/tool-page-layout"

export default function NewTool() {
  // 工具实现逻辑

  return (
    <ToolPageLayout title="新工具名称" description="新工具描述">
      {/* 工具 UI 实现 */}
    </ToolPageLayout>
  )
}
```

### 代码规范

- 使用 ESLint 保持代码风格一致
- 运行 `npm lint` 检查代码问题
- 若需格式化，请在本地配置 Prettier 后执行对应命令（仓库未内置 format 脚本）

### 测试

- 当前未提供测试脚本；如需测试，请自行添加（推荐 Vitest/Jest 搭配 Testing Library）

## 📂 项目结构

```
DevX/
├── app/                    # Next.js 应用目录
│   ├── api/                # API 路由
│   ├── tools/              # 工具页面
│   ├── globals.css         # 全局样式
│   ├── layout.tsx          # 根布局组件
│   └── page.tsx            # 首页
├── components/             # 共享组件
│   ├── ui/                 # UI 组件 (shadcn/ui)
│   ├── tool-card.tsx       # 工具卡片组件
│   ├── tool-page-layout.tsx # 工具页面布局
│   └── ...
├── lib/                    # 工具函数和数据
│   ├── tools-data.ts       # 工具数据
│   ├── site-config.ts      # 站点配置
│   └── ...
├── public/                 # 静态资源
├── docker-compose.yml      # Docker Compose 配置
├── Dockerfile              # Docker 配置
└── ...
```

## 👥 贡献指南

我们欢迎并感谢任何形式的贡献！

### 贡献步骤

1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启一个 Pull Request

### 贡献类型

- 添加新工具
- 改进现有工具
- 修复 bug
- 改进文档
- 优化性能
- 提出新功能建议

## 📄 许可证

本项目采用 Apache License 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

如果你喜欢这个项目，请给它一个 ⭐️！

有问题或建议？[开一个 issue](https://github.com/l3m0nc9/DevX/issues/new) 或联系我们：l3m0nc9@gmail.com
