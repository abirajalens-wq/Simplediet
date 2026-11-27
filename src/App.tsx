import { useEffect, useMemo, useRef, useState } from 'react';
import { FoodLibraryView } from './components/FoodLibraryView';
import { FoodLogList } from './components/FoodLogList';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { MacroDashboard } from './components/MacroDashboard';
import { MacroGuideView } from './components/MacroGuideView';
import { MealLogger } from './components/MealLogger';
import { StatsAndPlanPanel } from './components/StatsAndPlanPanel';
import type {
  AppView,
  DietId,
  DietState,
  FoodTemplate,
  GoalId,
  LoggedMeal,
  MealSlot,
} from './types/diet';
import {
  calculateTargets,
  computeTotals,
  loadDietState,
  saveDietState,
} from './utils/calculations';

export default function App() {
  const [state, setState] = useState<DietState>(() => loadDietState());
  const [activeView, setActiveView] = useState<AppView>('tracker');
  const foodInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveDietState(state);
  }, [state]);

  const targets = useMemo(() => calculateTargets(state), [state]);
  const totals = useMemo(() => computeTotals(state.log), [state.log]);

  const handleUpdateStats = (
    patch: Partial<Pick<DietState, 'gender' | 'age' | 'weight' | 'height' | 'activity'>>
  ) => {
    setState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectGoal = (goal: GoalId) => {
    setState((prev) => ({ ...prev, goal }));
  };

  const handleSelectDiet = (diet: DietId) => {
    setState((prev) => ({ ...prev, diet }));
  };

  const handleAddMeal = (meal: {
    name: string;
    cal: number;
    p: number;
    c: number;
    f: number;
    slot: MealSlot;
    saveToLibrary?: boolean;
  }) => {
    const newEntry: LoggedMeal = {
      id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: meal.name,
      cal: meal.cal,
      p: meal.p,
      c: meal.c,
      f: meal.f,
      servings: 1,
      slot: meal.slot,
      loggedAt: new Date().toISOString(),
    };

    setState((prev) => {
      let nextCustomFoods = prev.customFoods;
      if (meal.saveToLibrary) {
        const alreadyExists = prev.customFoods.some(
          (f) => f.name.toLowerCase() === meal.name.toLowerCase()
        );
        if (!alreadyExists) {
          const template: FoodTemplate = {
            id: `custom-${Date.now()}`,
            name: meal.name,
            cal: meal.cal,
            p: meal.p,
            c: meal.c,
            f: meal.f,
            dietId: 'custom',
            defaultSlot: meal.slot,
          };
          nextCustomFoods = [template, ...prev.customFoods];
        }
      }

      return {
        ...prev,
        log: [newEntry, ...prev.log],
        customFoods: nextCustomFoods,
      };
    });
  };

  const handleUpdateServings = (id: string, nextServings: number) => {
    setState((prev) => ({
      ...prev,
      log: prev.log.map((item) =>
        item.id === id ? { ...item, servings: nextServings } : item
      ),
    }));
  };

  const handleDeleteMeal = (id: string) => {
    setState((prev) => ({
      ...prev,
      log: prev.log.filter((item) => item.id !== id),
    }));
  };

  const handleClearDay = () => {
    setState((prev) => ({ ...prev, log: [] }));
  };

  const handleAddWater = (ml: number) => {
    setState((prev) => ({ ...prev, waterMl: Math.max(0, prev.waterMl + ml) }));
  };

  const handleResetWater = () => {
    setState((prev) => ({ ...prev, waterMl: 0 }));
  };

  const handleDeleteCustomFood = (id: string) => {
    setState((prev) => ({
      ...prev,
      customFoods: prev.customFoods.filter((f) => f.id !== id),
    }));
  };

  const focusCustomFoodForm = () => {
    if (activeView !== 'tracker') {
      setActiveView('tracker');
      window.setTimeout(() => {
        foodInputRef.current?.focus();
        foodInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      foodInputRef.current?.focus();
      foodInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeView={activeView}
        onNavigate={setActiveView}
        onQuickLogAction={focusCustomFoodForm}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeView === 'tracker' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <StatsAndPlanPanel
                state={state}
                targets={targets}
                onUpdateStats={handleUpdateStats}
                onSelectGoal={handleSelectGoal}
                onSelectDiet={handleSelectDiet}
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <MacroDashboard
                totals={totals}
                targets={targets}
                waterMl={state.waterMl}
                onAddWater={handleAddWater}
                onResetWater={handleResetWater}
              />

              <MealLogger
                dietId={state.diet}
                customFoods={state.customFoods}
                foodInputRef={foodInputRef}
                onAddMeal={handleAddMeal}
              />

              <FoodLogList
                log={state.log}
                onUpdateServings={handleUpdateServings}
                onDeleteMeal={handleDeleteMeal}
                onClearDay={handleClearDay}
                onFocusAddForm={focusCustomFoodForm}
              />
            </div>
          </div>
        )}

        {activeView === 'library' && (
          <FoodLibraryView
            currentDiet={state.diet}
            customFoods={state.customFoods}
            onLogFood={handleAddMeal}
            onDeleteCustomFood={handleDeleteCustomFood}
          />
        )}

        {activeView === 'history' && (
          <HistoryView state={state} todayTargets={targets} />
        )}

        {activeView === 'guide' && (
          <MacroGuideView state={state} targets={targets} />
        )}
      </main>
    </div>
  );
}
