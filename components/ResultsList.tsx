'use client';

import { useMemo, useState } from 'react';
import { buildSuggestions } from '@/lib/recipe-engine/output-builder';
import { useCupboardStore } from '@/store/useCupboardStore';

export function ResultsList() {
  const { pantryItems, pantryDraft, preferences } = useCupboardStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [workaroundIds, setWorkaroundIds] = useState<string[]>([]);

  const livePantry = useMemo(
    () => [...pantryItems, ...pantryDraft.split(',').map((x) => x.trim()).filter(Boolean)],
    [pantryItems, pantryDraft]
  );

  const results = useMemo(() => buildSuggestions(livePantry, preferences), [livePantry, preferences]);

  return (
    <section className="space-y-3 rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">Results</h2>
      {results.map((result) => (
        <article key={result.recipe.id} className="rounded border p-3">
          <h3 className="font-semibold">{result.recipe.title}</h3>
          <p className="text-sm">{result.recipe.description}</p>
          <ul className="list-disc pl-4 text-sm">
            {result.why.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p className="text-sm">Missing: {result.missing.join(', ') || 'None'}</p>
          <div className="mt-2 flex gap-2">
            <button className="rounded bg-slate-900 px-3 py-1 text-sm text-white" onClick={() => setOpenId(result.recipe.id)}>
              View details
            </button>
            <button
              className="rounded bg-emerald-700 px-3 py-1 text-sm text-white"
              onClick={() => setWorkaroundIds((s) => (s.includes(result.recipe.id) ? s : [...s, result.recipe.id]))}
            >
              Make it work anyway
            </button>
          </div>
          {workaroundIds.includes(result.recipe.id) && <p className="mt-2 text-sm">{result.makeItWorkAnyway}</p>}
          {openId === result.recipe.id && (
            <div role="dialog" aria-label="Recipe detail" className="mt-2 space-y-2 rounded bg-slate-100 p-3 text-sm">
              <p>Oven: {result.ovenText}</p>
              <p>
                Time {result.recipe.timeMinutes} mins · Difficulty {result.recipe.difficulty}
              </p>
              <h4 className="font-medium">Ingredients</h4>
              <ul className="list-disc pl-4">
                {result.ingredients.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <h4 className="font-medium">Steps</h4>
              <ol className="list-decimal pl-4">
                {result.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <button onClick={() => setOpenId(null)} className="underline">
                Close
              </button>
            </div>
          )}
        </article>
      ))}
      {!results.length && <p className="text-sm text-slate-600">Add pantry items and adjust preferences to see suggestions.</p>}
    </section>
  );
}
