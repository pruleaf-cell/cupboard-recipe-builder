'use client';

import { useEffect, useState } from 'react';
import { useCupboardStore } from '@/store/useCupboardStore';

export function PantryInput() {
  const [value, setValue] = useState('');
  const { pantryItems, addPantryItem, removePantryItem, loadSamplePantry, setPantryDraft } = useCupboardStore();

  useEffect(() => {
    const id = window.setTimeout(() => setPantryDraft(value), 250);
    return () => window.clearTimeout(id);
  }, [value, setPantryDraft]);

  return (
    <section className="space-y-3 rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">Pantry input</h2>
      <label className="block text-sm" htmlFor="pantry-input">
        I have...
      </label>
      <div className="flex gap-2">
        <input
          id="pantry-input"
          aria-label="Pantry free text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded border px-3 py-2"
          placeholder="e.g. chickpeas, tin tomatoes, spring onion"
        />
        <button
          aria-label="Add pantry items"
          className="rounded bg-emerald-600 px-3 py-2 text-white"
          onClick={() => {
            value
              .split(',')
              .map((x) => x.trim())
              .filter(Boolean)
              .forEach(addPantryItem);
            setValue('');
            setPantryDraft('');
          }}
        >
          Add
        </button>
      </div>
      {!pantryItems.length && (
        <div className="text-sm text-slate-600">
          Try: chickpeas, courgette, spring onion, eggs.{' '}
          <button aria-label="Load sample pantry" onClick={loadSamplePantry} className="underline">
            Load sample pantry
          </button>
        </div>
      )}
      <div className="flex flex-wrap gap-2" aria-label="Pantry chips list">
        {pantryItems.map((item) => (
          <button
            aria-label={`Remove ${item}`}
            key={item}
            onClick={() => removePantryItem(item)}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm"
          >
            {item} ×
          </button>
        ))}
      </div>
    </section>
  );
}
