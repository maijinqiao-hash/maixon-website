import type {V86Locale} from './content';
export type GuideChapter={title:string;body:string[]};
const zh:Record<string,GuideChapter[]>={
finder:[
{title:'01 · 先建图库索引，再开始找图',body:['在图库入口选择本机或外置盘文件夹，也可以按需选取整盘。初次使用建议先用一个内容明确的文件夹测试。','等待“图库管理”索引完成，核对“可正常找图”与“暂时不能使用”的数量。可用数为零时，先排查文件读取问题再检索。']},
{title:'02 · 用参考图精准缩小范围',body:['回到“找图工作台”导入参考图片。参考图可以是纯图案，也可以是带背景或模特的实拍图。','画面干扰较多时开启局部框选，把需要找的印花主体框出来，保留有辨识度的文字和轮廓，同时去掉多余背景。']},
{title:'03 · 比对候选，定位原文件',body:['点击“开始检索”后比对参考图、候选缩略图与高亮匹配区域；文件名相似不代表图稿一致。','确认主体一致后点击定位入口直达原文件夹，送产前再核对原稿分辨率、颜色模式与尺寸。']},
{title:'04 · 维护图库更新与备份',body:['图库新增或调整文件后点击检查更新，保持检索数据同步；外置盘检索时需确保盘符与路径可访问。','“保存与备份”可查看索引目录并配置外置盘备份。遇少数无法解析的 PSD，可保留原稿并导出标准 RGB 参考图用于检索。']}
],
ai:[
{title:'01 · 按用途选对 AI 工具',body:['“提取印花”用于从成衣或实物照片里拆出独立图案；“印花抠图”用于清理已有构图的背景并输出透明通道。','“AI 变清晰”支持 2×、4× 或 6× 放大，提交前核对实际输出像素，完成后放大检查文字笔画是否准确；“用指令改图”建议同时写清修改部位和保留内容。']},
{title:'02 · 扩图、裁切与转矢量',body:['“AI 扩图”分别设定上下左右扩展像素，执行前参考虚线框范围，完成后注意检查新旧接缝是否自然。','“印花裁切”只整理画面边界而不去底；“转矢量”导出 SVG 后，建议在矢量软件中再次核对节点与路径细节。']},
{title:'03 · 提交前看清输入与点数',body:['每个工具独立保留输入图与参数，切换工具后请核对当前文件名。尚未载入图片时可先浏览内置示例，导入后右侧即刻显示你的图稿。','方案、清晰度与数量会直接影响点数消耗，点击执行前以界面实时显示的点数提示为准。']},
{title:'04 · 对比验收后直接送产',body:['在“原图 / 对比 / 结果”视图间切换并拖动分隔线，检查文字、细线与透明边缘；透明图请保存为 PNG。','确认“已保存”状态后，点击“用此结果继续”或直接发送至 DTF / DTG 生产模块，再按订单核对物理尺寸、白墨与排版。']}
],
halftone:[
{title:'01 · 选择输入图稿来源',body:['支持导入本地图片或直接读取 Photoshop 当前激活文档。先确认画面内容无误，再设定成品物理宽度。','建议保留原稿副本操作；需要透明背景时可先经 AI 印花抠图导出透明 PNG，再进入半色调。']},
{title:'02 · 物理宽度与 LPI 同步核对',body:['输入成品宽度后调整 LPI。LPI 决定网点疏密，PPI 决定图像分辨率，两者分开控制；改变物理宽度后应重新检查网点效果。','切换“保留层次”与“全图网点”模式，比对明暗过渡与网点颗粒，避免仅凭小缩略图判断印刷效果。']},
{title:'03 · 按需微调更多参数',body:['展开“更多设置”，核对分辨率、网角、直径倍率与去黑阈值。每次只调一项，更容易看清参数对边缘与层次的影响。','在 Photoshop 100% 实际打印尺寸下复核结果，并结合设备打样最终定稿。']},
{title:'04 · 直接接入白墨生产模块',body:['可通过“在 PS 中打开”检查细节，或直接点击“转入 DTF” / “转入 DTG”。进入生产模块后仍需按订单设定尺寸、W1 收缩与扩边。','彩色网点密度与白墨底层量相互独立，切勿将“白墨 5%”理解为把彩色图案透明度降到 5%。']}
],
dtf:[
{title:'单图排版的两个阶段',body:['先在“设置排版”确认图稿尺寸、最大排版宽度、扩边与目标面积，并核对界面换算的版面高度是否能完整放下图案。','点击“生成排版 · 在 Photoshop 检查”，先确认行列数、间距、剪切线与整版尺寸；此阶段尚未生成白墨通道。','确认 Photoshop 当前文档即为排版稿后，再到“通道与导出”核对分辨率与 W1 收缩，点击“生成 W1 并导出 TIFF”；该阶段不再重复扩边。']},
{title:'01 · 选定工作模式',body:['“单图制图”处理单张图案；“单图排版”按数量或面积重复排列；“多图排版”支持异形与 9.2.2 180° 三角洲省料穿插；“指定画布”统一处理标准尺寸。','先在 Photoshop 打开目标图稿，多图任务另需核对输入文件数、净间距与旋转规则。']},
{title:'02 · 尺寸、W1 收缩、扩边与剪切线',body:['等比保持原比例，非等比独立指定宽高。W1 收缩以像素（px）计，扩边与 9.2.2 连续剪切线粗细以毫米（mm）计，单位不可混用。','剪切线支持 0.1–3.0 mm 与自选颜色，仅在相邻图案之间绘制连续实线，整版左右边距保持干净；例如 15 cm 图案左右各扩 5 mm，最终画布宽约 16 cm。']},
{title:'03 · 压缩、ICC 与统一 Auto-RIP',body:['展开“更多设置”核对 LZW 无损压缩与嵌入 CMYK ICC，并设置独立输出目录避免混入原稿。','V9.2 统一 Auto-RIP 栏支持自动接续 MainTop（蒙泰）或 FlexiPrint（PP），执行期间请保持 Photoshop 连接正常。']},
{title:'04 · 复核生产 TIFF 文件',body:['打开导出的 TIFF 检查彩色图层、W1 通道、PPI 与画布尺寸。','排版任务同步核对数量、间距、剪切线与边缘，确认无误后再送入 RIP 打印。']}
],
dtg:[
{title:'01 · 从面料底色出发',body:['先选定深色或浅色面料方案，再核对 Photoshop 当前激活文档，并始终保留原稿副本。','面料选择会直接决定白墨底层策略，不应仅凭图稿局部明暗判断。']},
{title:'02 · 分区控制两类白墨',body:['深色面料下普通区域白墨与黑色区域白墨分开设定，让黑色布底自然参与暗部表现。','“黑色区域白墨 5%”指该区域的白墨底层输出比例，并非删去 95% 彩色像素或将透明度设为 5%。']},
{title:'03 · 通道名称与出力参数',body:['核对成品宽度、PPI、白墨通道名称（需与 RIP 一致）、W1 收缩（px）与每边扩边（mm）。','指定独立输出目录后开始制图，运行期间请勿在 Photoshop 切换至无关文档。']},
{title:'04 · 看彩色、查 W1、接 RIP',body:['完成后分别核对彩色画面与 W1 通道，确认普通与黑色区域覆盖比例符合预期。','通过统一 Auto-RIP 栏接续 MainTop 或 FlexiPrint，打印前先用实际面料打样验证。']}
],
sublimation:[
{title:'01 · 按文件格式选择入口',body:['PDF 文件使用“PDF 排版”，已在 Photoshop 处理好的裁片选择“PSD / PSB 裁片”，开始前先核对页数或裁片数量。','原文件保持不动，使用独立输出目录导出，避免把文字说明或背景图误认为裁片。']},
{title:'02 · 设定纸宽、方向与切割线',body:['按实际卷材输入纸张宽度（例如 1820 mm），核对裁片净间距、单卷最大高度与分辨率。','有布纹或单向图案时在更多设置启用 0° / 180° 布纹安全旋转；可自动添加可选色切割线并设定外扩。']},
{title:'03 · 比较三种排版方案',body:['依次生成快速、均衡与最省料方案，同时对比材料利用率、裁片方向、分卷数与后续裁切便利度。','复杂裁片下最省料方案耗时较长，请等待计算彻底完成后再选定。']},
{title:'04 · 核对分卷与导出文件',body:['放大逐片检查轮廓闭合度、相邻间距、方向与分卷边界，确认无碰撞或裁切遗漏。','按流程导出 PDF、EPS 打印或 CMYK TIFF，并在输出目录复核实际尺寸、纸宽与切割线颜色。']}
]
};
const en:Record<string,GuideChapter[]>={
finder:[
{title:'01 · Index a known folder first',body:['Open Library Management and pick a local folder or external drive; start with a clearly organized folder to test first.','Wait for indexing to complete and verify usable vs unreadable counts. If usable count is zero, resolve file access before searching.']},
{title:'02 · Narrow cluttered photos with region search',body:['Load a reference image into the finder workspace—full artwork or a photo taken on a garment.','When garments or backgrounds dominate, frame only the print region, keeping distinctive lettering and outlines while excluding clutter.']},
{title:'03 · Compare candidates and jump to originals',body:['Run the search and compare the reference, candidate thumbnails and highlighted match regions; matching filenames are not proof of an exact design match.','Open the source folder from the match to inspect resolution, color mode and completeness before production.']},
{title:'04 · Keep the index updated and backed up',body:['Run update checks after adding, editing or moving files, keeping external drives connected at their expected paths.','Use Save and Backup to inspect the local index directory or set up an external copy. For unreadable PSDs, keep the original and export an RGB reference for indexing.']}
],
ai:[
{title:'01 · Match the AI tool to the task',body:['Use Extract Print to pull a design off a garment photo, and Remove Background to clear backgrounds cleanly from existing compositions.','Enhance offers 2×, 4× or 6× scaling—inspect text strokes at zoom afterward. Edit with Instructions works best when you state both what changes and what must stay intact.']},
{title:'02 · Expand, crop and vectorize',body:['Expand adds pixels per side inside the preview frame; inspect generated edge seams carefully afterward.','Crop Print tightens canvas bounds without removing backgrounds; Vectorize creates SVG paths that should be checked in a vector editor.']},
{title:'03 · Verify active input and credit cost',body:['Each tool retains its own input and parameters, so double-check the active filename after switching tabs. Built-in samples appear until you import your own artwork.','Mode, resolution factor and quantity govern credit usage; verify the displayed credit cost before running.']},
{title:'04 · Inspect in split view, then send to print',body:['Toggle Original, Compare and Result and drag the divider to verify text, fine lines and transparent edges; save transparent files as PNG.','Once saved, route directly into DTF or DTG and configure final physical width, white ink and layout for the order.']}
],
halftone:[
{title:'01 · Choose your input source',body:['Import an image file or pull the active Photoshop document, verify the artwork and set physical output width.','Work on copies and keep masters intact; if transparency is needed, run AI Remove Background first and save a transparent PNG.']},
{title:'02 · Balance physical width and LPI',body:['Set physical print width first, then adjust LPI. LPI governs dot density while PPI governs image resolution; recheck dots whenever width changes.','Compare tone-preserving and full-image dot modes on highlights, shadows and edges rather than judging from a tiny thumbnail.']},
{title:'03 · Fine-tune advanced controls',body:['Expand advanced settings to adjust resolution, screen angle, diameter multiplier and black-removal threshold one parameter at a time.','Inspect the result at 100% print scale in Photoshop and validate on your target printer and fabric.']},
{title:'04 · Route directly into white-ink prep',body:['Open in Photoshop to inspect details or jump straight into DTF or DTG, where white-ink density, choke and margins are configured for the order.','Color halftone dots and white underbase density are independent controls; never treat 5% white ink as 5% color opacity.']}
],
dtf:[
{title:'Two stages of repeated sheet layout',body:['Start in Layout Setup to set artwork dimensions, max sheet width, margins and target area, verifying that calculated sheet height fits full rows cleanly.','Click Generate Layout to inspect counts, spacing, cutting guides and sheet bounds in Photoshop before generating white ink.','With that layout document active, verify resolution and W1 choke and run Generate W1 and Export TIFF without adding duplicate margins.']},
{title:'01 · Choose the matching DTF mode',body:['Use Single Artwork for one print, Repeated Layout for quantity or area tiling, Multiple-image Layout for mixed shapes and V9.2.2 180° alternating nesting, or Custom Canvas for standardized crops.','Keep the intended Photoshop document open, and verify input count, clear spacing and rotation rules for multi-image jobs.']},
{title:'02 · Size, W1 choke, margins and cut guides',body:['Proportional sizing locks aspect ratio while non-proportional scales width and height independently. W1 choke is in pixels (px); margins and V9.2.2 cutting guides are in millimetres (mm).','Cutting guides support 0.1–3.0 mm stroke width and custom color strictly between artworks while keeping outer sheet edges clean. A 15 cm graphic with 5 mm margins yields a ~16 cm canvas.']},
{title:'03 · Compression, ICC and unified Auto-RIP',body:['Check LZW lossless compression and embedded CMYK ICC under advanced settings, and write exports to a separate output folder.','Use the unified V9.2 Auto-RIP bar to hand off automatically to MainTop or FlexiPrint while keeping Photoshop connected.']},
{title:'04 · Verify the production TIFF',body:['Open the exported TIFF to check CMYK layers, W1 channel coverage, PPI and canvas dimensions.','For layouts, confirm piece count, spacing, cutting guides and clean margins before sending to RIP.']}
],
dtg:[
{title:'01 · Start from the garment fabric',body:['Select Dark Fabric or Light Fabric first, confirm the active Photoshop document and preserve an untouched original copy.','Fabric choice drives the underbase strategy—do not pick a mode solely by bright or dark spots inside the graphic.']},
{title:'02 · Separate regular and black-region white ink',body:['Dark-fabric mode controls regular regions and black regions independently so the garment itself contributes to deep blacks.','5% white ink for black regions sets underbase density; it does not remove 95% of color pixels or set artwork opacity to 5%.']},
{title:'03 · Match channel names and output bounds',body:['Verify print width, PPI, white-channel name (matching your RIP), W1 choke (px) and margins (mm).','Export to a dedicated output folder and avoid switching Photoshop documents while processing runs.']},
{title:'04 · Inspect color, W1 and Auto-RIP',body:['Inspect color artwork and the W1 channel separately to confirm intended coverage across normal and black regions.','Hand off via the unified Auto-RIP bar to MainTop or FlexiPrint and validate with a physical garment test print.']}
],
sublimation:[
{title:'01 · Match the entry to your files',body:['Use PDF Layout for PDF documents or PSD / PSB Pieces for prepared Photoshop pattern pieces, checking page or piece count first.','Keep source files untouched and export to a separate directory so notes or backgrounds are not mistaken for pieces.']},
{title:'02 · Define roll width, grain rules and cut lines',body:['Enter actual roll width (such as 1820 mm), clear spacing, max roll height and output resolution.','Lock 0° / 180° rotation for grain-sensitive fabrics, and toggle selectable-color automatic cutting lines with offset as needed.']},
{title:'03 · Compare Quick, Balanced and Best',body:['Review piece yield, roll count, total length and cutting convenience across all three options.','Best optimization takes longer on complex shapes—wait for calculation to finish completely before exporting.']},
{title:'04 · Inspect splits and export files',body:['Zoom in on roll boundaries, piece gaps, direction and cutting outlines to verify zero collisions or clipped parts.','Export PDF, EPS print or CMYK TIFF as required and confirm dimensions, roll width and cut-line contrast in the output folder.']}
]
};
export const guides:Record<V86Locale,Record<string,GuideChapter[]>>={'zh-CN':zh,en};
