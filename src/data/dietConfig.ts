import type { DietConfig, DietId, FoodTemplate, GoalConfig, GoalId } from '../types/diet';

export const ACTIVITY_LEVELS: { value: number; label: string; shortLabel: string }[] = [
  { value: 1.2, label: 'Sedentary (Desk job, little exercise)', shortLabel: 'Sedentary' },
  { value: 1.375, label: 'Light (1–3 workouts/week)', shortLabel: 'Light' },
  { value: 1.55, label: 'Moderate (3–5 workouts/week)', shortLabel: 'Moderate' },
  { value: 1.725, label: 'Active (6–7 workouts/week)', shortLabel: 'Active' },
  { value: 1.9, label: 'Athlete (2x/day training or physical job)', shortLabel: 'Athlete' },
];

export const GOALS: Record<GoalId, GoalConfig> = {
  cut: {
    id: 'cut',
    label: 'Cut Fat',
    subtitle: 'Preserve muscle (-450 kcal)',
    calOffset: -450,
    tip: 'Keep protein high to protect lean muscle while in a moderate calorie deficit. Aim for 0.4–0.6 kg weight loss per week.',
  },
  bulk: {
    id: 'bulk',
    label: 'Gain Muscle',
    subtitle: 'Lean surplus (+300 kcal)',
    calOffset: 300,
    tip: 'A controlled +300 kcal surplus fuels hypertrophy without excessive fat gain. Progressive overload in the gym is essential.',
  },
  recomp: {
    id: 'recomp',
    label: 'Body Recomp',
    subtitle: 'Tight maintenance + protein',
    calOffset: 0,
    tip: 'Eating at maintenance with high protein allows you to slowly lose fat and build muscle simultaneously.',
  },
  maintain: {
    id: 'maintain',
    label: 'Maintain',
    subtitle: 'Steady daily energy',
    calOffset: 0,
    tip: 'Steady calories keep energy, hormones, and performance stable across training and recovery days.',
  },
  endurance: {
    id: 'endurance',
    label: 'Athletic Fuel',
    subtitle: 'High output (+250 kcal)',
    calOffset: 250,
    tip: 'Extra energy focused on glycogen replenishment and recovery between intense sessions.',
  },
  aggressive_cut: {
    id: 'aggressive_cut',
    label: 'Fast Cut',
    subtitle: 'Short-term (-650 kcal)',
    calOffset: -650,
    tip: 'Steeper deficit for short-term fat loss. Prioritize high-volume veggies, sleep, and strength training to avoid muscle loss.',
  },
};

export const GOAL_ORDER: GoalId[] = [
  'cut',
  'bulk',
  'recomp',
  'maintain',
  'endurance',
  'aggressive_cut',
];

export const DIETS: Record<DietId, DietConfig> = {
  balanced: {
    id: 'balanced',
    name: 'Balanced',
    subtitle: 'Flexible 30P / 40C / 30F',
    ratios: { p: 0.3, c: 0.4, f: 0.3 },
    description: 'Sustainable everyday macro distribution supporting steady energy and flexible food choices.',
    foods: [
      { id: 'bal-1', name: 'Grilled Chicken & Rice', cal: 420, p: 38, c: 45, f: 8, dietId: 'balanced', defaultSlot: 'Lunch' },
      { id: 'bal-2', name: 'Greek Yogurt & Berries', cal: 210, p: 18, c: 22, f: 4, dietId: 'balanced', defaultSlot: 'Snack' },
      { id: 'bal-3', name: '2 Whole Eggs + Toast', cal: 310, p: 16, c: 26, f: 14, dietId: 'balanced', defaultSlot: 'Breakfast' },
      { id: 'bal-4', name: 'Salmon, Sweet Potato & Greens', cal: 510, p: 36, c: 42, f: 21, dietId: 'balanced', defaultSlot: 'Dinner' },
    ],
  },
  high_protein: {
    id: 'high_protein',
    name: 'High Protein',
    subtitle: '40P / 35C / 25F',
    ratios: { p: 0.4, c: 0.35, f: 0.25 },
    description: 'Prioritizes lean protein intake for high satiety during fat loss and optimal muscle protein synthesis.',
    foods: [
      { id: 'hp-1', name: 'Whey Protein Shake (Water)', cal: 130, p: 25, c: 3, f: 2, dietId: 'high_protein', defaultSlot: 'Snack' },
      { id: 'hp-2', name: '200g Chicken Breast & Broccoli', cal: 330, p: 52, c: 12, f: 7, dietId: 'high_protein', defaultSlot: 'Lunch' },
      { id: 'hp-3', name: 'Egg Whites (5) + 1 Whole Egg', cal: 160, p: 24, c: 2, f: 5, dietId: 'high_protein', defaultSlot: 'Breakfast' },
      { id: 'hp-4', name: 'Lean Beef Stir-Fry', cal: 460, p: 44, c: 36, f: 14, dietId: 'high_protein', defaultSlot: 'Dinner' },
    ],
  },
  keto: {
    id: 'keto',
    name: 'Ketogenic',
    subtitle: '25P / 5C / 70F',
    ratios: { p: 0.25, c: 0.05, f: 0.7 },
    description: 'Very low carbohydrate, fat-adapted macro split centered on fatty fish, eggs, meats, and non-starchy greens.',
    foods: [
      { id: 'keto-1', name: '3 Eggs + Half Avocado', cal: 370, p: 20, c: 5, f: 30, dietId: 'keto', defaultSlot: 'Breakfast' },
      { id: 'keto-2', name: 'Salmon & Buttered Asparagus', cal: 490, p: 34, c: 5, f: 37, dietId: 'keto', defaultSlot: 'Dinner' },
      { id: 'keto-3', name: 'Ribeye Steak + Side Salad', cal: 580, p: 40, c: 4, f: 44, dietId: 'keto', defaultSlot: 'Dinner' },
      { id: 'keto-4', name: 'Almonds (30g) & Cheese', cal: 280, p: 13, c: 4, f: 24, dietId: 'keto', defaultSlot: 'Snack' },
    ],
  },
  low_carb: {
    id: 'low_carb',
    name: 'Low Carb',
    subtitle: '35P / 20C / 45F',
    ratios: { p: 0.35, c: 0.2, f: 0.45 },
    description: 'Moderate carbohydrate restriction paired with higher protein and healthy fats for stable appetite control.',
    foods: [
      { id: 'lc-1', name: 'Tuna Salad + Olive Oil', cal: 340, p: 32, c: 4, f: 21, dietId: 'low_carb', defaultSlot: 'Lunch' },
      { id: 'lc-2', name: 'Turkey Lettuce Wraps', cal: 290, p: 30, c: 10, f: 13, dietId: 'low_carb', defaultSlot: 'Lunch' },
      { id: 'lc-3', name: 'Cottage Cheese & Walnuts', cal: 260, p: 20, c: 8, f: 16, dietId: 'low_carb', defaultSlot: 'Snack' },
      { id: 'lc-4', name: 'Baked Cod & Roasted Veg', cal: 350, p: 36, c: 18, f: 14, dietId: 'low_carb', defaultSlot: 'Dinner' },
    ],
  },
  plant: {
    id: 'plant',
    name: 'Plant-Based',
    subtitle: '25P / 50C / 25F',
    ratios: { p: 0.25, c: 0.5, f: 0.25 },
    description: 'Whole-food plant protein pairings with legumes, soy, oats, and fiber-rich grains.',
    foods: [
      { id: 'pl-1', name: 'Tofu & Quinoa Power Bowl', cal: 440, p: 24, c: 52, f: 15, dietId: 'plant', defaultSlot: 'Lunch' },
      { id: 'pl-2', name: 'Lentil Soup + Whole Grain Roll', cal: 380, p: 20, c: 60, f: 6, dietId: 'plant', defaultSlot: 'Dinner' },
      { id: 'pl-3', name: 'Plant Protein + Oat Smoothie', cal: 330, p: 26, c: 40, f: 7, dietId: 'plant', defaultSlot: 'Breakfast' },
      { id: 'pl-4', name: 'Chickpea & Spinach Curry', cal: 410, p: 16, c: 56, f: 13, dietId: 'plant', defaultSlot: 'Dinner' },
    ],
  },
  mediterranean: {
    id: 'mediterranean',
    name: 'Mediterranean',
    subtitle: '25P / 40C / 35F',
    ratios: { p: 0.25, c: 0.4, f: 0.35 },
    description: 'Heart-healthy balance emphasizing olive oil, seafood, whole grains, and fresh produce.',
    foods: [
      { id: 'med-1', name: 'Greek Salad w/ Feta & Olives', cal: 360, p: 14, c: 16, f: 26, dietId: 'mediterranean', defaultSlot: 'Lunch' },
      { id: 'med-2', name: 'Grilled Sea Bass & Couscous', cal: 460, p: 34, c: 44, f: 16, dietId: 'mediterranean', defaultSlot: 'Dinner' },
      { id: 'med-3', name: 'Hummus & Pita + Veggies', cal: 290, p: 10, c: 36, f: 12, dietId: 'mediterranean', defaultSlot: 'Snack' },
      { id: 'med-4', name: 'Olive Oil Chicken & Farro', cal: 480, p: 36, c: 40, f: 18, dietId: 'mediterranean', defaultSlot: 'Lunch' },
    ],
  },
};

export const DIET_ORDER: DietId[] = [
  'balanced',
  'high_protein',
  'keto',
  'low_carb',
  'plant',
  'mediterranean',
];

export const ALL_CURATED_FOODS: FoodTemplate[] = DIET_ORDER.flatMap((id) => DIETS[id].foods);
