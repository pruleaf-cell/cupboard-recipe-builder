'use client';

import { useCupboardStore } from '@/store/useCupboardStore';

const cuisines = ['british', 'indian', 'mediterranean', 'asian'];
const allergens = ['egg', 'dairy', 'gluten', 'nuts'];
const equipment = ['hob', 'pan', 'oven', 'tray', 'grill', 'wok'];

export function PreferencesPanel() {
  const { preferences, setPreference } = useCupboardStore();

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((x) => x !== value) : [...list, value];

  return (
    <section className="space-y-3 rounded-lg border bg-white p-4">
      <h2 className="text-lg font-semibold">Preferences</h2>
      <div className="space-y-2 text-sm">
        <label className="block">
          Servings: {preferences.servings}
          <input
            aria-label="Servings"
            type="range"
            min={1}
            max={6}
            value={preferences.servings}
            onChange={(e) => setPreference('servings', Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="block">
          Spice level: {preferences.spice}
          <input
            aria-label="Spice level"
            type="range"
            min={1}
            max={5}
            value={preferences.spice}
            onChange={(e) => setPreference('spice', Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="block">
          Time limit: {preferences.maxTime} mins
          <input
            aria-label="Time limit"
            type="range"
            min={10}
            max={90}
            step={5}
            value={preferences.maxTime}
            onChange={(e) => setPreference('maxTime', Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="block">
          Budget comfort: {preferences.budget}
          <input
            aria-label="Budget comfort"
            type="range"
            min={1}
            max={5}
            value={preferences.budget}
            onChange={(e) => setPreference('budget', Number(e.target.value))}
            className="w-full"
          />
        </label>
      </div>
      <div className="space-y-1 text-sm">
        <p>Dietary</p>
        {['vegan', 'vegetarian', 'gluten-free'].map((item) => (
          <label className="mr-3" key={item}>
            <input
              aria-label={item}
              type="checkbox"
              checked={preferences.dietary.includes(item)}
              onChange={() => setPreference('dietary', toggle(preferences.dietary, item))}
            />{' '}
            {item}
          </label>
        ))}
      </div>
      <div className="space-y-1 text-sm">
        <p>Exclude allergens</p>
        {allergens.map((item) => (
          <label className="mr-3" key={item}>
            <input
              aria-label={`exclude ${item}`}
              type="checkbox"
              checked={preferences.allergens.includes(item)}
              onChange={() => setPreference('allergens', toggle(preferences.allergens, item))}
            />{' '}
            {item}
          </label>
        ))}
      </div>
      <div className="space-y-1 text-sm">
        <p>Preferred cuisines</p>
        {cuisines.map((item) => (
          <label className="mr-3" key={item}>
            <input
              aria-label={`cuisine ${item}`}
              type="checkbox"
              checked={preferences.cuisine.includes(item)}
              onChange={() => setPreference('cuisine', toggle(preferences.cuisine, item))}
            />{' '}
            {item}
          </label>
        ))}
      </div>
      <div className="space-y-1 text-sm">
        <p>Available equipment</p>
        {equipment.map((item) => (
          <label className="mr-3" key={item}>
            <input
              aria-label={`equipment ${item}`}
              type="checkbox"
              checked={preferences.equipment.includes(item)}
              onChange={() => setPreference('equipment', toggle(preferences.equipment, item))}
            />{' '}
            {item}
          </label>
        ))}
      </div>
    </section>
  );
}
