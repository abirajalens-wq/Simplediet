import { ACTIVITY_LEVELS, DIETS, DIET_ORDER, GOALS } from '../data/dietConfig';
import type { DietState, NutritionTargets } from '../types/diet';

interface MacroGuideViewProps {
  state: DietState;
  targets: NutritionTargets;
}

export function MacroGuideView({ state, targets }: MacroGuideViewProps) {
  const goal = GOALS[state.goal];
  const activity =
    ACTIVITY_LEVELS.find((a) => a.value === state.activity) || ACTIVITY_LEVELS[2];

  return (
    <div className="space-y-6">
      {/* Live Formula Breakdown */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h1 className="font-display text-lg font-semibold text-slate-900">
          How Your Targets Are Calculated
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
          SimpleDiet uses the Mifflin-St Jeor equation to estimate Basal Metabolic Rate (BMR), multiplies by your activity factor for maintenance TDEE, and applies your selected goal offset.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500">
              1. Basal Metabolic Rate
            </div>
            <div className="font-mono-num text-xl font-semibold text-slate-900 mt-1">
              {targets.bmr.toLocaleString()} kcal
            </div>
            <div className="text-xs text-slate-500 mt-1 font-mono-num">
              {state.weight} kg · {state.height} cm · {state.age}y
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500">
              2. Maintenance (TDEE)
            </div>
            <div className="font-mono-num text-xl font-semibold text-slate-900 mt-1">
              {targets.tdee.toLocaleString()} kcal
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {activity.shortLabel} ({state.activity}× BMR)
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500">
              3. Goal Adjustment
            </div>
            <div className="font-mono-num text-xl font-semibold text-slate-900 mt-1">
              {goal.calOffset >= 0 ? `+${goal.calOffset}` : goal.calOffset} kcal
            </div>
            <div className="text-xs text-slate-500 mt-1">{goal.label}</div>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-4">
            <div className="text-xs font-medium text-emerald-800">
              4. Daily Calorie Target
            </div>
            <div className="font-mono-num text-xl font-semibold text-emerald-950 mt-1">
              {targets.targetCalories.toLocaleString()} kcal
            </div>
            <div className="text-xs text-emerald-700 mt-1 font-mono-num">
              Water: ~{targets.waterL} L / day
            </div>
          </div>
        </div>
      </section>

      {/* Diet Style Comparison at User's Current Target */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Diet Split Comparison at {targets.targetCalories.toLocaleString()} kcal
          </h2>
          <span className="text-xs text-slate-500">
            Protein 4 kcal/g · Carbs 4 kcal/g · Fat 9 kcal/g
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Diet Style</th>
                <th className="py-2.5 px-3">Macro Split</th>
                <th className="py-2.5 px-3 text-right">Protein</th>
                <th className="py-2.5 px-3 text-right">Carbs</th>
                <th className="py-2.5 px-3 text-right">Fat</th>
                <th className="py-2.5 pl-4">Best Suited For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {DIET_ORDER.map((id) => {
                const d = DIETS[id];
                const isActive = state.diet === id;
                const pG = Math.round((targets.targetCalories * d.ratios.p) / 4);
                const cG = Math.round((targets.targetCalories * d.ratios.c) / 4);
                const fG = Math.round((targets.targetCalories * d.ratios.f) / 9);

                return (
                  <tr
                    key={id}
                    className={isActive ? 'bg-emerald-50/50' : 'hover:bg-slate-50/70'}
                  >
                    <td className="py-3 pr-4 font-semibold text-slate-900 whitespace-nowrap">
                      {d.name}
                      {isActive && (
                        <span className="text-xs font-normal text-emerald-700 ml-2">
                          · Active
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono-num text-xs text-slate-600 whitespace-nowrap">
                      {Math.round(d.ratios.p * 100)}P / {Math.round(d.ratios.c * 100)}C /{' '}
                      {Math.round(d.ratios.f * 100)}F
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num font-medium text-blue-700 whitespace-nowrap">
                      {pG}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num font-medium text-amber-700 whitespace-nowrap">
                      {cG}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num font-medium text-rose-700 whitespace-nowrap">
                      {fG}g
                    </td>
                    <td className="py-3 pl-4 text-xs text-slate-600 max-w-md">
                      {d.description}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
