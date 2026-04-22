import { round } from "../core/units";

const awgOhmsPerFoot: Record<number, number> = {
  8: 0.000628,
  10: 0.000999,
  12: 0.001588,
  14: 0.002525,
  16: 0.004016,
  18: 0.006385,
  20: 0.01015,
  22: 0.01614
};

export interface WireResistanceInput {
  supplyVoltage: number;
  wireGauge: number;
  oneWayLengthFeet: number;
  currentAmps: number;
}

export function calculateWireResistance(input: WireResistanceInput) {
  const resistancePerFoot = awgOhmsPerFoot[input.wireGauge] ?? 0;
  const roundTripLength = input.oneWayLengthFeet * 2;
  const totalResistance = resistancePerFoot * roundTripLength;
  const voltageDrop = totalResistance * input.currentAmps;
  const powerLoss = voltageDrop * input.currentAmps;

  return {
    totalResistance: round(totalResistance, 5),
    voltageDrop: round(voltageDrop),
    powerLoss: round(powerLoss),
    deliveredVoltage: round(input.supplyVoltage - voltageDrop)
  };
}

