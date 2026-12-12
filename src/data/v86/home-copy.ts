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
      leadLines: ['将繁复的印前拉锯，压缩为一次丝滑交付。', 'AI 精修、专色白墨与智能排料，全线直通 RIP。'],
      primaryCta: '探索全链路引擎',
      secondaryCta: '直击 Auto-RIP 衔接',
      overviewCaption: 'V9.2.2 旗舰生产工作台',
      microNote: '为高负荷印花产线而生 · 全链路 300 PPI 工业精度 · 暗夜与日光双界面随心切换'
    },
    intro: {
      eyebrow: '全链路印前引擎',
      titleLines: ['每一步，', '紧扣下一步。'],
      lead: '告别反复切窗与人工试错。从毫秒级检索历史原稿，到 AI 精修、专色白墨、省料排布与自动 RIP——整条印前产线，从此以工业节拍高速运转。',
      flowAriaLabel: '印前工作流程',
      flowSteps: [
        { id: 'finder', label: '瞬搜原稿' },
        { id: 'ai', label: 'AI 精修' },
        { id: 'halftone', label: '网点质感' },
        { id: 'dtf', label: '白墨排料' },
        { id: 'maintop', label: '自动 RIP' },
        { id: 'download', label: '即刻开印' }
      ]
    },
    maintop: {
      eyebrow: 'MAIXON × MainTop · FlexiPrint',
      titleLines: ['图稿落定。', '下一秒，', '直接开印。'],
      subtitle: '统一 Auto-RIP 引擎，抹平制图与打印的最后一道断层。',
      body: '图像精修、W1 专色通道、连续剪切线与省料整版一经完成，即刻自动推送至 MainTop（蒙泰）或 FlexiPrint 队列。零重复导入，零人工搬运，让设备始终满速运转。',
      cta: '探索 Auto-RIP 全流程'
    },
    features: {
      navAriaLabel: '软件功能',
      walkthroughLink: '探索完整功能指南',
      dtfMoreTitle: '从急单单打到整卷混排，V9.2.2 为效率与省料全面提速。',
      dtf922Notes: [
        {
          label: '连续剪切线',
          detail: '图案间隙自动生成 0.1–3.0 mm 连续实线并自由配色，整版外缘利落留白，后道裁切快人一步。'
        },
        {
          label: '180° 三角洲省料排版',
          detail: '针对多图与异形三角图案智能执行 180° 错位咬合穿插，大幅压缩空隙，每一卷膜材都省出真金白银。'
        }
      ],
      maintopCardEyebrow: 'MAIXON × Auto-RIP',
      maintopCardLabels: {
        dtf: 'DTF 制版落成，零等待直推 MainTop / RIP 队列。',
        dtg: 'DTG 制版落成，零等待直推 MainTop / RIP 队列。'
      },
      sublimationBenefits: [
        {
          eyebrow: '自定义卷材幅宽',
          title: '不挑幅宽，贴合每一台卷纸机。',
          body: '自由输入 1820 mm 等任意实际卷宽，严守布纹方向与净间距，将每一寸转印纸用到极致。'
        },
        {
          eyebrow: '高反差自动切割线',
          title: '轮廓自动加线，巡边裁切一目了然。',
          body: '自动沿裁片外廓生成高反差切割线并自由选色，精准对接激光与自动裁床，大幅提速后道落料。'
        }
      ]
    },
    comfort: {
      eyebrow: '双境视觉界面',
      titleLines: ['白昼通透，', '暗夜专注。'],
      body: '深色界面压低环境反光，让暗底图稿与透明边缘纤毫毕现；日光工位下亦可随时切回通透浅色。双境一键切换，全天候高强度审图依然从容。',
      cta: '浏览旗舰界面全集'
    },
    download: {
      eyebrow: '即刻部署',
      titleLines: ['为下一批订单，', '全面提速。'],
      body: '获取 Windows 7 / 10 / 11 官方认证安装包。几分钟完成部署，即刻开启新账号 72 小时全功能试用与 5 次 AI 免费体验。',
      cta: '获取官方安装包',
      stampVersion: 'V9.2',
      stampProduct: 'MAIXON TOOL',
      stampNote: '极速印前 · 直通 RIP'
    },
    support: {
      eyebrow: '专业护航',
      titleLines: ['从首台装机，', '到全速量产。'],
      body: '完整交互指南、灵活授权方案与原厂工程师直连支持，为每一条印花产线的稳定交付全程护航。',
      navAriaLabel: '支持',
      links: [
        { number: '01', label: '软件使用说明', hrefSuffix: '/guide/' },
        { number: '02', label: '联系技术支持', hrefSuffix: '/contact/' },
        { number: '03', label: '获取正式授权', hrefSuffix: '/authorization/' }
      ]
    }
  },
  en: {
    hero: {
      eyebrowPrefix: 'MAIXON TOOL',
      eyebrowVersion: 'V9.2',
      titleLines: ['Before you print.', 'Mastered in one flow.'],
      leadLines: ['Turn hours of prepress friction into one seamless pass.', 'AI refinement, precision white ink and tight nesting—straight to RIP.'],
      primaryCta: 'Explore the engine',
      secondaryCta: 'See Auto-RIP handoff',
      overviewCaption: 'V9.2.2 flagship production workspace',
      microNote: 'Engineered for high-output print floors · 300 PPI industrial precision · Adaptive dark & light studio themes'
    },
    intro: {
      eyebrow: 'END-TO-END PREPRESS ENGINE',
      titleLines: ['Every step.', 'Engineered to flow.'],
      lead: 'Leave fragmented windows and manual rework behind. From instant archive search to AI refinement, white-ink separation, tight nesting and Auto-RIP—your entire prepress floor now moves at industrial speed.',
      flowAriaLabel: 'Prepress workflow',
      flowSteps: [
        { id: 'finder', label: 'Instant recall' },
        { id: 'ai', label: 'AI refinement' },
        { id: 'halftone', label: 'Halftone feel' },
        { id: 'dtf', label: 'Ink & nesting' },
        { id: 'maintop', label: 'Auto-RIP' },
        { id: 'download', label: 'Print ready' }
      ]
    },
    maintop: {
      eyebrow: 'MAIXON × MainTop · FlexiPrint',
      titleLines: ['Artwork locked.', 'Next second,', 'Printing.'],
      subtitle: 'Unified Auto-RIP handoff eliminates the final gap before print.',
      body: 'The moment AI prep, W1 white ink, cut guides and tight nesting finish, jobs queue straight into MainTop or FlexiPrint. Zero repetitive exports, zero idle printers—keeping your floor at peak output.',
      cta: 'Explore Auto-RIP workflow'
    },
    features: {
      navAriaLabel: 'Software features',
      walkthroughLink: 'Explore full feature guide',
      dtfMoreTitle: 'From single rush orders to full-roll mixed runs—built for speed and film savings.',
      dtf922Notes: [
        {
          label: 'Continuous cutting guides',
          detail: 'Draws crisp 0.1–3.0 mm continuous cut lines strictly between prints in any contrast color, leaving outer roll edges spotless for rapid trimming.'
        },
        {
          label: '180° alternating nesting',
          detail: 'Interlocks irregular and triangular graphics with 180° alternating rotation to crush dead space and turn saved film directly into margin.'
        }
      ],
      maintopCardEyebrow: 'MAIXON × Auto-RIP',
      maintopCardLabels: {
        dtf: 'DTF sheet locked—dispatched straight into MainTop / RIP.',
        dtg: 'DTG plate locked—dispatched straight into MainTop / RIP.'
      },
      sublimationBenefits: [
        {
          eyebrow: 'CUSTOM ROLL WIDTH',
          title: 'Built for every roll width on your floor.',
          body: 'Enter any roll width such as 1820 mm, honor grain direction and tight clearance, and extract maximum yield from every meter of transfer paper.'
        },
        {
          eyebrow: 'HIGH-CONTRAST CUT LINES',
          title: 'Automatic outlines, effortless precision trimming.',
          body: 'Generate high-contrast perimeter cut paths in your chosen color to guide laser and automated cutters at full speed.'
        }
      ]
    },
    comfort: {
      eyebrow: 'ADAPTIVE STUDIO THEMES',
      titleLines: ['Crisp by day.', 'Focused at night.'],
      body: 'Dark mode suppresses studio glare so transparent edges and deep-fabric artwork stand out with razor clarity—while light mode stays crisp under bright workshop daylight.',
      cta: 'Explore interface gallery'
    },
    download: {
      eyebrow: 'DEPLOY NOW',
      titleLines: ['Accelerate your', 'next production run.'],
      body: 'Download the official Windows 7 / 10 / 11 installer. Deploy in minutes and unlock your 72-hour production trial plus 5 free AI runs.',
      cta: 'Get official installer',
      stampVersion: 'V9.2',
      stampProduct: 'MAIXON TOOL',
      stampNote: 'Prepress at speed · Straight to RIP'
    },
    support: {
      eyebrow: 'DEDICATED SUPPORT',
      titleLines: ['From day one', 'to full-scale output.'],
      body: 'Complete walkthroughs, flexible licensing and direct factory-engineer support—keeping every print line delivering without interruption.',
      navAriaLabel: 'Support',
      links: [
        { number: '01', label: 'User manual', hrefSuffix: '/guide/' },
        { number: '02', label: 'Contact support', hrefSuffix: '/contact/' },
        { number: '03', label: 'Get licensed', hrefSuffix: '/authorization/' }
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
    titleLines: ['旗舰工作流，', '全貌尽览。'],
    lead: '从瞬搜原稿到直通 RIP，逐一解锁 V9.2.2 六大生产引擎、实景界面与核心参数策略。',
    maintopCard: {
      badge: '07 · MAIXON × MainTop',
      title: '零等待直通 MainTop 与 RIP',
      description: '制版完成即自动进入 MainTop 或 FlexiPrint 队列，彻底省去重复导出与手动导入。',
      cta: '探索 Auto-RIP 流程'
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
    titleLines: ['Every engine.', 'Mastered in full.'],
    lead: 'From instant archive recall to direct RIP dispatch—explore all six V9.2.2 production engines, real interfaces and precision workflows.',
    maintopCard: {
      badge: '07 · MAIXON × MainTop',
      title: 'Zero-wait MainTop & RIP handoff',
      description: 'Push finished plates straight into MainTop or FlexiPrint—eliminating repetitive exports before Print.',
      cta: 'Explore Auto-RIP workflow'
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
    titleLines: ['制版落定，', '即刻直通 RIP。'],
    lead: 'AI 精修、专色白墨、连续剪切线与智能排料一气呵成，经由 V9.2 统一 Auto-RIP 引擎自动推送至 MainTop 或 FlexiPrint，让每一台印花机无缝接单。',
    stepsTitle: '从原稿落定，到上机开印。',
    steps: [
      '在 MAIXON 一次锁定精修图稿、物理幅宽、W1 收缩与剪切线',
      '生成省料整版并输出工业级 CMYK + W1 生产档',
      '统一 Auto-RIP 引擎自动推送至 MainTop 或 FlexiPrint',
      '在打印队列复核色彩与版面，即刻满速开印'
    ],
    detailHeading: 'DTF 与 DTG 双产线，全自动无缝贯通。',
    detailBody: '白墨烫画无论单图急单还是整卷异形混排，完成 W1 通道与剪切线后均自动入列 RIP；白墨直喷完成深浅面料分区控墨后同样即刻衔接。一次配置路径与 ICC，从此全线自动流转。',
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
    titleLines: ['Artwork locked.', 'Straight into RIP.'],
    lead: 'AI refinement, white-ink separation, cutting guides and tight nesting converge into the unified V9.2 Auto-RIP bar—dispatching jobs straight into MainTop or FlexiPrint without manual friction.',
    stepsTitle: 'From finished plate to active print queue.',
    steps: [
      'Lock artwork prep, physical sizing, W1 choke and cut guides in MAIXON',
      'Nest the sheet and export production-grade CMYK + W1 TIFF',
      'Dispatch automatically via Auto-RIP into MainTop or FlexiPrint',
      'Confirm the queued plate in your RIP and launch full-speed printing'
    ],
    detailHeading: 'Seamless Auto-RIP across both DTF and DTG lines.',
    detailBody: 'DTF single orders and tightly nested rolls pass directly to RIP with W1 channels intact; DTG zoned white underbases hand off just as effortlessly. Set your RIP path and ICC once—then run nonstop.',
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
