(function () {
  "use strict";

  var QUOTES = {
    zh: [
      "名字叫「无能力者 (Lv.0)」，没有超能力，只能靠一行行手搓代码通关日常啦。",
      "NAS 里的番剧和漫画囤得比看得还快……松鼠党应该都懂这种安全感吧！",
      "能用两行代码换上好看皮肤的事，绝不让你重装整个服务端 (｀・ω・´)",
      "把电脑上密密麻麻的小按钮原封不动塞进手机和电视，真的是一种酷刑…",
      "深夜改完最后一个小细节、看着界面丝滑跑起来的感觉，爽感不亚于单抽出金 ✦",
      "这里所有工具都是我自己每天在用的，哪里不顺手我自己第一个受不了。",
      "有好玩的脑洞或者抓到了野生 Bug？随时来 GitHub 拍拍我，看到都会回～"
    ],
    en: [
      "Named 'BeingNoAbility (Lv.0)' — no superpowers here, just crafting cozy tools to clear daily life.",
      "My NAS anime backlog grows way faster than I can watch it... fellow data hoarders understand that peace of mind!",
      "If 2 lines of code can give your cloud drive a glass makeover, nobody should have to reinstall a server (｀・ω・´)",
      "Cramming tiny desktop buttons onto a phone or living-room TV remote really ought to be illegal...",
      "Squashing that last 2 AM UI stutter hits with the exact same dopamine rush as pulling an SSR ✦",
      "Every app here is something I actually use at home every day — if it's annoying, I'm the first victim.",
      "Got a fun idea or spotted a wild bug? Come say hi on GitHub anytime!"
    ]
  };

  var PROJECTS = [
    {
      id: "orbis",
      name: "Orbis",
      version: "v3.0.3",
      category: "media",
      logo: "assets/logos/orbis.svg",
      accent: "linear-gradient(90deg, #38bdf8, #6366f1, #ec4899)",
      nickname: {
        zh: "✦ 囤番 & 网盘松鼠党的三端追剧管家",
        en: "✦ Multi-Screen Anime, Media & Cloud Drive Companion"
      },
      story: {
        zh: "家里网盘和 NAS 攒了一堆番剧、电影和漫画，但很多客户端要么长得像上世纪表格，要么在电视上根本没法用遥控器点——于是专门给三种屏幕各搓了一套顺手界面：",
        en: "Built for folks with a NAS or OpenList full of anime, movies, and manga who want an app that feels native on every screen:"
      },
      highlights: {
        zh: [
          "电脑上是效率拉满的多标签 + 左右双栏；手机上单手滑着逛；到了客厅电视直接变身海报墙影院，手机扫个码就能配好",
          "看图、看 PDF、甚至压缩包里的漫画都能免下载直接点开翻页，不用苦等整个大包拖回本地",
          "对追番党超友好：4K HDR、高规格音轨、花哨的 .ass 特效字幕和蓝光原盘字幕都能丝滑直出，换设备还能接着上次进度看"
        ],
        en: [
          "Dual-pane tabs on desktop, single-hand swipe navigation on mobile, and a 10-foot poster cinema wall with QR pairing on Android TV",
          "Flip through photo galleries, PDFs, and zipped manga/comics right away without waiting to download the whole archive",
          "Anime-fan friendly: plays 4K HDR, stylized .ass anime subtitles, and Blu-ray PGS subs smoothly while syncing watch progress"
        ]
      },
      platforms: {
        zh: ["电脑 Win / Mac / Linux", "手机 & 平板", "客厅 Android TV"],
        en: ["Win / Mac / Linux", "Android & iOS", "Android TV"]
      },
      stackNote: "Flutter + Rust · GPL-3.0",
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/Orbis/releases",
          label: { zh: "下载安装包", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/Orbis",
          label: { zh: "去仓库看看", en: "GitHub" }
        }
      ]
    },
    {
      id: "openlist-glass",
      name: "OpenList-Glass",
      version: "v1.1.3",
      category: "media",
      logo: "assets/logos/openlist-glass.svg",
      accent: "linear-gradient(90deg, #0ea5e9, #6366f1, #a855f7)",
      nickname: {
        zh: "♡ 两行代码给网盘换上毛玻璃新衣服",
        en: "♡ 2-Line Frosted-Glass Makeover for OpenList"
      },
      story: {
        zh: "嫌自建的 OpenList 默认网页太素、手机点起来不够顺手？不用改服务器，也不用折腾重装，去后台粘贴两行代码就能原地变身：",
        en: "Think the default OpenList web page looks a bit plain? Paste just 2 lines in the admin head — zero server modifications needed:"
      },
      highlights: {
        zh: [
          "超级省心：访客用苹果打开就是灵动毛玻璃，安卓打开是柔和圆角卡片，Windows 打开就像原生资源管理器",
          "自带丝滑的相册看图灯箱、手机单手悬浮底栏和电脑左侧目录树，还能直接装到手机桌面上当 App 用",
          "完全不碰网盘后台数据，哪天看腻了删掉那两行代码，一秒钟恢复原样，没有任何心理负担"
        ],
        en: [
          "Chameleon skins: automatically dresses up in Apple frosted glass on iPhone/Mac, Material 3 on Android, or Fluent mica on Windows",
          "Adds a smooth photo lightbox, one-handed mobile bottom dock, desktop folder tree, and installable PWA app feel",
          "100% reversible and non-intrusive — delete those 2 lines anytime to go right back to stock"
        ]
      },
      platforms: {
        zh: ["网页即装即用", "手机 / 电脑自适应"],
        en: ["2-Line Web Plugin", "Mobile & Desktop PWA"]
      },
      stackNote: "TypeScript · ~40KB · MIT",
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/OpenList-Glass/demo/",
          label: { zh: "在线戳戳 Demo", en: "Live Demo" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/OpenList-Glass/",
          label: { zh: "生成两行代码", en: "Configurator" }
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
      name: "PoolDeck",
      version: "v1.2.5",
      category: "homelab",
      logo: "assets/logos/pooldeck.svg",
      accent: "linear-gradient(90deg, #14b8a6, #38bdf8, #f59e0b)",
      nickname: {
        zh: "🏠 说人话的家庭 TrueNAS 仪表盘",
        en: "🏠 Plain-Language Control Deck for Home TrueNAS"
      },
      story: {
        zh: "TrueNAS 存东西很稳，但原版后台满屏硬核英文缩写实在太劝退了。PoolDeck 给它配了一块清爽、温和、说大白话的本地面板：",
        en: "TrueNAS is rock-solid, but its stock enterprise UI can feel intimidating at home. PoolDeck wraps it in a calm, plain-language deck:"
      },
      highlights: {
        zh: [
          "像看家电面板一样直观：哪块硬盘发热了、家里人的共享文件夹怎么分权限、重要照片有没有做好多重备份，全都一目了然",
          "防手滑拉满：刚连上默认是「只读围观模式」，真要改设置前还会先弹一张大白话预览单给你确认，不怕点错把阵列搞崩",
          "不改 NAS 系统里的一行代码，也不用注册任何云端账号，完全在你自己家里局域网安静运行"
        ],
        en: [
          "See visual drive bays & temps, manage family shared spaces, check 3-2-1 backups, and browse 570+ apps without cryptic jargon",
          "Anti-oops by design: starts in Read-Only mode and previews every change in plain words before touching anything",
          "Modifies zero bytes of your TrueNAS OS and uses zero cloud accounts or telemetry — 100% local"
        ]
      },
      platforms: {
        zh: ["Windows / macOS / Linux", "Android 手机"],
        en: ["Win / Mac / Linux", "Android"]
      },
      stackNote: "Flutter · Apache-2.0",
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/PoolDeck/releases",
          label: { zh: "下载客户端", en: "Download" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/PoolDeck",
          label: { zh: "去仓库看看", en: "GitHub" }
        }
      ]
    },
    {
      id: "goforlinux",
      name: "GoForLinux",
      version: "v0.4.0",
      category: "homelab",
      logo: "assets/logos/goforlinux.svg",
      accent: "linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)",
      nickname: {
        zh: "🐧 像点奶茶选配料一样捏个随身 Linux",
        en: "🐧 Customize Bootable & Portable Linux Like Ordering Boba"
      },
      story: {
        zh: "想装双系统、或者把整个 Linux 游戏/开发桌面塞进移动固态硬盘随身带走，却懒得每次重装完再查半天教程配驱动、换国内源和装输入法？",
        en: "Want a dual-boot installer or a plug-and-boot Linux SSD workstation in your pocket without hours of post-install driver setup?"
      },
      highlights: {
        zh: [
          "先选配料再刷盘：在界面里勾好系统（Ubuntu、Fedora KDE 或自带 Steam 游戏环境的 Bazzite）、中文输入法、N 卡驱动、Wi-Fi 和常用软件",
          "插进移动固态硬盘就能做成即插即用的「随身个人电脑」，随便借台电脑插上开机就是你熟悉的桌面和文件，不改原电脑分区",
          "刷盘前还会贴心地测一下 U 盘读写速度，帮你避开买到慢速假盘卡成 PPT 的坑"
        ],
        en: [
          "Pick toppings upfront: choose Ubuntu, Fedora KDE, or gamer-ready Bazzite with input methods, NVIDIA drivers, Wi-Fi, and favorite apps pre-checked",
          "Flash a persistent 'Linux To Go' onto an external USB SSD — plug into any PC to boot your own workspace without touching its internal drive",
          "Includes an online browser Recipe Workshop so you can share your setup as a simple link"
        ]
      },
      platforms: {
        zh: ["网页配方屋", "Win / Mac / Linux 桌面端"],
        en: ["Web Recipe Workshop", "Win / Mac / Linux"]
      },
      stackNote: "Rust + Tauri · MIT",
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/GoForLinux/",
          label: { zh: "去网页捏个配方", en: "Recipe Workshop" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux/releases",
          label: { zh: "下载刷盘工具", en: "Download App" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "webrtc-gateway",
      name: "WebRTC-Gateway",
      version: "v5.0.3",
      category: "connect",
      logo: "assets/logos/webrtc-gateway.svg",
      accent: "linear-gradient(90deg, #38bdf8, #818cf8, #f472b6)",
      nickname: {
        zh: "🔗 人在外面，发条链接就能免装软件连回家",
        en: "🔗 Connect Home from Any Browser with Zero Client Install"
      },
      story: {
        zh: "出门在外想打开家里的 NAS、本地跑的 AI（Ollama / ComfyUI）或影音库，或者想临时把某个文件夹发给朋友看，但不想逼朋友装组网软件：",
        en: "Open your home NAS, local AI (Ollama / ComfyUI), or media library on the go — or share a folder with friends without making them install a VPN:"
      },
      highlights: {
        zh: [
          "对方只要有普通浏览器就能点开直连，不用装任何客户端、插件或证书，手机电脑点开即用",
          "省钱又安心：公网小服务器只负责帮两边牵个线，真正传文件、看网页走的是浏览器到你家电脑的加密直连，密码也绝不经过服务器",
          "连接后点一下右下角小浮球，就能随手发出一张「限时、只读、随时可作废」的访客临时通行证"
        ],
        en: [
          "Friends just click a link in Chrome/Safari/Edge — zero client apps, VPNs, or certificates to install",
          "Private & wallet-friendly: the tiny signaling server only introduces both sides; actual data and passwords stay strictly peer-to-peer",
          "Mint temporary, read-only, revocable guest links in one click right from the floating browser orb"
        ]
      },
      platforms: {
        zh: ["任意浏览器免装直连", "Linux / Win / Mac / Docker"],
        en: ["Any Modern Browser", "Linux / Win / Mac / Docker"]
      },
      stackNote: "Go + WebRTC · MIT",
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/WebRTC-Gateway/",
          label: { zh: "使用指南", en: "Guide & Docs" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/WebRTC-Gateway/guide/config-generator",
          label: { zh: "配置生成器", en: "Config Helper" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway",
          label: { zh: "GitHub", en: "GitHub" }
        }
      ]
    },
    {
      id: "webrtc-gateway-gui",
      name: "WebRTC-Gateway-GUI",
      version: "v1.6.0",
      category: "connect",
      logo: "assets/logos/webrtc-gateway.svg",
      isGuiVariant: true,
      accent: "linear-gradient(90deg, #a855f7, #ec4899, #38bdf8)",
      nickname: {
        zh: "🖥️ 告别黑框框命令行的桌面懒人开关",
        en: "🖥️ Cozy Desktop Switchboard for WebRTC-Gateway"
      },
      story: {
        zh: "不想记命令行参数、也不想手写配置文件？这是给桌面用户准备的图形化懒人包，下载解压就能直接跑：",
        en: "Don't feel like typing terminal flags or editing YAML files? Unpack this desktop companion and share local services in clicks:"
      },
      highlights: {
        zh: [
          "自带核心程序和 Ollama、ComfyUI、Jellyfin、家用 NAS 等常用端口预设，选个文件夹或服务、拨一下开关就搞定",
          "发出去过哪些临时分享链接都有清清楚楚的本地小账本，支持生成手机扫码二维码，不想分享了随时一键收回",
          "塞进 U 盘新建个标记文件就能变成绿色便携版，平时安静缩在系统托盘里不打扰"
        ],
        en: [
          "Bundles the core binary and presets for Ollama, ComfyUI, Jellyfin, and NAS — pick a folder or service and flip the switch",
          "Keeps a tidy local ledger of every temporary link & QR code you've shared so you can revoke access in one click",
          "Supports USB portable mode and sits quietly in your system tray"
        ]
      },
      platforms: {
        zh: ["Windows", "macOS", "Linux 桌面端"],
        en: ["Windows", "macOS", "Linux Desktop"]
      },
      stackNote: "Flutter · MIT",
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway-GUI/releases",
          label: { zh: "下载懒人桌面版", en: "Download GUI" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway-GUI",
          label: { zh: "去仓库看看", en: "GitHub" }
        }
      ]
    }
  ];

  var I18N = {
    zh: {
      "page.title": "BeingNoAbility 的手搓小窝 ✦ 好用顺手的个人开源小工具集",
      "brand.lvl": "Lv.0 手搓小窝",
      "nav.projects": "手搓小玩意",
      "nav.ecosystem": "宅家拼图",
      "nav.principles": "一点小执念",
      "nav.sponsor": "请喝奶茶 ♡",
      "theme.toggle": "切换晴空 / 夜猫模式",
      "hero.eyebrow": "Lv.0 无能力者的自留地 · Cozy Indie Atelier",
      "hero.titleLead": "你好呀，欢迎来到我的",
      "hero.titleGrad": "手搓软件小窝",
      "hero.lede": "ID 叫 BeingNoAbility（无能力者）。平时喜欢宅家折腾 NAS、装机和囤番看漫画。因为实在受不了臃肿难看的全家桶、动不动就逼人注册的云账号，还有把电脑密密麻麻的小按钮硬塞进手机和电视的反人类设计——干脆利用业余时间，把平时自己每天真正在用的小工具一个个捏出来，顺便开源分享给有同样烦恼的朋友。",
      "trait.1": "✦ 囤番 & 本地松鼠党",
      "trait.2": "♡ 颜控 · 毛玻璃爱好者",
      "trait.3": "♪ 能点一下绝不敲十行命令",
      "hero.ctaProjects": "看看我搓了啥 ✦",
      "hero.ctaWebTools": "网页直接玩 Demo",
      "hero.ctaGithub": "去 GitHub 串门",
      "atelier.badge": "小窝实时状态 · 营业中",
      "rpg.k1": "日常状态",
      "rpg.v1": "边补番边修小细节",
      "rpg.k2": "天敌克星",
      "rpg.v2": "强制登录 / 满屏广告 / 丑界面",
      "rpg.k3": "当前掉落",
      "rpg.v3": "6 件趁手开源小装备",
      "vn.speaker": "💬 趴在热乎 NAS 上的猫猫 · 碎碎念",
      "vn.poke": "戳一戳 ✦ 换一句",
      "quick.title": "✦ 不用装软件 · 点开网页就能直接玩",
      "quick.sub": "不想下安装包？下面这四个网页小工坊打开浏览器就能体验",
      "quick.gfl.title": "GoForLinux 系统配方屋",
      "quick.gfl.desc": "像点奶茶加料一样勾好系统和常用软件，一键生成装机分享链接",
      "quick.olgDemo.title": "OpenList-Glass 换装试衣间",
      "quick.olgDemo.desc": "在线乱戳苹果 / 安卓 / Win11 三套毛玻璃皮肤和丝滑看图灯箱",
      "quick.olgGen.title": "网盘两行代码生成器",
      "quick.olgGen.desc": "挑个顺眼的氛围背景和紧凑度，复制两行代码贴进后台就搞定",
      "quick.wrtc.title": "连回家配置小助手",
      "quick.wrtc.desc": "不用背配置参数，填几个空就能生成连回家里电脑的配置单",
      "projects.title": "✦ 我手搓的这 6 个小玩意儿",
      "projects.sub": "没有复杂的商业套路，全是平时自己在家里用着顺手、打磨干净的小工具。",
      "filter.all": "全部装备 (6)",
      "filter.media": "🎬 追番与网盘 (2)",
      "filter.connect": "🔗 出门连回家 (2)",
      "filter.homelab": "🏠 NAS 与装机 (2)",
      "eco.title": "✦ 宅家数字小窝是怎么拼起来的？",
      "eco.sub": "这几个工具凑在一起，刚好就是我自己每天在家最舒服的一套数字生活流：",
      "eco.1.step": "SCENE 01 · 随身工作台",
      "eco.1.title": "揣在兜里的个人系统盘",
      "eco.1.desc": "在网页选好习惯的输入法、驱动和软件刷进移动固态，插哪台电脑开机都是自己熟悉的小窝。",
      "eco.2.step": "SCENE 02 · 家中资料库",
      "eco.2.title": "让人安心的松鼠党小金库",
      "eco.2.desc": "照片、番剧和备份静静躺在家里 NAS，打开大白话面板看一眼硬盘温度和备份绿灯就放心了。",
      "eco.3.step": "SCENE 03 · 窝在沙发追番",
      "eco.3.title": "每块屏幕都有最舒服的姿势",
      "eco.3.desc": "网页端贴两行代码换上毛玻璃皮肤；躺沙发拿电视遥控器点开海报墙，直接看 4K 特效字幕新番。",
      "eco.4.step": "SCENE 04 · 出门在外连回家",
      "eco.4.title": "发张临时通行证就能逛回家",
      "eco.4.desc": "在外面想调家里的 AI 或给朋友发个大文件夹，浏览器点开链接就能直连，用完随时收回。",
      "prin.title": "✦ 做软件时的三点小执念",
      "prin.sub": "虽然只是业余手搓的小作品，但有几件事一直很固执地坚持着：",
      "prin.1.tag": "执念 01 · 安全感",
      "prin.1.title": "自己的数据，就该安安静静待在家里",
      "prin.1.desc": "不搞强制注册云账号、不塞广告也不偷偷上传遥测，更不会乱改你原本好好的服务器系统——工具应该帮忙省心，而不是喧宾夺主。",
      "prin.2.tag": "执念 02 · 顺手度",
      "prin.2.title": "电脑、手机和电视，本来就不该长一个样",
      "prin.2.desc": "电脑上有键鼠就该有双栏和快捷键；手机上要能单手大拇指够得着；躺在客厅沙发拿遥控器点电视，就该是清清楚楚的大海报。",
      "prin.3.tag": "执念 03 · 人话感",
      "prin.3.title": "把折腾留给代码，把轻松和好看留给你",
      "prin.3.desc": "能用两行代码变好看就绝不让你重装后端，能用大白话说清楚就绝不甩一堆吓人的英文缩写，还顺手做好防手滑保护。",
      "footer.copy": "✦ BeingNoAbility 的手搓小窝 · 愿你今天也用上顺手好看的软件",
      "footer.sponsor": "去爱发电投喂一杯奶茶 ♡"
    },
    en: {
      "page.title": "BeingNoAbility's Cozy Lab ✦ Handcrafted Local-First Indie Tools",
      "brand.lvl": "Lv.0 Cozy Lab",
      "nav.projects": "My Gadgets",
      "nav.ecosystem": "Home Setup",
      "nav.principles": "Little Obsessions",
      "nav.sponsor": "Buy Me Boba ♡",
      "theme.toggle": "Switch Day / Night Owl theme",
      "hero.eyebrow": "Lv.0 Indie Maker's Hideout · Cozy Software Lab",
      "hero.titleLead": "Hey there! Welcome to my",
      "hero.titleGrad": "Cozy Handcrafted App Lab",
      "hero.lede": "I go by BeingNoAbility ('Level 0'). When I'm not tinkering with my home NAS or catching up on anime & manga, I'm usually annoyed by bloated apps, forced cloud accounts, and tiny desktop buttons crammed onto phones and TVs — so I spend late nights crafting clean, comfy little open-source tools I actually love using every day.",
      "trait.1": "✦ Anime & Data Hoarder",
      "trait.2": "♡ Sucker for Frosted Glass UI",
      "trait.3": "♪ 1-Click Over 10 Terminal Lines",
      "hero.ctaProjects": "See What I Made ✦",
      "hero.ctaWebTools": "Play Browser Demos",
      "hero.ctaGithub": "Visit My GitHub",
      "atelier.badge": "Atelier Status · Cozy & Online",
      "rpg.k1": "Current Mood",
      "rpg.v1": "Watching anime & polishing UI",
      "rpg.k2": "Natural Enemies",
      "rpg.v2": "Forced logins / Bloatware / Ugly UI",
      "rpg.k3": "Loot Drops",
      "rpg.v3": "6 Free Open-Source Gadgets",
      "vn.speaker": "💬 Sleepy NAS Cat · Random Musing",
      "vn.poke": "Poke Cat ✦ Next",
      "quick.title": "✦ No Install Needed · Play Right in Your Browser",
      "quick.sub": "Don't want to download anything yet? Poke these 4 web workshops directly:",
      "quick.gfl.title": "GoForLinux Recipe Shop",
      "quick.gfl.desc": "Pick Linux distros, drivers, and apps like boba toppings and share a link",
      "quick.olgDemo.title": "OpenList-Glass Fitting Room",
      "quick.olgDemo.desc": "Switch live between Apple, Android, and Win11 glass skins & photo lightbox",
      "quick.olgGen.title": "2-Line Snippet Maker",
      "quick.olgGen.desc": "Pick your favorite cozy backdrop and copy 2 lines into your OpenList admin",
      "quick.wrtc.title": "Connect-Home Config Helper",
      "quick.wrtc.desc": "Fill in a few blanks to generate a ready-to-run home P2P config",
      "projects.title": "✦ 6 Little Gadgets I Crafted by Hand",
      "projects.sub": "Zero corporate fluff — just calm, fast, everyday tools built for my own room and shared freely.",
      "filter.all": "All Gear (6)",
      "filter.media": "🎬 Anime & Cloud Drive (2)",
      "filter.connect": "🔗 Connect Home (2)",
      "filter.homelab": "🏠 NAS & Linux PC (2)",
      "eco.title": "✦ How They Fit Together at Home",
      "eco.sub": "Put together, these six tools make up my own cozy daily digital setup:",
      "eco.1.step": "SCENE 01 · Pocket PC",
      "eco.1.title": "A Personal Linux Desk in My Pocket",
      "eco.1.desc": "Pick drivers, input methods, and games in browser, flash an external SSD, and boot my own desktop anywhere.",
      "eco.2.step": "SCENE 02 · Home Vault",
      "eco.2.title": "A Calm Treasure Chest for Files",
      "eco.2.desc": "Photos, anime, and backups rest safely on TrueNAS while a plain-language dashboard keeps an eye on drive temps.",
      "eco.3.step": "SCENE 03 · Couch Cinema",
      "eco.3.title": "Comfy on Desk, Phone, and TV",
      "eco.3.desc": "2 lines dress up the web drive in frosted glass, while the TV poster wall plays 4K HDR anime subs straight from the couch.",
      "eco.4.step": "SCENE 04 · Out & About",
      "eco.4.title": "A Temporary Pass Back Home",
      "eco.4.desc": "Open home AI tools or share a folder with a friend via a plain browser link — revoke it anytime in one click.",
      "prin.title": "✦ Three Little Obsessions When Building Apps",
      "prin.sub": "Even for hobby side-projects, there are three things I'm stubbornly picky about:",
      "prin.1.tag": "OBSESSION 01 · Ownership",
      "prin.1.title": "Your Stuff Should Stay Quietly at Home",
      "prin.1.desc": "No forced cloud accounts, no creepy telemetry, and zero tampering with your server OS. Tools should help out, not move in and take over.",
      "prin.2.tag": "OBSESSION 02 · Comfort",
      "prin.2.title": "Phones, PCs & TVs Deserve Different Shapes",
      "prin.2.desc": "Desktops get dual-pane tabs and shortcuts; phones fit one thumb; living-room TVs get big cozy posters made for a couch remote.",
      "prin.3.tag": "OBSESSION 03 · Human Words",
      "prin.3.title": "Keep the Complexity Under the Hood",
      "prin.3.desc": "If 2 lines of code can do the job, don't ask people to rebuild a server. Speak plain human language and add safety nets against misclicks.",
      "footer.copy": "✦ BeingNoAbility's Cozy Lab · Hope you find something comfy to use today",
      "footer.sponsor": "Treat me to a milk tea on Afdian ♡"
    }
  };

  var currentLang = "zh";
  var currentCategory = "all";
  var quoteIndex = 0;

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

  function renderQuote() {
    var el = document.getElementById("vn-text");
    if (!el) return;
    var list = QUOTES[currentLang] || QUOTES.zh;
    el.textContent = "「" + list[quoteIndex % list.length] + "」";
  }

  function pokeCat() {
    var list = QUOTES[currentLang] || QUOTES.zh;
    quoteIndex = (quoteIndex + 1) % list.length;
    renderQuote();

    var img = document.getElementById("mascot-img");
    if (img) {
      img.classList.remove("poked");
      void img.offsetWidth;
      img.classList.add("poked");
    }
  }

  function renderProjects() {
    var container = document.getElementById("projects-grid");
    if (!container) return;

    var filtered = PROJECTS.filter(function (p) {
      return currentCategory === "all" || p.category === currentCategory;
    });

    var html = filtered.map(function (p) {
      var highlightsHtml = p.highlights[currentLang].map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      }).join("");

      var platformsHtml = p.platforms[currentLang].map(function (plat) {
        return '<span class="platform-pill">' + escapeHtml(plat) + "</span>";
      }).join("");

      var linksHtml = p.links.map(function (lnk) {
        var cls = lnk.primary ? "card-link card-link--primary" : "card-link";
        return (
          '<a class="' + cls + '" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener">' +
          "<span>" + escapeHtml(lnk.label[currentLang]) + "</span>" +
          '<span aria-hidden="true">↗</span>' +
          "</a>"
        );
      }).join("");

      var guiBadge = p.isGuiVariant ? '<span class="gui-badge">GUI</span>' : "";

      return (
        '<article class="project-card" style="--card-accent: ' + escapeHtml(p.accent) + ';">' +
          "<div>" +
            '<div class="card-header">' +
              '<div class="card-identity">' +
                '<div class="project-logo-wrap">' +
                  '<img class="project-logo" src="' + escapeHtml(p.logo) + '" alt="' + escapeHtml(p.name) + ' logo" loading="lazy" />' +
                  guiBadge +
                "</div>" +
                "<div>" +
                  '<div class="card-title-row">' +
                    '<h3 class="card-title">' + escapeHtml(p.name) + "</h3>" +
                    '<span class="version-pill">' + escapeHtml(p.version) + "</span>" +
                  "</div>" +
                  '<div class="nickname-pill">' + escapeHtml(p.nickname[currentLang]) + "</div>" +
                "</div>" +
              "</div>" +
            "</div>" +
            '<p class="card-story">' + escapeHtml(p.story[currentLang]) + "</p>" +
            '<ul class="card-highlights">' + highlightsHtml + "</ul>" +
          "</div>" +
          "<div>" +
            '<div class="platform-row">' +
              platformsHtml +
              '<span class="stack-mini">' + escapeHtml(p.stackNote) + "</span>" +
            "</div>" +
            '<div class="card-actions">' + linksHtml + "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    container.innerHTML = html;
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

    renderQuote();
    renderProjects();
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

    updateThemeIcon();
    applyLang(detectInitialLang());
  });
})();
