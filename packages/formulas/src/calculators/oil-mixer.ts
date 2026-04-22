import { round } from "../core/units";

export interface OilMixerInput {
  viscosityA: number;
  viscosityB: number;
  targetViscosity: number;
}

export function calculateOilMix(input: OilMixerInput) {
  const fractionA =
    (input.targetViscosity - input.viscosityB) / (input.viscosityA - input.viscosityB);
  const boundedFractionA = Math.min(1, Math.max(0, fractionA));

  return {
    percentA: round(boundedFractionA * 100),
    percentB: round((1 - boundedFractionA) * 100)
  };
}

