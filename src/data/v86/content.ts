export type V86Locale = 'zh-CN' | 'en';
export type Feature = {
  id: string; tag: string; title: string; lead: string; detail: string;
  poster: string; video?: string; steps: string[]; tips: string[]; gallery: string[];
};

const zh: Feature[] = [
  {
    id: 'finder',
    tag: 'MAIXON 找图',
    title: '见过一眼，\n秒速召回原稿。',
    lead: '十万级本地图库，以图瞬搜直达源文件。',
    detail: '告别大海捞针式的文件夹翻找。无论是整张客户样衣照，还是框选局部印花纹样，本机离线引擎即刻穿透海量硬盘目录，精准锁定原始高清生产文件。',
    poster: 'finder-region',
    video: 'finder',
    steps: [
      '挂载本机目录或外置硬盘，原稿零迁移',
      '高速建立离线视觉索引，变动自动同步',
      '拖入客户参考图，支持局部印花精准框选',
      '秒级命中相似候选，一键直达高清原档'
    ],
    tips: [
      '原稿始终稳留原有目录，索引与预览全程本机离线运行，保障客户图库私密安全。',
      '首次索引耗时随图库规模与硬盘读写速率而定，后续仅增量同步变动文件。',
      '视觉检索助您秒速锁定目标，正式排产前可一键打开原档复核尺寸与精度。'
    ],
    gallery: ['finder', 'finder-region', 'finder-library', 'finder-management', 'finder-storage']
  },
  {
    id: 'ai',
    tag: 'AI 工作台',
    title: '瑕疵归零，\n直接交付生产。',
    lead: '七大印前 AI 引擎，像素级对比即刻定稿。',
    detail: '从成衣实拍提取平铺印花、发丝级透明抠图、最高 6× 超清重绘，到指令精修、自然扩图与矢量重建——拖曳对比线确认毫厘边缘，一键直送 DTF / DTG 产线。',
    poster: 'ai',
    video: 'ai',
    steps: [
      '选定 AI 引擎，载入样衣图或低清来稿',
      '清晰度、比例与点数透明呈现，一键启动',
      '云端高速算力实时响应，全程进度可视',
      '分屏放大核验边缘，一键直通产线排版'
    ],
    tips: [
      '交付产线前支持高倍分屏检视，文字笔画、细线与透明边缘一目了然。',
      '各引擎与清晰度规格对应点数在提交前透明标示，成本清晰可控。',
      'AI 引擎依托云端加速运行，大货量产前建议结合实际面料完成打样定色。'
    ],
    gallery: ['ai-extract', 'ai-cutout', 'ai-upscale', 'ai-edit', 'ai-expand', 'ai-crop', 'ai-vector']
  },
  {
    id: 'halftone',
    tag: '半色调处理',
    title: '透气与层次，\n尽在网点掌控。',
    lead: '毫秒级实时预览，赋予深色印花高级手感。',
    detail: '直连 Photoshop 当前画布，精密调控物理幅宽、LPI 网线密度、网角与明暗过渡。让厚重烫画蜕变为轻盈透气的细腻渐变，定稿后无缝直通白墨制图。',
    poster: 'halftone',
    video: 'halftone',
    steps: [
      '直读 Photoshop 画布或一键载入原稿',
      '按成品物理宽幅精密设定 LPI 与网点模式',
      '即时对照保留层次与全图网点质感',
      '一键回传 Photoshop 或直送 DTF / DTG'
    ],
    tips: [
      'LPI 精准掌控网点疏密，PPI 独立决定图像精度，双维参数互不干扰。',
      '物理幅宽变更后可即时观察网点粗细变化，确保实印层次始终精准。',
      '彩色网点与白墨底层覆盖独立调控，进入生产模块即可精细微调。'
    ],
    gallery: ['halftone', 'halftone-more']
  },
  {
    id: 'dtf',
    tag: 'DTF · 白墨烫画',
    title: '白墨、剪切线、排料。\n一版极速落成。',
    lead: '榨干每一寸膜材，全自动直通 RIP 队列。',
    detail: '单图定尺、批量拼版与多图混排一应俱全。V9.2.2 搭载 180° 三角洲异形穿插排料与 0.1–3.0 mm 图案间连续剪切线，自动生成精准 W1 专色通道并直推 MainTop 或 FlexiPrint。',
    poster: 'dtf',
    video: 'dtf',
    steps: [
      '直连 Photoshop 画布或批量载入订单目录',
      '按单切换单图、按件拼版、异形省料或定尺画布',
      '精准锁定 300 PPI、W1 像素收缩与连续剪切线',
      '一键输出 CMYK + W1 TIFF，自动推送至 RIP'
    ],
    tips: [
      '等比锁定原画比例，非等比独立掌控宽幅与高度，精准匹配特种订单。',
      'W1 收缩以像素（px）精调防溢白，扩边与剪切线宽以毫米（mm）直控。',
      '剪切线严控于图案间隙，整版外缘利落干净；多图混排一键启用 180° 三角洲省料。'
    ],
    gallery: ['dtf', 'dtf-single-layout', 'dtf-multi-layout', 'dtf-canvas', 'dtf-more']
  },
  {
    id: 'dtg',
    tag: 'DTG · 白墨直喷',
    title: '深浅面料，\n白墨毫厘必争。',
    lead: '分区独立控墨，色彩饱和与透气手感兼得。',
    detail: '针对深色与浅色成衣提供独立白墨策略，常规区与 K 黑区覆盖比例精准分离。一次锁定制图宽幅、W1 收缩与扩边规格，生成生产文件并自动推送 RIP。',
    poster: 'dtg',
    video: 'dtg',
    steps: [
      '直连 Photoshop 图稿，切换深色或浅色成衣模式',
      '独立调校常规区与黑区白墨覆盖比例',
      '精准核定物理宽幅、W1 收缩与通道命名',
      '自动生成 CMYK + W1 生产档，即刻推送 RIP'
    ],
    tips: [
      '黑区白墨 5% 精准调控底层打底浓度，让面料本色自然融入暗部层次。',
      '针对不同克重纯棉与墨水体系，可快速微调白墨覆盖并保留最佳工艺参数。',
      '支持在 Photoshop 一键检视 W1 专色通道覆盖范围，确保上机零偏差。'
    ],
    gallery: ['dtg', 'dtg-light-fabric']
  },
  {
    id: 'sublimation',
    tag: '热升华数码',
    title: '整卷极速排料，\n寸纸皆成利润。',
    lead: '三套算法同屏比拼用料，切割线一次到位。',
    detail: '全面支持 PDF 与 PSD / PSB 服装裁片。按产线卷宽一键并发计算快速、均衡与极致省料三套排法，自动生成高反差轮廓切割线，智能分卷导出 PDF 或 CMYK TIFF。',
    poster: 'sublimation',
    video: 'sublimation',
    steps: [
      '载入 PDF 排料档或 PSD / PSB 服装裁片目录',
      '设定实际卷宽、净间距、分卷限高与布纹方向',
      '同屏比对快速、均衡与最省料三套排布效率',
      '确认高反差切割线，一键分卷导出生产文件'
    ],
    tips: [
      '极致省料引擎深度搜索最优咬合方案，大批量裁片排料省纸效果立竿见影。',
      '内置 0° / 180° 布纹安全旋转锁，严守条纹、倒顺毛与方向性图案工艺要求。',
      '按单卷限高自动切分卷次，轮廓切割线与裁片净间距放大即核，输出零遗漏。'
    ],
    gallery: ['sublimation', 'sublimation-psd', 'sublimation-more']
  }
];

const en: Feature[] = [
  {
    id: 'finder',
    tag: 'MAIXON IMAGE FINDER',
    title: 'One glance.\nOriginal file recovered.',
    lead: 'Search massive local archives visually in seconds.',
    detail: 'End endless folder hunting. Drop a garment photo or frame a single print motif—our offline visual engine cuts through massive drives and opens the exact high-res source file immediately.',
    poster: 'finder-region',
    video: 'finder',
    steps: [
      'Mount local folders or external drives with originals untouched',
      'Build a blazing offline visual index with automatic update sync',
      'Drop any reference shot or frame the exact print motif',
      'Pinpoint top visual matches and jump straight to the source file'
    ],
    tips: [
      'Original files never move; indexing and previews stay 100% offline on your machine for full archive privacy.',
      'Initial indexing scales with archive size and drive speed; later scans sync only changes.',
      'Visual matching locates candidates in seconds—open the original directly to verify final print resolution.'
    ],
    gallery: ['finder', 'finder-region', 'finder-library', 'finder-management', 'finder-storage']
  },
  {
    id: 'ai',
    tag: 'AI WORKBENCH',
    title: 'Flaws erased.\nPrint-ready in seconds.',
    lead: 'Seven prepress AI engines with pixel-sharp verification.',
    detail: 'Extract flat prints from garment shots, cut razor-clean transparency, upscale up to 6×, edit by prompt, expand canvases or vectorize—verify every edge on the split slider and route straight to DTF or DTG.',
    poster: 'ai',
    video: 'ai',
    steps: [
      'Pick an AI engine and drop a garment photo or raw artwork',
      'Review quality, ratio and transparent credit cost before launch',
      'Accelerate processing in the cloud with live progress feedback',
      'Verify edges on the split slider and route straight to layout'
    ],
    tips: [
      'Zoom in on the split slider to verify lettering, fine strokes and clean transparency before output.',
      'Credit cost adapts to tool and output quality and is displayed upfront before every run.',
      'Cloud AI requires internet access; confirm final color reproduction on fabric with a quick sample press.'
    ],
    gallery: ['ai-extract', 'ai-cutout', 'ai-upscale', 'ai-edit', 'ai-expand', 'ai-crop', 'ai-vector']
  },
  {
    id: 'halftone',
    tag: 'HALFTONE',
    title: 'Breathable feel.\nPrecision dot control.',
    lead: 'Live tonal preview for softer, richer garment prints.',
    detail: 'Pull the active Photoshop canvas and sculpt physical width, LPI frequency, screen angle and tonal curve in real time—turning heavy transfers into soft, breathable gradients ready for white ink.',
    poster: 'halftone',
    video: 'halftone',
    steps: [
      'Pull the active Photoshop canvas or import artwork instantly',
      'Dial in physical width, LPI density and screening mode',
      'Preview tone-preserving vs full-image dot textures live',
      'Send straight back to Photoshop or directly into DTF / DTG'
    ],
    tips: [
      'LPI governs dot density while PPI controls image sharpness—tune both independently.',
      'Dot sizing updates dynamically whenever physical print width changes.',
      'Color dots and white-underbase coverage stay completely decoupled for clean fine-tuning.'
    ],
    gallery: ['halftone', 'halftone-more']
  },
  {
    id: 'dtf',
    tag: 'DTF',
    title: 'White ink. Cut guides. Nesting.\nLocked in one pass.',
    lead: 'Maximize every millimeter of film, straight into RIP.',
    detail: 'Single orders, repeated sheets or mixed runs in one engine. V9.2.2 pairs 180° alternating nesting with continuous 0.1–3.0 mm cut guides, precision W1 separation and direct MainTop or FlexiPrint handoff.',
    poster: 'dtf',
    video: 'dtf',
    steps: [
      'Connect the active Photoshop canvas or batch-load an order folder',
      'Switch between single, quantity repeat, alternating nest or custom canvas',
      'Lock 300 PPI, pixel-accurate W1 choke and continuous cut guides',
      'Export CMYK + W1 TIFF and dispatch straight into RIP'
    ],
    tips: [
      'Proportional lock preserves aspect ratio; independent sizing hits exact custom dimensions.',
      'W1 choke adjusts in pixels (px) to stop white halos; margins and cut lines measure in millimetres (mm).',
      'Continuous cut guides stay strictly between prints while 180° alternating nesting squeezes out wasted film.'
    ],
    gallery: ['dtf', 'dtf-single-layout', 'dtf-multi-layout', 'dtf-canvas', 'dtf-more']
  },
  {
    id: 'dtg',
    tag: 'DTG',
    title: 'Dark or light fabric.\nWhite ink mastered.',
    lead: 'Zoned underbase control for vivid color and soft handfeel.',
    detail: 'Dedicated dark and light garment strategies separate regular-area and K-black white underbase independently—locking dimensions, W1 choke and margins straight into Auto-RIP.',
    poster: 'dtg',
    video: 'dtg',
    steps: [
      'Connect active Photoshop artwork and pick dark or light garment mode',
      'Balance regular-area and black-region white underbase independently',
      'Lock finished width, W1 choke, margins and RIP channel naming',
      'Generate CMYK + W1 output and dispatch straight into RIP'
    ],
    tips: [
      '5% black-region white controls underbase density so dark fabric breathes naturally through shadows.',
      'Dial in white-ink coverage to match cotton weight, ink chemistry and studio press results.',
      'Preview the W1 spot channel cleanly in Photoshop before launching full production.'
    ],
    gallery: ['dtg', 'dtg-light-fabric']
  },
  {
    id: 'sublimation',
    tag: 'SUBLIMATION',
    title: 'Full-roll nesting.\nEvery millimeter counts.',
    lead: 'Compare three nesting engines live with instant cut lines.',
    detail: 'Process PDF or PSD / PSB garment panels effortlessly. Match any roll width, benchmark Quick, Balanced and Best yield side by side, add high-contrast cut outlines and split-export PDF or CMYK TIFF.',
    poster: 'sublimation',
    video: 'sublimation',
    steps: [
      'Load PDF sheets or a full PSD / PSB garment-piece directory',
      'Set exact roll width, clear spacing, max roll length and grain rules',
      'Benchmark Quick, Balanced and Best nesting yields side by side',
      'Verify high-contrast cut outlines and split-export production files'
    ],
    tips: [
      'Best nesting runs deep geometric search to deliver measurable paper savings on high-volume runs.',
      '0° / 180° grain locks protect directional fabrics, stripes and nap alignment automatically.',
      'Automatic roll splitting keeps long runs cleanly organized with verified cut outlines on every panel.'
    ],
    gallery: ['sublimation', 'sublimation-psd', 'sublimation-more']
  }
];

export const features = { 'zh-CN': zh, en };
export const mediaRoot = '/media/v86/';
export const screenshotsRoot = '/v922/screenshots/';
