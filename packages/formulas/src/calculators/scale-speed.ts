import { round } from "../core/units";

export function calculateScaleSpeed(scale: number, actualMph: number) {
  return {
    scaledSpeed: round(Math.sqrt(scale) * actualMph)
  };
}

