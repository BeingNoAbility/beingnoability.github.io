(function () {
  "use strict";

  var STATIC_VERSIONS = window.__BNA_VERSIONS__ || {};

  var QUOTES = {
    zh: [
      "名字叫「无能力者 (Lv.0)」，没有超能力，只能窝在电脑前一行行把小工具搓得软乎顺手啦～",
      "喵呜…小铃铛响啦！NAS 顶上暖烘烘的，既然把我戳醒了，就去挑一张喜欢的明信片带走嘛 (´｡• ω •｡`)",
      "NAS 里的番剧和漫画越囤越多……松鼠党应该都懂这种满满当当的安全感吧！",
      "能悄悄贴两行小代码换好看皮肤的事，才不舍得让你重装整个服务端呢 (｀・ω・´)",
      "原版 mpv 很好用，就是手改配置太折腾啦——干脆给它搭个软乎面板和插件小铺！",
      "在主力机里搭个超乖的原生 Linux 和容器小窝，不碰相册、卸载连灰都不留，折腾起来超安心～",
      "深夜修完最后一个小细节、看着界面丝滑跑起来的瞬间，快乐完全不亚于单抽出金 ✦",
      "这里每只小家伙都是我自己每天在用的，哪里不贴手我自己第一个受不了！",
      "有好玩的脑洞或者抓到了野生小 Bug？随时来 GitHub 拍拍我，看到都会回哒～"
    ],
    en: [
      "Named 'BeingNoAbility (Lv.0)' — zero superpowers here, just gently crafting comfy daily tools line by line~",
      "Mrow… my little bell rang! The NAS top is so toasty, since you booped me awake go grab a postcard below~ (´｡• ω •｡`)",
      "My NAS anime backlog grows way faster than I can watch it... fellow data hoarders know that cozy peace of mind!",
      "If 2 tiny lines of code can give your drive a sparkly makeover, nobody should suffer a server reinstall (｀・ω・´)",
      "Stock mpv is awesome, just scary to configure by hand — so I built a cozy panel and plugin shop for it!",
      "A super well-behaved native Linux + container nook on your phone that never peeks at photos and leaves zero dust~",
      "Squashing that last 2 AM UI stutter hits with the exact same dopamine rush as pulling an SSR ✦",
      "Every little app here is something I use at home daily — if it's clunky, I'm the very first victim!",
      "Got a fun idea or spotted a wild little bug? Come boop me on GitHub anytime!"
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
      badge: { zh: "插件小铺", en: "Plugin Shop" },
      friendlyPlatforms: {
        zh: "电脑三端 · 手机扫码遥控",
        en: "Win / Mac / Linux · QR Phone Remote"
      },
      summary: {
        zh: "不用再对着黑框手改 mpv.conf 啦！滑滑按钮调画质、逛 32 款签名插件铺，躺床上拿手机扫码就能切集～",
        en: "No more hand-editing scary mpv.conf files! Slide knobs for quality, browse 32 signed plugins & pilot playback from bed by phone~"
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
          label: { zh: "逛插件铺", en: "Visit Shop" }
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
        zh: "干干净净不抢戏的安卓 / 电视目录小播放器，点开文件夹就能看，追番时再把弹幕和 Bangumi 剧评接进来！",
        en: "A sweet, quiet Android & TV folder player that skips poster clutter — pop in Danmaku & Bangumi episode chats whenever you want!"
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
          label: { zh: "抱走 APK", en: "Grab APK" }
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
        zh: "把 OpenList / WebDAV 变成三端小影院：电脑双栏、手机单手刷、电视铺满海报墙，压缩包漫画免解压直接翻页～",
        en: "Turns OpenList & WebDAV into a comfy 3-screen cinema: dual-pane PC, one-hand phone, TV poster wall & instant zipped manga~"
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
          label: { zh: "带回家", en: "Take Home" }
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
      badge: { zh: "两行换装", en: "2-Line Skin" },
      friendlyPlatforms: {
        zh: "网页即装即用 · 全端自适应",
        en: "2-Line Web Plugin · Mobile & Desktop PWA"
      },
      summary: {
        zh: "悄悄贴上 2 行小代码，不惊动服务端，网盘立马按你的苹果 / 安卓 / Win11 设备换上通透毛玻璃新皮肤！",
        en: "Tuck in 2 tiny lines without waking your server and watch your cloud drive slip into frosty Apple, Material 3, or Win11 outfits!"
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
          label: { zh: "进换装间", en: "Dress-Up" }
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
      badge: { zh: "暖心NAS", en: "Sweet NAS" },
      friendlyPlatforms: {
        zh: "电脑三端 · Android 手机",
        en: "Win / Mac / Linux · Android"
      },
      summary: {
        zh: "给 TrueNAS 戴上软乎乎的翻译帽：硬盘温度和 3-2-1 备份像家电面板一样好懂，点下只读锁就不怕手滑啦～",
        en: "Puts a cozy translator hat on TrueNAS: drive temps & 3-2-1 backups look clear as home appliances, plus a slip-proof Read-Only Lock~"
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
      badge: { zh: "奶茶装机", en: "Boba USB" },
      friendlyPlatforms: {
        zh: "网页配方屋 · 桌面 & CLI",
        en: "Web Recipe Shop · Desktop & CLI"
      },
      summary: {
        zh: "装机也能像点奶茶选配料！刷盘前先看桌面长啥样，一键烤出 Ubuntu 26.04 启动盘或随身固态小电脑～",
        en: "Build Linux like ordering boba! Peek at your desktop first, pick toppings & drivers, then bake an Ubuntu 26.04 USB or pocket SSD~"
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
          label: { zh: "调个配方", en: "Mix Recipe" }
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
      badge: { zh: "乖巧Linux", en: "Cozy Linux" },
      friendlyPlatforms: {
        zh: "Android 13–16+ · KernelSU",
        en: "Android 13–16+ · KernelSU Root"
      },
      summary: {
        zh: "在 KernelSU 手机里搭一个超乖的原生 Linux + 容器小窝：不改内核、不偷看相册，不想用了卸载连灰都不留！",
        en: "A super well-behaved native Linux + container nook inside KernelSU Android: zero kernel pokes, never peeks at photos, leaves zero dust!"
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
          label: { zh: "抱走 APK", en: "Grab APK" }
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
      badge: { zh: "软件货架", en: "App Shelf" },
      friendlyPlatforms: {
        zh: "网页直用 · 四端包 · 可 Fork",
        en: "Web App · 4 OSes · 1-Click Fork"
      },
      summary: {
        zh: "零花钱还能一键 Fork 的开源软件小货架：四端官方包都过防伪体检，10ms 查新版，换机清单一键揣进兜里～",
        en: "A free forkable open-source goodie shelf: safety-checked installers for 4 OSes, 10ms version radar & pocketable new-PC lists~"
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
          label: { zh: "逛逛货架", en: "Browse Shelf" }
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
      badge: { zh: "溜回家里", en: "Sneak Home" },
      friendlyPlatforms: {
        zh: "浏览器点开即连 · 全平台服务",
        en: "Any Modern Browser · Cross-Platform"
      },
      summary: {
        zh: "甩条链接给朋友，普通浏览器点开就能加密溜回你家 NAS 和本地 AI（Ollama、ComfyUI），免装 VPN；还配了傻瓜桌面小开关！",
        en: "Toss a friend a plain link to sneak straight into your home NAS or local AI (Ollama / ComfyUI) via browser — zero VPNs, plus a friendly desktop switch!"
      },
      guiSummary: {
        zh: "给不想碰黑框框的你准备的官方桌面小面板：点几下选好服务，还能看实时速度波浪线、发单文件和扫码收链接～",
        en: "A gentle desktop switchboard for folks who hate terminals: presets, live speed squiggles, quick file drop & QR passbook~"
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
      "page.title": "BeingNoAbility 的晴空手搓小窝 ✦ 懒猫开源手账",
      "brand.lvl": "LV.0",
      "nav.webTools": "免装试玩",
      "nav.projects": "明信片摊",
      "nav.sponsor": "投喂奶茶 ♡",
      "theme.toggle": "切换晴空 / 星夜模式",
      "mascot.pokeAria": "戳醒趴在 NAS 上睡懒觉的小猫",
      "hero.eyebrow": "晴空小邮筒 · Lv.0 软绵绵开源手账",
      "hero.titleLead": "嗨呀，欢迎钻进我的",
      "hero.titleGrad": "晴空手搓小窝",
      "hero.lede": "我是 BeingNoAbility（Lv.0 无能力者）～讨厌乱弹窗的全家桶和烦人云账号，平时宅家追番、撸 NAS、给手机和 U 盘装 Linux 时，顺手把趁手的小家伙们都捏得圆润好用、免费开源分享给你！",
      "trait.1": "乖乖本地跑 · 零云账号",
      "trait.2": "电脑手机电视都贴手",
      "trait.3": "点点按钮就好啦",
      "atelier.kicker": "SKY POST · CAT DIARY",
      "atelier.from": "FROM: 暖呼呼猫窝 · 9 只小物",
      "vn.speaker": "趴在 NAS 上的猫 ♡",
      "vn.poke": "戳醒我",
      "quick.label": "点开就能玩",
      "quick.mpvhub": "mpvhub 插件小铺",
      "quick.reldock": "RelDock 软件货架",
      "quick.gfl": "GoForLinux 配方屋",
      "quick.olgDemo": "OpenList-Glass 换装间",
      "quick.olgGen": "两行换肤生成",
      "quick.wrtc": "连回家小助手",
      "projects.title": "小物明信片摊",
      "projects.sub": "点任意卡片的「看图 & 详情」，偷看每个小家伙的真机模样～",
      "filter.all": "全都看",
      "filter.media": "追番影音",
      "filter.homelab": "NAS · 折腾",
      "filter.connect": "连回家",
      "card.details": "看详情",
      "card.detailsShots": "看图 & 详情",
      "gui.note": "♡ 贴心附赠 · 怕敲命令专用的小开关",
      "gui.download": "下载懒人桌面版",
      "gui.repo": "GUI 仓库",
      "detail.badgeSuffix": "明信片手账",
      "detail.highlights": "亮点笔记",
      "detail.close": "关闭详情",
      "detail.prev": "上一张",
      "detail.next": "下一张",
      "footer.copy": "BeingNoAbility 的晴空小窝 · 愿你今天也被干净可爱的好工具治愈 ♡",
      "footer.afdian": "爱发电 ♡"
    },
    en: {
      "page.title": "BeingNoAbility's Fluffy App Hideout ✦ Sleepy Cat Journal",
      "brand.lvl": "LV.0",
      "nav.webTools": "Play Live",
      "nav.projects": "Postcards",
      "nav.sponsor": "Ko-fi ♡",
      "theme.toggle": "Switch Sky / Starlight theme",
      "mascot.pokeAria": "Boop the sleepy cat napping on the NAS",
      "hero.eyebrow": "Sky Mailbox · Lv.0 Fluffy Open-Source Diary",
      "hero.titleLead": "Hihi! Come curl up in my",
      "hero.titleGrad": "Fluffy App Hideout",
      "hero.lede": "I'm BeingNoAbility (Lv.0)~ Not a fan of noisy suites or nagging cloud logins, so I squish all 9 local-first apps I use for anime, NAS & Linux into comfy, free open-source goodies for you!",
      "trait.1": "Cozy Local · No Login",
      "trait.2": "Comfy on Every Screen",
      "trait.3": "Tap Buttons, Skip CLI",
      "atelier.kicker": "SKY POST · CAT DIARY",
      "atelier.from": "FROM: Warm NAS Nap · 9 Apps",
      "vn.speaker": "Sleepy NAS Cat ♡",
      "vn.poke": "Boop",
      "quick.label": "Click & Play",
      "quick.mpvhub": "mpvhub Store",
      "quick.reldock": "RelDock Shelf",
      "quick.gfl": "GoForLinux Recipes",
      "quick.olgDemo": "OpenList-Glass Demo",
      "quick.olgGen": "2-Line Skin",
      "quick.wrtc": "WebRTC Helper",
      "projects.title": "Postcard Stand",
      "projects.sub": "Tap Peek & Info on any card to see real screenshots and cute little details~",
      "filter.all": "All",
      "filter.media": "Anime & Media",
      "filter.homelab": "NAS & Tinkering",
      "filter.connect": "Tunnel Home",
      "card.details": "Info",
      "card.detailsShots": "Peek & Info",
      "gui.note": "♡ Sweet Bonus · Friendly Desktop Switch",
      "gui.download": "Download Desktop GUI",
      "gui.repo": "GUI Repo",
      "detail.badgeSuffix": "CAT POSTCARD",
      "detail.highlights": "Highlights",
      "detail.close": "Close details",
      "detail.prev": "Previous screenshot",
      "detail.next": "Next screenshot",
      "footer.copy": "BeingNoAbility's Fluffy Hideout · Hope a tidy little tool brightens your day ♡",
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
    return escaped.replace(/(\(｀・ω・´\)|\(｡･ω･｡\)ﾉ♡|\(´｡• ω •｡`\))/g, '<span class="nowrap">$1</span>');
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
