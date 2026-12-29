(function () {
  "use strict";

  var STATIC_VERSIONS = window.__BNA_VERSIONS__ || {};

  var QUOTES = {
    zh: [
      "名字叫「无能力者 (Lv.0)」，没有超能力，只能靠一行行手搓代码通关日常啦。",
      "唔姆……NAS 顶上暖呼呼的最适合睡懒觉了，戳醒我就顺手逛逛下面的明信片小工具吧～",
      "NAS 里的番剧和漫画囤得比看得还快……松鼠党应该都懂这种安全感吧！",
      "能用两行代码换上好看皮肤的事，绝不让你重装整个服务端 (｀・ω・´)",
      "原版 mpv 很好用，就是手改配置太折腾——干脆给它配个可视化面板和插件商店。",
      "把原生 Linux 桌面和容器安全塞进主力机，还不碰相册、卸载不留痕，折腾党安心多了。",
      "深夜改完最后一个小细节、看着界面丝滑跑起来的感觉，爽感不亚于单抽出金 ✦",
      "这里每款工具都是我自己每天在用的，哪里不顺手我自己第一个受不了。",
      "有好玩的脑洞或者抓到了野生 Bug？随时来 GitHub 拍拍我，看到都会回～"
    ],
    en: [
      "Named 'BeingNoAbility (Lv.0)' — no superpowers here, just crafting cozy tools to clear daily life.",
      "Mmh… the warm NAS top is prime nap territory! Since you poked me awake, go peek at the postcards below~",
      "My NAS anime backlog grows way faster than I can watch it... fellow data hoarders understand that peace of mind!",
      "If 2 lines of code can give your cloud drive a glass makeover, nobody should have to reinstall a server (｀・ω・´)",
      "Stock mpv is awesome, just tedious to configure by hand — so I built a cozy control center and plugin store for it.",
      "Running a native Linux desktop & OCI containers on a daily phone without touching photos or leaving clutter feels awesome.",
      "Squashing that last 2 AM UI stutter hits with the exact same dopamine rush as pulling an SSR ✦",
      "Every app here is something I actually use at home every day — if it's annoying, I'm the first victim.",
      "Got a fun idea or spotted a wild bug? Come say hi on GitHub anytime!"
    ]
  };

  var PROJECTS = [
    {
      id: "mpvhub",
      stampNo: "NO.01",
      name: "mpvhub",
      version: "v1.4.1",
      category: "media",
      logo: "assets/logos/mpvhub.svg",
      badge: { zh: "插件商店", en: "32 Plugins" },
      friendlyPlatforms: {
        zh: "电脑三端 · 手机扫码遥控",
        en: "Win / Mac / Linux · QR Phone Remote"
      },
      summary: {
        zh: "原版 mpv 的可视化控制中心、签名插件/着色器商店、快捷键管理与手机扫码遥控。",
        en: "Visual control center, signed plugin & shader store, keybindings manager, and QR phone remote for stock mpv."
      },
      highlights: {
        zh: [
          "不魔改、不 Fork 原版 mpv（兼容 0.37–0.42）：滑块可视化调校画质、硬解、音字幕语言预设与 input.conf 快捷键，实机 Dry-run 校验并完整保留手写注释与自定义着色器",
          "内置官方签名源（mpvhub-registry）：32 个经 Ed25519 验签与 SHA-256 校验的包（12 款官方第一方插件 + 20 款社区精选包/着色器/字体）及 7 套零冲突一键配方",
          "局域网手机扫码即变副屏遥控器，支持多窗口切换、着色器热切与追番弹幕联动；单二进制开箱即用支持 Win / Mac / Linux"
        ],
        en: [
          "Works alongside official, unmodified mpv (0.37–0.42): tune quality, hwdec, audio/subtitle language presets & input.conf keybindings visually with real-mpv dry-run checks without losing hand-written comments or custom shaders",
          "Ed25519-signed official store (mpvhub-registry): 32 verified packages (12 official first-party plugins + 20 curated community plugins, Anime4K shaders & fonts) plus 7 conflict-free 1-click Starter Packs",
          "Scan a QR code on home Wi-Fi to turn your phone into a multi-window playback & shader remote; single zero-dep binary for Windows, macOS & Linux"
        ]
      },
      platforms: {
        zh: ["Win / Mac / Linux", "手机扫码遥控"],
        en: ["Win / Mac / Linux", "QR Phone Remote"]
      },
      stackNote: "Go + Preact · GPL-3.0",
      companionInfo: {
        zh: "配套官方源仓库：mpvhub-registry（32 个签名插件/着色器/字体 + 7 套一键配方 Web 商店）",
        en: "Companion catalog repo: mpvhub-registry (32 Ed25519-signed packages & 7 Starter Packs web store)",
        url: "https://github.com/BeingNoAbility/mpvhub-registry",
        linkLabel: { zh: "插件源仓库", en: "Registry Repo" }
      },
      screenshots: [
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/mpvhub/main/docs/assets/studio-store-zh.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/mpvhub/main/docs/assets/studio-store-en.png"
          },
          tab: { zh: "插件商店", en: "Plugin Store" },
          caption: { zh: "可视化控制中心插件商店与 7 套开箱配方，一键安装签名插件与着色器", en: "Studio Plugin Store & 7 Starter Packs with 1-click signed installs" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/mpvhub/main/docs/assets/studio-mpvconf-dark.png",
          tab: { zh: "可视化配置", en: "mpv.conf UI" },
          caption: { zh: "可视化 mpv.conf 调参、实时 Diff 预览与本机实机校验（深色模式）", en: "Visual mpv.conf tuning with live diff preview & real-mpv validation (Dark)" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/mpvhub/main/docs/assets/companion-remote.png",
          tab: { zh: "手机遥控", en: "Phone Remote" },
          caption: { zh: "局域网手机扫码副屏遥控器：切窗、热切着色器预设与扩展控制", en: "LAN QR Phone Companion: switch windows, swap shaders & control extensions" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/mpvhub-registry/",
          label: { zh: "逛插件商店", en: "Plugin Store" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/mpvhub/releases",
          label: { zh: "下载", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/mpvhub",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "uvu-player",
      stampNo: "NO.02",
      name: "UvU-Player",
      version: "v1.3.1",
      category: "media",
      logo: "assets/logos/uvu-player.png",
      badge: { zh: "弹幕剧评", en: "Danmaku" },
      friendlyPlatforms: {
        zh: "Android 手机 · 客厅 TV",
        en: "Android Phone · Android TV"
      },
      summary: {
        zh: "无海报墙、直来直去的 Android / TV 目录视频播放器，可选配弹幕与 Bangumi 评论插件。",
        en: "Clean, no-bloat Android & Android TV folder video player with optional Danmaku & Bangumi comments."
      },
      highlights: {
        zh: [
          "安静纯粹：没有花哨海报墙与信息流推荐，打开即可直接浏览并播放本机、SMB2/3 与 WebDAV 中的高清视频，也支持被外部 App 调起并联动选集与字幕",
          "双版本任选：完整版（full）装配弹幕与 Bangumi 本集评论扩展，纯净版（pure）完全剔除第三方源；支持 .uvubak 加密备份与独立 WebDAV 云同步",
          "手机与客厅 Android TV 各自顺手：大目录自然排序与方向右键快速跳转、TV 手机扫码助手与 10-Foot 双栏设置，支持杜比视界 / HDR / libass"
        ],
        en: [
          "Quiet & direct: zero poster-wall bloat or feeds — browse and play local, SMB2/3, and WebDAV videos right away, or launch as an external player with sibling playlist & subtitle handoff",
          "Pick Full (with Danmaku & Bangumi episode comments) or Pure (zero third-party plugins); supports encrypted .uvubak backups & isolated WebDAV sync",
          "Tailored for both phone and 10-foot Android TV remotes with fast large-folder jump index, TV QR phone helper, HDR/Dolby Vision & libass subtitle support"
        ]
      },
      platforms: {
        zh: ["Android 手机/平板", "Android TV"],
        en: ["Android Phone/Tablet", "Android TV"]
      },
      stackNote: "Kotlin + Compose · GPL-3.0",
      companionInfo: {
        zh: "可选自建只读 API 网关：cfdanban（Cloudflare Workers 签名转发弹弹play 与 Bangumi，同时服务 UvU-Player 与 mpvhub）",
        en: "Optional self-hosted gateway: cfdanban (Cloudflare Workers read-only proxy for DanDanPlay & Bangumi, shared with mpvhub)",
        url: "https://github.com/BeingNoAbility/cfdanban",
        linkLabel: { zh: "网关仓库", en: "Gateway Repo" }
      },
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/UvU-Player/main/img/screenshots/phone-player.jpg",
          tab: { zh: "弹幕与评论", en: "Danmaku Player" },
          caption: { zh: "播放界面：弹幕与 Bangumi 本集评论同屏查看", en: "Playback with real-time Danmaku & Bangumi episode comments" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/UvU-Player/main/img/screenshots/phone-browser.jpg",
          tab: { zh: "手机目录", en: "Phone Browser" },
          caption: { zh: "手机端大目录自然排序与侧边快速索引跳转", en: "Clean natural-sorted folder browser with quick jump index" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/UvU-Player/main/img/screenshots/tv-browser.jpg",
          tab: { zh: "TV 目录", en: "TV Browser" },
          caption: { zh: "Android TV 10-Foot 目录浏览与遥控器右键快跳", en: "Android TV 10-foot directory browser with D-pad fast jump" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/UvU-Player/main/img/screenshots/tv-settings.jpg",
          tab: { zh: "TV 设置", en: "TV Settings" },
          caption: { zh: "客厅电视 10-Foot 双栏清爽设置界面", en: "Living-room Android TV dual-pane settings layout" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/UvU-Player/releases",
          label: { zh: "下载 APK", en: "Download APK" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/UvU-Player",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "orbis",
      stampNo: "NO.03",
      name: "Orbis",
      version: "v3.2.1",
      category: "media",
      logo: "assets/logos/orbis.svg",
      badge: { zh: "三端影院", en: "3-Screen" },
      friendlyPlatforms: {
        zh: "电脑 · 手机平板 · 客厅电视",
        en: "Desktop · Mobile · Android TV"
      },
      summary: {
        zh: "全能三端 OpenList / WebDAV 管家：电脑双栏、手机单手、TV 海报墙影院与压缩包漫画直翻。",
        en: "Multi-screen OpenList & WebDAV media hub: dual-pane desktop, one-hand mobile & TV poster cinema."
      },
      highlights: {
        zh: [
          "三套独立骨架：电脑多标签 + 左右双栏、手机单手滑着逛、客厅 Android TV 变身遥控器海报墙影院（支持手机扫码推配置）",
          "图片、PDF 与压缩包漫画免下载直接翻页，不用苦等整个大包拖回本地",
          "4K HDR、高规格音轨、.ass 特效字幕与蓝光原盘字幕丝滑直出，跨设备自动续播进度"
        ],
        en: [
          "Three native layouts: dual-pane tabs on desktop, one-handed mobile browsing, and a 10-foot Android TV poster cinema with QR pairing",
          "Read images, PDFs, and zipped manga/comics directly without waiting to download full archives",
          "Smooth 4K HDR, stylized .ass anime subs, Blu-ray PGS playback, and cross-device resume"
        ]
      },
      platforms: {
        zh: ["Win / Mac / Linux", "Android / iOS", "Android TV"],
        en: ["Win / Mac / Linux", "Android & iOS", "Android TV"]
      },
      stackNote: "Flutter + Rust · GPL-3.0",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/Orbis/main/docs/screenshots/desktop_browser_dark.png",
          tab: { zh: "桌面暗色", en: "Desktop Dark" },
          caption: { zh: "桌面端暗色模式：多标签页、双栏分屏与流畅资源管理", en: "Desktop Dark: multi-tab & dual-pane file management" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/Orbis/main/docs/screenshots/desktop_browser_light.png",
          tab: { zh: "桌面浅色", en: "Desktop Light" },
          caption: { zh: "桌面端浅色模式：清爽原生观感与快捷筛选", en: "Desktop Light: clean native explorer feel" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/Orbis/main/docs/screenshots/tv_cinema.png",
          tab: { zh: "电视影院", en: "Android TV" },
          caption: { zh: "客厅 Android TV：遥控器友好的 10-foot 海报墙影院", en: "Living-room Android TV 10-foot poster cinema wall" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/Orbis/main/docs/screenshots/mobile_browser.png",
          tab: { zh: "手机端", en: "Mobile" },
          caption: { zh: "手机端：顶部站点胶囊秒切、单手顺手操作", en: "Mobile: one-handed navigation & floating transfer pill" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/Orbis/releases",
          label: { zh: "下载安装包", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/Orbis",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "openlist-glass",
      stampNo: "NO.04",
      name: "OpenList-Glass",
      version: "v1.2.0",
      category: "media",
      logo: "assets/logos/openlist-glass.svg",
      badge: { zh: "两行换肤", en: "2-Line UI" },
      friendlyPlatforms: {
        zh: "网页即装即用 · 全端自适应",
        en: "2-Line Web Plugin · Mobile & Desktop PWA"
      },
      summary: {
        zh: "后台贴 2 行代码免改服务端，自动换上苹果 / 安卓 / Win11 毛玻璃皮肤。",
        en: "Paste 2 lines with zero server edits to dress OpenList in adaptive Apple, Material 3, or Fluent skins."
      },
      highlights: {
        zh: [
          "随访客设备变色龙换肤：苹果设备呈灵动毛玻璃，安卓呈 Material 3 圆角卡片，Windows 贴近 Fluent 资源管理器",
          "自带丝滑相册灯箱、手机单手悬浮底栏与电脑左侧目录树，可直接添加到桌面当 PWA 应用使用",
          "完全不触碰网盘后端与数据，删掉那 2 行代码一秒恢复原样，零心理负担"
        ],
        en: [
          "Chameleon styling: Apple frosted glass on iPhone/Mac, Material 3 on Android, and Fluent mica on Windows automatically",
          "Adds a smooth photo lightbox, one-handed mobile bottom dock, desktop folder tree, and installable PWA experience",
          "100% reversible and non-intrusive — remove those 2 lines anytime to return to stock immediately"
        ]
      },
      platforms: {
        zh: ["2 行网页插件", "桌面 / 手机 PWA"],
        en: ["2-Line Web Plugin", "Desktop & Mobile PWA"]
      },
      stackNote: "TypeScript · ~48KB gzip · MIT",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/OpenList-Glass/main/docs/screenshots/desktop-apple-light.png",
          tab: { zh: "苹果毛玻璃", en: "Apple Glass" },
          caption: { zh: "电脑端苹果风格浅色：通透毛玻璃与左侧目录树", en: "Desktop Apple HIG Light with sidebar directory tree" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/OpenList-Glass/main/docs/screenshots/desktop-fluent-dark.png",
          tab: { zh: "Win11 暗色", en: "Fluent Dark" },
          caption: { zh: "电脑端 Windows Fluent 2 暗色 + 可视化外观面板", en: "Desktop Windows Fluent 2 Dark + live appearance panel" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/OpenList-Glass/main/docs/screenshots/mobile-apple-dark.png",
          tab: { zh: "手机暗色", en: "Mobile iOS" },
          caption: { zh: "手机端苹果暗色：单手悬浮玻璃底栏", en: "Mobile Apple Dark with one-handed frosted dock" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/OpenList-Glass/main/docs/screenshots/mobile-material-light.png",
          tab: { zh: "手机安卓", en: "Mobile Android" },
          caption: { zh: "手机端 Material 3 浅色：柔和圆角卡片", en: "Mobile Material 3 Light adaptive cards" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/OpenList-Glass/demo/",
          label: { zh: "在线试衣间", en: "Live Demo" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/OpenList-Glass/#generator",
          label: { zh: "代码生成器", en: "Generator" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/OpenList-Glass",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "pooldeck",
      stampNo: "NO.05",
      name: "PoolDeck",
      version: "v1.7.3",
      category: "homelab",
      logo: "assets/logos/pooldeck.svg",
      badge: { zh: "说人话NAS", en: "TrueNAS" },
      friendlyPlatforms: {
        zh: "电脑三端 · Android 手机",
        en: "Win / Mac / Linux · Android"
      },
      summary: {
        zh: "说人话的本地 TrueNAS 25.10+ 面板：可视化硬盘仓、3-2-1 备份、改前预览与一键只读锁。",
        en: "Calm, local-first TrueNAS 25.10+ deck with visual drive bays, 3-2-1 backup, previews & read-only lock."
      },
      highlights: {
        zh: [
          "像看家电面板一样直观：硬盘仓温度与 S.M.A.R.T.、家庭共享空间、3-2-1 备份与 570+ 应用商店，支持 Ctrl/⌘+K 全局秒搜",
          "简易 / 专业双模式随时切换：每次修改先弹大白话预览单，危险操作二次确认，还配有一键「只读锁」防手滑",
          "不改 TrueNAS 系统里的一行文件，无云账号、无中继、无遥测，局域网安静直连"
        ],
        en: [
          "Visual drive bays & temps, family shares, 3-2-1 backups, and 570+ apps — plus Ctrl/⌘+K instant jump",
          "Switch cleanly between Simple & Pro modes with plain-language write previews, explicit confirmations, and a one-tap Read-Only Lock",
          "Modifies zero bytes on TrueNAS with zero cloud accounts, relays, or telemetry — 100% local"
        ]
      },
      platforms: {
        zh: ["Win / Mac / Linux", "Android"],
        en: ["Win / Mac / Linux", "Android"]
      },
      stackNote: "Flutter · Apache-2.0",
      screenshots: [
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/zh/desktop_overview.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/en/desktop_overview.png"
          },
          tab: { zh: "仪表盘", en: "Overview" },
          caption: { zh: "家庭 NAS 总览：存储健康、实时资源脉搏与告警一目了然", en: "Home NAS overview: storage health, live pulse & alerts" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/zh/desktop_storage.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/en/desktop_storage.png"
          },
          tab: { zh: "硬盘仓", en: "Drive Bays" },
          caption: { zh: "可视化硬盘仓：单盘温度、S.M.A.R.T. 与存储池状态", en: "Visual drive bays: temps, S.M.A.R.T. health & pool rings" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/zh/desktop_protection.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/en/desktop_protection.png"
          },
          tab: { zh: "3-2-1 备份", en: "3-2-1 Backup" },
          caption: { zh: "3-2-1 数据保护中心：快照、云同步、Restic 与 ZFS 复制", en: "3-2-1 protection hub: snapshots, Cloud Sync, Restic & ZFS" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/zh/mobile_showcase.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/PoolDeck/main/docs/images/en/mobile_showcase.png"
          },
          tab: { zh: "Android", en: "Android" },
          caption: { zh: "Android 手机端：躺沙发随手巡检家里 NAS", en: "Android app: check your home NAS from the couch" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/PoolDeck/releases",
          label: { zh: "下载客户端", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/PoolDeck",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "goforlinux",
      stampNo: "NO.06",
      name: "GoForLinux",
      version: "v1.0.0",
      category: "homelab",
      logo: "assets/logos/goforlinux.svg",
      badge: { zh: "点奶茶装机", en: "Linux USB" },
      friendlyPlatforms: {
        zh: "网页配方屋 · 桌面 & CLI",
        en: "Web Recipe Shop · Desktop & CLI"
      },
      summary: {
        zh: "装机前实时预览桌面风格、预配驱动与常用软件，一键做出 Ubuntu 26.04 启动盘或随身移动固态 Linux To Go。",
        en: "Live-preview desktop styles and pre-pack drivers & apps before flashing an Ubuntu 26.04 USB or portable Linux To Go SSD."
      },
      highlights: {
        zh: [
          "开机即用的 Ubuntu 26.04 LTS（纯净 Flatpak 版）安装 U 盘：刷盘前实时预览桌面布局与深浅主题，预勾中文输入法、显卡驱动、国内源与离线软件包，并自动体检双系统防踩坑",
          "随身 Linux To Go：把完整持久化 Ubuntu 装进 ≥64 GB 外置移动固态硬盘，插哪台 UEFI 电脑都是熟悉的桌面，不改宿主机硬盘并自带跨系统共享文件区",
          "同时支持任意 Linux 发行版 Raw ISO 直刷、假容量 U 盘探针、写后 SHA-256 核验与「一键恢复满容量」；网页配方屋可生成链接直传桌面端或 gfl CLI"
        ],
        en: [
          "Ready-to-use Ubuntu 26.04 LTS (Clean Flatpak) installer USB: live-preview desktop layouts & themes, pre-pack input methods, GPU drivers, mirrors & offline bundles with Dual-Boot Doctor",
          "Portable Linux To Go: flash persistent Ubuntu onto a 64 GB+ external SSD to boot your own workspace on any UEFI PC without touching internal drives, plus a shared exFAT partition",
          "Also flashes any distro via Raw ISO pass-through with fake-capacity probing, post-write SHA-256 verification & 1-click full-capacity restore; share recipes from Web Studio to Desktop or gfl CLI"
        ]
      },
      platforms: {
        zh: ["网页配方屋", "Win / Mac / Linux & CLI"],
        en: ["Web Recipe Shop", "Win / Mac / Linux & CLI"]
      },
      stackNote: "Rust + Tauri · MIT",
      screenshots: [
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/zh-step1-system.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/en-step1-system.png"
          },
          tab: { zh: "模式与预览", en: "Live Preview" },
          caption: { zh: "装机前实时预览桌面布局、壁纸与系统风格", en: "Live-preview desktop layout, wallpaper & style before flashing" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/zh-step1-dark.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/en-step1-dark.png"
          },
          tab: { zh: "深色主题", en: "Dark Mode" },
          caption: { zh: "深色模式与 GNOME 50 桌面个性化设置", en: "Dark mode & GNOME 50 desktop personalization preview" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/zh-step2-apps.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/en-step2-apps.png"
          },
          tab: { zh: "软件套装", en: "App Bundles" },
          caption: { zh: "按场景勾选显卡驱动、中文输入法、常用软件与离线打包", en: "Pick GPU drivers, input methods, scene bundles & offline packing" }
        },
        {
          url: {
            zh: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/zh-step4-l2g.png",
            en: "https://raw.githubusercontent.com/BeingNoAbility/GoForLinux/main/docs/images/en-step4-l2g.png"
          },
          tab: { zh: "随身固态", en: "Linux To Go" },
          caption: { zh: "Linux To Go 移动硬盘系统分区与跨平台共享文件区实时分配", en: "Linux To Go SSD partition & cross-OS shared vault allocation" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/GoForLinux/",
          label: { zh: "网页捏配方", en: "Recipe Shop" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux/releases",
          label: { zh: "下载工具", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "aegisbox",
      stampNo: "NO.07",
      name: "AegisBox",
      version: "v1.1.2",
      category: "homelab",
      logo: "assets/logos/aegisbox.svg",
      badge: { zh: "手机Linux", en: "Linux & OCI" },
      friendlyPlatforms: {
        zh: "Android 13–16+ · KernelSU Root",
        en: "Android 13–16+ · KernelSU Root"
      },
      summary: {
        zh: "在 KernelSU Root 的安卓手机上运行原生 Linux 桌面与 OCI 容器——彻底隔离、零内核侵入、卸载 100% 无痕。",
        en: "Run native Linux desktops & OCI containers on KernelSU-rooted Android — strict isolation, zero kernel mods & traceless uninstall."
      },
      highlights: {
        zh: [
          "三条安全底线：零刷入模块与内核补丁、全局保持 SELinux Enforcing、零申请手机存储权限不碰 /sdcard，哪怕运行中强行卸载也能数秒自动清干净",
          "一键部署 Ubuntu / Debian / Alpine / Arch，支持 OverlayFS 一键还原点 1 秒回滚与 .abox 整机流式备份；内置原生 OCI / Docker Compose 引擎无需 dockerd",
          "内置多标签原生终端与 60/120 Hz 硬件加速 X11 图形桌面（Turnip / VirGL 三轨加速、自适应横竖屏与外接显示器），无缝兼容手机 VPN 与息屏自动冻结省电"
        ],
        en: [
          "Uncompromising safety: zero root modules or kernel patches, SELinux stays Enforcing, zero storage permissions (never touches /sdcard), and 100% traceless uninstall even while running",
          "1-tap Ubuntu, Debian, Alpine & Arch hosts with instant OverlayFS restore points and .abox streaming backups, plus a native OCI / Docker Compose engine without dockerd",
          "Built-in tabbed terminal & 60/120 Hz hardware-accelerated X11 desktop (Turnip / VirGL, adaptive fullscreen & external display), seamless VPN passthrough & screen-off cgroup freeze"
        ]
      },
      platforms: {
        zh: ["Android 13–16+ (arm64 / x86_64)", "KernelSU / 标准 su"],
        en: ["Android 13–16+ (arm64 / x86_64)", "KernelSU / Standard su"]
      },
      stackNote: "Kotlin + Rust + C++20 · GPL-3.0",
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/AegisBox/main/docs/assets/screenshots/linux-light.png",
          tab: { zh: "Linux 宿主机", en: "Linux Host" },
          caption: { zh: "Linux 宿主机管理（浅色）：多发行版一键创建、还原点与桌面/终端直达", en: "Linux hosts (Light): multi-distro management, restore points & desktop launch" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/AegisBox/main/docs/assets/screenshots/linux-dark.png",
          tab: { zh: "深色模式", en: "Dark Mode" },
          caption: { zh: "Linux 宿主机管理（深色）：Material 3 动态配色与实时资源状态", en: "Linux hosts (Dark): clean Material 3 layout & live host status" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/AegisBox/main/docs/assets/screenshots/containers-light.png",
          tab: { zh: "OCI 容器", en: "Containers" },
          caption: { zh: "原生 OCI 容器与 compose.yaml 多服务编排，无需 dockerd", en: "Native OCI containers & compose.yaml stacks without dockerd" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/AegisBox/main/docs/assets/screenshots/settings-light.png",
          tab: { zh: "安全与设置", en: "Settings" },
          caption: { zh: "内核隔离级别、代理网络、存储防爆盘哨兵与图形渲染轨配置", en: "Kernel isolation level, VPN proxy bridge, storage guard & GPU tracks" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/AegisBox/releases",
          label: { zh: "下载 APK", en: "Download APK" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/AegisBox",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "reldock",
      stampNo: "NO.08",
      name: "RelDock",
      version: "Live",
      category: "homelab",
      logo: "assets/logos/reldock.svg",
      badge: { zh: "软件工作台", en: "App Dock" },
      friendlyPlatforms: {
        zh: "网页直用 · 四端官方包 · 一键 Fork",
        en: "Web App · 4 OSes · 1-Click Fork"
      },
      summary: {
        zh: "严格零成本、可一键 Fork 的跨平台开源软件工作台：直连四端官方安装包、供应链哈希核验、10ms 版本雷达与换机导出。",
        en: "Zero-cost forkable GitHub Pages open-source app workbench with verified official installers, 10ms version radar & stack exporters."
      },
      highlights: {
        zh: [
          "顶部显式设备与架构切换，直连 Win / Mac / Android / Linux 最合适单一官方安装包；已收录 59 款精选开源软件与 4 套场景装机包，支持平替词检索与简易/专业双模式",
          "三档供应链透明校验（Homebrew / Scoop 跨源 SHA-256 互证 + 构建溯源）与异常冻结哨兵：一旦检测仓库易主、哈希篡改或体积暴增立即冻结下载",
          "「我的软件」开页 ~10ms 本地完成版本雷达比对，一键导出 UniGetUI .ubundle、Brewfile、WinGet、Scoop、Flatpak 与 Obtainium 换机清单，并可 3 步零配置 Fork 自建"
        ],
        en: [
          "Explicit OS & Arch switcher highlights the single best official installer across Win / Mac / Android / Linux for 59 curated FOSS apps & 4 starter packs, with Simple & Pro modes",
          "3-tier supply-chain verification (cross-registry SHA-256 checks & attestations) plus anomaly freeze sentinel halting hijacked repos, altered hashes, or suspicious size spikes",
          "~10ms local version radar in My Apps with 1-click export to UniGetUI .ubundle, Brewfile, WinGet, Scoop, Flatpak & Obtainium — fork and self-host on GitHub Pages at $0/mo"
        ]
      },
      platforms: {
        zh: ["纯静态网页工作台", "Win / Mac / Android / Linux 装机"],
        en: ["Pure GitHub Pages Web App", "Win / Mac / Android / Linux"]
      },
      stackNote: "TypeScript + Astro 5 · MIT",
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/RelDock/",
          label: { zh: "打开工作台", en: "Open Workbench" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/RelDock",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "webrtc-gateway",
      stampNo: "NO.09",
      stampPink: true,
      name: "WebRTC-Gateway",
      version: "v5.1.0",
      guiVersionId: "webrtc-gateway-gui",
      guiVersion: "v1.8.0",
      wide: true,
      category: "connect",
      logo: "assets/logos/webrtc-gateway.svg",
      guiLogo: "assets/logos/webrtc-gateway-gui.svg",
      badge: { zh: "免装连回家", en: "Zero-VPN" },
      friendlyPlatforms: {
        zh: "普通浏览器点开即连 · 全平台服务端",
        en: "Any Modern Browser · Cross-Platform"
      },
      summary: {
        zh: "发条链接即可用普通浏览器 P2P 加密直连家里 NAS / 本地 AI（Ollama、ComfyUI），访客免装 VPN 与客户端。",
        en: "Zero-client P2P browser access to your home NAS or local AI (Ollama / ComfyUI) — friends just click a link."
      },
      guiSummary: {
        zh: "告别命令行的官方跨平台桌面开关：内置核心与常用服务预设、实时 TX/RX 曲线、单文件直传及扫码分享小账本。",
        en: "Official desktop companion: bundles core binary, Ollama/Jellyfin/NAS presets, live TX/RX charts, single-file share & QR ledger."
      },
      highlights: {
        zh: [
          "访客端零安装：Chrome / Safari / Edge 点开链接直接 P2P 加密直连家里内网服务，密码与业务流量均不经过公网信令服务器",
          "右下角浮球随手签发「限时、限路径、只读、随时可撤销」的访客临时通行证，再也不用透露主密码",
          "配套官方桌面端 WebRTC-Gateway-GUI：自带三步配置向导、实时上下行速率（TX/RX）曲线、二维码分享小账本与绿色 U 盘便携模式"
        ],
        en: [
          "Zero client install: open a plain browser link for end-to-end encrypted P2P access — signaling server never sees passwords or traffic",
          "Mint time-limited, read-only, revocable guest links in one click from the floating browser orb",
          "Includes official WebRTC-Gateway-GUI desktop switchboard with 3-step wizard, live TX/RX throughput charts, QR ledger & portable mode"
        ]
      },
      platforms: {
        zh: ["任意浏览器免装直连", "Win / Mac / Linux / Docker"],
        en: ["Any Modern Browser", "Win / Mac / Linux / Docker"]
      },
      stackNote: "Go + WebRTC / Flutter GUI · MIT",
      companionInfo: {
        zh: "配套懒人桌面端：WebRTC-Gateway-GUI（解压即用、三步向导、实时吞吐曲线与二维码收回账本）",
        en: "Official desktop GUI: WebRTC-Gateway-GUI (3-step wizard, live TX/RX charts & 1-click QR link revocation)",
        url: "https://github.com/BeingNoAbility/WebRTC-Gateway-GUI",
        linkLabel: { zh: "GUI 仓库", en: "GUI Repo" }
      },
      screenshots: [
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/WebRTC-Gateway/main/assets/portal-connected.png",
          tab: { zh: "浏览器直连", en: "Web Portal" },
          caption: { zh: "普通浏览器零客户端 P2P 直连家里内网服务", en: "Zero-client browser P2P portal connected home" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/WebRTC-Gateway/main/assets/portal-share.png",
          tab: { zh: "访客通行证", en: "Guest Pass" },
          caption: { zh: "浮球一键签发限时、只读、随时可撤销的临时链接", en: "Mint temporary, read-only, revocable guest links" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/WebRTC-Gateway-GUI/main/docs/screenshots/dashboard.png",
          tab: { zh: "GUI 看板", en: "GUI Dashboard" },
          caption: { zh: "桌面端运行看板：实时 TX/RX 吞吐曲线与内嵌本地信令", en: "Desktop dashboard with live TX/RX charts & local signaling" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/WebRTC-Gateway-GUI/main/docs/screenshots/setup-wizard.png",
          tab: { zh: "GUI 向导", en: "GUI Wizard" },
          caption: { zh: "分角色三步配置向导，告别手写 YAML 与命令行参数", en: "3-step guided setup wizard — zero YAML hand-editing" }
        },
        {
          url: "https://raw.githubusercontent.com/BeingNoAbility/WebRTC-Gateway-GUI/main/docs/screenshots/share-ledger.png",
          tab: { zh: "分享账本", en: "Share Ledger" },
          caption: { zh: "临时分享本地台账：二维码扫码分享与一键撤销", en: "Local share ledger with QR codes & 1-click revocation" }
        }
      ],
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/WebRTC-Gateway/",
          label: { zh: "使用指南", en: "Docs & Guide" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/WebRTC-Gateway/guide/config-generator",
          label: { zh: "配置助手", en: "Config Gen" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway",
          label: { zh: "核心仓库", en: "Core Repo" }
        }
      ]
    }
  ];

  var I18N = {
    zh: {
      "page.title": "BeingNoAbility 的手搓小窝 ✦ 晴空开源小物铺",
      "brand.lvl": "LV.0",
      "nav.webTools": "免装直玩",
      "nav.projects": "小物明信片",
      "nav.sponsor": "请喝奶茶 ♡",
      "theme.toggle": "切换晴空 / 星夜模式",
      "mascot.pokeAria": "戳一戳趴在 NAS 上睡懒觉的猫猫",
      "hero.eyebrow": "晴空邮局 · Lv.0 无能力者的手搓明信片",
      "hero.titleLead": "你好呀，欢迎来到我的",
      "hero.titleGrad": "手搓软件小窝",
      "hero.lede": "ID 叫 BeingNoAbility（无能力者）。受不了臃肿全家桶、强制云账号和反人类多端界面，于是把平时宅家折腾影音追番、NAS、随身/手机 Linux 与开源装机真正在用的小工具一个个捏顺手、寄给你免费开源。",
      "trait.1": "本地优先 · 拒绝云账号",
      "trait.2": "桌面 / 手机 / TV 各自顺手",
      "trait.3": "能点一下绝不敲十行命令",
      "atelier.kicker": "SKY POST · POSTCARD",
      "atelier.from": "FROM: Lv.0 小窝 · 9 款小物",
      "vn.speaker": "Dear Visitor ♡",
      "vn.poke": "戳猫",
      "quick.label": "免装直玩",
      "quick.mpvhub": "mpvhub 插件商店",
      "quick.reldock": "RelDock 开源软件工作台",
      "quick.gfl": "GoForLinux 配方屋",
      "quick.olgDemo": "OpenList-Glass 试衣间",
      "quick.olgGen": "两行代码生成器",
      "quick.wrtc": "连回家配置助手",
      "projects.title": "小物明信片",
      "projects.sub": "点任意明信片的「截图 & 详情」查看完整亮点与真机界面",
      "filter.all": "全部",
      "filter.media": "追番影音",
      "filter.homelab": "NAS · 系统",
      "filter.connect": "连回家",
      "card.details": "看详情",
      "card.detailsShots": "截图 & 详情",
      "gui.note": "♡ 附赠小信笺 · 官方懒人桌面开关",
      "gui.download": "下载懒人桌面版",
      "gui.repo": "GUI 仓库",
      "detail.badgeSuffix": "晴空明信片详情",
      "detail.highlights": "核心亮点",
      "detail.close": "关闭详情",
      "detail.prev": "上一张",
      "detail.next": "下一张",
      "footer.copy": "BeingNoAbility 的晴空小窝 · 愿你今天也用上干净顺手的好工具",
      "footer.afdian": "爱发电 ♡"
    },
    en: {
      "page.title": "BeingNoAbility's Sky Postcard Atelier ✦ Local-First Indie Tools",
      "brand.lvl": "LV.0",
      "nav.webTools": "Web Demos",
      "nav.projects": "Postcards",
      "nav.sponsor": "Ko-fi ♡",
      "theme.toggle": "Switch Sky / Starlight theme",
      "mascot.pokeAria": "Poke the lazy sleeping cat on the NAS",
      "hero.eyebrow": "Sky Post · Lv.0 Indie Maker's Postcards",
      "hero.titleLead": "Hey! Welcome to my",
      "hero.titleGrad": "Cozy App Lab",
      "hero.lede": "I go by BeingNoAbility (Lv.0). Tired of bloated suites, forced cloud logins, and cramped multi-device UIs — so I craft calm, local-first open-source tools for media, NAS, Linux & FOSS workflows.",
      "trait.1": "Local-First · No Cloud",
      "trait.2": "Native PC, Phone & TV",
      "trait.3": "1-Click Over CLI",
      "atelier.kicker": "SKY POST · POSTCARD",
      "atelier.from": "FROM: Lv.0 Atelier · 9 Apps",
      "vn.speaker": "Dear Visitor ♡",
      "vn.poke": "Poke",
      "quick.label": "Try in Browser",
      "quick.mpvhub": "mpvhub Plugins",
      "quick.reldock": "RelDock App Dock",
      "quick.gfl": "GoForLinux Recipes",
      "quick.olgDemo": "OpenList-Glass Demo",
      "quick.olgGen": "2-Line Generator",
      "quick.wrtc": "WebRTC Config",
      "projects.title": "App Postcards",
      "projects.sub": "Click UI & Details on any postcard for highlights & real screenshots",
      "filter.all": "All",
      "filter.media": "Anime & Media",
      "filter.homelab": "NAS & Systems",
      "filter.connect": "Connect Home",
      "card.details": "Details",
      "card.detailsShots": "UI & Details",
      "gui.note": "♡ Enclosed Note · Official Desktop Switchboard",
      "gui.download": "Download Desktop GUI",
      "gui.repo": "GUI Repo",
      "detail.badgeSuffix": "SKY POSTCARD",
      "detail.highlights": "Highlights",
      "detail.close": "Close details",
      "detail.prev": "Previous screenshot",
      "detail.next": "Next screenshot",
      "footer.copy": "BeingNoAbility's Sky Postcard Atelier · Hope you find something comfy today",
      "footer.afdian": "Afdian ♡"
    }
  };

  var currentLang = "zh";
  var currentCategory = "all";
  var quoteIndex = 0;
  var catSleepTimer = null;

  var detailState = {
    project: null,
    shotIndex: 0,
    triggerEl: null
  };

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem("bna_home_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {}
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatQuoteHtml(text) {
    var escaped = escapeHtml("「" + text + "」");
    return escaped.replace(/(\(｀・ω・´\)|\(｡･ω･｡\)ﾉ♡)/g, '<span class="nowrap">$1</span>');
  }

  function renderQuote() {
    var el = document.getElementById("vn-text");
    if (!el) return;
    var list = QUOTES[currentLang] || QUOTES.zh;
    el.innerHTML = formatQuoteHtml(list[quoteIndex % list.length]);
  }

  function spawnCatHearts() {
    var host = document.getElementById("mascot-btn");
    if (!host) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var marks = ["♡", "✦", "♡"];
    var colors = ["#f48ab8", "#f2b63d", "#60b3fa"];
    for (var i = 0; i < 3; i++) {
      var el = document.createElement("span");
      el.className = "heart-pop";
      el.textContent = marks[i];
      el.style.color = colors[i];
      el.style.left = (24 + i * 22 + (Math.random() * 8 - 4)) + "%";
      el.style.top = (6 + (i % 2) * 8) + "px";
      el.style.animationDelay = (i * 0.08) + "s";
      host.appendChild(el);
      (function (node) {
        setTimeout(function () { node.remove(); }, 950);
      })(el);
    }
  }

  function pokeCat() {
    var list = QUOTES[currentLang] || QUOTES.zh;
    quoteIndex = (quoteIndex + 1) % list.length;
    renderQuote();
    spawnCatHearts();

    var stage = document.getElementById("mascot-btn");
    if (stage) {
      stage.classList.remove("is-awake");
      void stage.offsetWidth;
      stage.classList.add("is-awake");
      if (catSleepTimer) clearTimeout(catSleepTimer);
      catSleepTimer = setTimeout(function () {
        stage.classList.remove("is-awake");
        catSleepTimer = null;
      }, 2800);
    }
  }

  function renderFilterLabels() {
    var dict = I18N[currentLang];
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      var cat = btn.getAttribute("data-filter") || "all";
      var count = PROJECTS.filter(function (p) {
        return cat === "all" || p.category === cat;
      }).length;
      var label = dict["filter." + cat] || cat;
      btn.textContent = label + " (" + count + ")";
    });
  }

  function renderProjects() {
    var container = document.getElementById("projects-grid");
    if (!container) return;

    var dict = I18N[currentLang];
    var filtered = PROJECTS.filter(function (p) {
      return currentCategory === "all" || p.category === currentCategory;
    });

    var previewIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="5" width="18" height="14" rx="3"></rect>' +
      '<circle cx="8.5" cy="10" r="1.5"></circle>' +
      '<path d="M21 15l-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18"></path>' +
      "</svg>";

    var infoIcon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="M12 16v-4M12 8h.01"></path>' +
      "</svg>";

    var waveSvg =
      '<svg class="card-postmark-wave" viewBox="0 0 54 28" fill="none" aria-hidden="true">' +
      '<path d="M2 7 Q10 3 18 7 T34 7 T50 7" stroke="var(--postmark-sky)" stroke-width="1.2" stroke-linecap="round"></path>' +
      '<path d="M2 14 Q10 10 18 14 T34 14 T50 14" stroke="var(--postmark-sky)" stroke-width="1.2" stroke-linecap="round"></path>' +
      '<path d="M2 21 Q10 17 18 21 T34 21 T50 21" stroke="var(--postmark-sky)" stroke-width="1.2" stroke-linecap="round"></path>' +
      "</svg>";

    var html = filtered.map(function (p) {
      var linksHtml = p.links.map(function (lnk) {
        var cls = lnk.primary ? "card-link card-link--primary" : "card-link";
        return (
          '<a class="' + cls + '" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener">' +
          "<span>" + escapeHtml(lnk.label[currentLang]) + "</span>" +
          '<span aria-hidden="true">↗</span>' +
          "</a>"
        );
      }).join("");

      var hasShots = p.screenshots && p.screenshots.length > 0;
      var detailBtnLabel = hasShots ? dict["card.detailsShots"] : dict["card.details"];
      var detailBtnHtml =
        '<button type="button" class="card-link card-link--detail" data-detail-id="' + escapeHtml(p.id) + '">' +
        (hasShots ? previewIcon : infoIcon) +
        "<span>" + escapeHtml(detailBtnLabel) + "</span>" +
        "</button>";

      var stampCls = p.stampPink ? "real-stamp real-stamp--pink" : "real-stamp";
      var stampClusterHtml =
        '<div class="card-stamp-cluster">' +
          waveSvg +
          '<div class="' + stampCls + '" aria-hidden="true">' +
            '<div class="real-stamp-inner">' +
              '<span class="stamp-no"><span class="spark-gold">✦</span>' + escapeHtml(p.stampNo) + "</span>" +
              '<span class="stamp-tag">' + escapeHtml(p.badge[currentLang]) + "</span>" +
            "</div>" +
          "</div>" +
        "</div>";

      var metaLine = p.friendlyPlatforms[currentLang];

      var topRowHtml =
        '<div class="card-top-row">' +
          '<div class="card-identity">' +
            '<div class="project-logo-wrap">' +
              '<img class="project-logo" src="' + escapeHtml(p.logo) + '" alt="' + escapeHtml(p.name) + ' logo" width="32" height="32" />' +
            "</div>" +
            '<div class="card-heading">' +
              '<div class="card-title-row">' +
                '<h3 class="card-title">' + escapeHtml(p.name) + "</h3>" +
                '<span class="version-tag">' + escapeHtml(p.version) + "</span>" +
              "</div>" +
              '<div class="card-meta-line">' + escapeHtml(metaLine) + "</div>" +
            "</div>" +
          "</div>" +
          stampClusterHtml +
        "</div>";

      if (p.wide) {
        return (
          '<article class="pc-card project-card project-card--wide">' +
            '<div class="pc-inner">' +
              '<div class="wide-body">' +
                '<div class="card-main">' +
                  topRowHtml +
                  '<p class="card-oneliner letter-lines">' + escapeHtml(p.summary[currentLang]) + "</p>" +
                  '<div class="card-foot"><div class="card-actions">' + linksHtml + detailBtnHtml + "</div></div>" +
                "</div>" +
                '<div class="family-subcard">' +
                  '<div class="family-note-label">' + escapeHtml(dict["gui.note"]) + "</div>" +
                  '<div class="family-sub-head">' +
                    '<img src="' + escapeHtml(p.guiLogo) + '" alt="WebRTC-Gateway-GUI logo" width="34" height="34" />' +
                    '<div class="card-title-row">' +
                      '<span class="family-sub-title">WebRTC-Gateway-GUI</span>' +
                      '<span class="version-tag">' + escapeHtml(p.guiVersion) + "</span>" +
                    "</div>" +
                  "</div>" +
                  '<p class="family-sub-desc letter-lines">' + escapeHtml(p.guiSummary[currentLang]) + "</p>" +
                  '<div class="family-sub-links">' +
                    '<a class="card-link card-link--primary" href="https://github.com/BeingNoAbility/WebRTC-Gateway-GUI/releases" target="_blank" rel="noopener">' +
                      "<span>" + escapeHtml(dict["gui.download"]) + '</span><span aria-hidden="true">↗</span>' +
                    "</a>" +
                    '<a class="card-link" href="https://github.com/BeingNoAbility/WebRTC-Gateway-GUI" target="_blank" rel="noopener">' +
                      "<span>" + escapeHtml(dict["gui.repo"]) + '</span><span aria-hidden="true">↗</span>' +
                    "</a>" +
                  "</div>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }

      return (
        '<article class="pc-card project-card">' +
          '<div class="pc-inner">' +
            '<div class="card-main">' +
              topRowHtml +
              '<p class="card-oneliner letter-lines">' + escapeHtml(p.summary[currentLang]) + "</p>" +
              '<div class="card-foot">' +
                '<div class="card-actions">' + linksHtml + detailBtnHtml + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    container.innerHTML = html;
  }

  /* ==================== Project Detail & Screenshot Modal ==================== */
  function resolveShotUrl(shot) {
    if (typeof shot.url === "string") return shot.url;
    return shot.url[currentLang] || shot.url.zh || shot.url.en;
  }

  function renderDetailShot() {
    var p = detailState.project;
    var blockEl = document.getElementById("preview-block");
    if (!p || !blockEl) return;

    var shots = p.screenshots || [];
    if (!shots.length) {
      blockEl.hidden = true;
      return;
    }
    blockEl.hidden = false;

    var idx = ((detailState.shotIndex % shots.length) + shots.length) % shots.length;
    detailState.shotIndex = idx;
    var shot = shots[idx];

    var counterEl = document.getElementById("preview-counter");
    var tabsEl = document.getElementById("preview-tabs");
    var imgEl = document.getElementById("preview-img");
    var frameEl = document.getElementById("preview-frame");
    var captionEl = document.getElementById("preview-caption");

    if (counterEl) counterEl.textContent = (idx + 1) + " / " + shots.length;
    if (captionEl) captionEl.textContent = shot.caption[currentLang];

    if (tabsEl) {
      tabsEl.innerHTML = shots.map(function (s, i) {
        return (
          '<button type="button" class="preview-tab" role="tab" aria-selected="' +
          (i === idx ? "true" : "false") +
          '" data-shot-index="' + i + '">' +
          escapeHtml(s.tab[currentLang]) +
          "</button>"
        );
      }).join("");
    }

    if (imgEl && frameEl) {
      var targetUrl = resolveShotUrl(shot);
      if (imgEl.getAttribute("src") !== targetUrl) {
        frameEl.classList.add("is-loading");
        imgEl.onload = function () { frameEl.classList.remove("is-loading"); };
        imgEl.onerror = function () { frameEl.classList.remove("is-loading"); };
        imgEl.src = targetUrl;
      }
      imgEl.alt = p.name + " - " + shot.caption[currentLang];
    }
  }

  function renderDetailModal() {
    var p = detailState.project;
    if (!p) return;

    var dict = I18N[currentLang];
    var barCodeEl = document.getElementById("detail-bar-code");
    var logoEl = document.getElementById("detail-logo");
    var titleEl = document.getElementById("detail-title");
    var verEl = document.getElementById("detail-version");
    var stackEl = document.getElementById("detail-stack");
    var taglineEl = document.getElementById("detail-tagline");
    var headEl = document.getElementById("detail-highlights-heading");
    var listEl = document.getElementById("detail-highlights");
    var compEl = document.getElementById("detail-companion");
    var platEl = document.getElementById("detail-platforms");
    var actEl = document.getElementById("detail-actions");
    var closeBtn = document.getElementById("detail-close");
    var prevBtn = document.getElementById("preview-prev");
    var nextBtn = document.getElementById("preview-next");

    if (barCodeEl) barCodeEl.textContent = p.stampNo + " · " + p.name + " · " + dict["detail.badgeSuffix"];
    if (logoEl) {
      logoEl.src = p.logo;
      logoEl.alt = p.name + " logo";
    }
    if (titleEl) titleEl.textContent = p.name;
    if (verEl) verEl.textContent = p.version;
    if (stackEl) stackEl.textContent = p.stackNote;
    if (taglineEl) taglineEl.textContent = p.summary[currentLang];
    if (headEl) headEl.textContent = dict["detail.highlights"];
    if (closeBtn) closeBtn.setAttribute("aria-label", dict["detail.close"]);
    if (prevBtn) prevBtn.setAttribute("aria-label", dict["detail.prev"]);
    if (nextBtn) nextBtn.setAttribute("aria-label", dict["detail.next"]);

    if (listEl) {
      listEl.innerHTML = p.highlights[currentLang].map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      }).join("");
    }

    if (compEl) {
      if (p.companionInfo) {
        compEl.hidden = false;
        compEl.innerHTML =
          "<span>" + escapeHtml(p.companionInfo[currentLang]) + "</span>" +
          '<a class="card-link" href="' + escapeHtml(p.companionInfo.url) + '" target="_blank" rel="noopener">' +
            "<span>" + escapeHtml(p.companionInfo.linkLabel[currentLang]) + '</span><span aria-hidden="true">↗</span>' +
          "</a>";
      } else {
        compEl.hidden = true;
        compEl.innerHTML = "";
      }
    }

    if (platEl) {
      platEl.innerHTML = p.platforms[currentLang].map(function (plat) {
        return '<span class="platform-pill">' + escapeHtml(plat) + "</span>";
      }).join("");
    }

    if (actEl) {
      actEl.innerHTML = p.links.map(function (lnk) {
        var cls = lnk.primary ? "card-link card-link--primary" : "card-link";
        return (
          '<a class="' + cls + '" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener">' +
            "<span>" + escapeHtml(lnk.label[currentLang]) + '</span><span aria-hidden="true">↗</span>' +
          "</a>"
        );
      }).join("");
    }

    renderDetailShot();
  }

  function openDetail(projectId, triggerEl) {
    var project = PROJECTS.find(function (p) { return p.id === projectId; });
    if (!project) return;

    detailState.project = project;
    detailState.shotIndex = 0;
    detailState.triggerEl = triggerEl || null;

    var modal = document.getElementById("detail-modal");
    if (!modal) return;
    renderDetailModal();
    modal.hidden = false;
    document.body.classList.add("modal-open");

    var closeBtn = document.getElementById("detail-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var modal = document.getElementById("detail-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    detailState.project = null;
    if (detailState.triggerEl && typeof detailState.triggerEl.focus === "function") {
      detailState.triggerEl.focus();
    }
    detailState.triggerEl = null;
  }

  function stepShot(delta) {
    if (!detailState.project || !(detailState.project.screenshots || []).length) return;
    detailState.shotIndex += delta;
    renderDetailShot();
  }

  /* ==================== Build-Time Static Versions ==================== */
  function applyStaticVersions() {
    PROJECTS.forEach(function (p) {
      var v = STATIC_VERSIONS[p.id];
      if (v && typeof v === "string") {
        p.version = v;
      }
      if (p.guiVersionId && STATIC_VERSIONS[p.guiVersionId]) {
        p.guiVersion = STATIC_VERSIONS[p.guiVersionId];
      }
    });
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    try {
      localStorage.setItem("bna_home_lang", currentLang);
    } catch (e) {}

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    var dict = I18N[currentLang];
    document.title = dict["page.title"];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    var btnZh = document.getElementById("lang-zh");
    var btnEn = document.getElementById("lang-en");
    if (btnZh && btnEn) {
      btnZh.setAttribute("aria-pressed", currentLang === "zh" ? "true" : "false");
      btnEn.setAttribute("aria-pressed", currentLang === "en" ? "true" : "false");
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.setAttribute("title", dict["theme.toggle"]);
      themeBtn.setAttribute("aria-label", dict["theme.toggle"]);
    }

    var mascotBtn = document.getElementById("mascot-btn");
    if (mascotBtn) {
      mascotBtn.setAttribute("aria-label", dict["mascot.pokeAria"]);
    }

    var navSponsor = document.getElementById("nav-sponsor");
    if (navSponsor) {
      navSponsor.setAttribute(
        "href",
        currentLang === "en" ? "https://ko-fi.com/beingnoability" : "https://afdian.com/a/BeingNoAbility"
      );
    }

    renderFilterLabels();
    renderQuote();
    renderProjects();
    if (detailState.project) renderDetailModal();
  }

  function updateThemeIcon() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    var sun = document.getElementById("icon-sun");
    var moon = document.getElementById("icon-moon");
    if (sun && moon) {
      sun.style.display = isDark ? "block" : "none";
      moon.style.display = isDark ? "none" : "block";
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("bna_home_theme", next);
    } catch (e) {}
    updateThemeIcon();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btnZh = document.getElementById("lang-zh");
    var btnEn = document.getElementById("lang-en");
    if (btnZh) btnZh.addEventListener("click", function () { applyLang("zh"); });
    if (btnEn) btnEn.addEventListener("click", function () { applyLang("en"); });

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    var pokeBtn = document.getElementById("poke-btn");
    var mascotBtn = document.getElementById("mascot-btn");
    if (pokeBtn) pokeBtn.addEventListener("click", pokeCat);
    if (mascotBtn) mascotBtn.addEventListener("click", pokeCat);

    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentCategory = btn.getAttribute("data-filter") || "all";
        document.querySelectorAll("[data-filter]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderProjects();
      });
    });

    var grid = document.getElementById("projects-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-detail-id]");
        if (btn) {
          openDetail(btn.getAttribute("data-detail-id"), btn);
        }
      });
    }

    var backdrop = document.getElementById("detail-backdrop");
    var closeBtn = document.getElementById("detail-close");
    var prevBtn = document.getElementById("preview-prev");
    var nextBtn = document.getElementById("preview-next");
    var tabsEl = document.getElementById("preview-tabs");

    if (backdrop) backdrop.addEventListener("click", closeDetail);
    if (closeBtn) closeBtn.addEventListener("click", closeDetail);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepShot(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepShot(1); });
    if (tabsEl) {
      tabsEl.addEventListener("click", function (e) {
        var tab = e.target.closest("[data-shot-index]");
        if (tab) {
          detailState.shotIndex = Number(tab.getAttribute("data-shot-index")) || 0;
          renderDetailShot();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!detailState.project) return;
      if (e.key === "Escape") closeDetail();
      else if (e.key === "ArrowLeft") stepShot(-1);
      else if (e.key === "ArrowRight") stepShot(1);
    });

    applyStaticVersions();
    updateThemeIcon();
    applyLang(detectInitialLang());
  });
})();
