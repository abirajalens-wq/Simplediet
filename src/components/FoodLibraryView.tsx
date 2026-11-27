import { useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { ALL_CURATED_FOODS, DIETS, DIET_ORDER } from '../data/dietConfig';
import type { DietId, FoodTemplate, MealSlot } from '../types/diet';
import { inferDefaultMealSlot } from '../utils/calculations';

interface FoodLibraryViewProps {
  currentDiet: DietId;
  customFoods: FoodTemplate[];
  onLogFood: (meal: {
    name: string;
    cal: number;
    p: number;
    c: number;
    f: number;
    slot: MealSlot;
  }) => void;
  onDeleteCustomFood: (id: string) => void;
}

type LibraryFilter = 'all' | 'custom' | DietId;

export function FoodLibraryView({
  currentDiet,
  customFoods,
  onLogFood,
  onDeleteCustomFood,
}: FoodLibraryViewProps) {
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const [search, setSearch] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const combinedFoods = useMemo(() => {
    const list: FoodTemplate[] = [...customFoods, ...ALL_CURATED_FOODS];
    const q = search.trim().toLowerCase();

    return list.filter((item) => {
      if (filter === 'custom' && item.dietId !== 'custom') return false;
      if (filter !== 'all' && filter !== 'custom' && item.dietId !== filter) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [customFoods, filter, search]);

  const handleQuickAdd = (food: FoodTemplate) => {
    onLogFood({
      name: food.name,
      cal: food.cal,
      p: food.p,
      c: food.c,
      f: food.f,
      slot: food.defaultSlot || inferDefaultMealSlot(),
    });
    setRecentlyAddedId(food.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === food.id ? null : prev));
    }, 1200);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-lg font-semibold text-slate-900">
            Food Library
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Browse curated meals across all six diet styles and your saved custom foods.
          </p>
        </div>

        <div className="relative sm:w-64">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search meals..."
            aria-label="Search food library"
            className="w-full h-9 pl-9 pr-3 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filter === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Meals
        </button>
        <button
          type="button"
          onClick={() => setFilter('custom')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filter === 'custom'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Saved Custom ({customFoods.length})
        </button>
        {DIET_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {DIETS[id].name}
            {id === currentDiet ? ' (Active)' : ''}
          </button>
        ))}
      </div>

      {/* Food Table */}
      {combinedFoods.length === 0 ? (
        <div className="py-12 text-center border border-dashed border-slate-200 rounded-lg">
          <p className="text-sm font-medium text-slate-700">No meals found</p>
          <p className="text-xs text-slate-500 mt-1">
            {filter === 'custom'
              ? 'Save a custom meal from the Daily Tracker to build your personal quick-add library.'
              : 'Try adjusting your search keyword or diet filter.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Meal</th>
                <th className="py-2.5 px-3">Style</th>
                <th className="py-2.5 px-3 text-right">Calories</th>
                <th className="py-2.5 px-3 text-right">Protein</th>
                <th className="py-2.5 px-3 text-right">Carbs</th>
                <th className="py-2.5 px-3 text-right">Fat</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {combinedFoods.map((food) => {
                const styleLabel =
                  food.dietId === 'custom'
                    ? 'Saved Custom'
                    : food.dietId
                      ? DIETS[food.dietId].name
                      : 'General';
                const justAdded = recentlyAddedId === food.id;

                return (
                  <tr
                    key={food.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      {food.name}
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">
                      {styleLabel}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num font-semibold text-slate-900 whitespace-nowrap">
                      {food.cal} kcal
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-600 whitespace-nowrap">
                      {food.p}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-600 whitespace-nowrap">
                      {food.c}g
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-600 whitespace-nowrap">
                      {food.f}g
                    </td>
                    <td className="py-3 pl-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(food)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            justAdded
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-600 hover:text-emerald-700'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{justAdded ? 'Added' : 'Add Today'}</span>
                        </button>
                        {food.dietId === 'custom' && (
                          <button
                            type="button"
                            onClick={() => onDeleteCustomFood(food.id)}
                            aria-label={`Delete ${food.name}`}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
