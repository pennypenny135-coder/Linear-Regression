import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "線性回歸計算機 | Linear Regression Calculator",
  description:
    "免費線上線性回歸計算機：輸入 X、Y 數據即時計算最小平方法回歸方程式、斜率、截距、R² 與皮爾森相關係數，並繪製散點圖與最佳擬合線。Free online linear regression calculator: compute OLS equation, slope, intercept, R² and Pearson correlation with a scatter plot.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
