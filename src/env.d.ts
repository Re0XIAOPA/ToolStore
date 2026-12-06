// 让 TypeScript 认识 Astro 的客户端类型（Astro 5 已内置，此处仅作显式声明）
/// <reference types="astro/client" />

// lottie-web 只带根入口的类型，按需引入的子路径没有 .d.ts，
// 这里补一条声明，避免 astro check 报 ts(2307) 打断构建。
declare module 'lottie-web/build/player/lottie_light' {
  const lottie: {
    loadAnimation(params: Record<string, unknown>): any;
  };
  export default lottie;
}
