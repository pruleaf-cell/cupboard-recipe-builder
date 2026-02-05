import recipes from '@/data/recipes.json';
import ingredients from '@/data/ingredients.json';
import methods from '@/data/methods.json';
import { formatOvenTemp, formatQuantity, scaleQuantity } from './formatters';
import { normalisePantry } from './normaliser';
import { scoreRecipe } from './scoring';
import { Preferences, Recipe } from './types';

const getSubstitute = (name: string) => ingredients.find((x) => x.id === name)?.substitutes?.[0] ?? null;

export const buildSuggestions = (pantryInput: string[], pref: Preferences) => {
  const pantry = normalisePantry(pantryInput);
  const scored = (recipes as Recipe[])
    .map((recipe) => scoreRecipe(recipe, pantry, pref))
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score)
    .slice(0, 6) as NonNullable<ReturnType<typeof scoreRecipe>>[];

  return scored.map((entry) => {
    const method = methods.find((m) => m.id === entry.recipe.methodTemplate);
    return {
      ...entry,
      why: entry.why,
      substitutions: entry.missing.map((m) => ({ ingredient: m, substitute: getSubstitute(m) })),
      ingredients: entry.recipe.ingredients.map((ing) => {
        const scaled = scaleQuantity(ing.quantity.value, 2, pref.servings, ing.quantity.unit);
        return `${formatQuantity(scaled, ing.quantity.unit)} ${ing.name}`;
      }),
      steps: [...(method?.steps ?? []), ...entry.recipe.steps],
      ovenText: formatOvenTemp(entry.recipe.oven.c, entry.recipe.oven.fan, entry.recipe.oven.gas),
      makeItWorkAnyway: entry.missing.length
        ? `Try replacing ${entry.missing.join(', ')} with pantry-friendly alternatives and keep the same timing.`
        : 'You have everything required.'
    };
  });
};
