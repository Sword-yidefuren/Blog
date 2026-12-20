# Sword的桃源

Sword 的个人博客源码，记录学习笔记、踩坑复盘、AI 工具折腾和生活日常。

- **线上地址**：https://blog-5yo.pages.dev
- **RSS 订阅**：https://blog-5yo.pages.dev/rss.xml

## 主要特性

- **双主题配色**：默认跟随系统偏好并支持手动切换——深色为「星云紫 + 亮青」，浅色为「晨雾星云 + 柔雾薰衣草紫」；代码块（Expressive Code）随深浅色同步切换。
- **按时间切换的线条小人**：首页 `Sword` 形象按北京时间在公历/农历节日、节气与四季间自动切换，也支持 URL 参数 `?mascot=<key>` 预览。
- **阅读体验细节**：
  - 宽屏左侧刻度目录 + 窄屏折叠目录，正文标题旁带阻尼弹簧驱动的阅读指示球
  - 本地阅读续读提示、图片灯箱、一键复制分享、无障碍跳转与打印排版样式
  - 回顶按钮滚至文末切换为循环彩蛋图，窄屏与竖屏平板自动轻透缩巧
- **轻量动态数据**：
  - 通过 Cloudflare Pages Functions + D1 实现文章浏览数与点赞统计（`/api/view`、`/api/like`、`/api/stats`）
  - 作品页在构建期拉取 GitHub 仓库元数据（带离线兜底），近况数据由 `src/data/status.ts` 统一维护
- **SEO 与可发现性**：自动生成 Sitemap、RSS、Open Graph / Twitter Card 分享元数据、JSON-LD 文章结构化数据与全站预取（`prefetchAll`）。

## 技术栈

- **框架**：Astro 7（Markdown / MDX、Content Collections、静态生成）
- **代码高亮**：`astro-expressive-code` + 行号插件
- **托管与接口**：Cloudflare Pages + Pages Functions + Cloudflare D1

## 目录结构

```text
my-blog/
├── functions/                  # Cloudflare Pages Functions 接口与 D1 建表脚本
│   ├── api/                    # view / like / stats 接口
│   ├── _lib/                   # 公共工具与自动生成的文章 slug 白名单
│   └── schema.sql              # D1 counters 表结构
├── public/                     # 静态资源（favicon、文章配图、Sword 形象、UI 动图）
├── scripts/
│   └── gen-post-slugs.mjs      # 构建前自动同步文章 slug 白名单
├── src/
│   ├── components/             # 页头、页脚、BaseHead、文章列表等组件
│   ├── content/blog/           # 博客文章（Markdown）
│   ├── data/                   # 统一近况（status）、作品清单（projects）、小人切换规则（sword-mascot）
│   ├── layouts/                # 文章页布局（BlogPost）
│   ├── pages/                  # 首页、标签、文章、作品、现在、关于、统计、RSS、JSON 接口、404
│   ├── scripts/                # 前端交互音效等脚本
│   ├── styles/                 # 全局样式与深浅色设计变量（global.css）
│   └── utils/                  # 阅读时长估算等工具函数
├── astro.config.mjs
└── package.json
```

## 本地开发与部署

> 建议使用 Node `>=22.12.0`（推荐 Node 22 LTS）。

```bash
# 安装依赖
npm install

# 启动本地开发服务器（默认 http://localhost:4321）
npm run dev

# 同步文章 slug 白名单并构建生产产物到 ./dist
npm run build

# 预览本地构建结果
npm run preview
```

### Cloudflare Pages + D1

1. 将仓库接入 Cloudflare Pages，构建命令设为 `npm run build`，输出目录设为 `dist`。
2. 如需启用浏览与点赞统计，在 Cloudflare D1 创建数据库并执行 `functions/schema.sql`，并在 Pages 项目中绑定对应 D1 变量；统计后台页见 `/stats/`。

## 致谢

初始版式基于 [Astro Blog Template](https://astro.build) 与 [Bear Blog](https://github.com/HermanMartinus/bearblog/) 改造。
