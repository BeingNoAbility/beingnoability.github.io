(function () {
  "use strict";

  var PROJECTS = [
    {
      id: "webrtc-gateway",
      name: "WebRTC-Gateway",
      version: "v5.0.3",
      license: "MIT",
      category: "network",
      stacks: ["Go", "TypeScript", "WebRTC"],
      logo: "assets/logos/webrtc-gateway.svg",
      accent: "linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)",
      platforms: ["Linux", "Windows", "macOS", "Docker", "Browser Zero-Client"],
      tagline: {
        zh: "浏览器端零客户端依赖的 P2P WebRTC 端到端内网穿透网关",
        en: "Zero-Client P2P WebRTC End-to-End Intranet Penetration Gateway"
      },
      highlights: {
        zh: [
          "访客使用标准浏览器打开链接直连家中 NAS 或内网 Web 服务，无需安装客户端、VPN 或根证书",
          "基于 Pion WebRTC v4 建立端到端加密通道：信令仅负责握手，访问口令与业务流量均不经服务器解密或落盘",
          "支持网页内一键签发限时、限路径、默认只读且可随时撤销的访客分享链接，单二进制或容器即可部署"
        ],
        en: [
          "Visitors open standard browser links directly with zero client app, VPN agent, or root certificate installation",
          "End-to-end encrypted Pion WebRTC v4 data channels: signaling only brokers handshakes and never sees passwords or plaintext traffic",
          "In-browser 1-click minting of time-limited, path-scoped, read-only revocable guest links with single-binary & multi-arch Docker deployment"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/WebRTC-Gateway/",
          label: { zh: "官方文档站", en: "Documentation" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/WebRTC-Gateway/guide/config-generator",
          label: { zh: "配置生成器", en: "Config Generator" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway/releases",
          label: { zh: "下载 Releases", en: "Releases" }
        }
      ]
    },
    {
      id: "pooldeck",
      name: "PoolDeck",
      version: "v1.2.5",
      license: "Apache-2.0",
      category: "system",
      stacks: ["Flutter / Dart", "TrueNAS RPC", "ZFS"],
      logo: "assets/logos/pooldeck.svg",
      accent: "linear-gradient(90deg, #0d9488, #0284c7, #f59e0b)",
      platforms: ["Windows", "macOS", "Linux", "Android"],
      tagline: {
        zh: "面向官方原版 TrueNAS 25.04+ / 26.x–28.x 的 100% 纯本地、大白话全平台控制台",
        en: "Calm, 100% Local-First, Plain-Language Control Deck for Official TrueNAS 25.04+ / 26.x–28.x"
      },
      highlights: {
        zh: [
          "零系统文件改动、零云端中转与零遥测：全程通过官方 JSON-RPC 2.0 WebSocket 通信，内置本地 API 漂移语义比对与写保护锁",
          "简洁 / 专业双模式工作台（支持 Smart Presence 存量自动显形与 Ctrl/⌘+K 全局速查），默认只读巡检并提供写操作前 Dry-Run 预览",
          "覆盖可视化 ZFS 盘位、3-2-1 五引擎备份中枢、家庭共享空间与时光机、570+ 应用市场、Compose 安全审计与 KVM 虚拟机"
        ],
        en: [
          "Zero TrueNAS OS modifications, cloud accounts, or telemetry: talks exclusively to official JSON-RPC 2.0 WebSocket with local API drift guards",
          "Simple / Pro dual-mode workspace with Smart Presence auto-reveal, Ctrl/⌘+K command palette, Read-Only default, and Dry-Run write previews",
          "Visual ZFS drive bays, 5-engine 3-2-1 backup center, family SMB spaces, Time Machine, 570+ app catalog, Compose security auditor, and KVM VMs"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/PoolDeck/releases",
          label: { zh: "下载客户端", en: "Download App" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/PoolDeck",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        }
      ]
    },
    {
      id: "orbis",
      name: "Orbis",
      version: "v3.0.3",
      license: "GPL-3.0",
      category: "storage",
      stacks: ["Flutter / Dart", "Rust"],
      logo: "assets/logos/orbis.svg",
      accent: "linear-gradient(90deg, #137cf5, #0ea5e9, #38bdf8)",
      platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "Android TV"],
      tagline: {
        zh: "现代、高速、三端原生手感的 OpenList / WebDAV 跨平台文件与影音客户端",
        en: "High-Performance Cross-Platform OpenList & WebDAV File and Media Client"
      },
      highlights: {
        zh: [
          "为三大终端形态独立定制交互骨架：桌面多标签双栏分屏与本机网盘聚合 Sidecar、手机单手胶囊切换、Android TV 遥控器海报墙与扫码配对",
          "Rust 多线程高速传输内核与本地滑动窗口流式代理：支持断点续传、递归下载及图片 / PDF / 代码 / HTTP Range 压缩包免下载直看",
          "影院级双原生播放：Android / TV 采用 Media3 + NextLib（4K HDR10、TrueHD/DTS、libass 与蓝光 PGS 字幕），桌面与 iOS 采用 libmpv 内核"
        ],
        en: [
          "Dedicated UX skeletons per screen: desktop multi-tab dual-pane & local OpenList Sidecar, mobile single-hand gestures, and 10-foot Android TV poster cinema",
          "Rust multi-threaded transfer engine & local sliding-window streaming proxy with zero-download gallery, PDF, code, and HTTP Range ZIP/CBZ preview",
          "Cinema-grade dual native engines: Media3 + NextLib on Android/TV (4K HDR10, TrueHD/DTS, libass, Blu-ray PGS .sup) and libmpv on Desktop/iOS"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/Orbis/releases",
          label: { zh: "下载客户端", en: "Download App" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/Orbis",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        }
      ]
    },
    {
      id: "openlist-glass",
      name: "OpenList-Glass",
      version: "v1.1.3",
      license: "MIT",
      category: "storage",
      stacks: ["TypeScript", "PWA / CSS"],
      logo: "assets/logos/openlist-glass.svg",
      accent: "linear-gradient(90deg, #0a84ff, #2563eb, #0ea5e9)",
      platforms: ["Web / PWA", "Apple HIG", "Material 3", "Fluent 2"],
      tagline: {
        zh: "2 行代码即装即用、免改后端、随设备自适应三套原生系统质感的 OpenList PWA 主题",
        en: "2-Line Zero-Backend Native-Feel Adaptive PWA Theme for OpenList"
      },
      highlights: {
        zh: [
          "仅约 40 KB gzip、零运行时依赖、不改动服务器后端与数据库，粘贴 2 行代码即生效，删除即可 100% 恢复原貌",
          "根据访客操作系统自动呈现 Apple HIG（毛玻璃与胶囊底栏）、Material 3（动态柔和圆角）或 Fluent 2（云母顶栏与利落表头）",
          "内置流畅原生相册灯箱、手机单手底部导航、桌面常驻左侧目录树、大目录渲染优化与完整 PWA 桌面/手机安装支持"
        ],
        en: [
          "~40 KB gzipped with zero runtime dependencies and zero backend changes — paste 2 lines in Custom Head and remove anytime cleanly",
          "Automatically matches visitor OS across Apple HIG (frosted glass & floating dock), Material 3 (tonal cards), and Fluent 2 (Win11 mica explorer)",
          "Includes native photo lightbox, mobile bottom favorites dock, persistent desktop directory tree, large-folder optimization, and PWA installability"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/OpenList-Glass/demo/",
          label: { zh: "在线体验 Demo", en: "Live Demo" }
        },
        {
          primary: false,
          url: "https://beingnoability.github.io/OpenList-Glass/",
          label: { zh: "可视化配置器", en: "Config Generator" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/OpenList-Glass",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        }
      ]
    },
    {
      id: "goforlinux",
      name: "GoForLinux",
      version: "v0.4.0",
      license: "MIT",
      category: "system",
      stacks: ["Rust", "TypeScript", "Tauri"],
      logo: "assets/logos/goforlinux.svg",
      accent: "linear-gradient(90deg, #38bdf8, #6366f1)",
      platforms: ["Windows", "macOS", "Linux", "Web Workshop", "gfl CLI"],
      tagline: {
        zh: "跨平台预配置 UEFI Linux 启动盘与即插即用 Linux To Go 移动固态工作站制作工具",
        en: "Cross-Platform Pre-Configured Linux Boot USB & Linux To Go Portable SSD Workbench"
      },
      highlights: {
        zh: [
          "大白话勾选发行版（Ubuntu 26.04 LTS、Fedora KDE 45、Bazzite KDE / NVIDIA RTX）、语言输入法、显卡驱动、Wi-Fi、镜像源与常用桌面软件",
          "三种工作流：兼容 Secure Boot 的预配置装机 U 盘、写入 32GB+ USB SSD 即插即用的持久化 Linux To Go（含 4K 随机写测速防卡顿）、Ventoy 多配方包与虚拟机种子",
          "打通免安装在线配方工坊（#r= 链接一键分享或唤醒桌面端）与单文件无头命令行 gfl，发布产物附带 SHA256 与 GitHub 构建证明"
        ],
        en: [
          "Pick Ubuntu 26.04 LTS, Fedora KDE 45, or Bazzite (AMD/Intel & NVIDIA RTX) with pre-configured locale, IME, GPU drivers, Wi-Fi, mirrors, and apps",
          "Three modes: UEFI Secure Boot installer USB, persistent plug-and-boot Linux To Go external SSD (with 4K write speed check), and Ventoy / VM seeds",
          "Pairs browser Online Recipe Workshop (#r= shareable recipes & goforlinux:// deep links) with desktop app, gfl CLI, and GitHub build attestations"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://beingnoability.github.io/GoForLinux/",
          label: { zh: "在线配方工坊", en: "Recipe Workshop" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux/releases",
          label: { zh: "下载客户端 & CLI", en: "Desktop & CLI" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/GoForLinux",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        }
      ]
    },
    {
      id: "webrtc-gateway-gui",
      name: "WebRTC-Gateway-GUI",
      version: "v1.6.0",
      license: "MIT",
      category: "network",
      stacks: ["Flutter / Dart", "Go Core"],
      logo: "assets/logos/webrtc-gateway.svg",
      isGuiVariant: true,
      accent: "linear-gradient(90deg, #818cf8, #c084fc, #38bdf8)",
      platforms: ["Windows", "macOS", "Linux"],
      tagline: {
        zh: "WebRTC-Gateway 官方跨平台桌面图形界面，开箱内置核心二进制，一键分享本地服务与目录",
        en: "Official Cross-Platform Desktop GUI for WebRTC-Gateway with Bundled Verified Core"
      },
      highlights: {
        zh: [
          "解压即用：内置经校验的 WebRTC-Gateway 核心程序，提供本地 Web 服务反代（Ollama / ComfyUI / Jellyfin / NAS 预设）、静态目录与单文件三种分享模式",
          "可视化安全台账：支持二维码分享、限时/限路径/只读/并发受限的访客链接本地台账与一键撤销，内置本地信令开关方便回环与局域网调试",
          "与上游 agent.yaml / server.yaml 双向导入导出（自动脱敏密钥），支持 Caddy / Nginx 反代模板生成、portable.flag 便携模式与 NAT/TURN 端点诊断"
        ],
        en: [
          "Ready out of the box with bundled WebRTC-Gateway core and presets for Ollama, ComfyUI, Jellyfin, and NAS across reverse-proxy, folder, and file modes",
          "Visual security ledger for QR codes and time/path/read-only/concurrency-scoped share links with 1-click revocation and built-in local signaling toggle",
          "Bidirectional secret-scrubbed agent.yaml / server.yaml import-export, Caddy/Nginx templates, portable.flag USB mode, tray residency, and NAT/TURN diagnostics"
        ]
      },
      links: [
        {
          primary: true,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway-GUI/releases",
          label: { zh: "下载桌面端", en: "Download GUI" }
        },
        {
          primary: false,
          url: "https://github.com/BeingNoAbility/WebRTC-Gateway-GUI",
          label: { zh: "GitHub 仓库", en: "GitHub Repo" }
        }
      ]
    }
  ];

  var I18N = {
    zh: {
      "page.title": "BeingNoAbility · 本地优先的跨平台开源工具与自托管生态",
      "nav.projects": "开源项目",
      "nav.ecosystem": "生态联动",
      "nav.principles": "工程理念",
      "nav.sponsor": "爱发电",
      "theme.toggle": "切换主题",
      "hero.eyebrow": "开源创造 · 本地优先 · 跨端原生手感",
      "hero.titleLead": "打造克制、高速、开箱顺手的",
      "hero.titleGrad": "自托管与跨平台系统工具",
      "hero.lede": "你好，我是 BeingNoAbility。专注于用 Rust、Go、Flutter 与 TypeScript 构建零云端劫持、零侵入后端的开源软件——涵盖零客户端 P2P 内网穿透、TrueNAS 纯本地控制台、OpenList 全端原生体验，以及即插即用的 Linux 随身工作站。",
      "hero.ctaProjects": "浏览全部项目",
      "hero.ctaWebTools": "免安装在线工坊",
      "hero.ctaGithub": "GitHub 主页",
      "stat.projects.val": "6 款",
      "stat.projects.label": "开源核心应用与工具集",
      "stat.stacks.val": "Rust · Go · Flutter · TS",
      "stat.stacks.label": "系统级性能与原生界面结合",
      "stat.platforms.val": "6 大终端",
      "stat.platforms.label": "桌面 · 手机 · 平板 · Android TV · Web",
      "stat.privacy.val": "100% 本地自控",
      "stat.privacy.label": "零云账号强绑 · 零遥测 · 零侵入",
      "quick.title": "浏览器免安装 · 在线即用工坊",
      "quick.sub": "打开网页即可体验交互 Demo 或生成部署配置",
      "quick.gfl.title": "GoForLinux 配方工坊",
      "quick.gfl.desc": "浏览器勾选发行版、驱动与软件，一键生成 #r= 配方或 Ventoy 包",
      "quick.olgDemo.title": "OpenList-Glass 在线 Demo",
      "quick.olgDemo.desc": "实时切换 Apple HIG / Material 3 / Fluent 2 皮肤与原生相册灯箱",
      "quick.olgGen.title": "OpenList-Glass 配置器",
      "quick.olgGen.desc": "可视化定制外观参数，一键复制 CDN 或本地反代 2 行安装代码",
      "quick.wrtc.title": "WebRTC-Gateway 配置器",
      "quick.wrtc.desc": "交互式生成公网信令端与内网 Agent 配置文件及官方文档指南",
      "projects.title": "开源项目矩阵",
      "projects.sub": "每一款工具都围绕真实日常痛点打磨，提供跨平台原生安装包与清晰文档。",
      "filter.all": "全部项目 (6)",
      "filter.network": "P2P 内网穿透 (2)",
      "filter.storage": "文件与影音中心 (2)",
      "filter.system": "NAS 与 Linux 系统 (2)",
      "eco.title": "它们如何协同工作？",
      "eco.sub": "从底层随身 Linux 工作站、家用 TrueNAS 存储池，到全端影音浏览与远端浏览器零客户端直连，构成一套完整的个人数字底座。",
      "eco.1.step": "01 · 系统与算力环境",
      "eco.1.title": "随处可启动的 Linux 工作站",
      "eco.1.desc": "通过网页定制配方，制作兼容 Secure Boot 的预配置装机 U 盘，或直接把完整桌面装进移动固态硬盘即插即用。",
      "eco.2.step": "02 · 存储与容器底座",
      "eco.2.title": "大白话驾驭原版 TrueNAS",
      "eco.2.desc": "不改 NAS 一行系统代码，纯本地管理 ZFS 盘位、3-2-1 五引擎备份、家庭共享空间、Docker Compose 与虚拟机。",
      "eco.3.step": "03 · 文件与影院体验",
      "eco.3.title": "网页与三端客户端原生衔接",
      "eco.3.desc": "网页端 2 行代码升级三系系统级 PWA 外观；桌面、手机与客厅电视使用 Rust 流式代理与双原生内核畅看 4K HDR 影音。",
      "eco.4.step": "04 · 零客户端远程直连",
      "eco.4.title": "端到端加密的浏览器穿透分享",
      "eco.4.desc": "无需公网流量中继，无需访客安装任何 App 或 VPN，一条限时只读链接即可把本地 AI、NAS 或文件夹安全分享给远端浏览器。",
      "prin.title": "工程与设计准则",
      "prin.sub": "贯穿所有仓库的底层架构取舍与交互细节标准。",
      "prin.1.title": "纯本地优先与零侵入",
      "prin.1.desc": "尊重上游系统与用户数据主权：PoolDeck 不改 TrueNAS 一行代码且零外网请求；OpenList-Glass 免改后端随时可逆；WebRTC-Gateway 业务流量与口令全程端到端直连。",
      "prin.2.title": "尊重每一块屏幕的原生直觉",
      "prin.2.desc": "拒绝把桌面界面硬塞进手机或电视：桌面端讲究双栏分屏、托盘与全局快捷键；手机端贴合单手手势；客厅大屏提供确定性的遥控器焦点；Web 端自动适配三大系统设计语言。",
      "prin.3.title": "默认安全，把复杂留给底层",
      "prin.3.desc": "用大白话替代晦涩运维术语，同时在传输层构建硬安全护栏：默认只读巡检、写操作前 Dry-Run 透明预览、TOFU 证书指纹锁、4K 写入测速防卡顿与限时可撤销分享台账。",
      "footer.copy": "BeingNoAbility · 开源软件作品集",
      "footer.sponsor": "爱发电赞助支持"
    },
    en: {
      "page.title": "BeingNoAbility · Local-First Cross-Platform Open-Source Software",
      "nav.projects": "Projects",
      "nav.ecosystem": "Ecosystem",
      "nav.principles": "Philosophy",
      "nav.sponsor": "Sponsor",
      "theme.toggle": "Toggle theme",
      "hero.eyebrow": "Open Source · Local-First · Native Multi-Device UX",
      "hero.titleLead": "Calm, fast, native-feel tools for",
      "hero.titleGrad": "Self-Hosted Systems & Cross-Platform Workflows",
      "hero.lede": "Hi, I'm BeingNoAbility. I build local-first, non-intrusive open-source software with Rust, Go, Flutter, and TypeScript — spanning zero-client WebRTC P2P gateways, plain-language TrueNAS administration, native OpenList clients & PWA themes, and portable Linux SSD workstations.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaWebTools": "Instant Web Tools",
      "hero.ctaGithub": "GitHub Profile",
      "stat.projects.val": "6 Projects",
      "stat.projects.label": "Actively maintained open-source apps",
      "stat.stacks.val": "Rust · Go · Flutter · TS",
      "stat.stacks.label": "Systems speed paired with native UI",
      "stat.platforms.val": "6 Form Factors",
      "stat.platforms.label": "Desktop · Mobile · Tablet · Android TV · Web",
      "stat.privacy.val": "100% Self-Controlled",
      "stat.privacy.label": "Zero cloud lock-in · Zero telemetry · Non-intrusive",
      "quick.title": "Zero-Install Browser Workshops & Demos",
      "quick.sub": "Try live interactive demos or generate deployment configs right in your browser",
      "quick.gfl.title": "GoForLinux Recipe Workshop",
      "quick.gfl.desc": "Customize distros, drivers, and apps in browser; share #r= links or export Ventoy bundles",
      "quick.olgDemo.title": "OpenList-Glass Live Demo",
      "quick.olgDemo.desc": "Test Apple HIG, Material 3, and Fluent 2 adaptive skins and the native photo lightbox",
      "quick.olgGen.title": "OpenList-Glass Configurator",
      "quick.olgGen.desc": "Generate 2-line CDN or self-hosted reverse-proxy installation snippets visually",
      "quick.wrtc.title": "WebRTC-Gateway Configurator",
      "quick.wrtc.desc": "Interactive config generator and docs for public signaling servers and intranet agents",
      "projects.title": "Featured Open-Source Projects",
      "projects.sub": "Built around real HomeLab, NAS, and daily desktop pain points with native releases and bilingual documentation.",
      "filter.all": "All Projects (6)",
      "filter.network": "P2P & Networking (2)",
      "filter.storage": "Storage & Media (2)",
      "filter.system": "NAS & Linux Systems (2)",
      "eco.title": "How the Ecosystem Connects",
      "eco.sub": "From portable Linux workstations and TrueNAS ZFS storage to cinema playback and zero-client browser P2P access.",
      "eco.1.step": "01 · OS & Workstation",
      "eco.1.title": "Bootable Linux Anywhere",
      "eco.1.desc": "Design recipes in the browser to flash Secure Boot UEFI installers or persistent plug-and-boot Linux To Go external SSDs.",
      "eco.2.step": "02 · NAS & Containers",
      "eco.2.title": "Plain-Language Vanilla TrueNAS",
      "eco.2.desc": "Manage ZFS drive bays, 5-engine 3-2-1 backups, family SMB spaces, Docker Compose, and VMs with zero OS changes.",
      "eco.3.step": "03 · Files & Cinema Media",
      "eco.3.title": "Native Web & Multi-Screen Clients",
      "eco.3.desc": "Upgrade OpenList web with 2 lines of adaptive PWA code, or stream 4K HDR media via Rust proxy across Desktop, Mobile, and Android TV.",
      "eco.4.step": "04 · Zero-Client Remote Access",
      "eco.4.title": "End-to-End Browser P2P Sharing",
      "eco.4.desc": "Share local AI tools, NAS panels, or folders with any browser over E2E encrypted WebRTC — no relay bandwidth fees or visitor VPNs.",
      "prin.title": "Engineering & Design Principles",
      "prin.sub": "Architectural trade-offs and UX standards shared across every repository.",
      "prin.1.title": "Local-First & Zero Upstream Intrusion",
      "prin.1.desc": "Respect upstream systems and data ownership: PoolDeck modifies zero bytes of TrueNAS with zero telemetry; OpenList-Glass leaves backends untouched; WebRTC-Gateway keeps traffic and passwords strictly E2E.",
      "prin.2.title": "True Multi-Form-Factor Ergonomics",
      "prin.2.desc": "Never cram a desktop UI onto a phone or TV: dual-pane tabs and keyboard palettes on desktop, single-hand gestures on mobile, deterministic D-pad focus on Android TV, and OS-adaptive skins on the web.",
      "prin.3.title": "Safe by Default, Calm on the Surface",
      "prin.3.desc": "Replace cryptic jargon with plain language backed by transport-layer guardrails: Read-Only inspection defaults, Dry-Run write previews, TOFU cert pinning, 4K SSD speed checks, and revocable share ledgers.",
      "footer.copy": "BeingNoAbility · Open-Source Software Portfolio",
      "footer.sponsor": "Sponsor on Afdian"
    }
  };

  var currentLang = "zh";
  var currentCategory = "all";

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

  function renderProjects() {
    var container = document.getElementById("projects-grid");
    if (!container) return;

    var filtered = PROJECTS.filter(function (p) {
      return currentCategory === "all" || p.category === currentCategory;
    });

    var html = filtered.map(function (p) {
      var stacksHtml = p.stacks.map(function (s) {
        return '<span class="stack-badge">' + escapeHtml(s) + "</span>";
      }).join("");

      var highlightsHtml = p.highlights[currentLang].map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      }).join("");

      var platformsHtml = p.platforms.map(function (plat) {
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
                  '<div class="card-meta-sub">' +
                    "<span>" + escapeHtml(p.license) + " License</span>" +
                  "</div>" +
                "</div>" +
              "</div>" +
              '<div class="stack-badges">' + stacksHtml + "</div>" +
            "</div>" +
            '<p class="card-tagline">' + escapeHtml(p.tagline[currentLang]) + "</p>" +
            '<ul class="card-highlights">' + highlightsHtml + "</ul>" +
          "</div>" +
          "<div>" +
            '<div class="platform-row">' + platformsHtml + "</div>" +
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
