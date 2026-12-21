import type { NextConfig } from "next";

/**
 * 全站為純前端運算（數據只在使用者瀏覽器內處理），因此採用靜態匯出：
 * - Vercel：自動偵測 Next.js，直接部署 out/ 或 .next 產物，無需額外設定
 * - Cloudflare Pages：部署 out/ 目錄（見 wrangler.toml）
 * - 不需要資料庫、伺服器執行環境或任何環境變數
 */
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
