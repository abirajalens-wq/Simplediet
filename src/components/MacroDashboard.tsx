import { AlertTriangle, CheckCircle2, Droplets, RotateCcw } from 'lucide-react';
import type { MacroTotals, NutritionTargets } from '../types/diet';

interface MacroDashboardProps {
  totals: MacroTotals;
  targets: NutritionTargets;
  waterMl: number;
  onAddWater: (ml: number) => void;
  onResetWater: () => void;
}

export function MacroDashboard({
  totals,
  targets,
  waterMl,
  onAddWater,
  onResetWater,
}: MacroDashboardProps) {
  const remainingCal = targets.targetCalories - totals.cal;
  const isOver = remainingCal < 0;
  const calRatio = Math.min(1, totals.cal / Math.max(1, targets.targetCalories));
  const calPct = Math.round((totals.cal / Math.max(1, targets.targetCalories)) * 100);

  const waterRatio = Math.min(1, waterMl / Math.max(1, targets.waterTargetMl));
  const waterLiters = (waterMl / 1000).toFixed(2).replace(/\.00$/, '.0');

  const macros = [
    {
      key: 'protein',
      label: 'Protein',
      consumed: totals.p,
      target: targets.proteinG,
      barColor: 'bg-blue-600',
      kcalPerGram: 4,
    },
    {
      key: 'carbs',
      label: 'Carbs',
      consumed: totals.c,
      target: targets.carbsG,
      barColor: 'bg-amber-500',
      kcalPerGram: 4,
    },
    {
      key: 'fat',
      label: 'Fats',
      consumed: totals.f,
      target: targets.fatG,
      barColor: 'bg-rose-600',
      kcalPerGram: 9,
    },
  ];

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h1 className="font-display text-lg font-semibold text-slate-900">
          Daily Targets &amp; Progress
        </h1>
        <div
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${
            isOver ? 'text-rose-700' : 'text-emerald-700'
          }`}
        >
          {isOver ? (
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span className="font-mono-num">
            {isOver
              ? `${Math.abs(remainingCal).toLocaleString()} kcal over target`
              : `${remainingCal.toLocaleString()} kcal remaining`}
          </span>
        </div>
      </div>

      {/* Calorie Hero */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
        <div className="flex items-baseline gap-2">
          <span className="font-mono-num text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            {totals.cal.toLocaleString()}
          </span>
          <span className="text-sm text-slate-500 font-mono-num">
            / {targets.targetCalories.toLocaleString()} kcal ({calPct}%)
          </span>
        </div>
        <div className="text-xs sm:text-sm text-slate-500 font-mono-num">
          Maintenance TDEE: {targets.tdee.toLocaleString()} kcal
        </div>
      </div>

      {/* Compositor-only calorie progress bar */}
      <div
        className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6"
        role="progressbar"
        aria-valuenow={totals.cal}
        aria-valuemin={0}
        aria-valuemax={targets.targetCalories}
        aria-label="Daily calorie progress"
      >
        <div
          className={`h-full w-full origin-left transition-transform duration-200 ease-out ${
            isOver ? 'bg-rose-600' : 'bg-emerald-600'
          }`}
          style={{ transform: `scaleX(${calRatio})` }}
        />
      </div>

      {/* Macro Breakdown Grid (hairline flat cells, no card shadows) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {macros.map((m) => {
          const pct = m.target > 0 ? Math.round((m.consumed / m.target) * 100) : 0;
          const ratio = Math.min(1, m.target > 0 ? m.consumed / m.target : 0);
          const diff = m.target - m.consumed;
          return (
            <div
              key={m.key}
              className="bg-slate-50/80 border border-slate-200/80 rounded-lg p-3.5"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                <span>{m.label}</span>
                <span className="font-mono-num text-slate-500">{pct}%</span>
              </div>
              <div
                className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2.5"
                role="progressbar"
                aria-valuenow={m.consumed}
                aria-valuemin={0}
                aria-valuemax={m.target}
                aria-label={`${m.label} progress`}
              >
                <div
                  className={`h-full w-full origin-left transition-transform duration-200 ease-out ${m.barColor}`}
                  style={{ transform: `scaleX(${ratio})` }}
                />
              </div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-mono-num text-slate-900 font-semibold">
                  {m.consumed}g{' '}
                  <span className="text-slate-500 font-normal">/ {m.target}g</span>
                </span>
                <span className="font-mono-num text-slate-500">
                  {diff >= 0 ? `${diff}g left` : `+${Math.abs(diff)}g`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hydration Tracker Row */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-[210px] flex-1">
          <Droplets className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
          <div className="flex-1 max-w-xs">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-slate-700">Hydration</span>
              <span className="font-mono-num text-slate-600">
                {waterLiters} / {targets.waterL} L
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full w-full bg-sky-500 origin-left transition-transform duration-200 ease-out"
                style={{ transform: `scaleX(${waterRatio})` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAddWater(250)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-sky-500 hover:text-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            +250 ml
          </button>
          <button
            type="button"
            onClick={() => onAddWater(500)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-sky-500 hover:text-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            +500 ml
          </button>
          {waterMl > 0 && (
            <button
              type="button"
              onClick={onResetWater}
              title="Reset water intake"
              aria-label="Reset water intake"
              className="p-1.5 text-slate-400 hover:text-slate-700 border border-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
