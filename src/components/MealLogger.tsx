import { useState, type FormEvent, type RefObject } from 'react';
import { Plus } from 'lucide-react';
import { DIETS } from '../data/dietConfig';
import type { DietId, FoodTemplate, MealSlot } from '../types/diet';
import { inferDefaultMealSlot } from '../utils/calculations';

interface MealLoggerProps {
  dietId: DietId;
  customFoods: FoodTemplate[];
  foodInputRef: RefObject<HTMLInputElement | null>;
  onAddMeal: (meal: {
    name: string;
    cal: number;
    p: number;
    c: number;
    f: number;
    slot: MealSlot;
    saveToLibrary?: boolean;
  }) => void;
}

const MEAL_SLOTS: MealSlot[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export function MealLogger({
  dietId,
  customFoods,
  foodInputRef,
  onAddMeal,
}: MealLoggerProps) {
  const activeDiet = DIETS[dietId];
  const [name, setName] = useState('');
  const [slot, setSlot] = useState<MealSlot>(() => inferDefaultMealSlot());
  const [cal, setCal] = useState('');
  const [p, setP] = useState('0');
  const [c, setC] = useState('0');
  const [f, setF] = useState('0');
  const [saveToLibrary, setSaveToLibrary] = useState(false);

  const macroEstimatedCal =
    (Number(p) || 0) * 4 + (Number(c) || 0) * 4 + (Number(f) || 0) * 9;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    const parsedCal = cal === '' ? macroEstimatedCal : Math.max(0, Number(cal) || 0);

    onAddMeal({
      name: trimmed,
      cal: parsedCal,
      p: Math.max(0, Number(p) || 0),
      c: Math.max(0, Number(c) || 0),
      f: Math.max(0, Number(f) || 0),
      slot,
      saveToLibrary,
    });

    setName('');
    setCal('');
    setP('0');
    setC('0');
    setF('0');
    setSaveToLibrary(false);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
      {/* Quick-Add Suggested Foods */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Quick-Add Suggested Foods
          </h2>
          <span className="text-xs text-slate-500">
            Tailored to {activeDiet.name}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeDiet.foods.map((food) => (
            <button
              key={food.id}
              type="button"
              onClick={() =>
                onAddMeal({
                  name: food.name,
                  cal: food.cal,
                  p: food.p,
                  c: food.c,
                  f: food.f,
                  slot: food.defaultSlot || inferDefaultMealSlot(),
                })
              }
              className="group flex items-center justify-between gap-3 p-3 text-left bg-slate-50/70 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">
                  {food.name}
                </div>
                <div className="text-xs text-slate-500 font-mono-num mt-0.5">
                  {food.p}g P · {food.c}g C · {food.f}g F
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold font-mono-num text-slate-700">
                  {food.cal} kcal
                </span>
                <span className="w-6 h-6 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-500 group-hover:border-emerald-500 group-hover:text-emerald-700 transition-colors">
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {customFoods.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <div className="text-xs font-medium text-slate-500 mb-2">
              Your Saved Meals
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {customFoods.slice(0, 4).map((food) => (
                <button
                  key={food.id}
                  type="button"
                  onClick={() =>
                    onAddMeal({
                      name: food.name,
                      cal: food.cal,
                      p: food.p,
                      c: food.c,
                      f: food.f,
                      slot: food.defaultSlot || inferDefaultMealSlot(),
                    })
                  }
                  className="flex items-center justify-between gap-2 px-3 py-2 text-left bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-500 rounded-lg transition-colors cursor-pointer"
                >
                  <span className="text-xs font-medium text-slate-800 truncate">
                    {food.name}
                  </span>
                  <span className="text-xs font-mono-num text-slate-500 shrink-0">
                    +{food.cal} kcal
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Log Custom Food Form */}
      <div className="pt-5 border-t border-slate-100">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Log Custom Food
          </h2>
          {macroEstimatedCal > 0 && (
            <button
              type="button"
              onClick={() => setCal(String(macroEstimatedCal))}
              className="text-xs font-medium text-emerald-700 hover:text-emerald-800 underline underline-offset-2 cursor-pointer"
            >
              Use macro estimate ({macroEstimatedCal} kcal)
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-8">
              <label
                htmlFor="custom-food-name"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Food / Meal
              </label>
              <input
                ref={foodInputRef}
                id="custom-food-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Chicken & Jasmine Rice"
                required
                className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="custom-food-slot"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Meal Slot
              </label>
              <select
                id="custom-food-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value as MealSlot)}
                className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              >
                {MEAL_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
            <div>
              <label
                htmlFor="custom-food-cal"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Calories
              </label>
              <input
                id="custom-food-cal"
                type="number"
                min={0}
                value={cal}
                onChange={(e) => setCal(e.target.value)}
                placeholder={macroEstimatedCal > 0 ? String(macroEstimatedCal) : 'kcal'}
                required={macroEstimatedCal === 0}
                className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="custom-food-p"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Protein (g)
              </label>
              <input
                id="custom-food-p"
                type="number"
                min={0}
                value={p}
                onChange={(e) => setP(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="custom-food-c"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Carbs (g)
              </label>
              <input
                id="custom-food-c"
                type="number"
                min={0}
                value={c}
                onChange={(e) => setC(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="custom-food-f"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Fat (g)
              </label>
              <input
                id="custom-food-f"
                type="number"
                min={0}
                value={f}
                onChange={(e) => setF(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono-num text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition-colors"
              />
            </div>

            <div className="col-span-2 sm:col-span-1">
              <button
                type="submit"
                className="w-full h-10 px-4 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={saveToLibrary}
              onChange={(e) => setSaveToLibrary(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
            />
            <span>Save meal to Food Library for future quick-add</span>
          </label>
        </form>
      </div>
    </section>
  );
}
