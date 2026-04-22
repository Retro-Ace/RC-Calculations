export const INCHES_PER_MILE = 63360;
export const MINUTES_PER_HOUR = 60;

export function ratio(numerator: number, denominator: number) {
  return denominator === 0 ? 0 : numerator / denominator;
}

export function inchesToMiles(value: number) {
  return value / INCHES_PER_MILE;
}

export function circumferenceFromDiameter(diameterInches: number) {
  return Math.PI * diameterInches;
}

export function round(value: number, places = 3) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

