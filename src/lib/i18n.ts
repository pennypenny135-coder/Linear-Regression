/** 繁體中文／英文雙語字典 */

export type Lang = "zh" | "en";

const zh = {
  // 頁首
  tagline: "純前端 · 即時計算 · 免費使用",
  titleZh: "線性回歸計算機",
  titleEn: "Linear Regression Calculator",
  intro:
    "貼上或輸入 X、Y 數據，即時取得最小平方法回歸方程式、斜率、截距、R²、皮爾森相關係數，並同步畫出散點圖與最佳擬合線。",

  // FAQ
  faqTitle: "常見問題 FAQ",
  faq: [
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
  ],

  // 公式說明
  formulaTitle: "公式說明",
  olsTitle: "最小平方法（OLS）",
  olsBody:
    "最小平方法會揀一條直線 y = mx + b，令所有數據點同直線之間「垂直距離（殘差）」嘅平方和最細。平方嘅作用係避免正負殘差互相抵銷，同時令偏離較大嘅點受到更大關注。",
  r2Title: "點樣解讀 R² 同 r",
  r2Body:
    "R² 介乎 0 至 1，代表 Y 嘅變化中有幾多比例可以由 X 嘅直線關係解釋。例如 R² = 0.85，表示約 85% 嘅變化由 X 帶動，其餘屬於其他因素或隨機誤差。r 則帶有方向：正數表示 X 上升時 Y 傾向上升，負數則相反。",
  strengthLevels: [
    "|r| ≥ 0.9：極強",
    "0.7 ≤ |r| < 0.9：強",
    "0.4 ≤ |r| < 0.7：中等",
    "0.2 ≤ |r| < 0.4：弱",
    "|r| < 0.2：極弱／無相關",
  ],
  strengthNote: "以上分級只係常見經驗法則，實際門檻視乎學科同應用場景。",
  footer: "所有計算均於瀏覽器本機完成，不會上傳任何數據。",

  // 資料輸入
  presetsTitle: "快速範例",
  presetsHint: "一鍵載入範例數據，即時睇到結果。",
  presetLabels: ["基本線性趨勢", "完美線性", "負相關趨勢"],
  clear: "清空",
  dataInputTitle: "數據點輸入",
  validCount: (n: number) => `有效數據：${n} 組`,
  inputHint:
    "每行一組 X, Y，可用逗號、空格、分號或 Tab 分隔，亦可直接由 Excel / Google Sheets 貼上兩欄數據。",
  parseIssues: (n: number) => `有 ${n} 行無法解析，已略過：`,
  lineLabel: (n: number) => `第 ${n} 行`,
  moreIssues: (n: number) => `…另外 ${n} 行`,
  predictTitle: "預測 Y（選填）",
  predictHint: "輸入任意新嘅 X 值，套用回歸方程式計算 ŷ。",
  xEquals: "X =",
  predictPlaceholder: "例如 10",
  invalidNumber: "請輸入有效數字。",

  // 結果
  resultsTitle: "回歸結果",
  decimals: "小數位數",
  noModel: "請輸入至少 2 組有效數據（且 X 值不全相同），結果會即時顯示喺呢度。",
  equationTitle: "回歸方程式",
  copy: "複製",
  copied: "已複製 ✓",
  slope: "斜率 m",
  intercept: "截距 b",
  r2Label: "決定係數 R²",
  pearsonR: "皮爾森 r",
  sampleN: "樣本數 n",
  means: "平均值 x̄ / ȳ",
  constantY: "所有 Y 值相同，回歸線為水平線；相關係數 r 無定義，此處以 0 顯示。",
  predictionTitle: "預測結果",

  // 圖表
  chartTitle: "散點圖與最佳擬合線",
  chartEmpty: "輸入數據後會喺呢度顯示圖表",
  legendPoints: "數據點",
  legendLine: "回歸線",
  legendPredict: "預測點",
  chartAria: "散點圖與線性回歸最佳擬合線",
  predictPointTitle: (x: string, y: string) => `預測點 (${x}, ${y})`,

  // 計算明細
  detailsTitle: "計算明細表",
  detailsHint: "（點擊展開／收合）",
  thPredicted: "預測 ŷ",
  thResidual: "殘差 (y − ŷ)",
  tableNote: "表內「#」為原始輸入行號。殘差總和理論上為 0（會有極細浮點誤差）。",

  // 回歸引擎錯誤訊息
  parseIssueCount: (n: number) => `需要剛好兩個數值（X 與 Y），但找到 ${n} 個`,
  parseIssueNumber: "包含無法辨識嘅數字",
  errTooFew: "至少需要 2 組有效數據先可以計算回歸。",
  errIdenticalX:
    "所有 X 值完全相同（分母為 0），無法計算斜率。請輸入至少兩個不同嘅 X 值。",
  corrVeryStrong: "極強",
  corrStrong: "強",
  corrModerate: "中等",
  corrWeak: "弱",
  corrNone: "極弱／無相關",
  corrDescription: (label: string, dir: "positive" | "negative") =>
    `${label}${dir === "positive" ? "正相關" : "負相關"}`,
};

const en: typeof zh = {
  tagline: "Client-side only · Instant · Free",
  titleZh: "線性回歸計算機",
  titleEn: "Linear Regression Calculator",
  intro:
    "Paste or enter X, Y data to instantly get the least-squares regression equation, slope, intercept, R², Pearson correlation coefficient, and a scatter plot with the best-fit line.",

  faqTitle: "FAQ",
  faq: [
    {
      q: "How many data points do I need?",
      a: "Technically, two points with different X values define a line, but with so few points the result is easily skewed by a single observation. In practice, 8–10 observations give a much more reliable conclusion.",
    },
    {
      q: "Why do I see 'all X values are identical'?",
      a: "When every X is the same, all the points form a vertical line. X has no variation, so the slope's denominator becomes zero and no unique regression line can be determined. Just add one point with a different X value.",
    },
    {
      q: "Does a high R² imply causation?",
      a: "No. R² only measures how closely a straight line fits the data; it cannot prove that X causes Y. Both variables may be influenced by a third factor, or the pattern may be coincidental.",
    },
    {
      q: "Can I trust predictions outside the data range?",
      a: "Be careful. Predicting within the observed range is interpolation and is usually reliable. Extrapolation assumes the trend continues, which often fails in reality — treat it only as a rough guide.",
    },
    {
      q: "Can I paste data from Excel?",
      a: "Yes. Select the X and Y columns in your spreadsheet, copy, and paste into the input box. Tab separators are detected automatically. Blank lines are ignored; a header row will be flagged as unparseable but won't affect the other data.",
    },
    {
      q: "Is my data uploaded to a server?",
      a: "No. All computation happens inside your browser; the page never sends your input to a server.",
    },
  ],

  formulaTitle: "How It Works",
  olsTitle: "Ordinary Least Squares (OLS)",
  olsBody:
    "OLS chooses the line y = mx + b that minimizes the sum of squared vertical distances (residuals) between every data point and the line. Squaring prevents positive and negative residuals from cancelling out, and gives larger deviations more weight.",
  r2Title: "Interpreting R² and r",
  r2Body:
    "R² ranges from 0 to 1 and represents the proportion of variation in Y explained by the linear relationship with X. For example, R² = 0.85 means about 85% of the variation is driven by X, with the rest due to other factors or random noise. r carries direction: positive means Y tends to rise as X rises, negative means the opposite.",
  strengthLevels: [
    "|r| ≥ 0.9: Very strong",
    "0.7 ≤ |r| < 0.9: Strong",
    "0.4 ≤ |r| < 0.7: Moderate",
    "0.2 ≤ |r| < 0.4: Weak",
    "|r| < 0.2: Very weak / none",
  ],
  strengthNote: "These thresholds are common rules of thumb; actual cutoffs vary by discipline and application.",
  footer: "All calculations run locally in your browser. No data is ever uploaded.",

  presetsTitle: "Quick Examples",
  presetsHint: "Load a sample dataset with one click and see the results instantly.",
  presetLabels: ["Basic linear trend", "Perfect linear", "Negative trend"],
  clear: "Clear",
  dataInputTitle: "Data Points",
  validCount: (n: number) => `${n} valid point${n === 1 ? "" : "s"}`,
  inputHint:
    "One X, Y pair per line. Separate with commas, spaces, semicolons, or tabs — or paste two columns directly from Excel / Google Sheets.",
  parseIssues: (n: number) =>
    `${n} line${n === 1 ? "" : "s"} could not be parsed ${n === 1 ? "and was" : "and were"} skipped:`,
  lineLabel: (n: number) => `Line ${n}`,
  moreIssues: (n: number) => `…and ${n} more`,
  predictTitle: "Predict Y (optional)",
  predictHint: "Enter any new X value to apply the regression equation and compute ŷ.",
  xEquals: "X =",
  predictPlaceholder: "e.g. 10",
  invalidNumber: "Please enter a valid number.",

  resultsTitle: "Regression Results",
  decimals: "Decimal places",
  noModel: "Enter at least 2 valid data points (with at least two different X values) and results will appear here.",
  equationTitle: "Regression Equation",
  copy: "Copy",
  copied: "Copied ✓",
  slope: "Slope m",
  intercept: "Intercept b",
  r2Label: "R²",
  pearsonR: "Pearson r",
  sampleN: "Sample size n",
  means: "Mean x̄ / ȳ",
  constantY: "All Y values are identical, so the regression line is horizontal; r is undefined and shown as 0 here.",
  predictionTitle: "Prediction",

  chartTitle: "Scatter Plot & Best-Fit Line",
  chartEmpty: "Enter data to see the chart here",
  legendPoints: "Data points",
  legendLine: "Regression line",
  legendPredict: "Predicted point",
  chartAria: "Scatter plot with linear regression best-fit line",
  predictPointTitle: (x: string, y: string) => `Predicted (${x}, ${y})`,

  detailsTitle: "Calculation Details",
  detailsHint: "(click to expand / collapse)",
  thPredicted: "Predicted ŷ",
  thResidual: "Residual (y − ŷ)",
  tableNote: "The '#' column is the original input line number. Residuals should sum to 0 (up to tiny floating-point error).",

  parseIssueCount: (n: number) => `Expected exactly two values (X and Y), but found ${n}`,
  parseIssueNumber: "Contains an unrecognized number",
  errTooFew: "At least 2 valid data points are required to compute a regression.",
  errIdenticalX:
    "All X values are identical (denominator is 0), so the slope cannot be computed. Please enter at least two different X values.",
  corrVeryStrong: "Very strong",
  corrStrong: "Strong",
  corrModerate: "Moderate",
  corrWeak: "Weak",
  corrNone: "Very weak / none",
  corrDescription: (label: string, dir: "positive" | "negative") =>
    `${label} ${dir === "positive" ? "positive correlation" : "negative correlation"}`,
};

export type Messages = typeof zh;

export const messages: Record<Lang, Messages> = { zh, en };
