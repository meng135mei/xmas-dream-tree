# 游乐园雪夜 · 梦幻圣诞树

> 用 Three.js 手工搭建的单文件 3D 圣诞树场景：深绿云杉巨树、金色魔法光带、金色正五角星、青绿极光、午夜星空与游乐园巨型摩天轮。

![预览封面](docs/assets/og-cover.jpg)

## 在线体验（GitHub Pages · HTTPS）

| 页面 | 地址 |
| --- | --- |
| 项目首页（四个版本导航） | https://meng135mei.github.io/xmas-dream-tree/ |
| **手机适配版（推荐）** | https://meng135mei.github.io/xmas-dream-tree/mobile.html |
| 桌面版 | https://meng135mei.github.io/xmas-dream-tree/desktop.html |
| 木屋雪夜版（早期） | https://meng135mei.github.io/xmas-dream-tree/cabin.html |
| 低多边形初版 | https://meng135mei.github.io/xmas-dream-tree/classic.html |

手机扫码或直接点开链接即可；首次打开需联网（Three.js 由 jsDelivr 加载，约 2 MB）。

## 版本一览

| 版本 | 发布文件 | 源文件（根目录） | 特点 |
| --- | --- | --- | --- |
| 手机适配版 | `docs/mobile.html` | `photoreal-market-xmas-mobile.html` | 底部抽屉面板、安全区、单指旋转 / 双指缩放 / 轻点晃雪、横竖屏自动重排、低端机降档 |
| 桌面版 | `docs/desktop.html` | `photoreal-market-xmas.html` | 1440×900 构图：深绿云杉、单条金色魔法光带、正五角星、520 颗彩球、极光、唯一一座巨型摩天轮、过山车、大顶帐篷、旋转木马、5 栋差异化建筑 |
| 木屋雪夜版 | `docs/cabin.html` | `photoreal-xmas.html` | 写实向：树后木质舞台可一键搬到左侧院、原木小屋、旋转木马、集市摊位、HDRI 金属反射 |
| 低多边形初版 | `docs/classic.html` | `index.html` | 低多边形卡通：7 层锥体树、螺旋灯珠、礼物盒、三套主题、逐个点亮 |

四个版本都是**单个 HTML 文件**，内联全部 CSS / JS，无构建步骤、无 npm 依赖。

## 目录结构

```
.
├── index.html                          # 初版：低多边形圣诞树
├── photoreal-xmas.html                 # 木屋雪夜版
├── photoreal-market-xmas.html          # 桌面版
├── photoreal-market-xmas-mobile.html   # 手机适配版
├── sync-pages.mjs                      # 把 4 个场景同步到 docs/ 并检查相对路径
├── docs/                               # ★ GitHub Pages 发布目录（main 分支 /docs）
│   ├── index.html                      # 项目导航首页（手工维护）
│   ├── mobile.html / desktop.html / cabin.html / classic.html
│   ├── 404.html · .nojekyll
│   └── assets/                         # 首页截图、手机预览图、社交分享封面
├── prompts/                            # 设计描述、改动清单、手机使用说明
└── .gitignore                          # 排除 .workbuddy/、generated-images/、*.miora 等
```

> `docs/` 下四个场景页由根目录源文件同步而来（`node sync-pages.mjs`），**不要直接修改**，否则下次同步会被覆盖；`docs/index.html`、`docs/404.html`、`docs/assets/` 是手工维护的，可直接改。
>
> `generated-images/`（生图草稿与原始大图，约 34 MB）和 `.workbuddy/`（WorkBuddy 内部工作目录）已在 `.gitignore` 中排除，不随仓库发布；首页展示用的压缩图放在 `docs/assets/`。如需把概念图也纳入版本库，删除 `.gitignore` 中对应两行即可。

## 部署到 GitHub Pages

仓库已经配置完成：

- **仓库**：`meng135mei/xmas-dream-tree`（Public）
- **Pages 来源**：`main` 分支的 `/docs` 目录（Deploy from a branch）
- **HTTPS**：已开启 Enforce HTTPS，证书由 GitHub 自动签发与续期，HTTP 自动跳转 HTTPS
- **访问地址**：https://meng135mei.github.io/xmas-dream-tree/

### 在新仓库 / 新账号复现

1. 新建一个 **Public** 仓库（免费账号的 GitHub Pages 需要公开仓库）。
2. 在项目目录初始化并推送 `main` 分支（确保包含 `docs/`）：

   ```bash
   git init -b main
   git add .
   git commit -m "Deploy Xmas dream tree scene to GitHub Pages"
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages → Build and deployment**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/docs**，点击 **Save**
4. 等待约 30–90 秒，页面顶部出现 `Your site is live at https://<user>.github.io/<repo>/`。
5. 在 Pages 页面勾选 **Enforce HTTPS**（通常设置后自动可用）。
6. 如果换了仓库名或账号：只需更新 `docs/index.html` 中的 `og:url`、`og:image`、`twitter:image` 和卡片/页脚里的 GitHub 链接；站内链接全部是相对路径，**不需要改**。

### 更新内容

```bash
# 1. 修改根目录的源文件（例如 photoreal-market-xmas-mobile.html）
# 2. 同步到 docs/（会顺带检查是否误用了 / 开头的本地路径）
node sync-pages.mjs
# 3. 提交并推送，约 1 分钟后自动重建
git add -A && git commit -m "update scene" && git push
```

### 本地预览

- 直接双击任意场景 HTML（需联网加载 jsDelivr 上的 Three.js）。
- 或起本地服务：`python -m http.server 8080`，访问 `http://localhost:8080/photoreal-market-xmas-mobile.html`。
- 想验证 Pages 子路径效果：把 `docs/` 目录挂到 `/xmas-dream-tree/` 下访问（所有链接与图片均为相对路径，`docs/404.html` 会动态推导 `/<repo>/` 根路径）。

## 上线记录（2026-12-26 已验证）

- `git push` 成功：`main` 分支 27 个文件、约 3.5 MB；Pages 来源 `main /docs`，状态 `built`，`Enforce HTTPS` 已开启。
- 线上检查：
  - `http://meng135mei.github.io/xmas-dream-tree/` → `301` 跳转到 `https://`；HTTPS 首页 `200`（`server: GitHub.com`）。
  - `mobile.html / desktop.html / cabin.html / classic.html` 与 7 张 `assets/*.jpg` 全部 `200`，且内容与本地 `docs/` 字节一致。
  - 不存在的路径返回 `404` 并展示自定义 `404.html`（"这片雪地没有页面"）。
- 浏览器实测（无头 Edge + 手机模拟 390×844，直接访问线上地址）：
  - `mobile.html` 约 2 秒就绪，`isSecureContext = true`，手机预算生效（DPR 1.5、FOV 58°、可见点光 7、203 draw calls），底部抽屉 370×210、按钮高度 52/48/48。
  - 所有外部请求 `200`：Three.js 0.170 各模块（jsDelivr）、`satara_night_1k.hdr`（Poly Haven）、站内页面与图片；控制台 0 异常、0 失败请求。
  - `desktop.html` 就绪，FOV 48°、单座摩天轮（r=8.8、14 吊舱）、349 draw calls / 304,072 三角面。
  - 首页 4 张版本卡片图片全部加载、无横向溢出，主按钮指向 `./mobile.html`。

## 站点技术说明

- **纯静态**：没有服务器、数据库、构建命令或 `node_modules`；每次 `git push` 由 GitHub Pages 直接发布 `docs/`。
- **外部资源只有两处**，且全部是 HTTPS：
  - Three.js 0.170，通过 importmap 从 `cdn.jsdelivr.net` 加载（约 2 MB）；
  - 1 张 HDRI（Poly Haven `satara_night_1k.hdr`，1.87 MB），异步加载、仅用于金属/玻璃反射；失败、省流模式或 `?nohdri=1` 时自动回退，不影响夜景氛围。
  - 其余贴图、几何、音乐与环境音全部由代码生成，无外部图片 / 字体 / 模型 / 音频文件，因此不存在混合内容（http）风险。
- **子路径适配**：`docs/index.html` 全部使用相对路径（`./mobile.html`、`assets/xxx.jpg`）；四个场景页不引用任何本地资源；`sync-pages.mjs` 会扫描并拦截以 `/` 开头的本地引用。
- **`.nojekyll`**：跳过 Jekyll 处理，原样发布静态文件。
- **交互**：拖动 / 单指旋转、滚轮 / 双指缩放、轻点树身晃落积雪，底部按钮控制树灯、音乐与环境音、自动旋转。
- **调试参数**（加在场景地址后）：`?lite=1` 低配模式、`?nohdri=1` 跳过 HDRI、`?mute=1` 静音、`?still=1` 冻结动效、`?aurora=0` 关闭极光、`?grade=0` 关闭色调后期。
- **兼容性**：需支持 WebGL2 的现代浏览器（iOS / iPadOS Safari 15+、Android Chrome 90+、桌面 Chrome / Edge / Firefox）；音频受自动播放策略限制，首次触摸或点击后才会发声；iPhone 静音拨片会静音。详见 [prompts/mobile-usage-guide.md](prompts/mobile-usage-guide.md)。

## 验证方式

```bash
# 1. 首页与子页面返回 200
curl -sI https://meng135mei.github.io/xmas-dream-tree/ | head -n 1
curl -sI https://meng135mei.github.io/xmas-dream-tree/mobile.html | head -n 1

# 2. HTTP 自动跳转到 HTTPS
curl -sI http://meng135mei.github.io/xmas-dream-tree/ | grep -iE '^HTTP|^location'

# 3. 证书有效
curl -sIv https://meng135mei.github.io/xmas-dream-tree/ 2>&1 | grep -E 'subject:|issuer:|SSL certificate verify'
```

- 浏览器打开首页 → 点击「打开手机版」→ 加载层淡出并出现圣诞树 → 拖动旋转、轻点树身、底部三个按钮生效。
- 手机打开同一地址：竖屏为底部抽屉面板，横屏为右侧窄栏；旋转手机无需刷新。
- 仓库 **Actions / Settings → Pages** 可查看最近一次部署状态与时间；一般 1 分钟内完成。

## 第三方资源与许可

- [Three.js](https://threejs.org/) 0.170 — MIT License
- HDRI: [Poly Haven](https://polyhaven.com/a/satara_night) `satara_night_1k.hdr` — CC0
- 场景几何、程序化贴图、界面与音频（八音盒 + 集市/游乐园环境音）均由本项目代码生成
