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
};
