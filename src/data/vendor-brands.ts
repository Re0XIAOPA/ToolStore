/**
 * 厂商品牌标：只收能拿到官方矢量标的（Simple Icons / 官方 SVG），
 * 其余厂商在页面上退回首字母标，不强凑拼图，也不放低分辨率 favicon。
 * 新厂商接进来只要把 svg 丢进 public/images/models/brands 并在这里登记一行。
 */
export const vendorBrands: Record<string, string> = {
  OpenAI: 'openai',
  Google: 'google',
  Qwen: 'qwen',
  Anthropic: 'anthropic',
  DeepSeek: 'deepseek',
  Mistral: 'mistralai',
  Meta: 'meta',
  NVIDIA: 'nvidia',
  Perplexity: 'perplexity',
  MiniMax: 'minimax',
  Moonshot: 'moonshotai',
  ByteDance: 'bytedance',
  'ByteDance Seed': 'bytedance',
  Baidu: 'baidu',
  Xiaomi: 'xiaomi',
  OpenRouter: 'openrouter',
  'Hugging Face': 'huggingface',
  // 以下是各官网的 256px 描标（非 Simple Icons 矢量，体积小、在 29px 下够清晰）
  'Z.ai': 'z-ai',
  xAI: 'xai',
  Tencent: 'tencent',
  Amazon: 'amazon',
  Cohere: 'cohere',
  Microsoft: 'microsoft',
  IBM: 'ibm',
  InclusionAI: 'inclusionai',
  'Liquid AI': 'liquid',
  Morph: 'morph',
  Reka: 'reka',
  'Sakana AI': 'sakana',
  StepFun: 'stepfun',
  Upstage: 'upstage',
  Writer: 'writer',
  TNG: 'tng',
  Reflection: 'reflection',
};

/**
 * 有些模型有自己独立的标识（Gemini 的星芒、Claude 的放射状），
 * 用厂商标会显得不贴切，按模型名优先命中这些。
 */
const familyRules: Array<[RegExp, string]> = [
  [/gemini/i, 'googlegemini'],
  [/claude/i, 'claude'],
  // 腾讯的混元系列有自己的标，API 里模型名叫 Hy3 / Hy4 / Hy-MT2，不叫 Hunyuan
  [/^hy[-\s]?\d|hunyuan/i, 'hunyuan'],
];

/** 先按模型系列找标，再退到厂商标；都没有就返回 null，由页面上首字母标 */
export const modelBrand = (name: string, vendor: string) => {
  for (const [pattern, slug] of familyRules) {
    if (pattern.test(name)) return slug;
  }
  return vendorBrands[vendor] ?? null;
};

/**
 * 厂商所在国家（ISO 3166-1 alpha-2），用于名称旁的小国旗。
 * 只登记能确认的；拿不准的留空，宁可不显示也不标错。
 */
export const vendorCountry: Record<string, string> = {
  OpenAI: 'us',
  Google: 'us',
  Anthropic: 'us',
  Meta: 'us',
  xAI: 'us',
  Microsoft: 'us',
  Amazon: 'us',
  NVIDIA: 'us',
  IBM: 'us',
  Cohere: 'ca',
  Mistral: 'fr',
  DeepSeek: 'cn',
  Qwen: 'cn',
  Moonshot: 'cn',
  'Z.ai': 'cn',
  MiniMax: 'cn',
  ByteDance: 'cn',
  'ByteDance Seed': 'cn',
  Baidu: 'cn',
  Tencent: 'cn',
  Xiaomi: 'cn',
  StepFun: 'cn',
  InclusionAI: 'cn',
  OpenRouter: 'us',
  Perplexity: 'us',
  'Thinking Machines': 'us',
  'Aion Labs': 'us',
  'Nous Research': 'us',
  'Liquid AI': 'us',
  Morph: 'us',
  Writer: 'us',
  Fireworks: 'us',
  'Reflection': 'us',
  'Sakana AI': 'jp',
  Upstage: 'kr',
  KT: 'kr',
  Reka: 'us',
};
