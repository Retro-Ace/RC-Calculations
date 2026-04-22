import { circumferenceFromDiameter, round } from "../core/units";

export interface RolloutRatioInput {
  differentialRatio: number;
  transmissionRatio: number;
  additionalRatio?: number;
  spurTeeth: number;
  pinionTeeth: number;
  tireDiameterInches: number;
}

export function calculateRolloutRatio(input: RolloutRatioInput) {
  const additionalRatio = input.additionalRatio ?? 1;
  const totalReduction =
    input.differentialRatio *
    input.transmissionRatio *
    additionalRatio *
    (input.spurTeeth / input.pinionTeeth);

  return {
    totalReduction: round(totalReduction),
    rolloutRatio: round(circumferenceFromDiameter(input.tireDiameterInches) / totalReduction)
  };
}

