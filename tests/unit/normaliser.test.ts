import { describe, expect, it } from 'vitest';
import { normaliseIngredient } from '@/lib/recipe-engine/normaliser';

describe('normaliser', () => {
  it('maps synonyms and plurals', () => {
    expect(normaliseIngredient('scallions')).toBe('spring onion');
    expect(normaliseIngredient('eggs')).toBe('egg');
  });
});
