# First Commit · 林战记的个人站点

> Curiosity is the first commit.

一个纯 HTML / CSS / JavaScript 的单页个人资料网站：米白纸感底色、钴蓝强调色、荧光绿与珊瑚色点缀，用代码编辑器、便利贴、打孔纸和编辑式长文排版，呈现一位**持续学习、重视手艺的 freelance software engineer**。

## 已发布 · 公开 HTTPS 地址

**<https://linzhanji02-commits.github.io/>**

已通过 GitHub Pages 正式发布，桌面与手机均可直接访问。托管源码位于 [linzhanji02-commits/linzhanji02-commits.github.io](https://github.com/linzhanji02-commits/linzhanji02-commits.github.io)。报名表的「个人网站」一栏可以直接填写上面的 HTTPS 地址。

![桌面端首页预览](previews/desktop.png)

![手机端首页预览](previews/mobile.png)

## 这次按报名界面调整了什么

页面里的个人资料只采用报名界面上清晰可见的信息，不猜测其他履历：

| 项目 | 当前内容 | 展示位置 |
| --- | --- | --- |
| 姓名 | 林战记 | 首页问候、代码卡片、页面标题 |
| 职称 | Software Engineer | 首页 Role、代码卡片、页面标题 |
| 公司 / 工作方式 | Freelance | 首页 Company、代码卡片、自我介绍 |
| 公开邮箱 | linzhanji02@gmail.com | 联系按钮，已是可用的 `mailto:` 链接 |

同时做了以下设计调整：

- **换掉「刚起步」的叙事**：主标题改为 *Curiosity is the first commit.*，呼应 First Commit 品牌，也更符合软件工程师的身份。
- **首页重排信息**：原来的「当前状态 / 所在城市」换成报名信息里确定的 **Role / Company**；没有虚构城市或所在地。
- **代码卡片同步更新**：现在是一份关于 `Software Engineer`、`freelance`、`curiosity` 和 `craft` 的小诗；贴合真实身份，不再写 `day one`。
- **About 与工作原则更成熟**：Craft begins with a question. / Stay curious / Build in the open / Finish small things，强调手艺与持续学习，而不是初学者口吻。
- **作品架保持诚实**：没有收到任何可公开的项目、履历或链接，所以没有编造案例。标题改成 *This shelf is taking shape.*，说明这里会留给以后真正可以公开的作品。
- **联系区已启用**：按钮显示并指向报名邮箱；左下角草稿提示已消失，占位高亮已全部清除。
- **没有公开的信息**：手机号、毕业年份、直播场次选择、LinkedIn 资料都没有写入网站，也没有用它们推断年龄、毕业学校或所在地。

> 当前版本已包含公开邮箱。由于页面是纯静态的，邮箱也会以明文出现在源码中；如果以后不希望被公开或采集，把 `profile.js` 的 `email` 改为空字符串即可，页面会自动恢复草稿提示并禁用联系按钮。

## 网站里有什么

- **Hero 首页**：宣言式大标题、读取实时资料的代码卡片、Role 与 Company。
- **About**：对软件手艺的态度、个人简介、引言卡，以及三张工作原则便签。
- **Exploring**：三个仍在好奇和探索的问题，包括 AI coding agents 如何实际工作、想法如何变成可靠软件、如何通过构建来学习。
- **Build shelf**：作品架。没有真实作品时保留「有内容再放上来」的诚实留白；在 `profile.js` 添加真实项目后自动切换成项目卡片。
- **Contact + Footer**：Gmail 按钮为真实 `mailto:` 链接，点击会在本机邮件客户端新建邮件。
- **响应式**：桌面、平板、手机布局；手机端有带展开 / 收起动画的导航菜单。
- **可访问性与动效**：键盘焦点样式、跳过导航直达正文链接、语义化标题层级、`prefers-reduced-motion` 支持、滚动渐显与首页错落入场。
- **零依赖**：系统字体、无外部字体、无图片、无第三方脚本、无追踪器，断网双击 `index.html` 也能完整打开。

> 预览图是最终页面的真实截图，不是设计稿。截图使用本地无头 Chrome 渲染；页面本身不依赖 Chrome 或任何浏览器插件。

## 立即查看

1. 双击文件夹里的 `index.html`，或把它拖进浏览器，即可打开。
2. 想快速看手机效果，可直接打开 `previews/mobile.png`。
3. 文件夹外的 `first-commit-portfolio.zip` 是可分享的完整打包版本。

不需要构建，不需要 `npm install`，没有后台服务。

## 以后怎么更新资料

用任意文本编辑器（如 VS Code、记事本）打开 `profile.js`。个人内容都集中在 `window.PROFILE`；改完保存、刷新页面即可。当前资料已填好，只有资料变化时才需要改。

```js
window.PROFILE = {
  name: "林战记",
  role: "Software Engineer",
  company: "Freelance",
  email: "linzhanji02@gmail.com",

  about: "一段真实、简短的自我介绍。",
  quote: "一句你想放在页面上的话。",

  learning: [
    { number: "01", title: "你在探索的问题", note: "为什么好奇、具体在研究什么。" },
    { number: "02", title: "第二个问题", note: "补充说明。" },
    { number: "03", title: "第三个问题", note: "补充说明。" },
  ],

  principles: [
    { number: "01", title: "第一条原则", body: "简短说明。" },
    { number: "02", title: "第二条原则", body: "简短说明。" },
    { number: "03", title: "第三条原则", body: "简短说明。" },
  ],

  projects: [],
};
```

### 字段说明

| 字段 | 作用 | 说明 |
| --- | --- | --- |
| `name` | 首页问候、代码卡片、标题栏 | 当前为 `林战记` |
| `role` | 首页 Role、代码卡片、标题栏 | 当前为 `Software Engineer`；标题栏会组合成「林战记 — Software Engineer」 |
| `company` | 首页 Company | 当前为 `Freelance`，如实描述工作方式 |
| `email` | 联系按钮 | **只填愿意公开的邮箱**。合法且非示例域名时会启用 `mailto:`；清空会恢复草稿提示 |
| `about` | About 区的主段落 | 写真实的关注点与当前在做的事，不堆砌未提供的成就 |
| `quote` | About 区的引言卡 | 一句符合自己语气的话 |
| `learning` | Exploring 列表 | 建议保持 3 条；每条 `number`、`title`、`note` |
| `principles` | 三张便签卡 | 建议保持 3 条；每条 `number`、`title`、`body` |
| `projects` | Build shelf | 没有真实作品就保持 `[]`；有作品后再按下面格式添加 |

### 添加真实作品

有可以公开的项目后，在 `profile.js` 的 `projects` 里添加对象：

```js
projects: [
  {
    title: "项目名称",
    description: "它解决什么问题、你做了什么、从中学到了什么。",
    tags: ["JavaScript", "CSS"],
    link: "https://github.com/你的用户名/你的仓库",
  },
],
```

- `link` 只接受 `http://` 或 `https://` 开头；没有链接时会渲染成不带按钮的项目卡。
- 所有内容使用 `textContent` 写入页面，不把个人资料当 HTML 执行。
- 第一张项目卡会自动替换 `Saving space for 01` 的空状态；加多个项目会继续排成卡片。

### 草稿提示如何工作

`Draft preview` 浮条和橙色高亮用于防止半成品被误分享。只要任一 `data-profile` 字段留空、仍是 `[方括号占位]`，或邮箱为空、格式无效、属于 `example.com` / `example.org` / `example.net`，页面就会保留草稿提示；无效邮箱还会把按钮设回不可点击。当前四项资料和邮箱都有效，所以草稿提示隐藏、Gmail 按钮可用。

## 上线发布

当前版本已经发布在上述 GitHub Pages 地址。以后修改 `profile.js` 并提交到仓库的 `main` 分支，Pages 会自动更新。也可以使用其他托管方式：

整个文件夹都是静态站点，任选一种方式：

1. **GitHub Pages**：新建仓库，上传 `index.html`、`styles.css`、`main.js`、`profile.js`（也可一起上传 `previews/` 和本说明），在仓库 Settings → Pages 选择分支根目录发布。
2. **Netlify Drop / Cloudflare Pages / Vercel**：把文件夹拖进部署面板，或连接 Git 仓库；不需要构建命令，输出目录就是当前文件夹。
3. **自己的服务器**：把四个核心文件放进任意静态托管目录即可。

发布前再次确认：当前版本会公开 `linzhanji02@gmail.com`；`previews/` 只是文档资产，不影响运行，不上传也可以。

## 文件结构

```text
first-commit-portfolio/
├── index.html          # 页面语义结构、最终个性化静态回退内容
├── styles.css          # 全部布局、主题、动效与响应式规则
├── main.js             # 读取资料、渲染列表/项目、联系按钮、菜单、滚动动效
├── profile.js          # 林战记的已填写资料（以后只改这里）
├── README.md
└── previews/
    ├── desktop.png     # 1440 × 1000 最终桌面首页真实截图
    └── mobile.png      # 390 × 844 最终手机首页真实截图
```

## 已验证

在本地无头 Chrome 中对最终个性化版本检查通过：

- 1440 / 1280 / 1024 / 820 / 768 / 600 / 480 / 390 / 360 / 320 十个代表宽度：无页面级横向溢出、无文字截断或关键区域越界，贴纸不再盖住代码卡片右上角的 `learning` 状态。
- 另以 15px 为步长扫查 320–1595 共 86 个宽度：无新增溢出、文字裁切或贴纸遮挡。
- 正常入场与滚动渐显、粘性导航状态、手机菜单打开 / Esc 关闭 / 点击链接关闭 / 键盘焦点都通过。
- 最终版本：页面标题为「林战记 — Software Engineer」，草稿提示隐藏，占位元素为 0，联系按钮指向 `mailto:linzhanji02@gmail.com`。
- 回归验证：模拟替换成另一份完整资料时能渲染真实项目卡；换成示例域名邮箱时草稿提示恢复、联系按钮禁用，不会留下假联系方式。
