"use client";

import type { ParseIssue } from "@/lib/regression";
import { useLanguage } from "./LanguageProvider";

export interface Preset {
  id: string;
  label: string;
  hint: string;
  data: string;
}

export const PRESETS: Preset[] = [
  {
    id: "simple",
    label: "基本線性趨勢",
    hint: "Simple",
    data: "1, 3.2\n2, 4.9\n3, 7.4\n4, 8.8\n5, 11.3\n6, 12.9\n7, 15.4\n8, 16.8",
  },
  {
    id: "perfect",
    label: "完美線性",
    hint: "Perfect Linear",
    data: "1, 3\n2, 5\n3, 7\n4, 9\n5, 11\n6, 13\n7, 15\n8, 17",
  },
  {
    id: "negative",
    label: "負相關趨勢",
    hint: "Negative Trend",
    data: "1, 19.5\n2, 17.8\n3, 16.1\n4, 12.9\n5, 11.2\n6, 8.7\n7, 7.1\n8, 4.4",
  },
];

interface Props {
  text: string;
  onTextChange: (value: string) => void;
  predictX: string;
  onPredictXChange: (value: string) => void;
  issues: ParseIssue[];
  validCount: number;
  /** 回歸層面嘅錯誤訊息（例如 X 全部相同） */
  modelError: string | null;
  predictInvalid: boolean;
  activePreset: string | null;
  onPreset: (preset: Preset) => void;
  onClear: () => void;
}

export default function DataInput({
  text,
  onTextChange,
  predictX,
  onPredictXChange,
  issues,
  validCount,
  modelError,
  predictInvalid,
  activePreset,
  onPreset,
  onClear,
}: Props) {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">{t.presetsTitle}</h2>
        <p className="mt-1 text-sm text-slate-500">{t.presetsHint}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onPreset(p)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                activePreset === p.id
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50"
              }`}
              title={p.hint}
            >
              {lang === "en" ? t.presetLabels[i] : p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-50"
          >
            {t.clear}
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-baseline justify-between">
          <label htmlFor="data-input" className="text-base font-semibold text-slate-900">
            {t.dataInputTitle}
          </label>
          <span className="text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-800">{t.validCount(validCount)}</span>
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-500">{t.inputHint}</p>
        <textarea
          id="data-input"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          spellCheck={false}
          rows={12}
          placeholder={"1, 3.2\n2, 4.9\n3, 7.4"}
          className="mt-3 w-full resize-y rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-sm leading-6 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
        />

        {issues.length > 0 && (
          <div
            role="alert"
            className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"
          >
            <p className="font-medium">{t.parseIssues(issues.length)}</p>
            <ul className="mt-1 space-y-0.5">
              {issues.slice(0, 6).map((i) => (
                <li key={i.line}>
                  <span className="font-semibold">{t.lineLabel(i.line)}</span>
                  <span className="mx-1 rounded bg-amber-100 px-1 font-mono text-xs">{i.content}</span>
                  — {i.message}
                </li>
              ))}
              {issues.length > 6 && <li>{t.moreIssues(issues.length - 6)}</li>}
            </ul>
          </div>
        )}

        {modelError && (
          <div
            role="alert"
            className="mt-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800"
          >
            {modelError}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label htmlFor="predict-x" className="text-base font-semibold text-slate-900">
          {t.predictTitle}
        </label>
        <p className="mt-1 text-sm text-slate-500">{t.predictHint}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="font-mono text-sm text-slate-600">{t.xEquals}</span>
          <input
            id="predict-x"
            type="text"
            inputMode="decimal"
            value={predictX}
            onChange={(e) => onPredictXChange(e.target.value)}
            placeholder={t.predictPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        {predictInvalid && <p className="mt-2 text-sm text-red-600">{t.invalidNumber}</p>}
      </section>
    </div>
  );
}
