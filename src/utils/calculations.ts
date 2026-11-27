import { DIETS, GOALS } from '../data/dietConfig';
import type {
  DietState,
  LoggedMeal,
  MacroTotals,
  MealSlot,
  NutritionTargets,
} from '../types/diet';

const STORAGE_KEY = 'simplediet_v2';
const LEGACY_STORAGE_KEY = 'simplediet_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState(): DietState {
  return {
    gender: 'male',
    age: 28,
    weight: 75,
    height: 175,
    activity: 1.55,
    goal: 'cut',
    diet: 'balanced',
    log: [],
    waterMl: 0,
    customFoods: [],
    history: {},
    activeDate: getTodayKey(),
  };
}

export function calculateTargets(state: Pick<DietState, 'gender' | 'age' | 'weight' | 'height' | 'activity' | 'goal' | 'diet'>): NutritionTargets {
  const safeWeight = Math.max(35, Math.min(250, Number(state.weight) || 75));
  const safeHeight = Math.max(120, Math.min(230, Number(state.height) || 175));
  const safeAge = Math.max(15, Math.min(100, Number(state.age) || 28));
  const safeActivity = Number(state.activity) || 1.55;

  // Mifflin-St Jeor Equation
  const s = state.gender === 'male' ? 5 : -161;
  const bmr = Math.round(10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + s);
  const tdee = Math.round(bmr * safeActivity);
  const goalInfo = GOALS[state.goal] || GOALS.cut;
  const targetCalories = Math.max(1200, tdee + goalInfo.calOffset);

  const dietInfo = DIETS[state.diet] || DIETS.balanced;
  const proteinG = Math.round((targetCalories * dietInfo.ratios.p) / 4);
  const carbsG = Math.round((targetCalories * dietInfo.ratios.c) / 4);
  const fatG = Math.round((targetCalories * dietInfo.ratios.f) / 9);
  const waterL = Number((safeWeight * 0.035).toFixed(1));
  const waterTargetMl = Math.round(waterL * 1000);

  return {
    bmr,
    tdee,
    targetCalories,
    proteinG,
    carbsG,
    fatG,
    waterL,
    waterTargetMl,
  };
}

export function computeTotals(log: LoggedMeal[]): MacroTotals {
  return log.reduce(
    (acc, item) => {
      const mult = item.servings || 1;
      return {
        cal: acc.cal + Math.round(item.cal * mult),
        p: acc.p + Math.round(item.p * mult),
        c: acc.c + Math.round(item.c * mult),
        f: acc.f + Math.round(item.f * mult),
      };
    },
    { cal: 0, p: 0, c: 0, f: 0 }
  );
}

export function inferDefaultMealSlot(): MealSlot {
  const hour = new Date().getHours();
  if (hour < 11) return 'Breakfast';
  if (hour < 15) return 'Lunch';
  if (hour < 20) return 'Dinner';
  return 'Snack';
}

export function loadDietState(): DietState {
  const today = getTodayKey();
  const base = createDefaultState();

  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<DietState>;
      const merged: DietState = {
        ...base,
        ...parsed,
        log: Array.isArray(parsed.log) ? parsed.log : [],
        customFoods: Array.isArray(parsed.customFoods) ? parsed.customFoods : [],
        history: parsed.history && typeof parsed.history === 'object' ? parsed.history : {},
      };

      // Roll previous day's active log into history when calendar day advances
      if (merged.activeDate && merged.activeDate !== today) {
        if (merged.log.length > 0 || merged.waterMl > 0) {
          const prevTargets = calculateTargets(merged);
          merged.history[merged.activeDate] = {
            date: merged.activeDate,
            log: merged.log,
            waterMl: merged.waterMl,
            targetCalories: prevTargets.targetCalories,
            proteinTarget: prevTargets.proteinG,
            carbsTarget: prevTargets.carbsG,
            fatTarget: prevTargets.fatG,
          };
        }
        merged.log = [];
        merged.waterMl = 0;
        merged.activeDate = today;
      }

      return merged;
    }

    // Migrate legacy simplediet_v1 if present
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const legacy = JSON.parse(rawV1) as {
        gender?: DietState['gender'];
        age?: number;
        weight?: number;
        height?: number;
        activity?: number;
        goal?: DietState['goal'];
        diet?: DietState['diet'];
        log?: Array<{ name: string; cal: number; p: number; c: number; f: number }>;
      };

      const migratedLog: LoggedMeal[] = Array.isArray(legacy.log)
        ? legacy.log.map((item, idx) => ({
            id: `migrated-${idx}-${Date.now()}`,
            name: item.name,
            cal: Number(item.cal) || 0,
            p: Number(item.p) || 0,
            c: Number(item.c) || 0,
            f: Number(item.f) || 0,
            servings: 1,
            slot: 'Lunch',
            loggedAt: new Date().toISOString(),
          }))
        : [];

      return {
        ...base,
        gender: legacy.gender === 'female' ? 'female' : 'male',
        age: Number(legacy.age) || base.age,
        weight: Number(legacy.weight) || base.weight,
        height: Number(legacy.height) || base.height,
        activity: Number(legacy.activity) || base.activity,
        goal: legacy.goal && GOALS[legacy.goal] ? legacy.goal : base.goal,
        diet: legacy.diet && DIETS[legacy.diet] ? legacy.diet : base.diet,
        log: migratedLog,
        activeDate: today,
      };
    }
  } catch {
    return base;
  }

  return base;
}

export function saveDietState(state: DietState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatShortDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
