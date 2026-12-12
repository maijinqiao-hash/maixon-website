import type { Locale } from "./media";
import { windows1011Installer, windows7Installer } from "./downloads";

export const installer = {
  version: windows1011Installer.version,
  displayVersion: "V9.2",
  os: "Windows 10/11",
  size: "289.9 MB",
  sha256: windows1011Installer.sha256,
  url: windows1011Installer.downloadUrl
};

export const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: `MAIXON TOOL ${installer.displayVersion}`,
  softwareVersion: installer.displayVersion,
  applicationCategory: "MultimediaApplication",
  operatingSystem: ["Windows 7", "Windows 10", "Windows 11"],
  downloadUrl: [windows7Installer.downloadUrl, windows1011Installer.downloadUrl]
};

export const localePath = (locale: Locale) => `/${locale}/`;

export const nav = {
  "zh-CN": [
    { label: "软件", href: "#software" },
    { label: "硬件", href: "#hardware" },
    { label: "AI", href: "#ai" },
    { label: "下载", href: "#download" },
    { label: "支持", href: "#support" }
  ],
  en: [
    { label: "Software", href: "#software" },
    { label: "Hardware", href: "#hardware" },
    { label: "AI", href: "#ai" },
    { label: "Download", href: "#download" },
    { label: "Support", href: "#support" }
  ]
} satisfies Record<Locale, Array<{ label: string; href: string }>>;

export type WorkflowContent = {
  id: "dtf" | "dtg" | "sublimation" | "ai-workbench" | "ai-results" | "ai-production";
  number: string;
  title: string;
  titleSegments?: string[];
  eyebrow: string;
  description: string;
  steps: string[];
  mediaId: string;
  videoId?: string;
  posterId?: string;
  proofId?: string;
  mediaChoices?: MediaChoiceContent[];
  tone: "light" | "graphite";
};

export type MediaChoiceContent = {
  label: string;
  caption: string;
  mediaId: string;
  posterId?: string;
};

export type SiteCopy = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    download: string;
    menu: string;
  };
  hero: {
    title: string;
    lead: string;
    descriptor: string;
    primary: string;
    secondary: string;
    mediaId: string;
    videoId?: string;
    posterId?: string;
  };
  softwareIntro: {
    label: string;
    title: string;
    titleSegments?: string[];
    body: string;
  };
  workflows: WorkflowContent[];
  hardware: {
    label: string;
    title: string;
    titleSegments?: string[];
    body: string;
    products: Array<{
      name: string;
      type: string;
      description: string;
      mediaId: string;
      href: string;
    }>;
  };
  download: {
    label: string;
    title: string;
    body: string;
    button: string;
    integrity: string;
  };
  support: {
    label: string;
    title: string;
    titleSegments?: string[];
    body: string;
    guide: string;
    contact: string;
    authorization: string;
  };
  footer: {
    statement: string;
    legal: string;
  };
};

export const copy: Record<Locale, SiteCopy> = {
  "zh-CN": {
    meta: {
      title: "MAIXON TOOL V9.2｜旗舰工业印花生产套件",
      description: "MAIXON TOOL V9.2：以图瞬搜、AI 精修、专色白墨、180° 省料排布与统一 Auto-RIP，重塑工业印花印前速度。"
    },
    header: {
      download: "下载 V9.2",
      menu: "打开导航"
    },
    hero: {
      title: "MAIXON TOOL",
      lead: "从原稿到可进 RIP 的生产文件。",
      descriptor: "PRINT PRODUCTION SUITE · PROFESSIONAL V9.2",
      primary: "下载 V9.2",
      secondary: "查看产品演示",
      mediaId: "software-zh-home-overview",
      videoId: "software-zh-videos-demo-overall-zh-v59",
      posterId: "software-zh-posters-poster-overall-zh-v59"
    },
    softwareIntro: {
      label: "软件",
      title: "一套工作台，把印前步骤接成一条线。",
      titleSegments: ["一套工作台，", "把印前步骤", "接成一条线。"],
      body: "从找图、AI 修图、半色调网点到 DTF、DTG、热升华排版与自动 RIP 衔接，减少软件切换，直接准备生产。"
    },
    workflows: [
      {
        id: "dtf",
        number: "01",
        title: "DTF 白墨烫画",
        titleSegments: ["DTF ", "白墨烫画"],
        eyebrow: "从单图到 CMYK + W1 与自动 RIP",
        description: "设定尺寸、300 PPI、W1 收缩、0.1–3.0 mm 连续剪切线与 180° 三角洲省料排版，输出后直连 MainTop 或 FlexiPrint。",
        steps: ["选择图稿", "设定 300 PPI 与 W1", "省料排版与剪切线", "输出并接入 RIP"],
        mediaId: "software-zh-runtime-update-dtf-multi-layout",
        mediaChoices: [
          {
            label: "多图排版",
            caption: "在同一任务中设定排版宽度、间距与 W1 参数，并复核 Photoshop 排版结果。",
            mediaId: "software-zh-runtime-update-dtf-multi-layout",
            posterId: "software-zh-runtime-update-posters-dtf-multi-layout"
          },
          {
            label: "参数设置",
            caption: "查看尺寸、300 PPI、W1 收缩与扩边等可调参数。",
            mediaId: "software-zh-runtime-update-dtf-parameter-tour",
            posterId: "software-zh-runtime-update-posters-dtf-parameter-tour"
          },
          {
            label: "单图制图",
            caption: "从单张图稿设定尺寸并生成对应的 Photoshop 生产文件。",
            mediaId: "software-zh-runtime-update-dtf-single-artwork",
            posterId: "software-zh-runtime-update-posters-dtf-single-artwork"
          },
          {
            label: "按行排版",
            caption: "将单张图稿按行重复排列，检查版面后继续输出。",
            mediaId: "software-zh-runtime-update-dtf-single-row-layout",
            posterId: "software-zh-runtime-update-posters-dtf-single-row-layout"
          },
          {
            label: "一米排版",
            caption: "按一米长度约束自动计算重复数量和版面。",
            mediaId: "software-zh-runtime-update-dtf-one-meter-layout",
            posterId: "software-zh-runtime-update-posters-dtf-one-meter-layout"
          },
          {
            label: "彩色图稿",
            caption: "在 Photoshop 中检查彩色图稿与通道结构。",
            mediaId: "software-zh-runtime-update-dtf-artwork-source"
          },
          {
            label: "W1 通道",
            caption: "切换至 W1 通道查看白墨专色输出状态。",
            mediaId: "software-zh-runtime-update-dtf-white-channel-output"
          }
        ],
        tone: "light"
      },
      {
        id: "dtg",
        number: "02",
        title: "DTG 白墨直喷",
        titleSegments: ["DTG ", "白墨直喷"],
        eyebrow: "深浅面料，白墨各自受控",
        description: "按面料分开设定普通区域与 K 黑区域白墨量、收缩与扩边，生成带 W1 通道的 TIFF 并接入 RIP。",
        steps: ["选择面料", "调节两区白墨", "核对 W1 通道", "导出并进 RIP"],
        mediaId: "software-zh-runtime-update-dtg-parameter-controls",
        mediaChoices: [
          {
            label: "白墨参数",
            caption: "按面料调节普通区域与 K 黑区域的白墨覆盖比例。",
            mediaId: "software-zh-runtime-update-dtg-parameter-controls",
            posterId: "software-zh-runtime-update-posters-dtg-parameter-controls"
          },
          {
            label: "CMYK 状态",
            caption: "在 Photoshop 中检查彩色通道与 W1 通道结构。",
            mediaId: "software-zh-runtime-update-dtg-photoshop-color-state"
          },
          {
            label: "W1 通道",
            caption: "切换到 W1 通道核对白墨底层覆盖范围。",
            mediaId: "software-zh-runtime-update-dtg-photoshop-white-channel"
          }
        ],
        tone: "light"
      },
      {
        id: "sublimation",
        number: "03",
        title: "热升华智能排版",
        titleSegments: ["热升华", "智能排版"],
        eyebrow: "用料与效率，同屏对比决定",
        description: "识别裁片并按卷宽生成 Quick、Balanced 与 Best 三种排版方案，添加可选色切割线后分卷导出 PDF 或 TIFF。",
        steps: ["导入 PDF / PSD", "设定纸宽与切割线", "比较三种方案", "分卷并导出"],
        mediaId: "software-zh-runtime-update-sublimation-layout-workflow",
        mediaChoices: [
          {
            label: "方案对比",
            caption: "依次生成 Quick、Balanced 与 Best，对照用料后选定排版。",
            mediaId: "software-zh-runtime-update-sublimation-layout-workflow",
            posterId: "software-zh-runtime-update-posters-sublimation-layout-workflow"
          },
          {
            label: "输入裁片",
            caption: "查看进入排版流程的球衣裁片图稿。",
            mediaId: "software-zh-runtime-update-sublimation-garment-pieces-source"
          },
          {
            label: "排版输出",
            caption: "放大检查生成的裁片版面、间距与轮廓切割线。",
            mediaId: "software-zh-runtime-update-sublimation-layout-output"
          }
        ],
        tone: "graphite"
      },
      {
        id: "ai-workbench",
        number: "AI 01",
        title: "MAIXON AI",
        eyebrow: "导入、处理、核对，一屏完成",
        description: "在工作台导入图像并选用提取、抠图或放大能力，处理进度与输出细节在同一窗口查看。",
        steps: ["导入图像", "选择处理工具", "核对点数并执行", "检查输出"],
        mediaId: "software-zh-runtime-update-ai-workspace-source",
        mediaChoices: [
          {
            label: "工作台",
            caption: "导入图像，选择处理能力并设定输出规格。",
            mediaId: "software-zh-runtime-update-ai-workspace-source"
          },
          {
            label: "执行中",
            caption: "在工作台实时查看任务进度。",
            mediaId: "software-zh-runtime-update-ai-extraction-progress"
          },
          {
            label: "完成结果",
            caption: "完成后直接查看结果并保存或转入生产。",
            mediaId: "software-zh-runtime-update-ai-extraction-complete"
          }
        ],
        tone: "light"
      },
      {
        id: "ai-results",
        number: "AI 02",
        title: "BEFORE / AFTER",
        eyebrow: "处理前后的细节，拉一条线就看清",
        description: "通过分隔对比直观检查印花提取、透明边缘与文字笔画，确认干净再进入下一步。",
        steps: ["查看原图", "执行提取或抠图", "拖动分隔对比", "放大核对边缘"],
        mediaId: "software-zh-runtime-update-ai-artwork-extraction-compare",
        mediaChoices: [
          {
            label: "印花提取",
            caption: "对照成衣原图与提取后的独立印花结果。",
            mediaId: "software-zh-runtime-update-ai-artwork-extraction-compare",
            posterId: "software-zh-runtime-update-posters-ai-artwork-extraction-compare"
          },
          {
            label: "抠图对比",
            caption: "通过对比视图检查去底前后的透明边缘与镂空细节。",
            mediaId: "software-zh-runtime-update-ai-background-removal-compare",
            posterId: "software-zh-runtime-update-posters-ai-background-removal-compare"
          }
        ],
        tone: "graphite"
      },
      {
        id: "ai-production",
        number: "AI 03",
        title: "AI → PRODUCTION",
        eyebrow: "修完图，直接进生产",
        description: "确认结果后无需另找入口，直接从当前页面送入 DTF、DTG 或排版模块。",
        steps: ["确认对比结果", "选择生产路径", "直达 DTF / DTG", "核对通道输出"],
        mediaId: "software-zh-runtime-update-ai-continue-to-dtg",
        mediaChoices: [
          {
            label: "进入 DTG",
            caption: "将确认后的图稿送入 DTG，并在 Photoshop 中复核通道。",
            mediaId: "software-zh-runtime-update-ai-continue-to-dtg",
            posterId: "software-zh-runtime-update-posters-ai-continue-to-dtg"
          },
          {
            label: "生产入口",
            caption: "从 AI 结果直接转入 DTF、DTG 或自动排版。",
            mediaId: "software-zh-runtime-update-ai-workflow-routing"
          }
        ],
        tone: "light"
      }
    ],
    hardware: {
      label: "硬件",
      title: "三大工业打印与固化矩阵，匹配全天候量产。",
      titleSegments: ["三大工业打印", "与固化矩阵，", "匹配全天候量产。"],
      body: "涵盖标准四头、胶水烫金、八头 18 m²/h 高速平台与随用随剪烘干系统，软硬一体全面提速。",
      products: [
        { name: "DTF604", type: "四头稳产主力平台", description: "8 m²/h 稳定输出，扛起日常核心订单。", mediaId: "hardware-dtf604", href: "/zh-CN/hardware/dtf604/" },
        { name: "DFG604", type: "白墨烫画 · 胶水烫金一体", description: "彩色与胶水同步直喷，一机拿下高溢价烫金工艺。", mediaId: "hardware-dtg604", href: "/zh-CN/hardware/dfg604/" },
        { name: "DTF608", type: "八头 18 m²/h 高速旗舰", description: "双组八头并发，专为大批量高吞吐工厂打造。", mediaId: "hardware-dtf608", href: "/zh-CN/hardware/dtf608/" },
        { name: "OVEN604", type: "随用随剪撒粉烘干系统", description: "自动补粉、三段烘烤、内置冷却，印完即剪即用。", mediaId: "hardware-oven604", href: "/zh-CN/hardware/oven604/" }
      ]
    },
    download: {
      label: "下载",
      title: "MAIXON TOOL V9.2",
      body: "提供 Windows 7 / 10 / 11 官方认证安装包（含 V9.2 与 V9.2.1 教学版），几分钟即可部署上线。",
      button: "获取官方安装包",
      integrity: "查看文件校验"
    },
    support: {
      label: "支持",
      title: "从首台装机到全速量产。",
      titleSegments: ["从首台装机到", "全速量产。"],
      body: "交互式软件指南、设备规格文档、灵活授权方案与原厂工程师直连支持。",
      guide: "使用说明",
      contact: "联系技术支持",
      authorization: "获取正式授权"
    },
    footer: {
      statement: "MAIXON · PRINT PRODUCTION SUITE · V9.2",
      legal: "产品规格与功能可能随版本更新而调整，详情请联系我们。"
    }
  },
  en: {
    meta: {
      title: "MAIXON TOOL V9.2 | Flagship Print Production Suite",
      description: "MAIXON TOOL V9.2 accelerates industrial prepress with instant visual archive search, 7 AI engines, precision white ink, 180° nesting and Auto-RIP handoff."
    },
    header: {
      download: "Download V9.2",
      menu: "Open navigation"
    },
    hero: {
      title: "MAIXON TOOL",
      lead: "From source artwork to RIP-ready files.",
      descriptor: "PRINT PRODUCTION SUITE · PROFESSIONAL V9.2",
      primary: "Download V9.2",
      secondary: "Watch product demo",
      mediaId: "software-en-home",
      videoId: "software-zh-videos-demo-overall-zh-v59",
      posterId: "software-zh-posters-poster-overall-zh-v59"
    },
    softwareIntro: {
      label: "Software",
      title: "One workspace built around print production.",
      body: "Connect image search, AI prep, halftone screening, DTF, DTG, sublimation nesting and Auto-RIP handoff without jumping between disconnected tools."
    },
    workflows: [
      {
        id: "dtf",
        number: "01",
        title: "White-Ink DTF",
        eyebrow: "From one artwork to CMYK + W1 and Auto-RIP",
        description: "Set print width, 300 PPI, W1 choke, continuous 0.1–3.0 mm cutting guides and 180° alternating nesting, then hand off straight to MainTop or FlexiPrint.",
        steps: ["Choose artwork", "Set 300 PPI & W1", "Nest & cut guides", "Export to RIP"],
        mediaId: "software-en-dtf",
        mediaChoices: [
          {
            label: "Multi-image layout",
            caption: "Configure sheet width, spacing and W1 settings in one pass, then inspect the Photoshop layout.",
            mediaId: "software-zh-runtime-update-dtf-multi-layout",
            posterId: "software-zh-runtime-update-posters-dtf-multi-layout"
          },
          {
            label: "Parameter setup",
            caption: "Review size, 300 PPI, W1 choke and edge margin controls.",
            mediaId: "software-zh-runtime-update-dtf-parameter-tour",
            posterId: "software-zh-runtime-update-posters-dtf-parameter-tour"
          },
          {
            label: "Single artwork",
            caption: "Set finished dimensions for one print and generate the matching Photoshop file.",
            mediaId: "software-zh-runtime-update-dtf-single-artwork",
            posterId: "software-zh-runtime-update-posters-dtf-single-artwork"
          },
          {
            label: "Row layout",
            caption: "Repeat a single artwork across rows, verify the sheet and export.",
            mediaId: "software-zh-runtime-update-dtf-single-row-layout",
            posterId: "software-zh-runtime-update-posters-dtf-single-row-layout"
          },
          {
            label: "One-meter layout",
            caption: "Automatically calculate repeats inside a one-meter sheet constraint.",
            mediaId: "software-zh-runtime-update-dtf-one-meter-layout",
            posterId: "software-zh-runtime-update-posters-dtf-one-meter-layout"
          }
        ],
        proofId: "proofs-proof-dtf-output-v59-preview",
        tone: "light"
      },
      {
        id: "dtg",
        number: "02",
        title: "White-Ink DTG",
        eyebrow: "Independent control for light and dark garments",
        description: "Pick fabric mode, balance regular and K-region white ink, set choke and margins, then export CMYK + W1 TIFF straight into RIP.",
        steps: ["Choose fabric", "Balance white ink", "Inspect W1 channel", "Export to RIP"],
        mediaId: "proofs-dtg-output",
        mediaChoices: [
          {
            label: "White-ink controls",
            caption: "Adjust white-ink density independently for regular areas and K-black regions.",
            mediaId: "software-zh-runtime-update-dtg-parameter-controls",
            posterId: "software-zh-runtime-update-posters-dtg-parameter-controls"
          }
        ],
        proofId: "proofs-dtg-output",
        tone: "light"
      },
      {
        id: "sublimation",
        number: "03",
        title: "Sublimation Layout",
        eyebrow: "Compare material yield side by side",
        description: "Nest pattern pieces across custom roll widths, generate Quick, Balanced and Best options with selectable cut lines, then split rolls and export PDF or TIFF.",
        steps: ["Import PDF / PSD", "Set width & cut lines", "Compare three plans", "Split and export"],
        mediaId: "software-en-sublimation",
        mediaChoices: [
          {
            label: "Compare layouts",
            caption: "Generate Quick, Balanced and Best plans in sequence and review final nesting yield.",
            mediaId: "software-zh-runtime-update-sublimation-layout-workflow",
            posterId: "software-zh-runtime-update-posters-sublimation-layout-workflow"
          }
        ],
        proofId: "proofs-proof-sublimation-balanced-v59",
        tone: "graphite"
      },
      {
        id: "ai-workbench",
        number: "AI 01",
        title: "MAIXON AI",
        eyebrow: "Import, process and review in one screen",
        description: "Import a source image, choose extraction, cutout or enhancement, and track completion inside one focused workspace.",
        steps: ["Import image", "Choose AI tool", "Check credits & run", "Review output"],
        mediaId: "software-en-ai",
        tone: "light"
      },
      {
        id: "ai-results",
        number: "AI 02",
        title: "BEFORE / AFTER",
        eyebrow: "Inspect edges and detail before printing",
        description: "Drag the split comparison view at working scale to verify extraction, clean transparency and crisp lettering before moving on.",
        steps: ["View original", "Run AI prep", "Drag split view", "Inspect fine edges"],
        mediaId: "software-en-ai",
        mediaChoices: [
          {
            label: "Artwork extraction",
            caption: "Compare the source garment photo with the extracted print graphic.",
            mediaId: "software-zh-runtime-update-ai-artwork-extraction-compare",
            posterId: "software-zh-runtime-update-posters-ai-artwork-extraction-compare"
          },
          {
            label: "Background removal",
            caption: "Inspect clean edges and inner openings before and after background removal.",
            mediaId: "software-zh-runtime-update-ai-background-removal-compare",
            posterId: "software-zh-runtime-update-posters-ai-background-removal-compare"
          }
        ],
        tone: "graphite"
      },
      {
        id: "ai-production",
        number: "AI 03",
        title: "AI → PRODUCTION",
        eyebrow: "Route approved artwork straight to print",
        description: "Send verified results directly into DTF, DTG or sheet layout inside the same suite without re-exporting between apps.",
        steps: ["Approve result", "Pick print path", "Route to DTF / DTG", "Verify channels"],
        mediaId: "software-en-ai",
        mediaChoices: [
          {
            label: "Continue to DTG",
            caption: "Send the approved artwork to DTG and inspect channel separation in Photoshop.",
            mediaId: "software-zh-runtime-update-ai-continue-to-dtg",
            posterId: "software-zh-runtime-update-posters-ai-continue-to-dtg"
          }
        ],
        tone: "light"
      }
    ],
    hardware: {
      label: "Hardware",
      title: "Industrial print & curing systems built for nonstop output.",
      body: "Standard 60 cm four-head DTF, integrated adhesive foil printing, 18 m²/h eight-head speed and cut-and-use powder curing—engineered to match your factory scale.",
      products: [
        { name: "DTF604", type: "Four-head DTF workhorse", description: "8 m²/h dependable speed for everyday volume.", mediaId: "hardware-dtf604", href: "/en/hardware/dtf604/" },
        { name: "DFG604", type: "DTF · Integrated adhesive foil", description: "Print color and adhesive simultaneously for high-margin metallic foil transfers.", mediaId: "hardware-dtg604", href: "/en/hardware/dfg604/" },
        { name: "DTF608", type: "Eight-head 18 m²/h flagship", description: "Dual four-head throughput built for high-volume factories.", mediaId: "hardware-dtf608", href: "/en/hardware/dtf608/" },
        { name: "OVEN604", type: "Cut-and-use powder curing", description: "Auto-powdering, 3-zone curing, cooling and cut-on-the-fly take-up.", mediaId: "hardware-oven604", href: "/en/hardware/oven604/" }
      ]
    },
    download: {
      label: "Download",
      title: "MAIXON TOOL V9.2",
      body: "Official Windows 7 / 10 / 11 installers in V9.2 and V9.2.1 guided editions—deploy to your floor in minutes.",
      button: "Get official installer",
      integrity: "View file integrity"
    },
    support: {
      label: "Support",
      title: "From day one to full-scale output.",
      body: "Interactive walkthroughs, hardware specs, flexible licensing and direct factory-engineer support.",
      guide: "Usage guides",
      contact: "Contact support",
      authorization: "Get licensed"
    },
    footer: {
      statement: "MAIXON · PRINT PRODUCTION SUITE · V9.2",
      legal: "Product specifications and features may change with version updates. Contact us for current details."
    }
  }
};
