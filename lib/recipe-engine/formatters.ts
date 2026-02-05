import { Unit } from './types';

const gasByC = new Map([
  [180, 4],
  [190, 5],
  [200, 6],
  [220, 7]
]);

export const roundQuantity = (value: number, unit: Unit) => {
  if (['g', 'ml'].includes(unit)) return Math.round(value / 5) * 5;
  if (['kg', 'l'].includes(unit)) return Math.round(value * 10) / 10;
  if (['egg', 'clove', 'tin', 'pack'].includes(unit)) return Math.max(1, Math.round(value));
  return Math.round(value * 2) / 2;
};

export const scaleQuantity = (value: number, baseServings: number, targetServings: number, unit: Unit) =>
  roundQuantity((value * targetServings) / baseServings, unit);

export const formatQuantity = (value: number, unit: Unit) => `${value}${unit === 'pinch' ? ' pinch' : ` ${unit}`}`;

export const formatOvenTemp = (celsius: number | null, fan?: number | null, gas?: number | null) => {
  if (!celsius) return 'Hob only';
  const inferredFan = fan ?? celsius - 20;
  const inferredGas = gas ?? gasByC.get(celsius) ?? 6;
  return `${celsius}°C (${inferredFan}°C fan) / Gas ${inferredGas}`;
};
