import { round } from "../core/units";

export interface LedInput {
  supplyVoltage: number;
  ledCount: number;
  forwardVoltage: number;
  forwardCurrentMa: number;
}

export function calculateLedResistor(input: LedInput) {
  const resistorOhms =
    (input.supplyVoltage - input.ledCount * input.forwardVoltage) /
    (input.forwardCurrentMa / 1000);
  const resistorPower =
    (input.supplyVoltage - input.ledCount * input.forwardVoltage) *
    (input.forwardCurrentMa / 1000);

  return {
    resistorOhms: round(resistorOhms),
    resistorPowerWatts: round(resistorPower),
    totalCurrentMa: round(input.forwardCurrentMa)
  };
}

