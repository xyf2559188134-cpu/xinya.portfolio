# 馨雅 · 独立网页版作品集

这是一个从原 Canva 作品集（`xinya.my.canvasite.cn`）完整还原并升级的**独立静态网页作品集**。所有图片和视频素材均已保存到本地，不依赖任何构建工具，以后随时可以自己直接修改内容或让我帮你改。

## 目录结构

```text
xinya-portfolio/
├── index.html          # 网页入口（直接双击即可打开）
├── portfolio-data.js   # 【最常用】所有文字、经历、奖项、链接和素材路径都在这里
├── styles.css          # 视觉配色、排版、手机/平板/电脑适配样式
├── app.js              # 页面渲染与视频/筛选/灯箱/复制联系方式等交互逻辑
├── assets/
│   ├── images/         # 全部 17 张高清图片素材
│   └── videos/         # 全部 6 段出镜与探馆视频（MP4）
└── README.md           # 本说明文档
```

## 1. 本地预览

直接**双击打开 `index.html`**（推荐用 Chrome / Edge / Safari 浏览器）即可离线浏览全部图文和视频。

## 2. 如何修改文字、新增作品（如 36氪/硬氪 文章）

只需要用记事本、VS Code 或任意文本编辑器打开 **`portfolio-data.js`**：

- 里面每个板块都有中文注释（如 `个人情况`、`获奖经历`、`01 深圳大学报`、`06 播客` 等）。
- 修改引号 `""` 里的文字或网址，保存后刷新浏览器即可看到变化。
- 想新增一条经历、奖项或稿件，直接复制相邻的 `{ ... },` 粘贴到下面并修改内容即可。
- 想替换图片或视频，把新文件放进 `assets/images/` 或 `assets/videos/`，然后把 `portfolio-data.js` 里对应文件名改过来。
- 不想展示底部联系方式中的某一项（比如电话/微信），直接把它改为空字符串 `""`，页面会自动隐藏该项。

## 3. 免费发布成公开网址（可选）

如果以后需要像原来 Canva 一样发一个公开网址给 HR 或老师，可以把整个 `xinya-portfolio` 文件夹托管到任意免费静态平台：

- **Cloudflare Pages**（国内访问速度较稳定）：登录 Cloudflare → `Workers & Pages` → `Create` → `Upload assets`，直接拖入 `xinya-portfolio` 文件夹即可生成网址。
- **Vercel / Netlify**：登录后直接拖入或关联 GitHub 仓库一键部署（注：仓库需注意视频总体积约 42 MB，在 GitHub / Cloudflare Pages 单文件 25 MB 限制内均完全合规）。
- **GitHub Pages**：将本文件夹内容推送到 GitHub 公开仓库，在 `Settings → Pages` 选择 `main` 分支根目录即可上线。
