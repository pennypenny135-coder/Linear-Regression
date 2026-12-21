"use client";

import { useMemo, useState } from "react";
import DataInput, { PRESETS, type Preset } from "./DataInput";
import RegressionResults from "./RegressionResults";
import ScatterChart from "./ScatterChart";
import { useLanguage } from "./LanguageProvider";
import {
  formatNumber,
  linearRegression,
  parseData,
  parsePredictX,
  predict,
} from "@/lib/regression";

export default function LinearRegressionApp() {
  const { lang, t } = useLanguage();
  const [text, setText] = useState(PRESETS[0].data);
  const [predictXText, setPredictXText] = useState("10");
  const [decimals, setDecimals] = useState(4);

  const parsed = useMemo(() => parseData(text, lang), [text, lang]);
  const outcome = useMemo(() => linearRegression(parsed.points, lang), [parsed.points, lang]);
  const model = outcome.ok ? outcome : null;

  const predictX = parsePredictX(predictXText);
  const predictInvalid = predictXText.trim() !== "" && predictX === null;
  const predictedY = model && predictX !== null ? predict(model, predictX) : null;

  const activePreset = PRESETS.find((p) => p.data === text)?.id ?? null;

  // 只喺用戶已輸入咗內容、但仍然無法計算時顯示回歸錯誤
  const modelError =
    !outcome.ok && (parsed.points.length > 0 || parsed.issues.length > 0) ? outcome.message : null;

  function loadPreset(p: Preset) {
    setText(p.data);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div>
        <DataInput
          text={text}
          onTextChange={setText}
          predictX={predictXText}
          onPredictXChange={setPredictXText}
          issues={parsed.issues}
          validCount={parsed.points.length}
          modelError={modelError}
          predictInvalid={predictInvalid}
          activePreset={activePreset}
          onPreset={loadPreset}
          onClear={() => {
            setText("");
            setPredictXText("");
          }}
        />
      </div>

      <div className="space-y-6">
        <RegressionResults
          model={model}
          predictX={predictX}
          predictedY={predictedY}
          decimals={decimals}
          onDecimalsChange={setDecimals}
        />
        <ScatterChart
          points={parsed.points}
          model={model}
          predict={predictX !== null && predictedY !== null ? { x: predictX, y: predictedY } : null}
        />

        {model && (
          <details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <summary className="cursor-pointer select-none text-base font-semibold text-slate-900">
              {t.detailsTitle}
              <span className="ml-2 text-sm font-normal text-slate-500">{t.detailsHint}</span>
            </summary>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] text-right text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="px-2 py-2 text-left font-medium">#</th>
                    <th className="px-2 py-2 font-medium">X</th>
                    <th className="px-2 py-2 font-medium">Y</th>
                    <th className="px-2 py-2 font-medium">{t.thPredicted}</th>
                    <th className="px-2 py-2 font-medium">{t.thResidual}</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {model.rows.map((row, i) => (
                    <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                      <td className="px-2 py-1.5 text-left text-slate-400">{row.line}</td>
                      <td className="px-2 py-1.5">{row.x}</td>
                      <td className="px-2 py-1.5">{row.y}</td>
                      <td className="px-2 py-1.5">{formatNumber(row.predicted, decimals)}</td>
                      <td
                        className={`px-2 py-1.5 ${
                          row.residual > 0 ? "text-emerald-700" : row.residual < 0 ? "text-rose-700" : ""
                        }`}
                      >
                        {formatNumber(row.residual, decimals)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">{t.tableNote}</p>
          </details>
        )}
      </div>
    </div>
  );
}
