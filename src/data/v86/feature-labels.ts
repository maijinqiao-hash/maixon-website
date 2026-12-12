import type { V86Locale } from './content';

export type ActiveFeatureId =
  | 'finder'
  | 'ai'
  | 'halftone'
  | 'dtf'
  | 'dtg'
  | 'sublimation';

export const featureLabels: Record<V86Locale, Record<ActiveFeatureId, string[]>> = {
  'zh-CN': {
    finder: ['找图工作台', '局部找图结果', '图库目录', '图库管理', '存储位置'],
    ai: ['提取印花', '印花抠图', 'AI 变清晰', '用指令改图', 'AI 扩图', '印花裁切', '转矢量'],
    halftone: ['半色调工作台', '更多参数'],
    dtf: ['单图制图', '单图排版', '多图省料与剪切线', '指定画布', '更多参数'],
    dtg: ['深色面料', '浅色面料'],
    sublimation: ['PDF 排版', 'PSD / PSB 裁片', '更多参数']
  },
  en: {
    finder: [
      'Image-finder workspace',
      'Print-region search result',
      'Library folders',
      'Library management',
      'Storage location'
    ],
    ai: [
      'Extract prints',
      'Remove backgrounds',
      'Enhance detail',
      'Edit with instructions',
      'Expand images',
      'Crop prints',
      'Vectorize'
    ],
    halftone: ['Halftone workspace', 'Additional settings'],
    dtf: [
      'Single artwork',
      'Repeated layout',
      'Multi-image nesting & cut guides',
      'Custom canvas',
      'Additional settings'
    ],
    dtg: ['Dark fabric', 'Light fabric'],
    sublimation: ['PDF layout', 'PSD / PSB pieces', 'Additional settings']
  }
};

export type FeaturePageCopy = {
  allFeatures: string;
  downloadLabel: string;
  menuLabel: string;
  maintopEyebrow: string;
  maintopCta: string;
  subfeaturesTitle: string;
  stepsTitle: string;
  tipsTitle: string;
  finderNote: string;
  galleryTitle: string;
  allGuidesLink: string;
};

export const featurePageCopy: Record<V86Locale, FeaturePageCopy> = {
  'zh-CN': {
    allFeatures: '全部功能',
    downloadLabel: '下载',
    menuLabel: '菜单',
    maintopEyebrow: 'MAIXON × Auto-RIP',
    maintopCta: '制图完成，自动接入 MainTop 或 FlexiPrint。',
    subfeaturesTitle: '每项功能，逐一了解。',
    stepsTitle: '按这个顺序，开始第一份任务。',
    tipsTitle: '操作前，先核对这几项。',
    finderNote: '首次建库后请先确认可用文件数，并用一张已知图稿验证查找结果。遇少数无法解析的 PSD，可导出标准 RGB 参考图用于检索，同时保留原始文件。',
    galleryTitle: '把每个界面，看清楚。',
    allGuidesLink: '全部功能与教程'
  },
  en: {
    allFeatures: 'All features',
    downloadLabel: 'Download',
    menuLabel: 'Menu',
    maintopEyebrow: 'MAIXON × Auto-RIP',
    maintopCta: 'Artwork ready—continue automatically into MainTop or FlexiPrint.',
    subfeaturesTitle: 'Explore each capability.',
    stepsTitle: 'Start your first task in this order.',
    tipsTitle: 'A few details to check.',
    finderNote: 'After initial indexing, verify usable file counts and test with a known reference image. For unreadable PSDs, keep the original file and export a standard RGB reference for indexing.',
    galleryTitle: 'Explore every view.',
    allGuidesLink: 'All features and guides'
  }
};

export type FeatureMaintopCopy = {
  name: string;
  chineseName: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  titleLines: [string, string];
  lead: string;
  stepsTitle: string;
  steps: string[];
  configTitle: string;
  configBody: string;
  relatedTitle: string;
  demoIds: string[];
  backLabel: string;
  maintopLinkLabel: string;
};

export const featureMaintopPageCopy: Record<
  V86Locale,
  Record<'dtf' | 'dtg', FeatureMaintopCopy>
> = {
  'zh-CN': {
    dtf: {
      name: 'DTF',
      chineseName: '白墨烫画',
      metaTitle: 'DTF · 自动接入蒙泰与 RIP · MAIXON',
      metaDescription: 'DTF 白墨烫画从单图、省料排版与剪切线到自动接入 MainTop / FlexiPrint 的完整流程。',
      eyebrow: 'DTF · 白墨烫画 × Auto-RIP',
      titleLines: ['白墨烫画做好，', '自动接入 RIP。'],
      lead: '从单图、省料排版到 W1 白墨通道与 0.1–3.0 mm 剪切线，完成后经统一 Auto-RIP 栏自动进入 MainTop 或 FlexiPrint。',
      stepsTitle: '制图、白墨、RIP，一条线完成。',
      steps: [
        '选择单图、按行/一米排版、多图省料或指定画布完成版面',
        '在 Photoshop 核对数量、尺寸、剪切线与边缘，导出 CMYK + W1 TIFF',
        '在统一 Auto-RIP 栏启用自动接入 MainTop 或 FlexiPrint',
        '复核 RIP 中的任务方向、尺寸与打印队列后输出'
      ],
      configTitle: '先配好，再自动接续。',
      configBody: '打开 Auto-RIP 栏旁的设置确认程序路径、输出目录与 ICC 配置，之后每次完成制图都会自动进入下一道处理。',
      relatedTitle: '按订单场景，继续了解。',
      demoIds: ['dtf-single', 'dtf-count', 'dtf-stretch', 'dtf-canvas', 'maintop-setup'],
      backLabel: '白墨烫画',
      maintopLinkLabel: '自动接入 RIP 总览'
    },
    dtg: {
      name: 'DTG',
      chineseName: '白墨直喷',
      metaTitle: 'DTG · 自动接入蒙泰与 RIP · MAIXON',
      metaDescription: 'DTG 白墨直喷从面料分区白墨到自动接入 MainTop / FlexiPrint 的完整流程。',
      eyebrow: 'DTG · 白墨直喷 × Auto-RIP',
      titleLines: ['白墨直喷做好，', '自动接入 RIP。'],
      lead: '按深浅面料完成普通区域与黑色区域白墨设定后，自动送入 MainTop 或 FlexiPrint，减少来回切换。',
      stepsTitle: '制图、白墨、RIP，一条线完成。',
      steps: [
        '从 Photoshop 当前图稿或 AI 结果进入 DTG 白墨直喷',
        '选择面料方案，分别设定普通区域与黑色区域白墨量并核对尺寸',
        '在统一 Auto-RIP 栏启用自动接入 MainTop 或 FlexiPrint',
        '复核任务输出并按实际面料完成打样确认'
      ],
      configTitle: '先配好，再自动接续。',
      configBody: '打开 Auto-RIP 栏旁的设置核对程序路径、输出目录与 ICC 配置，确认后每次制图完成自动进入 RIP。',
      relatedTitle: '按订单场景，继续了解。',
      demoIds: ['dtg-ai', 'maintop-setup'],
      backLabel: '白墨直喷',
      maintopLinkLabel: '自动接入 RIP 总览'
    }
  },
  en: {
    dtf: {
      name: 'DTF',
      chineseName: 'DTF',
      metaTitle: 'DTF · Automatic MainTop & RIP Integration · MAIXON',
      metaDescription: 'Connected DTF workflow from single prints, alternating nesting and cutting guides into MainTop or FlexiPrint.',
      eyebrow: 'DTF × Auto-RIP',
      titleLines: ['DTF prepared.', 'Auto-RIP connected.'],
      lead: 'From single prints and alternating nesting to W1 channels and 0.1–3.0 mm cut guides—hand off automatically via the unified Auto-RIP bar.',
      stepsTitle: 'Artwork, white ink and RIP in one sequence.',
      steps: [
        'Pick Single Artwork, Repeated Layout, Multiple-image Layout or Custom Canvas to prepare the sheet',
        'Inspect count, dimensions, cutting guides and edges in Photoshop, then export CMYK + W1 TIFF',
        'Enable MainTop or FlexiPrint handoff in the unified Auto-RIP bar',
        'Verify orientation, job size and queue in your RIP software before printing'
      ],
      configTitle: 'Configure once, run automatically.',
      configBody: 'Open settings beside the Auto-RIP bar to confirm your RIP executable, output folder and ICC profile, then review each job after export.',
      relatedTitle: 'Explore your workflow.',
      demoIds: ['dtf-single', 'dtf-count', 'dtf-stretch', 'dtf-canvas', 'maintop-setup'],
      backLabel: 'DTF',
      maintopLinkLabel: 'Auto-RIP overview'
    },
    dtg: {
      name: 'DTG',
      chineseName: 'DTG',
      metaTitle: 'DTG · Automatic MainTop & RIP Integration · MAIXON',
      metaDescription: 'Connected DTG workflow from fabric-specific white-ink separation into MainTop or FlexiPrint.',
      eyebrow: 'DTG × Auto-RIP',
      titleLines: ['DTG prepared.', 'Auto-RIP connected.'],
      lead: 'Configure dark- or light-fabric white ink, export CMYK + W1 TIFF and continue automatically into MainTop or FlexiPrint.',
      stepsTitle: 'Artwork, white ink and RIP in one sequence.',
      steps: [
        'Enter DTG from an active Photoshop document or finished AI Workbench result',
        'Pick fabric mode, set regular and black-region white ink, and verify size and margins',
        'Enable MainTop or FlexiPrint handoff in the unified Auto-RIP bar',
        'Inspect the queued job and validate on actual fabric before production'
      ],
      configTitle: 'Configure once, run automatically.',
      configBody: 'Open settings beside the Auto-RIP bar to verify detected RIP paths, output directory and ICC profile before automating runs.',
      relatedTitle: 'Explore your workflow.',
      demoIds: ['dtg-ai', 'maintop-setup'],
      backLabel: 'DTG',
      maintopLinkLabel: 'Auto-RIP overview'
    }
  }
};
