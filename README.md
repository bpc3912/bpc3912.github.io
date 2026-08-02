# bpc 的想法 — bpc3912.github.io

个人博客：记录投资、阅读与生活中的想法与收获。纯静态站点，托管于 GitHub Pages（`.nojekyll` 原样托管，无构建步骤）。

## 目录结构

```text
site/
├── index.html                 # 首页
├── about.html                 # 关于
├── investing.html             # 投资栏目页
├── reading.html               # 阅读栏目页
├── life.html                  # 生活栏目页
├── 404.html                   # 自定义 404
├── posts/
│   ├── investing/             # 投资文章
│   ├── reading/               # 阅读文章
│   └── life/                  # 生活文章
├── assets/
│   ├── css/style.css
│   ├── js/main.js             # 从 posts.json 渲染文章列表
│   └── data/posts.json        # 文章清单（单一数据源）
├── feed.xml                   # RSS
├── sitemap.xml
├── robots.txt
└── .nojekyll
```

## 如何写一篇新文章

1. 复制对应栏目下的示例文章，命名为 `posts/<栏目>/<日期>-<slug>.html`；
2. 修改标题、日期、正文，删掉「示例」标记；
3. 在 `assets/data/posts.json` 的 `posts` 数组里追加一条记录（`title` / `date` / `category` / `url` / `excerpt` / `example`）；
4. 本地预览确认后提交推送。

## 本地预览

```powershell
cd site
python -m http.server 8000
```

然后打开 http://localhost:8000 。

## 部署

推送到 `main` 分支即可，GitHub Pages 自动发布：

```powershell
git add .
git commit -m "..."
git push origin main
```

注意：本机直连 GitHub 的 git 操作需强制 HTTP/1.1（`git -c http.version=HTTP/1.1 ...`）。
