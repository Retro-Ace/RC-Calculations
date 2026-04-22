import { round } from "../core/units";

export interface GearCalcInput {
  toothCount: number;
  pitch: number;
}

export function calculateGearParameters(input: GearCalcInput) {
  const pitchDiameter = input.toothCount / input.pitch;
  const outsideDiameter = (input.toothCount + 2) / input.pitch;

  return {
    pitchDiameter: round(pitchDiameter),
    outsideDiameter: round(outsideDiameter),
    circularPitch: round(Math.PI / input.pitch)
  };
}

export function calculateCenterDistance(gearA: GearCalcInput, gearB: GearCalcInput) {
  return round((gearA.toothCount + gearB.toothCount) / (2 * gearA.pitch));
}

