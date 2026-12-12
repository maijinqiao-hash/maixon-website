import type { V86Locale } from './content';

export const homeFlowDestinations = [
  'finder',
  'ai',
  'halftone',
  'dtf',
  'maintop',
  'download'
] as const;

export type HomeFlowDestination = (typeof homeFlowDestinations)[number];

export type HomeFlowStep = {
  id: HomeFlowDestination;
  label: string;
};

export type HomeCopy = {
  hero: {
    eyebrowPrefix: string;
    eyebrowVersion: string;
    titleLines: [string, string];
    leadLines: [string, string];
    primaryCta: string;
    secondaryCta: string;
    overviewCaption: string;
    microNote: string;
  };
  intro: {
    eyebrow: string;
    titleLines: [string, string];
    lead: string;
    flowAriaLabel: string;
    flowSteps: HomeFlowStep[];
  };
  maintop: {
    eyebrow: string;
    titleLines: [string, string, string];
    subtitle: string;
    body: string;
    cta: string;
  };
  features: {
    navAriaLabel: string;
    walkthroughLink: string;
    dtfMoreTitle: string;
    dtf922Notes: Array<{ label: string; detail: string }>;
    maintopCardEyebrow: string;
    maintopCardLabels: {
      dtf: string;
      dtg: string;
    };
    sublimationBenefits: Array<{
      eyebrow: string;
      title: string;
      body: string;
    }>;
  };
  comfort: {
    eyebrow: string;
    titleLines: [string, string];
    body: string;
    cta: string;
  };
  download: {
    eyebrow: string;
    titleLines: [string, string];
    body: string;
    cta: string;
    stampVersion: string;
    stampProduct: string;
    stampNote: string;
  };
  support: {
    eyebrow: string;
    titleLines: [string, string];
    body: string;
    navAriaLabel: string;
    links: Array<{
      number: string;
      label: string;
      hrefSuffix: string;
    }>;
  };
};

export const homeCopy: Record<V86Locale, HomeCopy> = {
  'zh-CN': {
    hero: {
      eyebrowPrefix: 'MAIXON TOOL',
      eyebrowVersion: 'V9.2',
      titleLines: ['打印之前，', '一气呵成。'],
      leadLines: ['从找回原图、AI 修整到白墨与省料排版。', '把印前准备，收进同一个工作台。'],
      primaryCta: '了解工作流程',
      secondaryCta: '了解 Auto-RIP 衔接',
      overviewCaption: 'V9.2.2 生产工作台概览',
      microNote: '本机找图、AI 修图、半色调、白墨制图与省料排版。深浅界面随光线切换。'
    },
    intro: {
      eyebrow: '从原稿到上机',
      titleLines: ['每一步，', '自然接上下一步。'],
      lead: '图稿在哪里、网点怎么控制、白墨怎样收边、剪切线与排版如何省料——过去散在多个窗口里的准备动作，现在按产线顺序连成一条线。',
      flowAriaLabel: '印前工作流程',
      flowSteps: [
        { id: 'finder', label: '找回图稿' },
        { id: 'ai', label: '处理图像' },
        { id: 'halftone', label: '网点处理' },
        { id: 'dtf', label: '制图排版' },
        { id: 'maintop', label: '自动 RIP' },
        { id: 'download', label: '准备打印' }
      ]
    },
    maintop: {
      eyebrow: 'MAIXON × MainTop · FlexiPrint',
      titleLines: ['做好图。', '下一步，', '直接打印。'],
      subtitle: 'V9.2 统一 Auto-RIP 栏，制图完直接进生产。',
      body: '在工作台完成图像修整、W1 白墨通道、剪切线与省料排版后，由统一 Auto-RIP 栏自动接续 MainTop（蒙泰）或 FlexiPrint（PP），把点击打印前的重复导入导出收成一步。',
      cta: '查看 RIP 衔接流程'
    },
    features: {
      navAriaLabel: '软件功能',
      walkthroughLink: '查看完整操作指南',
      dtfMoreTitle: '单图、多图与 V9.2.2 省料排版，各按订单选择。',
      dtf922Notes: [
        {
          label: '连续剪切线',
          detail: '仅在相邻图案间生成 0.1–3.0 mm 连续实线并支持自由选色，整版左右边距保持干净。'
        },
        {
          label: '180° 三角洲省料排版',
          detail: '多图与三角形/异形图案自动旋转 180° 错位穿插，压缩空隙减少膜材浪费。'
        }
      ],
      maintopCardEyebrow: 'MAIXON × Auto-RIP',
      maintopCardLabels: {
        dtf: '白墨烫画完成后，自动接入 MainTop / RIP。',
        dtg: '白墨直喷完成后，自动接入 MainTop / RIP。'
      },
      sublimationBenefits: [
        {
          eyebrow: '自定义纸张宽度',
          title: '卷材多宽，就按多宽排。',
          body: '按实际卷材输入纸张宽度（例如 1820 mm），结合净间距与布纹方向约束安排每一片。'
        },
        {
          eyebrow: '自动切割线',
          title: '轮廓自动加，颜色自己选。',
          body: '按裁切需要添加轮廓切割线并挑选反差清晰的线条色，后续裁切一目了然。'
        }
      ]
    },
    comfort: {
      eyebrow: '深浅双色界面',
      titleLines: ['面向连续生产，', '也照顾长时间看图。'],
      body: '所有按钮与参数位置保持一致。强光工位下用浅色保持通透，傍晚或审校暗底图稿时切换深色保持专注。',
      cta: '浏览完整界面图集'
    },
    download: {
      eyebrow: '开始使用',
      titleLines: ['为下一批订单，', '准备好工作台。'],
      body: '选择对应 Windows 系统的 V9.2 / V9.2.1 官方安装包，对照指南完成配置，让下一份图稿从修整到 RIP 一次衔接。',
      cta: '查看当前下载',
      stampVersion: 'V9.2',
      stampProduct: 'MAIXON TOOL',
      stampNote: '从原稿到 RIP，顺畅衔接'
    },
    support: {
      eyebrow: '支持',
      titleLines: ['从安装配置，', '到稳定生产。'],
      body: '使用说明、授权方案与人工技术支持，配合车间产线稳定推进。',
      navAriaLabel: '支持',
      links: [
        { number: '01', label: '软件使用说明', hrefSuffix: '/guide/' },
        { number: '02', label: '联系支持', hrefSuffix: '/contact/' },
        { number: '03', label: '获取授权', hrefSuffix: '/authorization/' }
      ]
    }
  },
  en: {
    hero: {
      eyebrowPrefix: 'MAIXON TOOL',
      eyebrowVersion: 'V9.2',
      titleLines: ['Before you print.', 'Every step in place.'],
      leadLines: ['Find original artwork, refine with AI and nest white-ink layouts.', 'Your complete prepress workflow in one workspace.'],
      primaryCta: 'Explore the workflow',
      secondaryCta: 'Explore Auto-RIP',
      overviewCaption: 'V9.2.2 workspace overview',
      microNote: 'Image finder, AI prep, halftone, white-ink layouts and nesting. Switch seamlessly between light and dark.'
    },
    intro: {
      eyebrow: 'PREPRESS WORKFLOW',
      titleLines: ['Every step.', 'Connected to the next.'],
      lead: 'Locating source artwork, controlling halftone dots, setting white-ink choke, drawing cut guides and nesting rolls—tasks once split across tools now run in one clear sequence.',
      flowAriaLabel: 'Prepress workflow',
      flowSteps: [
        { id: 'finder', label: 'Find artwork' },
        { id: 'ai', label: 'Prepare images' },
        { id: 'halftone', label: 'Halftone dots' },
        { id: 'dtf', label: 'Layout & guides' },
        { id: 'maintop', label: 'Auto-RIP' },
        { id: 'download', label: 'Ready to print' }
      ]
    },
    maintop: {
      eyebrow: 'MAIXON × MainTop · FlexiPrint',
      titleLines: ['Artwork ready.', 'The next step?', 'Print.'],
      subtitle: 'Unified V9.2 Auto-RIP bar, straight into production.',
      body: 'After image prep, W1 white-ink separation, cutting guides and nesting, the unified Auto-RIP bar hands off directly to MainTop or FlexiPrint—removing repetitive manual imports before Print.',
      cta: 'Explore RIP handoff'
    },
    features: {
      navAriaLabel: 'Software features',
      walkthroughLink: 'Read the complete walkthrough',
      dtfMoreTitle: 'Single prints, multi-image sheets and V9.2.2 nesting—matched to your order.',
      dtf922Notes: [
        {
          label: 'Cutting guides',
          detail: 'Draw continuous 0.1–3.0 mm cut lines strictly between artworks in a chosen color while keeping outer sheet edges clean.'
        },
        {
          label: '180° alternating nesting',
          detail: 'Interlock multi-image and triangular graphics with 180° alternating rotation to cut film waste.'
        }
      ],
      maintopCardEyebrow: 'MAIXON × Auto-RIP',
      maintopCardLabels: {
        dtf: 'DTF connected automatically to MainTop / RIP.',
        dtg: 'DTG connected automatically to MainTop / RIP.'
      },
      sublimationBenefits: [
        {
          eyebrow: 'CUSTOM ROLL WIDTH',
          title: 'Fit the roll you run.',
          body: 'Enter your exact paper width, such as 1820 mm, and nest pieces cleanly around spacing and grain limits.'
        },
        {
          eyebrow: 'AUTOMATIC CUT LINES',
          title: 'Add lines. Pick the color.',
          body: 'Generate cutting outlines automatically and choose a high-contrast line color for faster trimming.'
        }
      ]
    },
    comfort: {
      eyebrow: 'TWO THEMES · ONE WORKFLOW',
      titleLines: ['Built for production.', 'Easy on the eyes all day.'],
      body: 'Every control stays in the exact same spot. Use the crisp light workspace in bright studios, or switch to dark mode when inspecting dark artwork late.',
      cta: 'Browse full interface gallery'
    },
    download: {
      eyebrow: 'GET STARTED',
      titleLines: ['Ready for', 'the next production run.'],
      body: 'Choose the official V9.2 or V9.2.1 installer for your Windows system and follow the setup guide from artwork to RIP.',
      cta: 'View current downloads',
      stampVersion: 'V9.2',
      stampProduct: 'MAIXON TOOL',
      stampNote: 'Artwork to RIP, connected'
    },
    support: {
      eyebrow: 'SUPPORT',
      titleLines: ['From setup', 'to steady output.'],
      body: 'Walkthroughs, licensing plans and direct technical support aligned with your production floor.',
      navAriaLabel: 'Support',
      links: [
        { number: '01', label: 'User manual', hrefSuffix: '/guide/' },
        { number: '02', label: 'Contact support', hrefSuffix: '/contact/' },
        { number: '03', label: 'Licensing', hrefSuffix: '/authorization/' }
      ]
    }
  }
};

export type TourCopy = {
  metaTitle: string;
  metaDescription: string;
  downloadLabel: string;
  menuLabel: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  titleLines: [string, string];
  lead: string;
  maintopCard: {
    badge: string;
    title: string;
    description: string;
    cta: string;
  };
  featureCardAction: string;
  topicsSection: {
    eyebrow: string;
    title: string;
  };
  workflowsSection: {
    eyebrow: string;
    title: string;
  };
  checklist: {
    title: string;
    items: string[];
  };
  commonGalleryCaptions: [string, string, string];
  bottomLinks: {
    backToHome: string;
    guideLink: string;
  };
};

export const tourCopy: Record<V86Locale, TourCopy> = {
  'zh-CN': {
    metaTitle: 'V9.2 完整功能与操作指南 · MAIXON',
    metaDescription: '从图稿找回、AI 修图到白墨排版与自动 RIP，逐步了解 MAIXON TOOL V9.2 系列界面（含 V9.2.2 界面截图）与生产流程。',
    downloadLabel: '下载',
    menuLabel: '菜单',
    breadcrumbCurrent: '功能与教程',
    eyebrow: 'MAIXON TOOL V9.2',
    titleLines: ['每一步，', '都看得明白。'],
    lead: '从找回一张旧图稿，到导出可进 RIP 的生产文件。按模块浏览真实 V9.2.2 界面、关键参数与实际操作顺序。',
    maintopCard: {
      badge: '07 · MAIXON × MainTop',
      title: '自动接入蒙泰与 RIP',
      description: '从 MAIXON 输出直接接续 MainTop 或 FlexiPrint，收拢打印前的最后一步。',
      cta: '了解完整流程'
    },
    featureCardAction: '进入操作指南',
    topicsSection: {
      eyebrow: '功能专题',
      title: '从具体任务，直接找到操作方法。'
    },
    workflowsSection: {
      eyebrow: '操作视频',
      title: '从第一步，看到完成。'
    },
    checklist: {
      title: '开始前，先核对工作环境。',
      items: [
        '在设置中确认 Photoshop 路径与连接状态；图像制图模块需要对应 Photoshop 环境。',
        '指定独立的输出目录保存成品，始终保留原始图稿。',
        '分别确认当前账号、模块授权状态与 AI 点数余额。',
        '正式批量生产前，核对成品尺寸、W1 白墨通道、剪切线与 RIP 预览并完成打样。'
      ]
    },
    commonGalleryCaptions: [
      '设置与 Photoshop 连接',
      '软件内教学与说明',
      'V9.2.2 版本信息'
    ],
    bottomLinks: {
      backToHome: '返回软件首页',
      guideLink: '安装、账号与支持'
    }
  },
  en: {
    metaTitle: 'V9.2 Features and Walkthroughs · MAIXON',
    metaDescription: 'Explore MAIXON TOOL V9.2 series workflows step by step, featuring real V9.2.2 light and dark interfaces, feature guides and Auto-RIP handoffs.',
    downloadLabel: 'Download',
    menuLabel: 'Menu',
    breadcrumbCurrent: 'Features and guides',
    eyebrow: 'MAIXON TOOL V9.2',
    titleLines: ['Every step.', 'Clearly explained.'],
    lead: 'From locating an existing design to exporting a RIP-ready file. Browse real V9.2.2 light and dark views, key controls and step-by-step guides.',
    maintopCard: {
      badge: '07 · MAIXON × MainTop',
      title: 'Automatic MainTop & RIP handoff',
      description: 'Pass completed output directly into MainTop or FlexiPrint—connecting the final step before Print.',
      cta: 'Explore the workflow'
    },
    featureCardAction: 'Open walkthrough',
    topicsSection: {
      eyebrow: 'FEATURE TOPICS',
      title: 'Find the guide for your task.'
    },
    workflowsSection: {
      eyebrow: 'WORKFLOWS',
      title: 'From the first step to completion.'
    },
    checklist: {
      title: 'Connect your workspace first.',
      items: [
        'Verify the Photoshop path and connection status in Settings before running Photoshop-linked production tools.',
        'Export production files to a dedicated output folder and keep original artwork intact.',
        'Check your account status, module licenses and AI credit balance separately.',
        'Confirm print dimensions, W1 white ink, cut guides and RIP preview before running a physical test print.'
      ]
    },
    commonGalleryCaptions: [
      'Settings and Photoshop connection',
      'In-app tutorials and help',
      'V9.2.2 version information'
    ],
    bottomLinks: {
      backToHome: 'Back to software',
      guideLink: 'Installation, accounts and support'
    }
  }
};

export type MaintopPageCopy = {
  metaTitle: string;
  metaDescription: string;
  downloadLabel: string;
  menuLabel: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  titleLines: [string, string];
  lead: string;
  stepsTitle: string;
  steps: string[];
  detailHeading: string;
  detailBody: string;
  cards: Array<{
    feature: 'dtf' | 'dtg';
    eyebrow: string;
    label: string;
  }>;
  relatedTitle: string;
  bottomLinks: {
    backToHome: string;
    allWorkflows: string;
  };
};

export const maintopPageCopy: Record<V86Locale, MaintopPageCopy> = {
  'zh-CN': {
    metaTitle: '自动接入 MainTop 与 RIP · MAIXON TOOL V9.2',
    metaDescription: '从 AI 修图、W1 白墨与排版到统一 Auto-RIP 栏，自动接续 MainTop（蒙泰）与 FlexiPrint，减少打印前重复操作。',
    downloadLabel: '下载',
    menuLabel: '菜单',
    breadcrumbCurrent: 'MainTop · RIP',
    eyebrow: 'MAIXON × MainTop · FlexiPrint',
    titleLines: ['做好图之后，', '直接进 RIP。'],
    lead: '从 AI 图稿修整、白墨分离、剪切线与排版输出，再通过 V9.2 统一 Auto-RIP 栏自动接入 MainTop 或 FlexiPrint，把点击打印前的准备动作串成一条线。',
    stepsTitle: '从图稿，到打印前最后一步。',
    steps: [
      '在 MAIXON 完成图像修整、成品尺寸、W1 白墨与剪切线设置',
      '生成排版并导出 CMYK + W1 TIFF，确认无误',
      '通过统一 Auto-RIP 栏自动接续 MainTop 或 FlexiPrint',
      '在打印软件中复核版面与颜色，直接下发打印'
    ],
    detailHeading: 'DTF 与 DTG 两条产线，各自完整衔接。',
    detailBody: '白墨烫画支持从单图或省料整版出发，完成 W1 通道与剪切线后自动送入 RIP；白墨直喷则按深浅面料完成分区白墨制图后无缝接续。先在自动接入旁确认程序路径与 ICC 配置，后续即可自动流转。',
    cards: [
      { feature: 'dtf', eyebrow: 'DTF × Auto-RIP', label: '白墨烫画自动接入 RIP' },
      { feature: 'dtg', eyebrow: 'DTG × Auto-RIP', label: '白墨直喷自动接入 RIP' }
    ],
    relatedTitle: '配好一次，后续自动接续。',
    bottomLinks: {
      backToHome: '返回软件首页',
      allWorkflows: '全部操作视频'
    }
  },
  en: {
    metaTitle: 'Automatic MainTop & RIP Integration · MAIXON TOOL V9.2',
    metaDescription: 'Connect AI prep, W1 white ink and nested layouts straight to MainTop or FlexiPrint via the unified V9.2 Auto-RIP bar.',
    downloadLabel: 'Download',
    menuLabel: 'Menu',
    breadcrumbCurrent: 'MainTop · RIP',
    eyebrow: 'MAIXON × MainTop · FlexiPrint',
    titleLines: ['Artwork prepared.', 'Straight into RIP.'],
    lead: 'From AI prep, white-ink separation, cut guides and layout export to the unified V9.2 Auto-RIP bar—hand off directly to MainTop or FlexiPrint without repetitive manual steps.',
    stepsTitle: 'From artwork to the step before Print.',
    steps: [
      'Prepare artwork, physical dimensions, W1 choke and cut guides in MAIXON',
      'Build the layout, export CMYK + W1 TIFF and inspect output',
      'Hand off automatically via the unified Auto-RIP bar to MainTop or FlexiPrint',
      'Review the queued job in your printer software and press Print'
    ],
    detailHeading: 'Complete handoffs for both DTF and DTG.',
    detailBody: 'DTF moves from single prints or nested sheets with W1 channels straight into RIP; DTG completes dark- or light-fabric underbase separation and hands off automatically. Configure the RIP executable path and ICC profile once, then run continuously.',
    cards: [
      { feature: 'dtf', eyebrow: 'DTF × Auto-RIP', label: 'DTF automatic RIP handoff' },
      { feature: 'dtg', eyebrow: 'DTG × Auto-RIP', label: 'DTG automatic RIP handoff' }
    ],
    relatedTitle: 'Set up the connection once.',
    bottomLinks: {
      backToHome: 'Back to software',
      allWorkflows: 'All workflows'
    }
  }
};

export type SupportPageCopy = {
  items: Array<{
    title: string;
    body: string;
    hrefSuffix: string;
  }>;
};

export const supportPageCopy: Record<V86Locale, SupportPageCopy> = {
  'zh-CN': {
    items: [
      {
        title: '使用说明',
        body: '查看安装、账号、DTF、DTG、热升华与 MAIXON AI 的分步操作方法。',
        hrefSuffix: '/guide/'
      },
      {
        title: '联系支持',
        body: '通过电话、微信或 WhatsApp 直接联系 MAIXON 技术支持。',
        hrefSuffix: '/contact/'
      },
      {
        title: '获取授权',
        body: '查看软件授权、MAIXON AI 点数方案与开通步骤。',
        hrefSuffix: '/authorization/'
      }
    ]
  },
  en: {
    items: [
      {
        title: 'Usage guides',
        body: 'Step-by-step guidance for setup, accounts, DTF, DTG, Sublimation and MAIXON AI.',
        hrefSuffix: '/guide/'
      },
      {
        title: 'Contact support',
        body: 'Reach MAIXON technical support directly by phone, WeChat or WhatsApp.',
        hrefSuffix: '/contact/'
      },
      {
        title: 'Get a license',
        body: 'Review software licenses, MAIXON AI credit packages and activation steps.',
        hrefSuffix: '/authorization/'
      }
    ]
  }
};

export type DownloadPageCopy = {
  metaTitle: string;
  versionLabel: string;
  systemLabel: string;
  shaLabel: string;
  note: string;
};

export const downloadPageCopy: Record<V86Locale, DownloadPageCopy> = {
  'zh-CN': {
    metaTitle: '下载 MAIXON TOOL V9.2｜官方安装包',
    versionLabel: '当前发布包',
    systemLabel: '支持系统',
    shaLabel: 'SHA256',
    note: '提供 V9.2（9.2.0.4 / 9.2.0.5）与 V9.2.1（9.2.1.0 新手教学版）官方签名安装包，校验码与直链均实时核验。'
  },
  en: {
    metaTitle: 'Download MAIXON TOOL V9.2 | Official Installers',
    versionLabel: 'Release package',
    systemLabel: 'Supported OS',
    shaLabel: 'SHA256',
    note: 'Official signed installers are provided for V9.2 (9.2.0.4 / 9.2.0.5) and V9.2.1 (9.2.1.0 guided edition) with verified SHA-256 checksums.'
  }
};
