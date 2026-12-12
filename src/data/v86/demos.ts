import media from './owner-media.json';
import english from './demos-en.json';
export type DemoCopy = {title:string;summary:string;steps:string[]};
export type Demo = {id:string;feature:string;title:string;summary:string;steps:string[];en?:DemoCopy;path:string;poster:string;duration:number;width:number;height:number};
const copy = [
 {id:'dtf-ai-flow',feature:'dtf',title:'从 AI 制图到排版与自动 RIP',summary:'AI 工作台处理完图稿后直接进入 DTF 排版，生成白墨通道并自动接入 MainTop，一气呵成完成印前准备。',steps:['在 AI 工作台确认图稿结果，直接进入单图排版。','按订单设定等比或非等比尺寸与排列方式。','生成排版并在 Photoshop 中核对数量、间距与边缘。','导出 CMYK + W1 生产文件，自动接入 MainTop 处理。']},
 {id:'dtf-single',feature:'dtf',title:'单图制图，直接接入 MainTop',summary:'单张图稿同样走完整流程：设定成品尺寸、白墨收缩与扩边，导出后自动衔接 MainTop。',steps:['在 Photoshop 打开图稿并进入 DTF 单图制图。','确认成品尺寸、300 PPI、W1 收缩与四周扩边。','启用自动接入 MainTop 并开始制图。','检查导出 TIFF、白墨通道与 MainTop 任务状态。']},
 {id:'dtf-count',feature:'dtf',title:'按个数排版，一次排清同款订单',summary:'按所需件数自动重复排列单张图稿，生成 W1 通道后接入 MainTop，适合单款多件批量生产。',steps:['进入单图排版并选择按个数排版。','输入目标数量、单图尺寸、最大排版宽度与间距。','生成整版后在 Photoshop 复核数量与边缘完整度。','生成 W1 通道并导出 TIFF，自动接入 MainTop。']},
 {id:'dtf-stretch',feature:'dtf',title:'不等比制图，分别锁定宽高',summary:'当订单要求明确宽高尺寸时，关闭等比并分别输入目标宽度和高度，快速校对版面比例。',steps:['在单图制图关闭等比开关，分别输入目标宽高。','确认图形比例后设定分辨率、W1 收缩与扩边。','生成图稿并核对图案净尺寸与画布总尺寸。','完成白墨通道与文件输出，自动衔接 MainTop。']},
 {id:'dtf-nesting',feature:'dtf',title:'多图异形穿插，压紧版面空间',summary:'将多张不同轮廓图稿放入同一版面，结合旋转与错位穿插排紧空隙，减少膜材浪费。',steps:['将待排图稿放入输入目录并选择多图排版。','核对排版宽度、图案净间距与旋转角度设置。','生成排版并查看异形图案之间的穿插效果。','确认边缘与整版尺寸，生成 W1 后自动接入 MainTop。']},
 {id:'dtf-canvas',feature:'dtf',title:'指定画布裁切，多图排版接 MainTop',summary:'先按统一画布规则整理多份图稿，再自动穿插排版并生成通道，导出后自动进入 MainTop。',steps:['选择多图目录并设定指定画布裁切规格。','核对尺寸与处理参数，统一整理输入图稿。','生成排版并在 Photoshop 检查数量、旋转与间距。','导出 CMYK + W1 TIFF，自动衔接 MainTop 处理。']},
 {id:'dtf-ai-layout',feature:'ai',title:'AI 处理完图稿，接着排成 DTF 整版',summary:'在 AI 工作台提取或抠图后，无需切换软件找入口，直接接续白墨烫画排版与 MainTop 流程。',steps:['在 AI 工作台对比并确认处理结果。','直接转入白墨烫画排版，设定订单排列方式。','复核整版后生成白墨通道与生产 TIFF。','自动接入 MainTop，完成打印前全部准备。']},
 {id:'dtg-ai-new',feature:'dtg',title:'AI 图稿转 DTG，自动接入 MainTop',summary:'从 AI 工作台直达白墨直喷，按深浅面料设定白墨覆盖并导出文件，自动衔接 MainTop。',steps:['在 AI 工作台完成修图后转入 DTG 白墨直喷。','选择面料类型并核对尺寸、普通与黑区白墨参数。','开启自动接入 MainTop 并开始制图。','查看 MainTop 任务进度与输出结果，复核打印任务。']},
 {id:'dtg-ai',feature:'dtg',title:'白墨直喷的连续生产流程',summary:'从图稿处理、面料方案选择到 W1 通道生成，把直喷印前准备与 MainTop 衔接在一起。',steps:['图稿处理完毕后进入 DTG 白墨直喷工作台。','核对面料类型、图案宽度、白墨量与每边扩边。','执行制图生成包含 W1 通道的生产文件。','接入 MainTop，核对对应任务与输出目录。']},
 {id:'sublimation-pdf',feature:'sublimation',title:'PDF 裁片自动排版与切割线',summary:'按卷材自由设定纸宽，自动完成裁片排版与可选色切割线，比较三种方案后导出成品。',steps:['导入 PDF 文件并核对页面与裁片数量。','按实际卷材输入纸宽（如 1820 mm），核对间距与分卷设置。','按需开启自动切割线并选择清晰对比色。','生成并比较三种排版方案，确认裁片、切割线与输出文件。']},
 {id:'halftone',feature:'halftone',title:'半色调自动化处理',summary:'从导入图稿到网点参数微调，实时对比处理前后画面，再直接转入白墨生产流程。',steps:['导入待处理图稿或读取 Photoshop 当前文档。','选定处理模式并调整成品宽度、LPI 与明暗。','前后对比网点层次与边缘细节。','保存结果或直接转入 DTF / DTG 生产模块。']},
 {id:'maintop-setup',feature:'maintop',title:'先配好自动接入设置，后续一气呵成',summary:'在自动接入设置中确认识别到的 MainTop 程序、输出目录与 ICC 配置，让后续任务顺畅衔接。',steps:['打开生产模块中自动接入旁的设置弹窗。','检查自动匹配的 MainTop 程序路径与配置状态。','确认输出目录与 ICC 文件设置并按需微调。','返回 DTF 或 DTG 启用自动接入，实测核对一份任务。']},
];
export const demos:Demo[]=copy.map(d=>({...d,en:english[d.id as keyof typeof english],...media.find(m=>m.id===d.id)!}));
export function demoById(id:string){const d=demos.find(d=>d.id===id);if(!d)throw new Error(`Unknown demonstration ${id}`);return d;}
export function demoText(d:Demo,locale:string):DemoCopy{return locale==='en'&&d.en?d.en:d;}
export function durationLabel(s:number){return `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;}
export const homeDemo:Record<string,string>={dtf:'dtf-ai-flow',dtg:'dtg-ai-new',sublimation:'sublimation-pdf'};
