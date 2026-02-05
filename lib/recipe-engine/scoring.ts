import { Preferences, Recipe } from './types';

export type ScoredRecipe = {
  recipe: Recipe;
  score: number;
  why: string[];
  missing: string[];
};

export const scoreRecipe = (recipe: Recipe, pantry: string[], pref: Preferences): ScoredRecipe | null => {
  for (const d of pref.dietary) if (!recipe.dietary.includes(d)) return null;
  for (const a of pref.allergens) if (recipe.allergens.includes(a)) return null;
  for (const eq of recipe.equipment) if (!pref.equipment.includes(eq)) return null;

  const available = new Set(pantry);
  let matched = 0;
  const missing: string[] = [];
  for (const ing of recipe.ingredients) {
    if (available.has(ing.name)) matched += 1;
    else missing.push(ing.name);
  }

  let score = matched * 15 - missing.length * 8;
  const why = [`${matched} ingredients matched`];

  if (pref.cuisine.includes(recipe.cuisine)) {
    score += 10;
    why.push('Cuisine preference matched');
  }
  score += Math.max(0, 6 - Math.abs(pref.spice - recipe.spice) * 2);
  if (recipe.timeMinutes <= pref.maxTime) {
    score += 8;
    why.push('Within time target');
  } else {
    score -= 4;
  }

  if (pref.budget <= 2 && missing.length > 1) {
    score -= 3;
    why.push('Lower cost leaning reduced missing-item heavy options');
  }

  return { recipe, score, why, missing };
};
