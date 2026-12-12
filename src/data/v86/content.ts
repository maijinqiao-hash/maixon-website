export type V86Locale = 'zh-CN' | 'en';
export type Feature = {
  id: string; tag: string; title: string; lead: string; detail: string;
  poster: string; video?: string; steps: string[]; tips: string[]; gallery: string[];
};

const zh: Feature[] = [
  {
    id: 'finder',
    tag: 'MAIXON 找图',
    title: '记得画面，\n就能找回原文件。',
    lead: '用一张参考图，在本机图库里直接定位图稿。',
    detail: '指定本地或外置硬盘文件夹建立检索索引，放入参考图即可检索；画面复杂时可框选印花局部，比对候选并直达原文件所在位置。',
    poster: 'finder-region',
    video: 'finder',
    steps: [
      '选择图库文件夹或外置盘目录',
      '完成首次索引，后续按需检查新增与修改',
      '导入参考图，必要时框选目标印花区域',
      '比对候选画面，直接定位并打开原文件'
    ],
    tips: [
      '原文件始终留在原有目录，索引与预览只保存在本机。',
      '首次索引耗时取决于图库数量、图像尺寸与磁盘读取速度。',
      '检索结果用于快速缩小范围，送产前请核对原文件清晰度与尺寸。'
    ],
    gallery: ['finder', 'finder-region', 'finder-library', 'finder-management', 'finder-storage']
  },
  {
    id: 'ai',
    tag: 'AI 工作台',
    title: '先把图稿修干净，\n再直接送进生产。',
    lead: '对比看得清楚，下一步接得顺手。',
    detail: '提取印花、印花抠图、AI 变清晰、指令改图、扩图、裁切与转矢量集中在同一工作台。分隔对比确认边缘后，可直接送入 DTF 或 DTG。',
    poster: 'ai',
    video: 'ai',
    steps: [
      '选择处理工具并导入参考图或原稿',
      '提交前核对方案、清晰度、比例与点数提示',
      '执行任务并查看处理进度',
      '在对比视图核对边缘，保存或直接送入生产'
    ],
    tips: [
      '保存或送产前，请放大检查文字笔画、细线与透明边缘。',
      '不同工具、倍数与数量对应不同点数，以提交前界面显示为准。',
      'AI 处理需要联网；屏幕观感需结合面料与设备打样复核。'
    ],
    gallery: ['ai-extract', 'ai-cutout', 'ai-upscale', 'ai-edit', 'ai-expand', 'ai-crop', 'ai-vector']
  },
  {
    id: 'halftone',
    tag: '半色调处理',
    title: '把明暗层次，\n交给有分寸的网点。',
    lead: '参数即改即看，处理完直接进白墨流程。',
    detail: '导入图稿或读取 Photoshop 当前文档，设置成品宽度、LPI、网点效果与明暗。对照前后预览后，在 Photoshop 中打开或直接转入 DTF、DTG。',
    poster: 'halftone',
    video: 'halftone',
    steps: [
      '导入图稿或读取 Photoshop 当前文档',
      '设定成品宽度、LPI 与处理模式',
      '比较保留层次与全图网点两种效果',
      '在 Photoshop 复核，或直接转入 DTF / DTG'
    ],
    tips: [
      'LPI 控制网点疏密，PPI 控制图像分辨率，两者分开设定。',
      '调整成品物理宽度后，应重新确认网点大小与边缘表现。',
      '彩色网点与白墨底层量相互独立，进入生产模块后分别核对。'
    ],
    gallery: ['halftone', 'halftone-more']
  },
  {
    id: 'dtf',
    tag: 'DTF · 白墨烫画',
    title: '尺寸、白墨、剪切线。\n一版直接排好。',
    lead: '从单张图稿到省料整版，直接接进 RIP。',
    detail: '支持单图、单图排版、多图混排与指定画布。V9.2.2 新增图案间 0.1–3.0 mm 连续剪切线与 180° 三角洲省料排版，完成 W1 通道后由统一 Auto-RIP 栏直连 MainTop 或 FlexiPrint。',
    poster: 'dtf',
    video: 'dtf',
    steps: [
      '在 Photoshop 打开图稿或选择待排文件夹',
      '选择单图、按行/一米排版、多图省料或指定画布',
      '设定尺寸、300 PPI、W1 收缩、扩边与剪切线参数',
      '生成 CMYK / W1 与 TIFF，自动接入 MainTop 或 FlexiPrint'
    ],
    tips: [
      '等比保持原始图案比例；非等比按指定宽高独立缩放。',
      'W1 收缩单位为像素（px），扩边与剪切线粗细单位为毫米（mm）。',
      '剪切线仅在图案之间生成连续实线，整版左右边距保持干净；多图混排可启用 180° 三角洲穿插省料。'
    ],
    gallery: ['dtf', 'dtf-single-layout', 'dtf-multi-layout', 'dtf-canvas', 'dtf-more']
  },
  {
    id: 'dtg',
    tag: 'DTG · 白墨直喷',
    title: '深色、浅色面料，\n白墨各有分寸。',
    lead: '彩色图稿与白墨底层，分开精细控制。',
    detail: '按深浅面料分开设定普通区域与 K 黑区域白墨量，确认成品宽度、通道名称、W1 收缩与每边扩边，生成生产文件后由统一 Auto-RIP 栏接续输出。',
    poster: 'dtg',
    video: 'dtg',
    steps: [
      '打开当前 Photoshop 图稿并选择深色或浅色面料',
      '分别设定普通区域与黑色区域的白墨覆盖量',
      '核对尺寸、W1 收缩、每边扩边与通道名称',
      '生成生产文件并复核 CMYK / W1，接入 RIP 打印'
    ],
    tips: [
      '“黑色区域白墨 5%”指底层白墨量，并非删除 95% 彩色像素。',
      '不同面料、墨水与设备对白墨吸收不同，需结合打样微调。',
      '送入 RIP 前请单独切换至 W1 通道复核覆盖范围，并保留原稿。'
    ],
    gallery: ['dtg', 'dtg-light-fabric']
  },
  {
    id: 'sublimation',
    tag: '热升华数码',
    title: '让每一片裁片，\n都在卷材里各就各位。',
    lead: '自由设定纸宽与切割线，比较后再输出。',
    detail: '支持 PDF 排版与 PSD / PSB 裁片入口。按实际卷材设定纸宽，自动添加可选色切割线，生成快速、均衡与最省料三种方案并分卷导出 PDF 或 TIFF。',
    poster: 'sublimation',
    video: 'sublimation',
    steps: [
      '按文件来源选择 PDF 排版或 PSD / PSB 裁片',
      '设定纸张宽度、裁片净间距、分卷高度与方向限制',
      '生成并比较快速、均衡与最省料三种排版方案',
      '放大核对切割线与裁片完整性后导出生产文件'
    ],
    tips: [
      '最省料方案计算耗时通常更长，请等待计算完成后再选定。',
      '有明确布纹或上下方向的裁片，应启用 0° / 180° 等旋转限制。',
      '导出前请逐片检查轮廓、间距、切割线颜色与分卷边界。'
    ],
    gallery: ['sublimation', 'sublimation-psd', 'sublimation-more']
  }
];

const en: Feature[] = [
  {
    id: 'finder',
    tag: 'MAIXON IMAGE FINDER',
    title: 'Remember the image.\nLocate the original file.',
    lead: 'Find print artwork in your local library using any reference picture.',
    detail: 'Index local folders or external drives while keeping originals untouched. Drop in a reference image, select a print region when needed, compare candidates and jump straight to the source file.',
    poster: 'finder-region',
    video: 'finder',
    steps: [
      'Select a local folder or external drive to index',
      'Build the initial index and scan updates later as needed',
      'Load a reference image and frame the print region if cluttered',
      'Compare matched candidates and open the original file location'
    ],
    tips: [
      'Original artwork stays in its existing folders; indexes and previews remain local.',
      'Initial indexing speed depends on collection size, resolution and disk throughput.',
      'Visual similarity narrows candidates quickly; verify file quality on the original before printing.'
    ],
    gallery: ['finder', 'finder-region', 'finder-library', 'finder-management', 'finder-storage']
  },
  {
    id: 'ai',
    tag: 'AI WORKBENCH',
    title: 'Clean up the artwork.\nMove straight to print.',
    lead: 'Compare before and after clearly. Hand off without friction.',
    detail: 'Extract prints, remove backgrounds, enhance detail, edit with instructions, expand, crop and vectorize in one workspace. Inspect edges with the split comparison view, then send straight to DTF or DTG.',
    poster: 'ai',
    video: 'ai',
    steps: [
      'Choose an AI tool and import a reference or source file',
      'Check mode, resolution, aspect ratio and credit cost before running',
      'Run the task and track progress inside the workbench',
      'Compare before and after, save or send directly to production'
    ],
    tips: [
      'Zoom in on text, fine lines and transparent edges before saving or printing.',
      'Credit usage varies by tool, quality mode and quantity shown before submission.',
      'AI tools require an internet connection; verify final print color with a physical sample.'
    ],
    gallery: ['ai-extract', 'ai-cutout', 'ai-upscale', 'ai-edit', 'ai-expand', 'ai-crop', 'ai-vector']
  },
  {
    id: 'halftone',
    tag: 'HALFTONE',
    title: 'Give tonal transitions\ncontrolled halftone dots.',
    lead: 'Preview changes immediately. Continue straight into white-ink setup.',
    detail: 'Import artwork or pull the active Photoshop document, then tune output width, LPI, dot style and brightness. Compare before and after, open in Photoshop or route directly to DTF or DTG.',
    poster: 'halftone',
    video: 'halftone',
    steps: [
      'Load an image file or pull the current Photoshop document',
      'Set physical output width, LPI and processing mode',
      'Compare tone-preserving and full-image dot results',
      'Inspect in Photoshop or send directly into DTF / DTG'
    ],
    tips: [
      'LPI sets dot frequency while PPI sets image resolution; adjust each independently.',
      'Recheck dot behavior whenever you change physical print width.',
      'Color halftone dots and white-underbase coverage are separate controls.'
    ],
    gallery: ['halftone', 'halftone-more']
  },
  {
    id: 'dtf',
    tag: 'DTF',
    title: 'Size. White ink. Cut guides.\nPrepared in one pass.',
    lead: 'From single prints to nested sheets, straight into RIP.',
    detail: 'Single artwork, repeated sheets, multi-image nesting and custom canvases in one module. V9.2.2 adds continuous 0.1–3.0 mm cutting guides and 180° alternating nesting, handing off via the unified Auto-RIP bar to MainTop or FlexiPrint.',
    poster: 'dtf',
    video: 'dtf',
    steps: [
      'Open artwork in Photoshop or choose an input folder',
      'Pick single, repeated, alternating nested or custom-canvas mode',
      'Set size, 300 PPI, W1 choke, margins and cutting guides',
      'Export CMYK + W1 TIFF and hand off to MainTop or FlexiPrint'
    ],
    tips: [
      'Proportional sizing locks aspect ratio; non-proportional scales width and height independently.',
      'W1 choke is measured in pixels (px); margins and cutting-guide stroke width are in millimetres (mm).',
      'Cutting guides draw continuous lines strictly between artworks while keeping outer sheet edges clean.'
    ],
    gallery: ['dtf', 'dtf-single-layout', 'dtf-multi-layout', 'dtf-canvas', 'dtf-more']
  },
  {
    id: 'dtg',
    tag: 'DTG',
    title: 'Dark or light fabric.\nWhite ink under control.',
    lead: 'Balance color artwork and white underbase separately.',
    detail: 'Switch between dark and light fabric workflows, set regular and black-region white ink independently, confirm output width, channel naming, choke and margins, then hand off through the unified Auto-RIP bar.',
    poster: 'dtg',
    video: 'dtg',
    steps: [
      'Open the active Photoshop document and pick dark or light fabric',
      'Set white-ink levels separately for regular and black regions',
      'Verify width, W1 choke, edge margins and channel name',
      'Export, inspect CMYK / W1 channels and continue into RIP'
    ],
    tips: [
      '5% white ink on black regions sets underbase density, not 95% color removal.',
      'Tune white-ink values to match your fabric, ink set and test print.',
      'Always inspect the W1 channel before RIP output and keep a copy of the original artwork.'
    ],
    gallery: ['dtg', 'dtg-light-fabric']
  },
  {
    id: 'sublimation',
    tag: 'SUBLIMATION',
    title: 'A place for every piece.\nA clear plan for the roll.',
    lead: 'Set roll width and cut lines. Compare plans before export.',
    detail: 'Use PDF Layout or PSD / PSB Pieces. Enter your exact roll width, add selectable-color cutting lines, compare Quick, Balanced and Best nesting options, then split rolls and export PDF or TIFF.',
    poster: 'sublimation',
    video: 'sublimation',
    steps: [
      'Choose PDF Layout or PSD / PSB Pieces for your source files',
      'Set roll width, clear spacing, max roll height and rotation rules',
      'Generate and compare Quick, Balanced and Best plans',
      'Inspect cutting lines and roll splits, then export production files'
    ],
    tips: [
      'The Best material-saving option takes longer to compute; wait for completion before exporting.',
      'Enable 0° / 180° rotation locks for pieces with grain or directional prints.',
      'Verify piece completeness, gaps, cut-line contrast and roll boundaries before export.'
    ],
    gallery: ['sublimation', 'sublimation-psd', 'sublimation-more']
  }
];

export const features = { 'zh-CN': zh, en };
export const mediaRoot = '/media/v86/';
export const screenshotsRoot = '/v922/screenshots/';
