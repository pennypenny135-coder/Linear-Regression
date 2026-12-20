import LinearRegressionApp from "@/components/LinearRegressionApp";

const FAQ = [
  {
    q: "最少需要幾多組數據？",
    a: "技術上兩組、而且 X 值不同就可以畫出一條直線，但數據太少時結果好容易受單一點影響。一般建議至少準備 8 至 10 組觀察值，結論會穩陣好多。",
  },
  {
    q: "點解提示「所有 X 值相同」？",
    a: "當全部 X 都一樣，圖上所有點排成一條垂直線，X 冇任何變化，斜率公式嘅分母變成 0，所以無法決定一條唯一嘅回歸線。只要加入一個不同嘅 X 值就可以。",
  },
  {
    q: "R² 高就代表兩者有因果關係嗎？",
    a: "唔係。R² 只反映直線同數據嘅貼合程度，並唔能證明 X 導致 Y。兩個變數可能同時受第三個因素影響，或者純屬巧合。",
  },
  {
    q: "預測 X 超出數據範圍可以信嗎？",
    a: "要小心。喺數據範圍內預測稱為內插，通常較可靠；超出範圍嘅外推假設趨勢會一直延續，現實中往往唔成立，請只當作粗略參考。",
  },
  {
    q: "可以直接貼上 Excel 嘅資料嗎？",
    a: "可以。喺試算表選取 X、Y 兩欄後複製，貼入輸入框即可，Tab 分隔會自動辨識。空行會被略過；如果有標題列，會被標示為無法解析嘅行，不影響其他數據。",
  },
  {
    q: "我嘅數據會上傳到伺服器嗎？",
    a: "唔會。所有運算都喺你嘅瀏覽器內完成，頁面不會傳送任何輸入內容。",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium text-blue-600">純前端 · 即時計算 · 免費使用</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          線性回歸計算機
          <span className="ml-2 text-xl font-medium text-slate-400 sm:text-2xl">Linear Regression Calculator</span>
        </h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          貼上或輸入 X、Y 數據，即時取得最小平方法回歸方程式、斜率、截距、R²、皮爾森相關係數，並同步畫出散點圖與最佳擬合線。
        </p>
      </header>

      <LinearRegressionApp />

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">公式說明</h2>

          <h3 className="mt-4 font-semibold text-slate-800">最小平方法（OLS）</h3>
          <p className="mt-1 text-sm leading-7 text-slate-600">
            最小平方法會揀一條直線 <span className="font-mono">y = mx + b</span>，令所有數據點同直線之間「垂直距離（殘差）」嘅平方和最細。平方嘅作用係避免正負殘差互相抵銷，同時令偏離較大嘅點受到更大關注。
          </p>
          <div className="mt-3 space-y-1 rounded-lg bg-slate-50 p-3 font-mono text-sm text-slate-800">
            <p>m = (n·Σxy − Σx·Σy) / (n·Σx² − (Σx)²)</p>
            <p>b = ȳ − m·x̄</p>
            <p>r = Sxy / √(Sxx · Syy)</p>
            <p>R² = r²</p>
          </div>

          <h3 className="mt-5 font-semibold text-slate-800">點樣解讀 R² 同 r</h3>
          <p className="mt-1 text-sm leading-7 text-slate-600">
            R² 介乎 0 至 1，代表 Y 嘅變化中有幾多比例可以由 X 嘅直線關係解釋。例如 R² = 0.85，表示約 85% 嘅變化由 X 帶動，其餘屬於其他因素或隨機誤差。r 則帶有方向：正數表示 X 上升時 Y 傾向上升，負數則相反。
          </p>
          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            <li>
              <span className="font-mono">|r| ≥ 0.9</span>：極強
            </li>
            <li>
              <span className="font-mono">0.7 ≤ |r| &lt; 0.9</span>：強
            </li>
            <li>
              <span className="font-mono">0.4 ≤ |r| &lt; 0.7</span>：中等
            </li>
            <li>
              <span className="font-mono">0.2 ≤ |r| &lt; 0.4</span>：弱
            </li>
            <li>
              <span className="font-mono">|r| &lt; 0.2</span>：極弱／無相關
            </li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">以上分級只係常見經驗法則，實際門檻視乎學科同應用場景。</p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">常見問題 FAQ</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {FAQ.map((item) => (
              <details key={item.q} className="py-3">
                <summary className="cursor-pointer select-none font-medium text-slate-800">{item.q}</summary>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </article>
      </section>

      <footer className="mt-10 text-center text-xs text-slate-400">
        所有計算均於瀏覽器本機完成，不會上傳任何數據。
      </footer>
    </main>
  );
}
