export type Gender = 'male' | 'female';

export type GoalId =
  | 'cut'
  | 'bulk'
  | 'recomp'
  | 'maintain'
  | 'endurance'
  | 'aggressive_cut';

export type DietId =
  | 'balanced'
  | 'high_protein'
  | 'keto'
  | 'low_carb'
  | 'plant'
  | 'mediterranean';

export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';

export type AppView = 'tracker' | 'library' | 'history' | 'guide';

export interface GoalConfig {
  id: GoalId;
  label: string;
  subtitle: string;
  calOffset: number;
  tip: string;
}

export interface MacroRatios {
  p: number;
  c: number;
  f: number;
}

export interface FoodTemplate {
  id: string;
  name: string;
  cal: number;
  p: number;
  c: number;
  f: number;
  dietId?: DietId | 'custom';
  defaultSlot?: MealSlot;
}

export interface DietConfig {
  id: DietId;
  name: string;
  subtitle: string;
  ratios: MacroRatios;
  description: string;
  foods: FoodTemplate[];
}

export interface LoggedMeal {
  id: string;
  name: string;
  cal: number;
  p: number;
  c: number;
  f: number;
  servings: number;
  slot: MealSlot;
  loggedAt: string;
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  log: LoggedMeal[];
  waterMl: number;
  targetCalories: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

export interface DietState {
  gender: Gender;
  age: number;
  weight: number;
  height: number;
  activity: number;
  goal: GoalId;
  diet: DietId;
  log: LoggedMeal[];
  waterMl: number;
  customFoods: FoodTemplate[];
  history: Record<string, DayRecord>;
  activeDate: string;
}

export interface NutritionTargets {
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterL: number;
  waterTargetMl: number;
}

export interface MacroTotals {
  cal: number;
  p: number;
  c: number;
  f: number;
}
