import { round } from "../core/units";

export interface CarSetupInput {
  targetSpeedMph: number;
  batteryVoltage: number;
  tireDiameterInches: number;
  totalDriveRatio: number;
}

export function calculateCarSetup(input: CarSetupInput) {
  const tireCircumference = Math.PI * input.tireDiameterInches;
  const wheelRpm = (input.targetSpeedMph * 63360) / (tireCircumference * 60);
  const motorRpm = wheelRpm * input.totalDriveRatio;
  const suggestedKv = motorRpm / input.batteryVoltage;

  return {
    wheelRpm: round(wheelRpm),
    motorRpm: round(motorRpm, 0),
    suggestedKv: round(suggestedKv),
    suggestedPinionRange: `${Math.max(10, Math.round(20 - (input.totalDriveRatio - 8)))}-${Math.max(12, Math.round(24 - (input.totalDriveRatio - 8)))}T`
  };
}

