export const licensingRules = {
  'zh-CN': {
    title: '先看清授权，再开始生产。',
    worldwideTitle: '全球开放 · 邮箱注册。',
    worldwide: '全球用户均可使用 MAIXON TOOL。使用常用邮箱注册账号，登录后即可查看试用、授权与 AI 点数。',
    trialTitle: '注册即领 72 小时试用。',
    trial: '新用户注册可领取 DTF 白墨烫画、DTG 白墨直喷与热升华基础生产模块的 72 小时免费试用，有效期内不限次数。',
    aiTrial: '（AI 点数不包含在 72 小时试用内；AI 另有 5 次免费体验，用完后按点数使用。）',
    eligibility: '同一邮箱与同一电脑仅可领取一次基础模块试用；试用起止时间与剩余 AI 次数请在软件内查看。',
    freeTitle: '这两项，永久免费。',
    free: '半色调处理与 MAIXON 找图免费开放，无需单独购买功能授权。',
    tableTitle: '功能与授权对照。',
    headings: ['功能模块', '使用规则'],
    rows: [
      ['半色调处理', '免费使用；转入 DTF 或 DTG 后，按对应生产模块的权限执行。'],
      ['MAIXON 找图', '免费使用。'],
      ['DTF / DTG / 热升华', '72 小时基础功能试用；试用结束后，按已购买模块使用。'],
      ['AI 工作台', '另有 5 次免费体验；之后按点数使用。软件模块授权不包含 AI 点数。']
    ],
    link: '查看完整授权规则'
  },
  en: {
    title: 'Clear access before production.',
    worldwideTitle: 'Worldwide access · Email sign-in.',
    worldwide: 'MAIXON TOOL is available worldwide. Register with your email address and sign in to view trials, licenses and AI credits.',
    trialTitle: 'Start with a 72-hour trial.',
    trial: 'New accounts receive a 72-hour free trial of the DTF, DTG and Sublimation production modules with unlimited runs during the trial.',
    aiTrial: '(AI credits are separate from the 72-hour trial. AI includes 5 free trial uses; further processing uses AI credits.)',
    eligibility: 'The base-module trial can be claimed once per email and computer. Check trial dates and remaining AI uses in the app.',
    freeTitle: 'These two tools are free.',
    free: 'Halftone and MAIXON Image Finder are free to use, with no separate license purchase required.',
    tableTitle: 'Features and access at a glance.',
    headings: ['Feature', 'Access rule'],
    rows: [
      ['Halftone', 'Free to use. Continuing into DTF or DTG requires access to the corresponding production module.'],
      ['MAIXON Image Finder', 'Free to use.'],
      ['DTF / DTG / Sublimation', '72-hour base-module trial. After it ends, use the modules covered by your purchased license.'],
      ['AI Workbench', '5 separate free uses, then AI credits. Software module licenses do not include AI credits.']
    ],
    link: 'Read the complete access rules'
  }
} as const;
