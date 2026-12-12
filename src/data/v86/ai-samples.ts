import type { V86Locale } from './content';

export type AiSampleKey =
  | 'extract'
  | 'cutout'
  | 'upscale'
  | 'edit'
  | 'expand'
  | 'crop'
  | 'vector';

export type AiSampleTool = {
  key: AiSampleKey;
  poster: `ai-sample-${AiSampleKey}`;
  label: string;
  title: string;
  description: string;
};

export type AiSamplesCopy = {
  tablistLabel: string;
  tools: AiSampleTool[];
};

export const aiSamplesCopy: Record<V86Locale, AiSamplesCopy> = {
  'zh-CN': {
    tablistLabel: 'AI 功能',
    tools: [
      {
        key: 'extract',
        poster: 'ai-sample-extract',
        label: '提取印花',
        title: '从成衣实拍中，还原无畸变高清印花。',
        description: '隔空剥离面料褶皱与环境干扰，自选输出精度并一键同步去底，样衣照瞬间变身可印原稿。'
      },
      {
        key: 'cutout',
        poster: 'ai-sample-cutout',
        label: '印花抠图',
        title: '发丝级精准去底，透明边缘利落如刀。',
        description: '高倍分屏检视字母镂空与纤细轮廓，输出纯净透明 PNG，直接投入 DTF、DTG 或网点产线。'
      },
      {
        key: 'upscale',
        poster: 'ai-sample-upscale',
        label: 'AI 变清晰',
        title: '最高 6× 超清重构，细节锋利如初。',
        description: '突破低清来图瓶颈，智能重塑笔画锐度与肌理层次，放大至成品物理尺寸依然经得起细看。'
      },
      {
        key: 'edit',
        poster: 'ai-sample-edit',
        label: '用指令改图',
        title: '一句精准指令，局部换色改款即刻成型。',
        description: '指定改动目标与锁定保留区域，省去繁琐手动重绘，同屏校验无误后秒速切入生产。'
      },
      {
        key: 'expand',
        poster: 'ai-sample-expand',
        label: 'AI 扩图',
        title: '四边智能延展，无缝适配任意画布比例。',
        description: '独立设定四向像素延展，自然补全背景肌理与构图留白，彻底告别强行拉伸变形。'
      },
      {
        key: 'crop',
        poster: 'ai-sample-crop',
        label: '印花裁切',
        title: '一键收紧留白，精准锁定印花黄金构图。',
        description: '自动裁去多余白边并完整护住文字与边饰，输出干净紧凑的主体画幅，加速后续批量排版。'
      },
      {
        key: 'vector',
        poster: 'ai-sample-vector',
        label: '转矢量',
        title: '位图秒转可编辑 SVG，无限放大不失真。',
        description: '精准重建闭合轮廓与纯净色块路径，输出标准矢量文件，满足品牌精修与高精度特种印制。'
      }
    ]
  },
  en: {
    tablistLabel: 'AI tools',
    tools: [
      {
        key: 'extract',
        poster: 'ai-sample-extract',
        label: 'Extract Print',
        title: 'Recover flat, print-ready artwork from garment photos.',
        description: 'Strip away fabric folds and lighting distortion with selectable clarity and one-click transparency—turning sample photos into production masters.'
      },
      {
        key: 'cutout',
        poster: 'ai-sample-cutout',
        label: 'Remove Background',
        title: 'Razor-clean transparency down to the finest stroke.',
        description: 'Inspect letter counters and delicate outlines at high magnification, save a spotless transparent PNG and route straight into DTF, DTG or Halftone.'
      },
      {
        key: 'upscale',
        poster: 'ai-sample-upscale',
        label: 'Enhance',
        title: 'Up to 6× high-definition reconstruction with crisp edges.',
        description: 'Overcome low-res client files by rebuilding sharp typography and texture—holding razor detail all the way to full physical print scale.'
      },
      {
        key: 'edit',
        poster: 'ai-sample-edit',
        label: 'Edit with Instructions',
        title: 'One sharp prompt to recolor or restyle—without redrawing.',
        description: 'Target specific colors or motifs while locking untouched areas, verify side by side and launch straight into print.'
      },
      {
        key: 'expand',
        poster: 'ai-sample-expand',
        label: 'Expand',
        title: 'Seamless four-way canvas extension for any print ratio.',
        description: 'Extend top, bottom, left and right pixels independently with natural texture continuity—no awkward stretching required.'
      },
      {
        key: 'crop',
        poster: 'ai-sample-crop',
        label: 'Crop Print',
        title: 'Snap bounds tightly around the hero graphic in one click.',
        description: 'Trim wasted margins automatically while protecting typography and borders, accelerating every downstream batch layout.'
      },
      {
        key: 'vector',
        poster: 'ai-sample-vector',
        label: 'Vectorize',
        title: 'Convert raster artwork into infinitely scalable SVG paths.',
        description: 'Rebuild crisp closed contours and clean color fills into editable vectors ready for brand refinement and specialty printing.'
      }
    ]
  }
};
