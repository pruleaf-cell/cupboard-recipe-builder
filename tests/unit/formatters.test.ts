import { describe, expect, it } from 'vitest';
import { buildSuggestions } from '@/lib/recipe-engine/output-builder';
import { formatOvenTemp, scaleQuantity } from '@/lib/recipe-engine/formatters';

const prefs = {
  dietary: [],
  allergens: [],
  cuisine: [],
  spice: 3,
  maxTime: 50,
  budget: 3,
  equipment: ['hob', 'pan', 'oven', 'tray'],
  servings: 4
};

describe('formatters', () => {
  it('formats oven temperatures in UK style', () => {
    expect(formatOvenTemp(200, 180, 6)).toBe('200°C (180°C fan) / Gas 6');
  });

  it('scales quantities sensibly', () => {
    expect(scaleQuantity(237, 2, 2, 'ml')).toBe(235);
    expect(scaleQuantity(1.02, 2, 2, 'l')).toBe(1);
  });

  it('never renders US units', () => {
    const output = JSON.stringify(buildSuggestions(['chickpeas', 'tin tomatoes', 'courgette'], prefs as any));
    expect(output).not.toMatch(/cup|oz|°F/i);
  });
});
