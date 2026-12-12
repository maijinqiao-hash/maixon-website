import english from './subfeatures-en.json';
import {demos, demoText} from './demos';
import type {V86Locale} from './content';

export type DetailCopy = {title:string;lead:string;summary:string;chapters:{title:string;body:string[]}[];checks:string[]};
export type Subfeature = DetailCopy & {id:string;feature:string;poster:string;video?:string;demo?:string;relatedDemo?:string;secondPoster?:string};
export const subfeatures:Subfeature[] = [
 {feature:'finder',id:'library',title:'建立本机图库',lead:'先把图库建好。以后凭画面就能找到。',summary:'指定本地文件夹或外置硬盘，为图稿建立检索索引。原文件留在原目录，索引与预览只保存在本机。',poster:'finder-management',video:'finder',chapters:[
  {title:'选择文件夹或整盘。',body:['打开“图库管理”，点击“选择文件夹或整盘”，指定需要检索的图稿位置。外置硬盘需保持连接且路径可访问。','首次索引会读取文件并生成检索数据，耗时取决于图稿数量、图像尺寸与磁盘读取速度。']},
  {title:'看完成状态，也核对可用数量。',body:['等待索引完成，检查“可正常找图”与“暂时不能使用”的数量。图库扫描与当前检索进度分别显示。','建议先用一张已知图稿验证查找结果，再逐步扩大图库范围；无法读取的文件可在下方查看原因。']}
 ],checks:['图库路径可访问','首次索引已完成','可正常找图的数量大于零']},
 {feature:'finder',id:'image-search',title:'以图找图',lead:'记得画面，就能从画面开始找。',summary:'将参考图导入找图工作台，在已索引图库中匹配相似图稿，比对候选并直达原文件。',poster:'finder',video:'finder',chapters:[
  {title:'导入参考图，开始检索。',body:['选择已完成索引的图库，导入参考图片并确认画面，点击“开始检索”。','建立索引与图片检索为两个独立步骤，选定图库后需主动点击开始检索。']},
  {title:'比对候选，定位原稿。',body:['对照图案主体、文字细节与匹配区域判断是否为同一款图稿，再通过结果定位到原文件夹确认完整文件质量。','如果参考图里衣服或背景占比过高，可切换到局部印花检索，只框选图案主体再找一次。']}
 ],checks:['参考图清晰可辨','候选细节与参考一致','原文件完整且分辨率可用']},
 {feature:'finder',id:'region-search',title:'局部印花检索',lead:'只找这一块图案，把干扰留在框外。',summary:'在参考图中框选目标印花区域，削弱衣身褶皱与背景干扰，并逐一对照候选的匹配位置。',poster:'finder-region',video:'finder',chapters:[
  {title:'框住真正有辨识度的部分。',body:['载入参考图后拖动选区框住印花主体，保留可区分款式的文字、轮廓与纹理，尽量避开大面积背景。','避免把选区缩得只剩纯色块或极小纹理；留出适度图案上下文更容易区分相近款式。']},
  {title:'看局部匹配，也核对完整原图。',body:['运行检索后对比候选中的高亮匹配区域，打开接近的原文件核对完整图案。','如有需要可微调框选范围重搜一次；视觉相似用于缩小范围，下单前仍需以原稿为准。']}
 ],checks:['框选包含核心特征','无关背景尽量排除','匹配区域与原稿均已核对']},
 {feature:'finder',id:'maintenance',title:'图库更新与质量重建',lead:'图库在增加，索引也要跟得上。',summary:'扫描新增、修改与删除的文件，排查不可用图稿，并在必要时重建检索数据。',poster:'finder-management',chapters:[
  {title:'图稿变动后，检查一次更新。',body:['新增、修改或移动图稿后，在“图库管理”点击“检查新增、修改和删除”，同步更新当前图库索引。','扫描期间可实时查看进度与文件变化，需要中断时可使用暂停、继续或停止按钮。']},
  {title:'按状态处理无法读取的文件。',body:['查看暂不可用、格式不支持或路径失效的文件列表，先确认磁盘连接和文件本身能否打开。','对于少数无法解析的 PSD，可保留原稿并导出标准 RGB 参考图用于检索；“质量重建”开始前请确认所选图库。']}
 ],checks:['选中需要维护的图库','查看不可用文件状态','更新完成后再检索']},
 {feature:'finder',id:'backup',title:'保存位置与外置盘备份',lead:'本机保存，也可以多留一份备份。',summary:'查看本机索引与预览目录，按需开启外置盘备份；原始图稿建议单独归档保存。',poster:'finder-storage',chapters:[
  {title:'定位本机保存目录。',body:['在“保存与备份”查看索引与预览路径，点击“打开本机保存文件夹”即可直接定位。','日常找图依赖本机索引数据运行，原始图稿仍稳妥保存在你自己的图库文件夹内。']},
  {title:'配置外置盘备份。',body:['接入外置盘后点击“选择备份位置”，核对目标路径并开启备份开关，确认页面状态显示可用。','该备份仅包含索引与本机预览，不含客户原稿与本机找图记录；重要原稿请另行备份。']}
 ],checks:['备份路径可读写','开关状态符合需要','原始图稿另有备份']},
 {feature:'finder',id:'records',title:'本机找图记录',lead:'回看检索过程，理清这次找图经过。',summary:'通过顶部“本机记录”入口查看当前电脑的找图记录，并结合图库状态排查遗漏。',poster:'finder-management',chapters:[
  {title:'打开本机记录。',body:['在 MAIXON 找图顶部切换至“本机记录”，该入口与“图库管理”“保存与备份”并列，方便随时回看。','若未搜到预期图稿，请同时检查图库是否已索引完成、参考图是否清晰，以及不可用文件列表。']},
  {title:'区分记录、索引与原稿。',body:['本机记录仅用于回看当前电脑的历史检索轨迹，与索引、预览和原始图稿各自独立。','外置盘备份不包含本机找图记录；迁移设备前请先确认要保留的原稿与数据。']}
 ],checks:['通过本机记录入口查看','结合当前图库状态判断','区分记录、索引与原稿']},
 {feature:'ai',id:'extract',title:'提取印花',lead:'把想要的图案，从参考画面里完整拆出来。',summary:'从成衣照片或实物参考图中提取印花图案，自选方案与清晰度，并可同步去除背景。',poster:'ai-sample-extract',video:'ai-extract',relatedDemo:'dtf-ai-layout',chapters:[
  {title:'选图并设定提取方案。',body:['进入 AI 工作台选择“提取印花”，尽量导入图案完整、遮挡较少的参考图。','按用途选择模型方案与输出清晰度；需要透明底时勾选自动抠图并核对提交点数。']},
  {title:'对比细节，再送入生产。',body:['完成后切换原图、对比和结果视图，拖动分隔线检查文字笔画与轮廓边缘。','保存结果或直接点击发送至生产模块，随后在 DTF / DTG 中确认实际尺寸与白墨参数。']}
 ],checks:['主体图案完整无缺','文字与细节准确','背景与后续工序匹配']},
 {feature:'ai',id:'cutout',title:'印花抠图',lead:'留下印花主体，把背景清理干净。',summary:'精准分离图稿背景，放大比对细线、文字内孔与边缘透明度，保存透明 PNG 后继续排版。',poster:'ai-sample-cutout',video:'ai-cutout',relatedDemo:'dtf-ai-layout',chapters:[
  {title:'先明确需要保留的内容。',body:['选择“印花抠图”并导入图稿，确认方案与点数后开始处理；需留意应保留的白色图案区域。','抠图专注于透明通道与边缘清理，适合构图已完整、只需去底的图稿。']},
  {title:'放大检查透明边缘。',body:['在对比视图中仔细观察发丝、细线和字母内孔；保存透明图后可在深浅底色下复检残留。','确认边缘干净后，可直接继续进入 DTF、DTG 或半色调流程设定尺寸与通道。']}
 ],checks:['背景透明无杂边','细线与镂空完整','需要保留的白色部分未被误删']},
 {feature:'ai',id:'upscale',title:'AI 变清晰',lead:'放大图稿尺寸，同时守住画面细节。',summary:'支持 2×、4× 或 6× 放大，对照检查文字、线条与肌理，保存后核对实际像素尺寸。',poster:'ai-sample-upscale',video:'ai-upscale',chapters:[
  {title:'按目标用途选定倍数。',body:['在“AI 变清晰”中导入原图并选择放大倍数，提交前确认输出设置与所需点数。','过高倍数虽能拉大像素尺寸，但无法凭空还原完全糊掉的小字，请结合原图质量选用。']},
  {title:'比对细节与输出像素。',body:['处理后放大核对小字、细线、纹理和边缘锐度，确认风格与原图一致。','保存结果后核对实际像素宽高；进入 DTF / DTG 后仍需按订单设定成品厘米数与 PPI。']}
 ],checks:['放大倍数匹配用途','文字和轮廓无变形','输出像素与成品尺寸分别核对']},
 {feature:'ai',id:'edit',title:'用指令改图',lead:'要改哪里、保留哪里，一句写清。',summary:'通过文字指令修改颜色、局部元素或画面细节，同时明确需要保留的区域，随后对照检查。',poster:'ai-sample-edit',video:'ai-edit',chapters:[
  {title:'把修改与保留同时写清。',body:['选择“用指令改图”并载入原图，写明目标部位与改动方向，并标出必须保留的文字或主体构图。','一次提交一个明确改动，多处调整建议分步执行，方便逐次比对结果。']},
  {title:'确认改动无误后再接续。',body:['在原图、对比和结果间来回核对，既看改动是否到位，也看未改区域是否完整。','保存满意的结果再进行下一步或送入生产，连续修改前先确认当前输入已是最新图稿。']}
 ],checks:['指令指向明确元素','保留项已写清','改动与未改部分均已检查']},
 {feature:'ai',id:'expand',title:'AI 扩图',lead:'原图不够宽时，在四边留出自然空间。',summary:'分别设定上、下、左、右扩展像素以匹配目标画布比例，并检查接缝衔接。',poster:'ai-sample-expand',video:'ai-expand',chapters:[
  {title:'设定四边扩展范围。',body:['打开“AI 扩图”导入图稿，按目标画布需要分别设定上、下、左、右扩展像素并核对点数。','只需单向留白时集中调节对应边即可，先确定目标比例再设置扩展值。']},
  {title:'检查新旧边界衔接。',body:['对比扩展前后结果，重点查看边缘接缝、延伸纹理以及是否有重复伪影或乱码文字。','保存后核对新图像素尺寸；扩图改变画布像素范围，实际打印物理尺寸仍由生产模块决定。']}
 ],checks:['四边扩展数值准确','接缝过渡自然','保存尺寸符合需求']},
 {feature:'ai',id:'crop',title:'印花裁切',lead:'把目标印花，稳稳留在合适边界内。',summary:'自动收整图稿四周留白并裁出主体；如需透明底，可继续衔接印花抠图。',poster:'ai-sample-crop',video:'ai-crop',chapters:[
  {title:'先整理画面边界。',body:['选择“印花裁切”导入图稿执行裁切。裁切只收紧画面范围，不改变背景透明状态。','检查图案四边是否有文字、边线或装饰元素被误裁。']},
  {title:'按顺序接续下一道处理。',body:['对比原图确认主体完整、留白恰当后保存，再按需衔接抠图、放大或直接制图。','每次切换工具前确认输入源，确保接续处理的是刚保存的结果。']}
 ],checks:['主体与文字无裁切遗漏','四周留白合适','已确认是否需要再去底']},
 {feature:'ai',id:'vector',title:'转矢量',lead:'从位图，转换成可编辑的矢量路径。',summary:'将图稿转为 SVG 矢量文件，放大核对轮廓、节点与色块，保存后继续编辑或排产。',poster:'ai-sample-vector',video:'ai-vector',chapters:[
  {title:'准备清晰的输入图稿。',body:['打开“转矢量”导入位图，确认处理设置与点数后提交转换。','小字、细线与复杂渐变务必在结果中放大细看，避免仅凭缩略图判断。']},
  {title:'检查路径并保存 SVG。',body:['比对轮廓与配色后保存 SVG，并在矢量软件中打开检查节点与线条完整性。','送入印花制图前，请按后续模块支持的格式与分辨率导出对应文件。']}
 ],checks:['外轮廓与内孔完整','色彩与原稿一致','SVG 可正常打开编辑']},
 {feature:'halftone',id:'modes',title:'半色调处理模式',lead:'保留原有层次，或让网点铺满整图。',summary:'选择处理模式，比对“保留层次”与“全图网点”的视觉表现，按工艺需求输出。',poster:'halftone',demo:'halftone',chapters:[
  {title:'导入图稿并选定模式。',body:['从文件导入或直接读取 Photoshop 当前图稿，确认画面后再选择对应处理模式。','若需要透明背景，建议先在 AI 工作台完成抠图并保存透明 PNG，再进入半色调。']},
  {title:'比对两种网点效果。',body:['切换“保留层次”与“全图网点”，观察亮部、暗部与过渡细节，并结合成品宽度与 LPI 一起判断。','选定模式后可直接在 Photoshop 中按实际尺寸打开检查。']}
 ],checks:['输入图稿确认无误','处理模式契合工艺要求','明暗层次与边缘已比对']},
 {feature:'halftone',id:'settings',title:'网点、明暗与更多参数',lead:'让每一个网点的疏密与大小都有分寸。',summary:'同时核对成品宽度、LPI、明暗与分辨率，并按需展开网角、直径倍率与去黑阈值设置。',poster:'halftone-more',video:'halftone',chapters:[
  {title:'先定物理尺寸，再调网点。',body:['先输入成品物理宽度，再设定 LPI。LPI 决定网点疏密，PPI 决定图像分辨率，两者互不替代。','调节明暗与网点效果后，若修改了成品宽度，请重新检查网点粗细表现。']},
  {title:'展开更多设置微调细节。',body:['按需微调分辨率、网角、直径倍率与去黑阈值，建议每次只调整一项以观察对边缘与层次的影响。','在成品 100% 尺寸下核对结果，并结合实际设备打样确定最佳参数。']}
 ],checks:['成品宽度符合订单','LPI 与 PPI 分开核对','小字、边缘与层次清晰']},
 {feature:'halftone',id:'production',title:'半色调接入制图',lead:'网点做好了，下一步直接接进生产。',summary:'可在 Photoshop 中打开检查，或直接转入 DTF、DTG 继续完成尺寸、白墨与 RIP 衔接。',poster:'halftone-more',demo:'halftone',chapters:[
  {title:'检查网点，直达生产模块。',body:['点击“在 PS 中打开”查看细节与物理尺寸，确认后可直接选择“转入 DTF”或“转入 DTG”。','半色调决定彩色网点效果；进入生产模块后仍需按订单核对白墨量、收缩与扩边。']},
  {title:'完成输出并自动进入 RIP。',body:['在制图模块生成彩色与白墨通道，排版任务同步检查数量、间距与剪切线。','按需开启统一 Auto-RIP 栏，自动接入 MainTop 或 FlexiPrint 继续后续打印。']}
 ],checks:['网点效果已确认','目标生产模块正确','白墨与输出参数已核对']},
 {feature:'dtf',id:'area-layout',title:'平方米单图排版与省料',lead:'按面积排整版，每一步都先看再出。',summary:'设定最大排版宽度、目标面积、图案尺寸、扩边与 9.2.2 剪切线辅助；先生成版面复核，再出 W1 与 TIFF。',poster:'dtf-single-layout',video:'dtf',relatedDemo:'dtf-count',chapters:[
  {title:'设定重复图案与版面边界。',body:['在“单图排版”选择平方米排版，核对等比/非等比、图案尺寸、最大宽度、扩边、旋转角度与目标面积；多图混排可启用 180° 三角洲穿插省料，并按需开启图案间 0.1–3.0 mm 连续剪切线。','查看软件换算后的排版高度是否足以容纳完整图案，避免边缘裁切不足。']},
  {title:'先看版面，再生成白墨通道。',body:['点击“生成排版”，在 Photoshop 中检查行列数量、间距、剪切线颜色与整版尺寸。','确认当前文档即为排版稿后，核对右侧分辨率与 W1 收缩，点击“生成 W1 并导出 TIFF”；此阶段不再重复扩边。']}
 ],checks:['面积与最大宽度设置准确','排版完整容纳全部图案','确认版面后再生成 W1 并导出']},
 {feature:'dtf',id:'white-edges',title:'白墨收缩、扩边与剪切线',lead:'白墨收边、画布留边与剪切线，各管一处。',summary:'W1 收缩控制白墨内缩，扩边增加画布留白，9.2.2 剪切线在图案之间绘制连续实线；单位与作用各自独立。',poster:'dtf',video:'dtf',relatedDemo:'dtf-single',chapters:[
  {title:'分清三组参数与单位。',body:['W1 收缩以像素（px）计，每边扩边以毫米（mm）计，V9.2.2 新增的剪切线辅助支持 0.1–3.0 mm 线宽与自由选色。','剪切线仅在相邻图案之间生成连续实线，保持整版左右边距干净，方便后续裁切分张。']},
  {title:'打开输出文件核对边缘。',body:['例如图案宽 15 厘米、左右各扩 5 毫米，最终画布宽约 16 厘米；核对时需区分图案净宽与画布总宽。','在 Photoshop 单独查看 W1 通道与彩色图稿的边缘关系，确认小字与细线无溢白后再接入 RIP。']}
 ],checks:['W1 收缩使用像素','扩边与剪切线使用毫米','彩色、W1 与剪切线分别核对']},
 {feature:'dtf',id:'output',title:'快捷制图、TIFF 输出与 Auto-RIP',lead:'把工艺标准落实到文件，并自动送进 RIP。',summary:'支持小标或标准快捷预设，核对 LZW 压缩与 CMYK ICC，生成带 W1 的 TIFF 后经统一 Auto-RIP 栏直连 MainTop 或 FlexiPrint。',poster:'dtf-more',video:'dtf',relatedDemo:'dtf-single',chapters:[
  {title:'从预设起步，按单复核。',body:['“小标 · 2000 PPI”与“标准 · 300 PPI”可快速填入基础参数，选中后仍需结合订单核对尺寸、旋转与边缘。','请使用独立输出目录保存成品 TIFF，避免覆盖原始图稿。']},
  {title:'检查压缩、ICC 与 RIP 衔接。',body:['确认 LZW 无损压缩与嵌入 CMYK ICC 选项后开始输出，并在 Photoshop 中复核 CMYK、W1、PPI 与画布尺寸。','在统一 Auto-RIP 栏中选择 MainTop（蒙泰）或 FlexiPrint（PP）及对应配置，完成制图后自动进入下一道处理。']}
 ],checks:['预设参数已按订单复核','LZW 与 ICC 选项符合流程','TIFF、W1 与 Auto-RIP 目标已确认']},
 {feature:'dtg',id:'dark-fabric',title:'深色面料制图',lead:'让面料底色参与图案的层次表达。',summary:'选择深色面料方案，独立设定普通区域与黑色区域白墨量，核对通道后输出并接入 RIP。',poster:'dtg',demo:'dtg-ai-new',chapters:[
  {title:'选定深色面料方案。',body:['打开 Photoshop 当前图稿，进入 DTG 白墨直喷并选择“深色面料”，根据实际布料底色与设计决定参数。','普通区域白墨与黑色区域白墨分开控制，使深色衣身自然融入暗部表现。']},
  {title:'复核彩色与白墨输出。',body:['确认白墨通道名称、成品宽度、PPI、W1 收缩与每边扩边后开始生成。','同时检查彩色层与 W1 通道覆盖范围，再经 Auto-RIP 栏送入 MainTop 或 FlexiPrint 打样确认。']}
 ],checks:['面料适合深色方案','两类区域白墨分别设定','通道覆盖符合图稿要求']},
 {feature:'dtg',id:'light-fabric',title:'浅色面料制图',lead:'浅色面料，也有专门的白墨策略。',summary:'选用浅色面料方案，设定普通区域白墨，并按原稿需求决定是否移除白色背景。',poster:'dtg-light-fabric',video:'dtg',relatedDemo:'dtg-ai',chapters:[
  {title:'选定浅色并判断白底去留。',body:['在 DTG 中切换至“浅色面料”，调节普通区域白墨量，并根据设计判断是否勾选“移除白色背景”。','注意区分需要去掉的纯白底色与图案中必须保留的白色元素，处理后逐一核对细节。']},
  {title:'设定尺寸、通道与 RIP 输出。',body:['核对通道名称、指定宽度、分辨率、W1 收缩与扩边，导出后分别查看彩色与白墨层。','如需自动进入 RIP，请在统一 Auto-RIP 栏核对 MainTop 或 FlexiPrint 预设，再进行面料打样。']}
 ],checks:['浅色面料方案正确','白底移除符合设计','需要保留的白色元素完整']},
 {feature:'dtg',id:'white-ink',title:'分区控制白墨量',lead:'普通区域与黑色区域，白墨各自独立控制。',summary:'按面料与设计需要分配两类区域的白墨底层；白墨百分比与彩色像素透明度相互独立。',poster:'dtg',video:'dtg',secondPoster:'dtg-light-fabric',chapters:[
  {title:'理解深色面料下的两类白墨。',body:['普通区域与黑色区域分别设定白墨覆盖比例，让深色衣身与打底白墨取得平衡。','“黑色区域白墨 5%”指的是该区域的白墨底层输出量，并非删去 95% 彩色图像或把透明度降到 5%。']},
  {title:'结合实布打样验证覆盖。',body:['切换深浅面料方案时可实时查看可用控制项；浅色方案提供普通区域白墨与移除白底选项。','在 Photoshop 中查看彩色与 W1 通道，并结合实际墨水、设备与面料打样定稿。']}
 ],checks:['分清白墨量与彩色透明度','参数匹配所选面料方案','覆盖度经实际打样确认']},
 {feature:'dtg',id:'output',title:'尺寸、白墨通道与输出',lead:'彩色与白墨通道，一次准备到位。',summary:'设定成品宽度、PPI、W1 收缩、扩边与通道名称，导出文件并自动衔接 MainTop 或 FlexiPrint。',poster:'dtg',video:'dtg',relatedDemo:'dtg-ai-new',chapters:[
  {title:'先确认当前 Photoshop 文档。',body:['确认激活文档对应当前订单，按生产标准设定成品宽度、PPI、白墨通道名称、收缩与扩边。','通道名称需与后续 RIP 软件识别规则一致；W1 收缩单位为像素，扩边单位为毫米。']},
  {title:'输出文件并衔接 RIP。',body:['指定独立导出目录并开始制图，完成后打开文件核对尺寸、彩色层与 W1 通道。','启用统一 Auto-RIP 栏后，可自动接续 MainTop 或 FlexiPrint，打印前复核任务状态即可。']}
 ],checks:['激活文档与订单一致','通道名称匹配 RIP 规则','图稿尺寸与扩边画布分别核对']},
 {feature:'sublimation',id:'psd-pieces',title:'PSD / PSB 裁片排版',lead:'Photoshop 里的裁片，直接排成一整卷。',summary:'指定 PSD / PSB 文件夹，按卷材宽度、净间距与方向限制生成三种方案，并导出 CMYK TIFF。',poster:'sublimation-psd',video:'sublimation-psd',chapters:[
  {title:'按文件来源选择裁片入口。',body:['进入“PSD / PSB 裁片”选择待排文件夹，核对识别出的裁片数量与内容。','设定卷材宽度、裁片净间距、单卷最大高度与输出分辨率；有布纹方向要求时启用 180° 旋转限制。']},
  {title:'比对方案并导出成品。',body:['按需开启裁切线并选择对比色，生成快速、均衡与最省料三种方案，比较方向、利用率与卷数。','选定后导出 CMYK TIFF，打开文件检查每片完整性、实际幅宽与边界。']}
 ],checks:['输入目录与裁片数量无误','幅宽与旋转规则符合布料要求','所选方案与导出尺寸已核对']},
 {feature:'sublimation',id:'cut-lines',title:'自动切割线与颜色',lead:'裁片轮廓自动加线，颜色由你定。',summary:'开启自动切割线，选择与图案反差清晰的线条颜色，并核对外扩距离与裁片间距。',poster:'sublimation-more',demo:'sublimation-pdf',chapters:[
  {title:'开启切割线并选择颜色。',body:['导入文件后开启“裁切线”开关，点击“裁切线颜色”挑选容易与图稿区分的线条色。','按实际卷材输入纸张宽度（如 1820 mm），将切割线宽度与裁片间距一并考虑。']},
  {title:'核对轮廓与外扩设置。',body:['在 PDF 更多设置中确认裁切线外扩值，生成方案后放大检查每一片轮廓是否闭合清晰。','导出前确认线条完整、颜色醒目且相邻裁片保留足够间距。']}
 ],checks:['裁切线开关符合裁切需求','线条颜色清晰易辨','外扩、轮廓与间距已核对']},
 {feature:'sublimation',id:'layout-options',title:'纸张宽度与排版方案',lead:'按实际卷材幅宽，比出更合适的排法。',summary:'自由设定纸张宽度、间距与旋转规则，对比快速、均衡与最省料三种方案后选定导出。',poster:'sublimation-more',demo:'sublimation-pdf',chapters:[
  {title:'先定可用幅面与方向约束。',body:['按实际卷材输入纸张宽度（例如 1820 mm），核对净间距与单卷最大高度。','有布纹或单向图案时，在 PDF 更多设置中配置布纹安全旋转（0° / 180°）、步进角度与优化次数。']},
  {title:'三种方案逐项对比。',body:['生成快速、均衡与最省料方案后，同时查看裁片数、卷数、总高度与材料利用率。','综合裁切便利度与省料比例择优选用；最省料方案需等待计算彻底完成后再预览或导出。']}
 ],checks:['纸宽符合实际卷材','方向规则满足布纹与图案','方案计算完成且裁片完整']},
 {feature:'sublimation',id:'export',title:'分卷检查与文件输出',lead:'排得紧凑，也要输出得清楚。',summary:'按单卷高度上限检查分卷边界与裁片完整度，确认方案后按需导出 PDF 或 TIFF。',poster:'sublimation',video:'sublimation',secondPoster:'sublimation-psd',chapters:[
  {title:'先复核分卷与裁片完整度。',body:['设定单卷最大高度后核对总卷数、裁片总数与分卷接缝，放大确认无裁片碰撞或残缺。','确认旋转方向、间距与切割线颜色均无误后选定最终方案。']},
  {title:'选择对应格式导出。',body:['PDF 排版支持预览、打开 PDF、EPS 打印与 Photoshop TIFF 导出；PSD / PSB 裁片支持导出 CMYK TIFF。','导出后打开输出目录检查实际尺寸、分辨率、裁片数量与切割线，确认无误再送印。']}
 ],checks:['卷数与分卷边界符合要求','导出对应已确认方案','文件尺寸、裁片与线条完整']},
];

export function subfeatureCopy(item:Subfeature,locale:V86Locale):DetailCopy {
 if(locale==='zh-CN')return item;
 const copy=(english as Record<string,DetailCopy>)[`${item.feature}/${item.id}`];
 if(!copy)throw new Error(`Missing English detail: ${item.feature}/${item.id}`);
 return copy;
}
export type DetailLink={title:string;summary:string;href:string;image:string};
export function detailLinks(feature:string,locale:V86Locale):DetailLink[]{
 const own=subfeatures.filter(s=>s.feature===feature).map(s=>{const t=subfeatureCopy(s,locale);return {title:t.title,summary:t.summary,href:`/${locale}/features/${feature}/${s.id}/`,image:`/v922/screenshots/light/${s.poster}.webp`};});
 const workflows=demos.filter(d=>d.feature===feature).map(d=>{const t=demoText(d,locale);return {title:t.title,summary:t.summary,href:`/${locale}/workflows/${d.id}/`,image:`/media/v86/owner/${d.id}.webp`};});
 const result=feature==='dtf'?[...workflows,...own]:[...own,...workflows];
 if(['dtf','dtg'].includes(feature))result.push({title:locale==='zh-CN'?'自动接入蒙泰与 RIP':'Automatic MainTop & RIP handoff',summary:locale==='zh-CN'?'图稿、白墨与排版准备就绪后，经统一 Auto-RIP 栏自动接续 MainTop 或 FlexiPrint。':'Continue from artwork, white ink and layouts into MainTop or FlexiPrint via the unified Auto-RIP bar.',href:`/${locale}/features/${feature}/maintop/`,image:`/media/v86/owner/${feature==='dtf'?'dtf-ai-flow':'dtg-ai-new'}.webp`});
 return result;
}
