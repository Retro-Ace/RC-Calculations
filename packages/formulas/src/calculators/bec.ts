import { round } from "../core/units";

export interface BecInput {
  batteryVoltage: number;
  outputVoltage: number;
  loadCurrent: number;
}

export function calculateLinearBec(input: BecInput) {
  const powerLoss = (input.batteryVoltage - input.outputVoltage) * input.loadCurrent;
  const outputPower = input.outputVoltage * input.loadCurrent;
  const efficiency = outputPower / (outputPower + powerLoss);

  return {
    powerLoss: round(powerLoss),
    outputPower: round(outputPower),
    efficiencyPercent: round(efficiency * 100)
  };
}

