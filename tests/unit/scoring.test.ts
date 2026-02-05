import { describe, expect, it } from 'vitest';
import recipes from '@/data/recipes.json';
import { scoreRecipe } from '@/lib/recipe-engine/scoring';

const basePrefs = {
  dietary: [],
  allergens: [],
  cuisine: [],
  spice: 3,
  maxTime: 40,
  budget: 3,
  equipment: ['hob', 'pan', 'oven', 'tray'],
  servings: 2
};

describe('scoring', () => {
  it('excludes dietary conflicts and allergens', () => {
    const frittata = recipes.find((r) => r.id === 'spring-onion-frittata')!;
    expect(scoreRecipe(frittata as any, ['egg'], { ...basePrefs, dietary: ['vegan'] } as any)).toBeNull();
    expect(scoreRecipe(frittata as any, ['egg'], { ...basePrefs, allergens: ['egg'] } as any)).toBeNull();
  });

  it('gates by equipment and boosts cuisine', () => {
    const tray = recipes.find((r) => r.id === 'mushroom-traybake')!;
    expect(scoreRecipe(tray as any, ['mushroom'], { ...basePrefs, equipment: ['hob'] } as any)).toBeNull();
    const scored = scoreRecipe(tray as any, ['mushroom', 'aubergine'], { ...basePrefs, cuisine: ['mediterranean'] } as any);
    expect(scored && scored.score).toBeGreaterThan(0);
  });
});
