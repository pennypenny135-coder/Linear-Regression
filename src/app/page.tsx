"use client";

import LinearRegressionApp from "@/components/LinearRegressionApp";
import { LanguageToggle, useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-600">{t.tagline}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.titleZh}
              <span className="ml-2 text-xl font-medium text-slate-400 sm:text-2xl">{t.titleEn}</span>
            </h1>
          </div>
          <LanguageToggle />
        </div>
        <p className="mt-3 max-w-3xl text-slate-600">{t.intro}</p>
      </header>

      <LinearRegressionApp />

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">{t.formulaTitle}</h2>

          <h3 className="mt-4 font-semibold text-slate-800">{t.olsTitle}</h3>
          <p className="mt-1 text-sm leading-7 text-slate-600">{t.olsBody}</p>
          <div className="mt-3 space-y-1 rounded-lg bg-slate-50 p-3 font-mono text-sm text-slate-800">
            <p>m = (n·Σxy − Σx·Σy) / (n·Σx² − (Σx)²)</p>
            <p>b = ȳ − m·x̄</p>
            <p>r = Sxy / √(Sxx · Syy)</p>
            <p>R² = r²</p>
          </div>

          <h3 className="mt-5 font-semibold text-slate-800">{t.r2Title}</h3>
          <p className="mt-1 text-sm leading-7 text-slate-600">{t.r2Body}</p>
          <ul className="mt-3 space-y-1 text-sm text-slate-600">
            {t.strengthLevels.map((line) => (
              <li key={line}>
                <span className="font-mono">{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">{t.strengthNote}</p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">{t.faqTitle}</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {t.faq.map((item) => (
              <details key={item.q} className="py-3">
                <summary className="cursor-pointer select-none font-medium text-slate-800">{item.q}</summary>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </article>
      </section>

      <footer className="mt-10 text-center text-xs text-slate-400">{t.footer}</footer>
    </main>
  );
}
