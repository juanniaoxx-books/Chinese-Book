# Weary Bird · 文史哲读书笔记

基于 [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) 的个人读书笔记站点，
由 GitHub Actions 自动构建并发布到 GitHub Pages。

- 在线站点：<https://juanniaoxx-books.github.io/Chinese-Book/>
- 内容目录：[docs/](docs/)
- 站点配置：[mkdocs.yml](mkdocs.yml)
- 依赖清单：[requirements.txt](requirements.txt)
- 部署工作流：[.github/workflows/deploy.yml](.github/workflows/deploy.yml)

## 目录结构

```text
.
├── docs/                       # 站点内容（MkDocs 的 docs_dir）
│   ├── 1-史记/ … 6-宋书/        # 二十四史（已建部分）
│   ├── 昭明文选/ 古文观止/ 宋词/ # 集部
│   ├── 三曹集/ 诸子百家/         # 别集、子部
│   ├── 马恩选集/ 列宁选集/ 毛选/ # 启明
│   ├── 国史大纲/ 中国历代政治得失/ 夜航船/ 聊斋志异/
│   ├── images/                  # 首页封面、开屏图
│   ├── overrides/               # 主题覆写（首页 home.html、页脚、404 等，不发布为页面）
│   ├── javascripts/             # 交互脚本与阅读数据（原文数据/、阅读记录/）
│   ├── stylesheets/             # 模块化样式，入口为 extra.css
│   ├── tag.md                   # 标签总览页
│   └── 备注.md                  # 凡例
├── scripts/                     # 内容生成辅助脚本（不参与站点构建）
├── .github/workflows/           # CI：构建 + 部署
├── mkdocs.yml                   # 站点与导航配置
├── requirements.txt             # Python 依赖（本地与 CI 共用）
└── .gitignore
```

## 本地预览

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

mkdocs serve            # 打开 http://127.0.0.1:8000/Chinese-Book/
mkdocs build --strict   # 仅构建并校验失效链接，输出到 site/
```

修改 `docs/` 下的 Markdown 或 `docs/stylesheets`、`docs/javascripts` 后，
`mkdocs serve` 会自动热重载。

> 站点是项目页（`/Chinese-Book/` 子路径），`mkdocs serve` 也会挂载在该子路径下。

## 发布流程

1. 提交并推送到 `main` 分支；
2. GitHub Actions 触发 **Build and Deploy** 工作流：
   - 按 `requirements.txt` 安装依赖（带 pip 缓存）；
   - `mkdocs build --strict` 构建到 `site/`（失效链接会直接让构建失败）；
   - 通过 `actions/upload-pages-artifact` 上传站点，再由
     `actions/deploy-pages` 发布到 GitHub Pages；
3. 部署完成后，在 Actions 运行记录或仓库右侧的 Pages 链接即可访问。

首次部署前需要做两件事（只需一次）：

1. **仓库设为 Public**。GitHub Pages 对私有仓库需要 GitHub Pro / Team / Enterprise；
   免费组织下的私有仓库无法启用 Pages。
2. **启用 Pages 并选择 Actions**：仓库 **Settings → Pages →
   Build and deployment → Source** 选择 **GitHub Actions**（不要选 Deploy from a branch）。

如果工作流在 `Configure Pages` 步骤报
`Get Pages site failed ... Not Found`，就是上面两步还没完成；完成后重新运行失败的
工作流即可。

补充说明：

- 提交 Pull Request 时只运行构建校验，不会发布。
- 也可以手动触发：仓库 **Actions → Build and Deploy → Run workflow**。
- 站点地址是项目页 `https://juanniaoxx-books.github.io/Chinese-Book/`；
  如以后要绑定自定义域名，在 Pages 设置中配置，并同步修改 `site_url`。
- 旧的 `gh-pages` 分支是历史部署方式的遗留产物，当前工作流不再使用，
  可以按需删除；本地也不再需要执行 `mkdocs gh-deploy`。

## 内容约定

- 每部书建一个目录，目录下的 `0-xxx.md` 作为该书的说明/索引页；
- 页面顶部用 YAML front matter 声明标题、标签等，例如：

  ```yaml
  ---
  tags: [昭明文选]
  title: 西都赋
  hide:
    - toc
    - navigation
  ---
  ```

- 新增书目或章节后，如需出现在侧边栏，要在 `mkdocs.yml` 的 `nav` 中登记；
  未登记的页面仍可构建和访问（`validation.nav.omitted_files: ignore`）。
- 新增 MkDocs 插件时，同时更新 `requirements.txt`（依赖）与 `mkdocs.yml`（plugins）。
- CI 使用 `mkdocs build --strict`：新增或修改链接时请确保目标存在，死链会让构建失败。
- 首页 `docs/overrides/home.html` 的 `booksData` 中，尚未建页的书目用
  `link: "", soon: true` 显示“整理中”；页面建好后补上 `link` 并删掉 `soon` 即可。
- `scripts/generate-zhaoming-wenxuan.sh` 用于按编号批量生成《昭明文选》章节骨架，
  会覆盖同名文件，运行前请确认。

## 阅读计划

- [ ] 史记（主要读本纪、世家、列传）
- [ ] 马恩选集
- [ ] 毛选
- [ ] 昭明文选（汉赋先跳过）
