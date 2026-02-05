import ingredients from '@/data/ingredients.json';

const synonymMap = new Map<string, string>();
for (const item of ingredients) {
  synonymMap.set(item.id, item.id);
  for (const synonym of item.synonyms) synonymMap.set(synonym, item.id);
}

const singularise = (term: string) => (term.endsWith('s') ? term.slice(0, -1) : term);

const distance = (a: string, b: string) => {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => Array(b.length + 1).fill(i));
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
};

export const normaliseIngredient = (raw: string) => {
  const clean = singularise(raw.trim().toLowerCase());
  if (synonymMap.has(clean)) return synonymMap.get(clean)!;
  for (const key of synonymMap.keys()) {
    if (distance(clean, key) <= 2) return synonymMap.get(key)!;
  }
  return clean;
};

export const normalisePantry = (input: string[]) => input.map(normaliseIngredient);
