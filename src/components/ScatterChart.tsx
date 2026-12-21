"use client";

import { useId, useMemo, useState } from "react";
import { formatNumber, type RegressionModel } from "@/lib/regression";
import { useLanguage } from "./LanguageProvider";

interface Props {
  points: { x: number; y: number }[];
  model: RegressionModel | null;
  predict: { x: number; y: number } | null;
}

const W = 640;
const H = 400;
const M = { top: 20, right: 24, bottom: 44, left: 62 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

function niceStep(raw: number): number {
  const exp = Math.floor(Math.log10(raw));
  const f = raw / Math.pow(10, exp);
  const nf = f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10;
  return nf * Math.pow(10, exp);
}

function niceScale(min: number, max: number, target = 6) {
  if (min === max) {
    const pad = min === 0 ? 1 : Math.abs(min) * 0.1;
    min -= pad;
    max += pad;
  }
  const step = niceStep((max - min) / target);
  const lo = Math.floor(min / step + 1e-9) * step;
  const hi = Math.ceil(max / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) {
    ticks.push(Number(v.toPrecision(12)));
  }
  return { lo: ticks[0], hi: ticks[ticks.length - 1], ticks };
}

function tickLabel(v: number): string {
  if (v === 0) return "0";
  const abs = Math.abs(v);
  if (abs >= 1e6 || abs < 1e-3) return v.toExponential(1);
  return String(parseFloat(v.toPrecision(6)));
}

export default function ScatterChart({ points, model, predict }: Props) {
  const { t } = useLanguage();
  const clipId = useId();
  const [hover, setHover] = useState<number | null>(null);

  const scale = useMemo(() => {
    if (points.length === 0 && !predict) return null;
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    if (predict) {
      xs.push(predict.x);
      ys.push(predict.y);
    }
    // Y 範圍只由數據點與預測點決定；回歸線超出範圍時會被裁切
    const xScale = niceScale(Math.min(...xs), Math.max(...xs));
    const yScale = niceScale(Math.min(...ys), Math.max(...ys));
    return { xScale, yScale };
  }, [points, predict]);

  if (!scale) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">{t.chartTitle}</h2>
        <div className="mt-3 flex h-64 items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-400">
          {t.chartEmpty}
        </div>
      </section>
    );
  }

  const { xScale, yScale } = scale;
  const sx = (x: number) => M.left + ((x - xScale.lo) / (xScale.hi - xScale.lo)) * PW;
  const sy = (y: number) => M.top + PH - ((y - yScale.lo) / (yScale.hi - yScale.lo)) * PH;

  const line = model
    ? {
        x1: sx(xScale.lo),
        y1: sy(model.slope * xScale.lo + model.intercept),
        x2: sx(xScale.hi),
        y2: sy(model.slope * xScale.hi + model.intercept),
      }
    : null;

  const hovered = hover !== null ? points[hover] : null;
  const tipText = hovered ? `(${tickLabel(hovered.x)}, ${tickLabel(hovered.y)})` : "";
  const tipW = Math.max(70, tipText.length * 8 + 16);
  let tipX = hovered ? sx(hovered.x) - tipW / 2 : 0;
  tipX = Math.max(M.left, Math.min(W - M.right - tipW, tipX));
  const tipY = hovered ? (sy(hovered.y) - 40 < M.top ? sy(hovered.y) + 14 : sy(hovered.y) - 40) : 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-900">{t.chartTitle}</h2>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-600" /> {t.legendPoints}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-0.5 w-4 bg-red-500" /> {t.legendLine}
          </span>
          {predict && (
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rotate-45 bg-emerald-500" /> {t.legendPredict}
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 h-auto w-full"
        role="img"
        aria-label={t.chartAria}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={M.left} y={M.top} width={PW} height={PH} />
          </clipPath>
        </defs>
        <rect x={M.left} y={M.top} width={PW} height={PH} fill="#f8fafc" />

        {/* 網格與刻度 */}
        {yScale.ticks.map((t) => (
          <g key={`y${t}`}>
            <line x1={M.left} x2={M.left + PW} y1={sy(t)} y2={sy(t)} stroke="#e2e8f0" />
            <line x1={M.left - 5} x2={M.left} y1={sy(t)} y2={sy(t)} stroke="#64748b" />
            <text x={M.left - 9} y={sy(t) + 4} textAnchor="end" fontSize="11" fill="#475569" className="font-mono">
              {tickLabel(t)}
            </text>
          </g>
        ))}
        {xScale.ticks.map((t) => (
          <g key={`x${t}`}>
            <line x1={sx(t)} x2={sx(t)} y1={M.top} y2={M.top + PH} stroke="#e2e8f0" />
            <line x1={sx(t)} x2={sx(t)} y1={M.top + PH} y2={M.top + PH + 5} stroke="#64748b" />
            <text x={sx(t)} y={M.top + PH + 19} textAnchor="middle" fontSize="11" fill="#475569" className="font-mono">
              {tickLabel(t)}
            </text>
          </g>
        ))}

        {/* 座標軸 */}
        <line x1={M.left} x2={M.left} y1={M.top} y2={M.top + PH} stroke="#334155" strokeWidth="1.5" />
        <line x1={M.left} x2={M.left + PW} y1={M.top + PH} y2={M.top + PH} stroke="#334155" strokeWidth="1.5" />
        <text x={M.left + PW / 2} y={H - 6} textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
          X
        </text>
        <text
          x={14}
          y={M.top + PH / 2}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="#334155"
          transform={`rotate(-90 14 ${M.top + PH / 2})`}
        >
          Y
        </text>

        <g clipPath={`url(#${clipId})`}>
          {line && (
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#ef4444"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* 預測點 */}
        {predict && (
          <g>
            <line
              x1={sx(predict.x)}
              x2={sx(predict.x)}
              y1={sy(predict.y)}
              y2={M.top + PH}
              stroke="#10b981"
              strokeDasharray="4 3"
            />
            <line
              x1={M.left}
              x2={sx(predict.x)}
              y1={sy(predict.y)}
              y2={sy(predict.y)}
              stroke="#10b981"
              strokeDasharray="4 3"
            />
            <rect
              x={sx(predict.x) - 6}
              y={sy(predict.y) - 6}
              width="12"
              height="12"
              fill="#10b981"
              stroke="#fff"
              strokeWidth="2"
              transform={`rotate(45 ${sx(predict.x)} ${sy(predict.y)})`}
            >
              <title>{t.predictPointTitle(tickLabel(predict.x), formatNumber(predict.y, 4))}</title>
            </rect>
          </g>
        )}

        {/* 數據點 */}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r={hover === i ? 7 : 5}
            fill="#2563eb"
            fillOpacity={0.85}
            stroke="#fff"
            strokeWidth="1.5"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            tabIndex={0}
            style={{ cursor: "pointer" }}
          >
            <title>{`(${p.x}, ${p.y})`}</title>
          </circle>
        ))}

        {hovered && (
          <g pointerEvents="none">
            <rect x={tipX} y={tipY} width={tipW} height={26} rx={6} fill="#0f172a" fillOpacity={0.92} />
            <text x={tipX + tipW / 2} y={tipY + 17} textAnchor="middle" fontSize="12" fill="#fff" className="font-mono">
              {tipText}
            </text>
          </g>
        )}
      </svg>
    </section>
  );
}
