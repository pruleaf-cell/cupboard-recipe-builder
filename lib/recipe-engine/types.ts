export type Unit = 'g' | 'kg' | 'ml' | 'l' | 'tsp' | 'tbsp' | 'pinch' | 'clove' | 'egg' | 'tin' | 'pack';

export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeMinutes: number;
  spice: number;
  equipment: string[];
  dietary: string[];
  allergens: string[];
  ingredients: { name: string; quantity: { value: number; unit: Unit } }[];
  methodTemplate: string;
  steps: string[];
  oven: { c: number | null; fan: number | null; gas: number | null };
};

export type Preferences = {
  dietary: string[];
  allergens: string[];
  cuisine: string[];
  spice: number;
  maxTime: number;
  budget: number;
  equipment: string[];
  servings: number;
};
