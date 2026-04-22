import { round } from "../core/units";

export interface NoSparkInput {
  batteryVoltage: number;
  escCapacitanceUf: number;
  targetChargeTimeMs: number;
}

export function calculateNoSparkResistor(input: NoSparkInput) {
  const capacitanceFarads = input.escCapacitanceUf / 1_000_000;
  const chargeTimeSeconds = input.targetChargeTimeMs / 1000;
  const resistorOhms = chargeTimeSeconds / capacitanceFarads;
  const initialCurrent = input.batteryVoltage / resistorOhms;

  return {
    resistorOhms: round(resistorOhms),
    initialCurrent: round(initialCurrent),
    timeConstantMs: round(resistorOhms * capacitanceFarads * 1000)
  };
}

