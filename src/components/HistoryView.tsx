import { Download } from 'lucide-react';
import type { DayRecord, DietState, NutritionTargets } from '../types/diet';
import { computeTotals, formatShortDate } from '../utils/calculations';

interface HistoryViewProps {
  state: DietState;
  todayTargets: NutritionTargets;
}

export function HistoryView({ state, todayTargets }: HistoryViewProps) {
  const todayTotals = computeTotals(state.log);

  const todayRow = {
    date: state.activeDate,
    isToday: true,
    entries: state.log.length,
    cal: todayTotals.cal,
    targetCalories: todayTargets.targetCalories,
    p: todayTotals.p,
    c: todayTotals.c,
    f: todayTotals.f,
    waterMl: state.waterMl,
  };

  const pastRows = Object.values(state.history)
    .sort((a: DayRecord, b: DayRecord) => b.date.localeCompare(a.date))
    .map((rec) => {
      const totals = computeTotals(rec.log);
      return {
        date: rec.date,
        isToday: false,
        entries: rec.log.length,
        cal: totals.cal,
        targetCalories: rec.targetCalories,
        p: totals.p,
        c: totals.c,
        f: totals.f,
        waterMl: rec.waterMl,
      };
    });

  const allRows = [todayRow, ...pastRows];

  const handleExportCsv = () => {
    const header = [
      'Date',
      'Meals Logged',
      'Calories (kcal)',
      'Target (kcal)',
      'Protein (g)',
      'Carbs (g)',
      'Fat (g)',
      'Water (L)',
    ];
    const lines = allRows.map((row) => [
      row.date,
      row.entries,
      row.cal,
      row.targetCalories,
      row.p,
      row.c,
      row.f,
      (row.waterMl / 1000).toFixed(2),
    ]);
    const csv = [header, ...lines].map((cols) => cols.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `simplediet-history-${state.activeDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-lg font-semibold text-slate-900">
            Daily Nutrition History
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Completed days archive automatically when a new calendar day starts.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download CSV</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
              <th className="py-2.5 pr-4">Date</th>
              <th className="py-2.5 px-3 text-right">Entries</th>
              <th className="py-2.5 px-3 text-right">Intake</th>
              <th className="py-2.5 px-3 text-right">Target</th>
              <th className="py-2.5 px-3 text-right">Protein</th>
              <th className="py-2.5 px-3 text-right">Carbs</th>
              <th className="py-2.5 px-3 text-right">Fat</th>
              <th className="py-2.5 px-3 text-right">Water</th>
              <th className="py-2.5 pl-3 text-right">Variance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {allRows.map((row) => {
              const diff = row.cal - row.targetCalories;
              const varianceLabel =
                row.cal === 0
                  ? 'No logs'
                  : diff > 0
                    ? `+${diff} kcal`
                    : `${diff} kcal`;

              return (
                <tr key={row.date} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 pr-4 font-medium text-slate-900 whitespace-nowrap">
                    {formatShortDate(row.date)}
                    {row.isToday && (
                      <span className="text-xs font-normal text-emerald-700 ml-2">
                        · Today
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-600">
                    {row.entries}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num font-semibold text-slate-900 whitespace-nowrap">
                    {row.cal.toLocaleString()} kcal
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-500 whitespace-nowrap">
                    {row.targetCalories.toLocaleString()} kcal
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-600">
                    {row.p}g
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-600">
                    {row.c}g
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-600">
                    {row.f}g
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num text-slate-600 whitespace-nowrap">
                    {(row.waterMl / 1000).toFixed(1)} L
                  </td>
                  <td
                    className={`py-3 pl-3 text-right font-mono-num text-xs font-medium whitespace-nowrap ${
                      row.cal === 0
                        ? 'text-slate-400'
                        : diff > 100
                          ? 'text-rose-700'
                          : 'text-emerald-700'
                    }`}
                  >
                    {varianceLabel}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
