"use client";

import { useState } from "react";
import {
  formatEquation,
  formatNumber,
  type RegressionModel,
} from "@/lib/regression";
import { useLanguage } from "./LanguageProvider";

interface Props {
  model: RegressionModel | null;
  predictX: number | null;
  predictedY: number | null;
  decimals: number;
  onDecimalsChange: (d: number) => void;
}

const DECIMAL_OPTIONS = [2, 4, 6];

function strengthColor(direction: "positive" | "negative" | "none") {
  if (direction === "positive") return "bg-emerald-100 text-emerald-800";
  if (direction === "negative") return "bg-rose-100 text-rose-800";
  return "bg-slate-200 text-slate-700";
}

export default function RegressionResults({
  model,
  predictX,
  predictedY,
  decimals,
  onDecimalsChange,
}: Props) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-base font-semibold text-slate-900">{t.resultsTitle}</h2>
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <span>{t.decimals}</span>
        <div className="inline-flex overflow-hidden rounded-lg border border-slate-300">
          {DECIMAL_OPTIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onDecimalsChange(d)}
              aria-pressed={decimals === d}
              className={`px-3 py-1 font-mono text-sm transition ${
                decimals === d ? "bg-slate-900 text-white" : "bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (!model) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
        {header}
        <p className="mt-4 text-sm text-slate-500">{t.noModel}</p>
      </section>
    );
  }

  const equation = formatEquation(model.slope, model.intercept, decimals);

  async function copyEquation() {
    try {
      await navigator.clipboard.writeText(equation);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 剪貼簿不可用時略過
    }
  }

  const f = (v: number) => formatNumber(v, decimals);

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {header}

      <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white">
        <p className="text-xs font-medium uppercase tracking-wider text-blue-100">{t.equationTitle}</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="break-all font-mono text-xl font-bold sm:text-2xl" data-testid="equation">
            {equation}
          </p>
          <button
            type="button"
            onClick={copyEquation}
            className="rounded-lg bg-white/15 px-3 py-1.5 text-sm font-medium text-white ring-1 ring-white/30 transition hover:bg-white/25"
          >
            {copied ? t.copied : t.copy}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <StatCard label={t.slope} value={f(model.slope)} />
        <StatCard label={t.intercept} value={f(model.intercept)} />
        <StatCard label={t.r2Label} value={f(model.r2)} />
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs text-slate-500">{t.pearsonR}</p>
          <p className="mt-1 font-mono text-lg font-semibold text-slate-900">{f(model.r)}</p>
          <span
            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${strengthColor(
              model.strength.direction,
            )}`}
          >
            {model.strength.description}
          </span>
        </div>
        <StatCard label={t.sampleN} value={String(model.n)} />
        <StatCard label={t.means} value={`${f(model.meanX)} / ${f(model.meanY)}`} small />
      </div>

      {model.constantY && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{t.constantY}</p>
      )}

      {predictX !== null && predictedY !== null && (
        <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">{t.predictionTitle}</p>
          <p className="mt-1 font-mono text-lg text-emerald-900 sm:text-2xl">
            x = {formatNumber(predictX, decimals)} → ŷ ={" "}
            <span className="font-bold" data-testid="predicted">
              {f(predictedY)}
            </span>
          </p>
        </div>
      )}
    </section>
  );
}

function StatCard({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p
        className={`mt-1 break-all font-mono font-semibold text-slate-900 ${
          small ? "text-sm leading-7" : "text-lg"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
