/**
 * 健康檢查端點。
 *
 * 此專案為純前端計算機，不需要資料庫；回傳靜態 JSON 即可。
 * 同時相容 Vercel 與 Cloudflare Pages 的靜態輸出。
 */
export const dynamic = "force-static";

export function GET() {
  return Response.json({ ok: true, service: "linear-regression-calculator" });
}
