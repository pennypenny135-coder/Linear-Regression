/**
 * 線性回歸運算引擎（純 TypeScript，普通最小平方法 OLS）
 */

import { messages, type Lang } from "./i18n";

export interface Point {
  x: number;
  y: number;
  /** 原始輸入行號（1 起算） */
  line: number;
}

export interface ParseIssue {
  line: number;
  content: string;
  message: string;
}

export interface ParseResult {
  points: Point[];
  issues: ParseIssue[];
}

export type CorrelationDirection = "positive" | "negative" | "none";

export interface CorrelationStrength {
  /** 極強 / 強 / 中等 / 弱 / 極弱／無相關 */
  label: string;
  direction: CorrelationDirection;
  /** 例如「極強正相關」 */
  description: string;
}

export interface RegressionRow {
  x: number;
  y: number;
  predicted: number;
  residual: number;
  line: number;
}

export interface RegressionModel {
  ok: true;
  n: number;
  meanX: number;
  meanY: number;
  slope: number;
  intercept: number;
  r: number;
  r2: number;
  /** Y 值全部相同時為 true（相關係數無定義） */
  constantY: boolean;
  strength: CorrelationStrength;
  rows: RegressionRow[];
}

export type RegressionErrorCode = "TOO_FEW_POINTS" | "IDENTICAL_X";

export interface RegressionError {
  ok: false;
  code: RegressionErrorCode;
  message: string;
}

export type RegressionOutcome = RegressionModel | RegressionError;

const SEPARATOR = /[\s,;，；、]+/;

/** 解析使用者輸入嘅 X, Y 數據（支援逗號、空格、分號、Tab） */
export function parseData(text: string, lang: Lang = "zh"): ParseResult {
  const points: Point[] = [];
  const issues: ParseIssue[] = [];
  const lines = text.split(/\r\n|\r|\n/);

  lines.forEach((raw, index) => {
    const lineNo = index + 1;
    const content = raw.trim();
    if (content === "") return;

    const tokens = content.split(SEPARATOR).filter((t) => t !== "");
    if (tokens.length !== 2) {
      issues.push({
        line: lineNo,
        content,
        message: messages[lang].parseIssueCount(tokens.length),
      });
      return;
    }

    const x = parseNumber(tokens[0]);
    const y = parseNumber(tokens[1]);
    if (x === null || y === null) {
      issues.push({
        line: lineNo,
        content,
        message: messages[lang].parseIssueNumber,
      });
      return;
    }
    points.push({ x, y, line: lineNo });
  });

  return { points, issues };
}

function parseNumber(token: string): number | null {
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(token)) return null;
  const v = Number(token);
  return Number.isFinite(v) ? v : null;
}

/** 解析「預測 X」輸入；空白或無效時回傳 null */
export function parsePredictX(text: string): number | null {
  const t = text.trim();
  if (t === "") return null;
  return parseNumber(t);
}

/** 根據 |r| 分類相關性強度 */
export function classifyCorrelation(r: number, lang: Lang = "zh"): CorrelationStrength {
  const m = messages[lang];
  const abs = Math.abs(r);
  let label: string;
  if (abs >= 0.9) label = m.corrVeryStrong;
  else if (abs >= 0.7) label = m.corrStrong;
  else if (abs >= 0.4) label = m.corrModerate;
  else if (abs >= 0.2) label = m.corrWeak;
  else label = m.corrNone;

  if (abs < 0.2) {
    return { label, direction: "none", description: m.corrNone };
  }
  const direction: CorrelationDirection = r > 0 ? "positive" : "negative";
  return {
    label,
    direction,
    description: m.corrDescription(label, direction),
  };
}

/** 以 OLS 計算線性回歸 */
export function linearRegression(points: Point[], lang: Lang = "zh"): RegressionOutcome {
  const n = points.length;
  if (n < 2) {
    return {
      ok: false,
      code: "TOO_FEW_POINTS",
      message: messages[lang].errTooFew,
    };
  }

  const firstX = points[0].x;
  if (points.every((p) => p.x === firstX)) {
    return {
      ok: false,
      code: "IDENTICAL_X",
      message: messages[lang].errIdenticalX,
    };
  }

  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;

  // 使用離均差形式，數值上比 nΣxy − ΣxΣy 更穩定，結果等價
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;

  const allSameY = points.every((p) => p.y === points[0].y);
  let r: number;
  let r2: number;
  if (allSameY || syy === 0) {
    // Y 無變化：水平線完全擬合，但相關係數無定義，約定 r = 0
    r = 0;
    r2 = 1;
  } else {
    r = sxy / Math.sqrt(sxx * syy);
    r = Math.max(-1, Math.min(1, r));
    r2 = r * r;
  }

  const rows: RegressionRow[] = points.map((p) => {
    const predicted = slope * p.x + intercept;
    return { x: p.x, y: p.y, predicted, residual: p.y - predicted, line: p.line };
  });

  return {
    ok: true,
    n,
    meanX,
    meanY,
    slope,
    intercept,
    r,
    r2,
    constantY: allSameY,
    strength: classifyCorrelation(r, lang),
    rows,
  };
}

/** 套用回歸方程式預測 ŷ */
export function predict(model: Pick<RegressionModel, "slope" | "intercept">, x: number): number {
  return model.slope * x + model.intercept;
}

/** 格式化數字（避免 -0.0000） */
export function formatNumber(value: number, decimals: number): string {
  if (!Number.isFinite(value)) return "—";
  const s = value.toFixed(decimals);
  return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s;
}

/** 回歸方程式字串，例如 y = 2.1500x + 1.0300；負截距顯示為 - */
export function formatEquation(slope: number, intercept: number, decimals = 4): string {
  const m = formatNumber(slope, decimals);
  const b = formatNumber(intercept, decimals);
  const sign = b.startsWith("-") ? "-" : "+";
  const absB = b.startsWith("-") ? b.slice(1) : b;
  return `y = ${m}x ${sign} ${absB}`;
}
