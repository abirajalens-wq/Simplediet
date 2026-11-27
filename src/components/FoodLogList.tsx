import { useMemo, useState } from 'react';
import { Minus, Plus, Search, Trash2 } from 'lucide-react';
import type { LoggedMeal, MealSlot } from '../types/diet';

interface FoodLogListProps {
  log: LoggedMeal[];
  onUpdateServings: (id: string, nextServings: number) => void;
  onDeleteMeal: (id: string) => void;
  onClearDay: () => void;
  onFocusAddForm: () => void;
}

const SLOT_FILTERS: ('All' | MealSlot)[] = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
];

export function FoodLogList({
  log,
  onUpdateServings,
  onDeleteMeal,
  onClearDay,
  onFocusAddForm,
}: FoodLogListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [slotFilter, setSlotFilter] = useState<'All' | MealSlot>('All');
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredLog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return log.filter((item) => {
      if (slotFilter !== 'All' && item.slot !== slotFilter) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [log, searchQuery, slotFilter]);

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-2.5">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Today&apos;s Food Log
          </h2>
          <span className="text-xs text-slate-500 font-mono-num">
            {log.length} {log.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {log.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmReset ? (
              <>
                <span className="text-xs text-slate-600">Clear all entries?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearDay();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset Day
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      {log.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-2 border-b border-slate-100">
          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            role="tablist"
            aria-label="Filter by meal slot"
          >
            {SLOT_FILTERS.map((slot) => {
              const active = slotFilter === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlotFilter(slot)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-52">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter logged meals..."
              aria-label="Filter logged meals"
              className="w-full h-8 pl-8 pr-3 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-600 transition-colors"
            />
          </div>
        </div>
      )}

      {/* Empty State */}
      {log.length === 0 ? (
        <div className="py-10 text-center">
          <p className="text-sm text-slate-600 font-medium">
            No meals logged for today yet
          </p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Click a quick-add meal above or log a custom food item to track calories and macros against your daily target.
          </p>
          <button
            type="button"
            onClick={onFocusAddForm}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
          >
            Log First Entry
          </button>
        </div>
      ) : filteredLog.length === 0 ? (
        <div className="py-8 text-center text-sm text-slate-500">
          No logged meals match your current filter.
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {filteredLog.map((item) => {
            const mult = item.servings || 1;
            const totalCal = Math.round(item.cal * mult);
            const totalP = Math.round(item.p * mult);
            const totalC = Math.round(item.c * mult);
            const totalF = Math.round(item.f * mult);

            return (
              <li
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900 truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 font-mono-num mt-0.5">
                    <span>{item.slot}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{totalP}g P</span>
                    <span aria-hidden="true"> · </span>
                    <span>{totalC}g C</span>
                    <span aria-hidden="true"> · </span>
                    <span>{totalF}g F</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  {/* Serving Multiplier Stepper */}
                  <div className="inline-flex items-center border border-slate-200 rounded-md bg-white">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateServings(item.id, Math.max(0.5, mult - 0.5))
                      }
                      disabled={mult <= 0.5}
                      aria-label={`Decrease servings for ${item.name}`}
                      className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <span className="px-2 text-xs font-mono-num text-slate-700 min-w-[38px] text-center">
                      {mult}x
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateServings(item.id, mult + 0.5)}
                      aria-label={`Increase servings for ${item.name}`}
                      className="p-1.5 text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="text-sm font-semibold font-mono-num text-slate-900 min-w-[74px] text-right">
                    {totalCal.toLocaleString()} kcal
                  </span>

                  <button
                    type="button"
                    onClick={() => onDeleteMeal(item.id)}
                    aria-label={`Remove ${item.name}`}
                    title="Remove entry"
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
