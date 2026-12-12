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
        title: '把目标图案，从参考画面里完整拆出来。',
        description: '从成衣实拍或实物参考图中提取印花并自选清晰度，需要透明背景时可同步开启自动抠图，确认后直接送入生产。'
      },
      {
        key: 'cutout',
        poster: 'ai-sample-cutout',
        label: '印花抠图',
        title: '留下印花主体，把背景清理干净。',
        description: '对照原图放大核对轮廓、文字内孔与细线边缘，保存透明 PNG 后直接衔接 DTF、DTG 或半色调。'
      },
      {
        key: 'upscale',
        poster: 'ai-sample-upscale',
        label: 'AI 变清晰',
        title: '放大图稿尺寸，同时守住边缘细节。',
        description: '支持 2×、4×、6× 放大并在对比视图核对线条与文字，保存后即可按成品尺寸继续排版。'
      },
      {
        key: 'edit',
        poster: 'ai-sample-edit',
        label: '用指令改图',
        title: '哪里要改、哪里保留，一句写清。',
        description: '用文字写明局部颜色或元素修改与保留区域，处理后通过前后对比逐项确认无误再送产。'
      },
      {
        key: 'expand',
        poster: 'ai-sample-expand',
        label: 'AI 扩图',
        title: '画面不够宽时，四边自然延展留白。',
        description: '分别设定上、下、左、右扩展像素以适配目标画布比例，并直接核对新旧接缝衔接效果。'
      },
      {
        key: 'crop',
        poster: 'ai-sample-crop',
        label: '印花裁切',
        title: '收整四周留白，只保留目标印花范围。',
        description: '快速裁出完整印花主体并保持边缘清晰，裁切与抠图分工明确，按实际工序依次衔接。'
      },
      {
        key: 'vector',
        poster: 'ai-sample-vector',
        label: '转矢量',
        title: '从位图，转为可继续编辑的 SVG 路径。',
        description: '生成矢量路径并放大检查轮廓与色块细节，保存 SVG 后可直接用于后续精修与排产。'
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
        title: 'Pull the clean graphic out of a reference photo.',
        description: 'Extract artwork from garment photos or physical references with selectable quality and optional background removal, then send straight to print.'
      },
      {
        key: 'cutout',
        poster: 'ai-sample-cutout',
        label: 'Remove Background',
        title: 'Keep the print. Clear the background cleanly.',
        description: 'Inspect outlines, letter openings and fine edges against the original, save a transparent PNG and continue into DTF, DTG or Halftone.'
      },
      {
        key: 'upscale',
        poster: 'ai-sample-upscale',
        label: 'Enhance',
        title: 'Scale up artwork while holding crisp edges.',
        description: 'Select 2×, 4× or 6× enlargement, inspect lines and text in split view, and save ready for physical print sizing.'
      },
      {
        key: 'edit',
        poster: 'ai-sample-edit',
        label: 'Edit with Instructions',
        title: 'State what changes and what stays intact.',
        description: 'Describe color or element changes alongside areas to preserve, then verify side by side before moving into production.'
      },
      {
        key: 'expand',
        poster: 'ai-sample-expand',
        label: 'Expand',
        title: 'Extend canvas edges naturally.',
        description: 'Set top, bottom, left and right pixel expansion to match a target canvas shape and inspect every seam before saving.'
      },
      {
        key: 'crop',
        poster: 'ai-sample-crop',
        label: 'Crop Print',
        title: 'Tighten canvas bounds around the target print.',
        description: 'Trim excess margins while keeping lettering and borders intact, separate from background removal so steps stay clean.'
      },
      {
        key: 'vector',
        poster: 'ai-sample-vector',
        label: 'Vectorize',
        title: 'Turn raster artwork into editable SVG paths.',
        description: 'Generate an SVG vector file, zoom in to inspect contours and paths, and save ready for editing or prepress.'
      }
    ]
  }
};
