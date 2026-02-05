'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { z } from 'zod';

const prefSchema = z.object({
  dietary: z.array(z.string()),
  allergens: z.array(z.string()),
  cuisine: z.array(z.string()),
  spice: z.number().min(1).max(5),
  maxTime: z.number().min(10).max(90),
  budget: z.number().min(1).max(5),
  equipment: z.array(z.string()),
  servings: z.number().min(1).max(6)
});

type Prefs = z.infer<typeof prefSchema>;

type State = {
  pantryItems: string[];
  pantryDraft: string;
  preferences: Prefs;
  addPantryItem: (item: string) => void;
  setPantryDraft: (value: string) => void;
  removePantryItem: (item: string) => void;
  setPreference: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
  loadSamplePantry: () => void;
};

const defaults: Prefs = {
  dietary: [],
  allergens: [],
  cuisine: [],
  spice: 3,
  maxTime: 45,
  budget: 3,
  equipment: ['hob', 'pan', 'oven', 'tray'],
  servings: 2
};

export const useCupboardStore = create<State>()(
  persist(
    (set) => ({
      pantryItems: [],
      pantryDraft: '',
      preferences: defaults,
      addPantryItem: (item) =>
        set((s) => ({
          pantryItems: [...new Set([...s.pantryItems, item.toLowerCase().trim()].filter(Boolean))]
        })),
      setPantryDraft: (value) => set({ pantryDraft: value }),
      removePantryItem: (item) => set((s) => ({ pantryItems: s.pantryItems.filter((p) => p !== item) })),
      setPreference: (key, value) =>
        set((s) => {
          const next = { ...s.preferences, [key]: value };
          return { preferences: prefSchema.parse(next) };
        }),
      loadSamplePantry: () =>
        set({
          pantryItems: ['chickpeas', 'tin tomatoes', 'courgette', 'garlic', 'spring onion', 'mushrooms'],
          pantryDraft: ''
        })
    }),
    { name: 'cupboard-chef-store' }
  )
);
