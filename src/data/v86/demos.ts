import media from './owner-media.json';
import english from './demos-en.json';
export type DemoCopy = {title:string;summary:string;steps:string[]};
export type Demo = {id:string;feature:string;title:string;summary:string;steps:string[];en?:DemoCopy;path:string;poster:string;duration:number;width:number;height:number};
const copy = [
 {id:'dtf-ai-flow',feature:'dtf',title:'AI 精修直通 DTF 排料与 Auto-RIP',summary:'AI 工作台定稿后零切换直入 DTF 拼版，自动生成精准 W1 白墨通道并推送 MainTop，整套印前一气呵成。',steps:['在 AI 工作台锁定成稿，一键直转单图或整版排版。','按订单锁定等比或独立宽高与高效排布方案。','毫秒级生成整版，于 Photoshop 复核件数与边缘。','输出 CMYK + W1 生产档，自动推送至 MainTop 队列。']},
 {id:'dtf-single',feature:'dtf',title:'急单单图制版，零等待直推 MainTop',summary:'精准锁定成品尺寸、像素级白墨收缩与扩边，导出瞬间自动接轨 MainTop，急单快印一步到位。',steps:['在 Photoshop 载入图稿，进入 DTF 单图极速制版。','锁定制图宽幅、300 PPI、W1 像素收缩与四周扩边。','启用 Auto-RIP 直连 MainTop，一键生成生产档。','复核导出 TIFF、W1 专色通道与队列就绪状态。']},
 {id:'dtf-count',feature:'dtf',title:'按件极速排整版，同款批量一秒落成',summary:'输入订单件数自动排满整幅，同步生成 W1 白墨并直连 MainTop，专为同款多件大货提速。',steps:['进入单图排版并切换按件极速排布模式。','设定目标件数、单图宽幅、卷宽上限与净间距。','自动生成整版，于 Photoshop 快速复核数量与留边。','一键导出 CMYK + W1 TIFF 并自动推送 MainTop。']},
 {id:'dtf-stretch',feature:'dtf',title:'独立锁死宽高，特种尺码毫厘精准',summary:'针对严苛定制尺码关闭等比锁定，独立掌控物理宽高并自动衔接白墨与 RIP，所见即所得。',steps:['关闭等比锁定，分别输入精准物理宽幅与高度。','复核版面比例，锁定 300 PPI、W1 收缩与扩边。','极速生成成稿并核定图案净尺与画布总尺。','自动完成 W1 通道导出并推送 MainTop 打印队列。']},
 {id:'dtf-nesting',feature:'dtf',title:'异形多图智能咬合，榨干每一寸膜材',summary:'多款不规则轮廓自动旋转咬合穿插，大幅压缩版面废料，让每一卷 PET 膜直接省出纯利润。',steps:['批量载入多图订单目录，启动异形智能排料。','设定卷材幅宽、图案净间距与 180° 穿插策略。','即时查看异形图案紧密咬合排布效果。','复核整版精度，生成 W1 后自动直推 MainTop。']},
 {id:'dtf-canvas',feature:'dtf',title:'统一画布规格，批量整版直通 MainTop',summary:'一键按统一画布标准规范多份来稿，随即执行智能穿插排版与 W1 导出，全线自动推送 RIP。',steps:['批量导入多图目录，设定标准画布裁切规格。','核定统一尺寸与制版参数，自动标准化整批图稿。','自动完成省料整版，于 Photoshop 复核件数与间距。','输出 CMYK + W1 生产档并自动推送至 MainTop。']},
 {id:'dtf-ai-layout',feature:'ai',title:'AI 精修定稿，即刻转入 DTF 整版生产',summary:'AI 提取或抠图通过后零切换直转 DTF 排料与 MainTop，打破软件壁垒，交付速度翻倍。',steps:['在 AI 工作台分屏验稿并确认像素级边缘细节。','一键直转 DTF 排版引擎，按订单选定拼版方案。','复核整版排布，同步生成 W1 通道与生产 TIFF。','通过 Auto-RIP 自动推送 MainTop，即刻上机。']},
 {id:'dtg-ai-new',feature:'dtg',title:'AI 精修直达 DTG，自动推送 MainTop',summary:'从 AI 精修无缝跃入白墨直喷，按深浅面料精准控墨并自动推送 MainTop，成衣直喷快人一步。',steps:['在 AI 工作台完成修整，一键直入 DTG 直喷引擎。','切换深浅面料策略，精准核定分区白墨覆盖比例。','启用 Auto-RIP 直连 MainTop 并一键生成生产档。','实时核查打印队列与输出文件，直接开印。']},
 {id:'dtg-ai',feature:'dtg',title:'DTG 白墨直喷全链路贯通',summary:'将精修图稿、深浅面料策略、W1 专色分离与 MainTop 推送收拢为一条高速产线。',steps:['图稿定稿后直入 DTG 白墨直喷专业工作台。','锁定面料类型、物理宽幅、分区白墨量与扩边。','一键生成自带 W1 专色通道的工业级生产档。','自动推送 MainTop 队列，核验任务即刻开印。']},
 {id:'sublimation-pdf',feature:'sublimation',title:'PDF 整卷排料与高反差切割线',summary:'匹配任意卷纸幅宽，三套算法同屏比拼省料率并自动生成可选色切割线，批量排料效率飙升。',steps:['批量载入 PDF 裁片档，自动核清页面与裁片数量。','按实际卷材输入幅宽（如 1820 mm）与净间距规则。','一键开启轮廓切割线并选定高反差醒目色。','同屏比对三套排料利用率，确认无误即刻导出。']},
 {id:'halftone',feature:'halftone',title:'实时半色调网点，赋能高端透气手感',summary:'毫秒级实时调节网线密度与明暗过渡，分屏对照质感变化，定稿后直通白墨制版流程。',steps:['载入原稿或直读 Photoshop 当前生产画布。','切换保留层次或全图网点，精密调控物理幅宽与 LPI。','实时分屏比对明暗过渡与透气网点细节。','定稿保存或一键直送 DTF / DTG 生产模块。']},
 {id:'maintop-setup',feature:'maintop',title:'一次配置 Auto-RIP，全线长效自动流转',summary:'在 Auto-RIP 设置中一次锁定 MainTop 路径、输出目录与 ICC 方案，此后每一笔订单均自动直达打印队列。',steps:['点击生产模块内 Auto-RIP 栏旁的快捷配置入口。','确认自动识别的 MainTop 主程序路径与通信状态。','锁定统一输出目录与产线专用 ICC 色彩配置。','返回 DTF / DTG 开启自动推送，实测跑通整条链路。']},
];
export const demos:Demo[]=copy.map(d=>({...d,en:english[d.id as keyof typeof english],...media.find(m=>m.id===d.id)!}));
export function demoById(id:string){const d=demos.find(d=>d.id===id);if(!d)throw new Error(`Unknown demonstration ${id}`);return d;}
export function demoText(d:Demo,locale:string):DemoCopy{return locale==='en'&&d.en?d.en:d;}
export function durationLabel(s:number){return `${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;}
export const homeDemo:Record<string,string>={dtf:'dtf-ai-flow',dtg:'dtg-ai-new',sublimation:'sublimation-pdf'};
