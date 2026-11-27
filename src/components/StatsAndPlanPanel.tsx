import { ACTIVITY_LEVELS, DIETS, DIET_ORDER, GOALS, GOAL_ORDER } from '../data/dietConfig';
import type { DietId, DietState, Gender, GoalId, NutritionTargets } from '../types/diet';

interface StatsAndPlanPanelProps {
  state: DietState;
  targets: NutritionTargets;
  onUpdateStats: (
    patch: Partial<Pick<DietState, 'gender' | 'age' | 'weight' | 'height' | 'activity'>>
  ) => void;
  onSelectGoal: (goal: GoalId) => void;
  onSelectDiet: (diet: DietId) => void;
}

export function StatsAndPlanPanel({
  state,
  targets,
  onUpdateStats,
  onSelectGoal,
  onSelectDiet,
}: StatsAndPlanPanelProps) {
  const activeGoal = GOALS[state.goal];
  const activeDiet = DIETS[state.diet];

  return (
    <aside className="space-y-5">
      {/* Section 1: Body Stats */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900">
            01. Body Profile
          </h2>
          <span className="text-xs text-slate-500 font-mono-num">
            BMR {targets.bmr.toLocaleString()} kcal
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="stat-gender"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Sex
            </label>
            <select
              id="stat-gender"
              value={state.gender}
              onChange={(e) => onUpdateStats({ gender: e.target.value as Gender })}
              className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="stat-age"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Age (yrs)
            </label>
            <input
              id="stat-age"
              type="number"
              min={15}
              max={100}
              value={state.age}
              onChange={(e) =>
                onUpdateStats({ age: Math.max(15, Math.min(100, Number(e.target.value) || 28)) })
              }
              className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="stat-weight"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Weight (kg)
            </label>
            <input
              id="stat-weight"
              type="number"
              min={35}
              max={250}
              step={0.5}
              value={state.weight}
              onChange={(e) =>
                onUpdateStats({
                  weight: Math.max(35, Math.min(250, Number(e.target.value) || 75)),
                })
              }
              className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="stat-height"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Height (cm)
            </label>
            <input
              id="stat-height"
              type="number"
              min={120}
              max={230}
              value={state.height}
              onChange={(e) =>
                onUpdateStats({
                  height: Math.max(120, Math.min(230, Number(e.target.value) || 175)),
                })
              }
              className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
            />
          </div>

          <div className="col-span-2">
            <label
              htmlFor="stat-activity"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Activity Level
            </label>
            <select
              id="stat-activity"
              value={state.activity}
              onChange={(e) => onUpdateStats({ activity: Number(e.target.value) })}
              className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
            >
              {ACTIVITY_LEVELS.map((lvl) => (
                <option key={lvl.value} value={lvl.value}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Goal Focus + Diet Style + Strategy Note */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 mb-3">
            02. Goal Focus
          </h2>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Goal Focus">
            {GOAL_ORDER.map((goalId) => {
              const goal = GOALS[goalId];
              const isSelected = state.goal === goalId;
              return (
                <button
                  key={goalId}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectGoal(goalId)}
                  className={`text-left p-2.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-900">
                    {goal.label}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5 leading-snug">
                    {goal.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h2 className="font-display text-base font-semibold text-slate-900 mb-3">
            03. Diet Style
          </h2>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Diet Style">
            {DIET_ORDER.map((dietId) => {
              const diet = DIETS[dietId];
              const isSelected = state.diet === dietId;
              return (
                <button
                  key={dietId}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectDiet(dietId)}
                  className={`text-left p-2.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-900">
                    {diet.name}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5 leading-snug font-mono-num">
                    {diet.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div className="text-sm font-semibold text-slate-900">
              Active Plan: {activeGoal.label} + {activeDiet.name}
            </div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {activeGoal.tip}
            </p>
            <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono-num">
              <span>{Math.round(activeDiet.ratios.p * 100)}% Protein</span>
              <span aria-hidden="true">·</span>
              <span>{Math.round(activeDiet.ratios.c * 100)}% Carbs</span>
              <span aria-hidden="true">·</span>
              <span>{Math.round(activeDiet.ratios.f * 100)}% Fat</span>
            </div>
          </div>
        </div>
      </section>
    </aside>
  );
}
