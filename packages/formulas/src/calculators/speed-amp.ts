import { round } from "../core/units";

export interface SpeedAmpInput {
  vehicleMassKg: number;
  targetSpeedMph: number;
  timeToSpeedSeconds: number;
  drivetrainEfficiencyPercent: number;
  batteryVoltage: number;
}

export function calculateSpeedAmp(input: SpeedAmpInput) {
  const targetSpeedMps = input.targetSpeedMph * 0.44704;
  const kineticEnergy = 0.5 * input.vehicleMassKg * targetSpeedMps * targetSpeedMps;
  const outputWatts = kineticEnergy / input.timeToSpeedSeconds;
  const inputWatts = outputWatts / (input.drivetrainEfficiencyPercent / 100);
  const currentAmps = inputWatts / input.batteryVoltage;

  return {
    targetSpeedMps: round(targetSpeedMps),
    outputWatts: round(outputWatts),
    inputWatts: round(inputWatts),
    currentAmps: round(currentAmps)
  };
}

