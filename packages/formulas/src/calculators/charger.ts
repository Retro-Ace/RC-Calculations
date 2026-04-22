import { round } from "../core/units";

export interface ChargerInput {
  seriesCells: number;
  capacityMah: number;
  chargeCRate: number;
}

export function calculateChargerRequirements(input: ChargerInput) {
  const nominalPackVoltage = input.seriesCells * 3.7;
  const fullChargeVoltage = input.seriesCells * 4.2;
  const chargeCurrent = (input.capacityMah / 1000) * input.chargeCRate;
  const chargeWatts = fullChargeVoltage * chargeCurrent;

  return {
    nominalPackVoltage: round(nominalPackVoltage),
    fullChargeVoltage: round(fullChargeVoltage),
    chargeCurrent: round(chargeCurrent),
    chargeWatts: round(chargeWatts),
    recommendedSupplyWatts: round(chargeWatts * 1.15)
  };
}

