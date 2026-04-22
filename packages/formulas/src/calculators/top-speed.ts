import { circumferenceFromDiameter, round } from "../core/units";

export interface TopSpeedInput {
  differentialRatio: number;
  transmissionRatio: number;
  additionalRatio?: number;
  spurTeeth: number;
  pinionTeeth: number;
  batteryVoltage: number;
  motorKv: number;
  tireDiameterInches: number;
}

export interface TopSpeedOutput {
  reductionRatio: number;
  motorRpm: number;
  rolloutInches: number;
  theoreticalMph: number;
}

export function calculateTopSpeed(input: TopSpeedInput): TopSpeedOutput {
  const additionalRatio = input.additionalRatio ?? 1;
  const spurPinionRatio = input.spurTeeth / input.pinionTeeth;
  const reductionRatio =
    input.differentialRatio * input.transmissionRatio * additionalRatio * spurPinionRatio;
  const motorRpm = input.batteryVoltage * input.motorKv;
  const rolloutInches = circumferenceFromDiameter(input.tireDiameterInches) / reductionRatio;
  const wheelRpm = motorRpm / reductionRatio;
  const theoreticalMph = (wheelRpm * circumferenceFromDiameter(input.tireDiameterInches) * 60) / 63360;

  return {
    reductionRatio: round(reductionRatio),
    motorRpm: round(motorRpm, 0),
    rolloutInches: round(rolloutInches),
    theoreticalMph: round(theoreticalMph)
  };
}

