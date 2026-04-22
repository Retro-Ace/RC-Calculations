"use client";

import { useState } from "react";

import {
  calculateCarSetup,
  calculateChargerRequirements,
  calculateLinearBec,
  calculateGearParameters,
  calculateLedResistor,
  calculateNoSparkResistor,
  calculateOilMix,
  calculateRolloutRatio,
  calculateScaleSpeed,
  calculateSpeedAmp,
  calculateTopSpeed,
  calculateWireResistance
} from "@rc/formulas";

import type { CalculatorDefinition } from "../types/site";

type NumericState = Record<string, string>;

function parseNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function NumberField({
  label,
  name,
  value,
  onChange
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input
        className="number-input"
        inputMode="decimal"
        name={name}
        type="number"
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
      />
    </label>
  );
}

function ResultList({ results }: { results: Array<[string, string | number]> }) {
  return (
    <div className="result-grid">
      {results.map(([label, value]) => (
        <div className="metric" key={label}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

function TopSpeedTool() {
  const [values, setValues] = useState<NumericState>({
    differentialRatio: "3.3",
    transmissionRatio: "2.6",
    additionalRatio: "1",
    spurTeeth: "54",
    pinionTeeth: "20",
    batteryVoltage: "7.4",
    motorKv: "3500",
    tireDiameterInches: "4.3"
  });

  const numbers = {
    differentialRatio: parseNumber(values.differentialRatio),
    transmissionRatio: parseNumber(values.transmissionRatio),
    additionalRatio: parseNumber(values.additionalRatio),
    spurTeeth: parseNumber(values.spurTeeth),
    pinionTeeth: parseNumber(values.pinionTeeth),
    batteryVoltage: parseNumber(values.batteryVoltage),
    motorKv: parseNumber(values.motorKv),
    tireDiameterInches: parseNumber(values.tireDiameterInches)
  };

  const canCalculate = Object.values(numbers).every((value) => value !== null && value > 0);
  const result = canCalculate
    ? calculateTopSpeed({
        differentialRatio: numbers.differentialRatio!,
        transmissionRatio: numbers.transmissionRatio!,
        additionalRatio: numbers.additionalRatio!,
        spurTeeth: numbers.spurTeeth!,
        pinionTeeth: numbers.pinionTeeth!,
        batteryVoltage: numbers.batteryVoltage!,
        motorKv: numbers.motorKv!,
        tireDiameterInches: numbers.tireDiameterInches!
      })
    : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Differential ratio" name="differentialRatio" value={values.differentialRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Transmission ratio" name="transmissionRatio" value={values.transmissionRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Additional ratio" name="additionalRatio" value={values.additionalRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Spur teeth" name="spurTeeth" value={values.spurTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Pinion teeth" name="pinionTeeth" value={values.pinionTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Motor KV" name="motorKv" value={values.motorKv} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Tire diameter (in)" name="tireDiameterInches" value={values.tireDiameterInches} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? (
          <ResultList
            results={[
              ["Reduction ratio", result.reductionRatio],
              ["Motor RPM", result.motorRpm],
              ["Rollout (in)", result.rolloutInches],
              ["Theoretical MPH", result.theoreticalMph]
            ]}
          />
        ) : (
          <p>Enter positive numeric values in every field to calculate.</p>
        )}
      </div>
    </div>
  );
}

function RolloutRatioTool() {
  const [values, setValues] = useState<NumericState>({
    differentialRatio: "3.3",
    transmissionRatio: "2.6",
    additionalRatio: "1",
    spurTeeth: "54",
    pinionTeeth: "20",
    tireDiameterInches: "4.3"
  });

  const numbers = {
    differentialRatio: parseNumber(values.differentialRatio),
    transmissionRatio: parseNumber(values.transmissionRatio),
    additionalRatio: parseNumber(values.additionalRatio),
    spurTeeth: parseNumber(values.spurTeeth),
    pinionTeeth: parseNumber(values.pinionTeeth),
    tireDiameterInches: parseNumber(values.tireDiameterInches)
  };

  const canCalculate = Object.values(numbers).every((value) => value !== null && value > 0);
  const result = canCalculate
    ? calculateRolloutRatio({
        differentialRatio: numbers.differentialRatio!,
        transmissionRatio: numbers.transmissionRatio!,
        additionalRatio: numbers.additionalRatio!,
        spurTeeth: numbers.spurTeeth!,
        pinionTeeth: numbers.pinionTeeth!,
        tireDiameterInches: numbers.tireDiameterInches!
      })
    : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Differential ratio" name="differentialRatio" value={values.differentialRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Transmission ratio" name="transmissionRatio" value={values.transmissionRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Additional ratio" name="additionalRatio" value={values.additionalRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Spur teeth" name="spurTeeth" value={values.spurTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Pinion teeth" name="pinionTeeth" value={values.pinionTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Tire diameter (in)" name="tireDiameterInches" value={values.tireDiameterInches} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? (
          <ResultList
            results={[
              ["Total reduction", result.totalReduction],
              ["Rollout ratio", result.rolloutRatio]
            ]}
          />
        ) : (
          <p>Enter positive numeric values in every field to calculate.</p>
        )}
      </div>
    </div>
  );
}

function ScaleSpeedTool() {
  const [values, setValues] = useState<NumericState>({
    scale: "10",
    actualMph: "25"
  });

  const scale = parseNumber(values.scale);
  const actualMph = parseNumber(values.actualMph);
  const canCalculate = scale !== null && actualMph !== null && scale > 0 && actualMph >= 0;
  const result = canCalculate ? calculateScaleSpeed(scale, actualMph) : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Scale" name="scale" value={values.scale} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Actual speed (mph)" name="actualMph" value={values.actualMph} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? <ResultList results={[["Scaled speed", `${result.scaledSpeed} mph`]]} /> : <p>Enter numeric values to calculate.</p>}
      </div>
    </div>
  );
}

function GearCalcTool() {
  const [values, setValues] = useState<NumericState>({
    toothCount: "54",
    pitch: "32",
    mateToothCount: "20"
  });

  const toothCount = parseNumber(values.toothCount);
  const pitch = parseNumber(values.pitch);
  const mateToothCount = parseNumber(values.mateToothCount);
  const ready = toothCount !== null && pitch !== null && mateToothCount !== null && toothCount > 0 && pitch > 0 && mateToothCount > 0;
  const result = ready
    ? {
        ...calculateGearParameters({ toothCount, pitch }),
        centerDistance: calculateGearParameters({ toothCount: mateToothCount, pitch }).pitchDiameter,
        shaftDistance: ((toothCount + mateToothCount) / (2 * pitch)).toFixed(3)
      }
    : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Gear teeth" name="toothCount" value={values.toothCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Pitch" name="pitch" value={values.pitch} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Mate gear teeth" name="mateToothCount" value={values.mateToothCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? (
          <ResultList results={[
            ["Pitch diameter", result.pitchDiameter],
            ["Outside diameter", result.outsideDiameter],
            ["Circular pitch", result.circularPitch],
            ["Shaft distance", result.shaftDistance]
          ]} />
        ) : <p>Enter positive values to calculate.</p>}
      </div>
    </div>
  );
}

function ChargerTool() {
  const [values, setValues] = useState<NumericState>({
    seriesCells: "6",
    capacityMah: "5000",
    chargeCRate: "1"
  });
  const seriesCells = parseNumber(values.seriesCells);
  const capacityMah = parseNumber(values.capacityMah);
  const chargeCRate = parseNumber(values.chargeCRate);
  const ready = seriesCells !== null && capacityMah !== null && chargeCRate !== null && seriesCells > 0 && capacityMah > 0 && chargeCRate > 0;
  const result = ready ? calculateChargerRequirements({ seriesCells, capacityMah, chargeCRate }) : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Series cells" name="seriesCells" value={values.seriesCells} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Capacity (mAh)" name="capacityMah" value={values.capacityMah} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Charge rate (C)" name="chargeCRate" value={values.chargeCRate} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? <ResultList results={[
          ["Nominal volts", result.nominalPackVoltage],
          ["Full-charge volts", result.fullChargeVoltage],
          ["Charge current (A)", result.chargeCurrent],
          ["Charge watts", result.chargeWatts],
          ["Recommended supply watts", result.recommendedSupplyWatts]
        ]} /> : <p>Enter pack information to calculate.</p>}
      </div>
    </div>
  );
}

function WireResistanceTool() {
  const [values, setValues] = useState<NumericState>({
    supplyVoltage: "14.8",
    wireGauge: "12",
    oneWayLengthFeet: "1.5",
    currentAmps: "80"
  });
  const supplyVoltage = parseNumber(values.supplyVoltage);
  const wireGauge = parseNumber(values.wireGauge);
  const oneWayLengthFeet = parseNumber(values.oneWayLengthFeet);
  const currentAmps = parseNumber(values.currentAmps);
  const ready = supplyVoltage !== null && wireGauge !== null && oneWayLengthFeet !== null && currentAmps !== null;
  const result = ready
    ? calculateWireResistance({ supplyVoltage, wireGauge, oneWayLengthFeet, currentAmps })
    : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Supply voltage" name="supplyVoltage" value={values.supplyVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Wire gauge (AWG)" name="wireGauge" value={values.wireGauge} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="One-way length (ft)" name="oneWayLengthFeet" value={values.oneWayLengthFeet} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Current (A)" name="currentAmps" value={values.currentAmps} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? <ResultList results={[
          ["Total resistance", result.totalResistance],
          ["Voltage drop", result.voltageDrop],
          ["Power loss", result.powerLoss],
          ["Delivered voltage", result.deliveredVoltage]
        ]} /> : <p>Enter wire and current values to calculate.</p>}
      </div>
    </div>
  );
}

function OilMixerTool() {
  const [values, setValues] = useState<NumericState>({
    viscosityA: "500",
    viscosityB: "300",
    targetViscosity: "400"
  });
  const viscosityA = parseNumber(values.viscosityA);
  const viscosityB = parseNumber(values.viscosityB);
  const targetViscosity = parseNumber(values.targetViscosity);
  const ready = viscosityA !== null && viscosityB !== null && targetViscosity !== null && viscosityA !== viscosityB;
  const result = ready ? calculateOilMix({ viscosityA, viscosityB, targetViscosity }) : null;
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Viscosity A" name="viscosityA" value={values.viscosityA} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Viscosity B" name="viscosityB" value={values.viscosityB} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Target viscosity" name="targetViscosity" value={values.targetViscosity} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? <ResultList results={[["Percent A", `${result.percentA}%`], ["Percent B", `${result.percentB}%`]]} /> : <p>Enter two source oils and a target to calculate.</p>}
      </div>
    </div>
  );
}

function LedTool() {
  const [values, setValues] = useState<NumericState>({
    supplyVoltage: "7.4",
    ledCount: "3",
    forwardVoltage: "2.2",
    forwardCurrentMa: "20"
  });
  const supplyVoltage = parseNumber(values.supplyVoltage);
  const ledCount = parseNumber(values.ledCount);
  const forwardVoltage = parseNumber(values.forwardVoltage);
  const forwardCurrentMa = parseNumber(values.forwardCurrentMa);
  const ready = supplyVoltage !== null && ledCount !== null && forwardVoltage !== null && forwardCurrentMa !== null && supplyVoltage > ledCount * forwardVoltage;
  const result = ready ? calculateLedResistor({ supplyVoltage, ledCount, forwardVoltage, forwardCurrentMa }) : null;
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Supply voltage" name="supplyVoltage" value={values.supplyVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="LED count in series" name="ledCount" value={values.ledCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Forward voltage" name="forwardVoltage" value={values.forwardVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Forward current (mA)" name="forwardCurrentMa" value={values.forwardCurrentMa} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Live result</strong>
        {result ? <ResultList results={[
          ["Resistor (ohms)", result.resistorOhms],
          ["Resistor watts", result.resistorPowerWatts],
          ["Current (mA)", result.totalCurrentMa]
        ]} /> : <p>Enter valid LED values to calculate.</p>}
      </div>
    </div>
  );
}

function BecTool() {
  const [values, setValues] = useState<NumericState>({
    batteryVoltage: "14.8",
    outputVoltage: "6.0",
    loadCurrent: "2.5"
  });
  const batteryVoltage = parseNumber(values.batteryVoltage);
  const outputVoltage = parseNumber(values.outputVoltage);
  const loadCurrent = parseNumber(values.loadCurrent);
  const ready = batteryVoltage !== null && outputVoltage !== null && loadCurrent !== null && batteryVoltage > outputVoltage;
  const result = ready ? calculateLinearBec({ batteryVoltage, outputVoltage, loadCurrent }) : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="BEC output voltage" name="outputVoltage" value={values.outputVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Load current (A)" name="loadCurrent" value={values.loadCurrent} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Linear BEC estimate</strong>
        {result ? <ResultList results={[
          ["Power loss (W)", result.powerLoss],
          ["Output power (W)", result.outputPower],
          ["Efficiency %", result.efficiencyPercent]
        ]} /> : <p>Enter valid voltage and current values.</p>}
      </div>
    </div>
  );
}

function NoSparkTool() {
  const [values, setValues] = useState<NumericState>({
    batteryVoltage: "22.2",
    escCapacitanceUf: "1000",
    targetChargeTimeMs: "300"
  });
  const batteryVoltage = parseNumber(values.batteryVoltage);
  const escCapacitanceUf = parseNumber(values.escCapacitanceUf);
  const targetChargeTimeMs = parseNumber(values.targetChargeTimeMs);
  const ready = batteryVoltage !== null && escCapacitanceUf !== null && targetChargeTimeMs !== null;
  const result = ready
    ? calculateNoSparkResistor({ batteryVoltage, escCapacitanceUf, targetChargeTimeMs })
    : null;

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="ESC capacitance (uF)" name="escCapacitanceUf" value={values.escCapacitanceUf} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Target charge time (ms)" name="targetChargeTimeMs" value={values.targetChargeTimeMs} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Pre-charge estimate</strong>
        {result ? <ResultList results={[
          ["Resistor (ohms)", result.resistorOhms],
          ["Initial current (A)", result.initialCurrent],
          ["Time constant (ms)", result.timeConstantMs]
        ]} /> : <p>Enter values to calculate a pre-charge resistor.</p>}
      </div>
    </div>
  );
}

function SpeedAmpTool() {
  const [values, setValues] = useState<NumericState>({
    vehicleMassKg: "3.5",
    targetSpeedMph: "40",
    timeToSpeedSeconds: "3",
    drivetrainEfficiencyPercent: "85",
    batteryVoltage: "14.8"
  });
  const vehicleMassKg = parseNumber(values.vehicleMassKg);
  const targetSpeedMph = parseNumber(values.targetSpeedMph);
  const timeToSpeedSeconds = parseNumber(values.timeToSpeedSeconds);
  const drivetrainEfficiencyPercent = parseNumber(values.drivetrainEfficiencyPercent);
  const batteryVoltage = parseNumber(values.batteryVoltage);
  const ready = [vehicleMassKg, targetSpeedMph, timeToSpeedSeconds, drivetrainEfficiencyPercent, batteryVoltage].every((v) => v !== null && v > 0);
  const result = ready
    ? calculateSpeedAmp({ vehicleMassKg: vehicleMassKg!, targetSpeedMph: targetSpeedMph!, timeToSpeedSeconds: timeToSpeedSeconds!, drivetrainEfficiencyPercent: drivetrainEfficiencyPercent!, batteryVoltage: batteryVoltage! })
    : null;
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Vehicle mass (kg)" name="vehicleMassKg" value={values.vehicleMassKg} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Target speed (mph)" name="targetSpeedMph" value={values.targetSpeedMph} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Time to speed (s)" name="timeToSpeedSeconds" value={values.timeToSpeedSeconds} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Drivetrain efficiency (%)" name="drivetrainEfficiencyPercent" value={values.drivetrainEfficiencyPercent} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Power requirement</strong>
        {result ? <ResultList results={[
          ["Target speed (m/s)", result.targetSpeedMps],
          ["Output watts", result.outputWatts],
          ["Input watts", result.inputWatts],
          ["Current amps", result.currentAmps]
        ]} /> : <p>Enter valid mass, speed, and voltage values.</p>}
      </div>
    </div>
  );
}

function CarSetupTool() {
  const [values, setValues] = useState<NumericState>({
    targetSpeedMph: "35",
    batteryVoltage: "7.4",
    tireDiameterInches: "4.3",
    totalDriveRatio: "8.91"
  });
  const targetSpeedMph = parseNumber(values.targetSpeedMph);
  const batteryVoltage = parseNumber(values.batteryVoltage);
  const tireDiameterInches = parseNumber(values.tireDiameterInches);
  const totalDriveRatio = parseNumber(values.totalDriveRatio);
  const ready = [targetSpeedMph, batteryVoltage, tireDiameterInches, totalDriveRatio].every((v) => v !== null && v > 0);
  const result = ready ? calculateCarSetup({ targetSpeedMph: targetSpeedMph!, batteryVoltage: batteryVoltage!, tireDiameterInches: tireDiameterInches!, totalDriveRatio: totalDriveRatio! }) : null;
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Target speed (mph)" name="targetSpeedMph" value={values.targetSpeedMph} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Tire diameter (in)" name="tireDiameterInches" value={values.tireDiameterInches} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Total drive ratio" name="totalDriveRatio" value={values.totalDriveRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Suggested baseline</strong>
        {result ? <ResultList results={[
          ["Wheel RPM", result.wheelRpm],
          ["Motor RPM", result.motorRpm],
          ["Suggested KV", result.suggestedKv],
          ["Pinion range", result.suggestedPinionRange]
        ]} /> : <p>Enter a target speed and drivetrain baseline.</p>}
      </div>
    </div>
  );
}

function LipoWiringTool() {
  const [values, setValues] = useState<NumericState>({
    seriesCount: "2",
    parallelCount: "1",
    cellVoltage: "3.7",
    cellCapacityMah: "5000",
    cellCRating: "50"
  });
  const seriesCount = parseNumber(values.seriesCount);
  const parallelCount = parseNumber(values.parallelCount);
  const cellVoltage = parseNumber(values.cellVoltage);
  const cellCapacityMah = parseNumber(values.cellCapacityMah);
  const cellCRating = parseNumber(values.cellCRating);
  const ready = [seriesCount, parallelCount, cellVoltage, cellCapacityMah, cellCRating].every((v) => v !== null && v > 0);
  const result = ready ? {
    packVoltage: (seriesCount! * cellVoltage!).toFixed(2),
    packCapacity: (parallelCount! * cellCapacityMah!).toFixed(0),
    maxContinuousAmps: ((parallelCount! * cellCapacityMah! / 1000) * cellCRating!).toFixed(1),
    balanceLeadRule: `${seriesCount} balance taps per pack branch`
  } : null;
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Series cells" name="seriesCount" value={values.seriesCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Parallel strings" name="parallelCount" value={values.parallelCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Cell nominal voltage" name="cellVoltage" value={values.cellVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Cell capacity (mAh)" name="cellCapacityMah" value={values.cellCapacityMah} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Cell C-rating" name="cellCRating" value={values.cellCRating} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Pack summary</strong>
        {result ? <ResultList results={[
          ["Pack volts", result.packVoltage],
          ["Pack capacity (mAh)", result.packCapacity],
          ["Max continuous amps", result.maxContinuousAmps],
          ["Balance rule", result.balanceLeadRule]
        ]} /> : <p>Enter cell specs to calculate the pack summary.</p>}
      </div>
    </div>
  );
}

function SystemWiringTool() {
  const [values, setValues] = useState<NumericState>({
    becEnabled: "1",
    receiverPack: "0",
    coolingFanCount: "1",
    batteryCount: "1"
  });
  const becEnabled = parseNumber(values.becEnabled);
  const receiverPack = parseNumber(values.receiverPack);
  const coolingFanCount = parseNumber(values.coolingFanCount);
  const batteryCount = parseNumber(values.batteryCount);
  const steps = [
    becEnabled === 1 ? "ESC powers receiver through BEC lead." : "Disable ESC red wire and use external receiver power.",
    receiverPack === 1 ? "Wire receiver pack to open Rx battery port." : "No separate receiver pack.",
    (coolingFanCount ?? 0) > 0 ? `Provide ${coolingFanCount} fan lead(s) from BEC-safe supply.` : "No fan wiring needed.",
    (batteryCount ?? 1) > 1 ? "Use matching battery connectors and confirm polarity before series/parallel hookup." : "Single battery input to ESC."
  ];
  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="BEC enabled? (1=yes,0=no)" name="becEnabled" value={values.becEnabled} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Receiver pack? (1=yes,0=no)" name="receiverPack" value={values.receiverPack} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Cooling fan count" name="coolingFanCount" value={values.coolingFanCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Battery packs" name="batteryCount" value={values.batteryCount} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Wiring checklist</strong>
        <div className="pill-row">
          {steps.map((step) => (
            <span className="pill" key={step}>{step}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const shockRows = [
  { model: "Traxxas Ultra", eyeToEye: "87mm", shaft: "3mm", body: "12mm" },
  { model: "Associated 12mm Big Bore", eyeToEye: "93mm", shaft: "3.5mm", body: "12mm" },
  { model: "Losi SCTE Rear", eyeToEye: "104mm", shaft: "3.5mm", body: "13mm" }
];

function ShockTableTool() {
  return (
    <div className="detail-panel">
      <strong>Shock fitment table</strong>
      <div className="result-grid">
        {shockRows.map((row) => (
          <div className="metric" key={row.model}>
            <b>{row.model}</b>
            <span>{row.eyeToEye} eye-to-eye</span>
            <span>{row.shaft} shaft · {row.body} body</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const dogboneRows = [
  { model: "Traxxas Slash Rear", length: "95mm", pin: "2.5mm" },
  { model: "Associated B6 Rear", length: "67mm", pin: "2mm" },
  { model: "Losi 22S Front", length: "82mm", pin: "2.5mm" }
];

function DogboneTableTool() {
  return (
    <div className="detail-panel">
      <strong>Dogbone fitment table</strong>
      <div className="result-grid">
        {dogboneRows.map((row) => (
          <div className="metric" key={row.model}>
            <b>{row.model}</b>
            <span>{row.length} overall length</span>
            <span>{row.pin} cross pin</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SolverTool() {
  const [values, setValues] = useState<NumericState>({
    differentialRatio: "3.3",
    transmissionRatio: "2.6",
    additionalRatio: "1",
    spurTeeth: "54",
    pinionTeeth: "20",
    batteryVoltage: "7.4",
    motorKv: "3500",
    tireDiameterInches: "4.3",
    targetSpeedMph: ""
  });

  const numeric = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value === "" ? null : parseNumber(value)])
  ) as Record<string, number | null>;

  const missingKeys = Object.entries(values)
    .filter(([, value]) => value === "")
    .map(([key]) => key);

  let message = "Leave exactly one field blank to solve for it.";
  let results: Array<[string, string | number]> = [];

  if (missingKeys.length === 1) {
    const missing = missingKeys[0];

    if (missing === "targetSpeedMph") {
      const required = [
        "differentialRatio",
        "transmissionRatio",
        "additionalRatio",
        "spurTeeth",
        "pinionTeeth",
        "batteryVoltage",
        "motorKv",
        "tireDiameterInches"
      ];
      const ready = required.every((key) => (numeric[key] ?? 0) > 0);

      if (ready) {
        const solved = calculateTopSpeed({
          differentialRatio: numeric.differentialRatio!,
          transmissionRatio: numeric.transmissionRatio!,
          additionalRatio: numeric.additionalRatio!,
          spurTeeth: numeric.spurTeeth!,
          pinionTeeth: numeric.pinionTeeth!,
          batteryVoltage: numeric.batteryVoltage!,
          motorKv: numeric.motorKv!,
          tireDiameterInches: numeric.tireDiameterInches!
        });
        results = [
          ["Solved speed (mph)", solved.theoreticalMph],
          ["Reduction ratio", solved.reductionRatio],
          ["Motor RPM", solved.motorRpm]
        ];
        message = "Solved for top speed using the current gearing, voltage, motor KV, and tire size.";
      }
    }

    if (missing === "motorKv") {
      const required = [
        "differentialRatio",
        "transmissionRatio",
        "additionalRatio",
        "spurTeeth",
        "pinionTeeth",
        "batteryVoltage",
        "tireDiameterInches",
        "targetSpeedMph"
      ];
      const ready = required.every((key) => (numeric[key] ?? 0) > 0);

      if (ready) {
        const reductionRatio =
          numeric.differentialRatio! *
          numeric.transmissionRatio! *
          numeric.additionalRatio! *
          (numeric.spurTeeth! / numeric.pinionTeeth!);
        const tireCircumference = Math.PI * numeric.tireDiameterInches!;
        const wheelRpm = (numeric.targetSpeedMph! * 63360) / (tireCircumference * 60);
        const motorRpm = wheelRpm * reductionRatio;
        const motorKv = motorRpm / numeric.batteryVoltage!;
        results = [
          ["Solved motor KV", motorKv.toFixed(3)],
          ["Reduction ratio", reductionRatio.toFixed(3)],
          ["Motor RPM", motorRpm.toFixed(0)]
        ];
        message = "Solved for motor KV from the requested speed and current drivetrain values.";
      }
    }
  }

  return (
    <div className="runtime-shell">
      <div className="runtime-form">
        <NumberField label="Differential ratio" name="differentialRatio" value={values.differentialRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Transmission ratio" name="transmissionRatio" value={values.transmissionRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Additional ratio" name="additionalRatio" value={values.additionalRatio} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Spur teeth" name="spurTeeth" value={values.spurTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Pinion teeth" name="pinionTeeth" value={values.pinionTeeth} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Battery voltage" name="batteryVoltage" value={values.batteryVoltage} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Motor KV" name="motorKv" value={values.motorKv} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Tire diameter (in)" name="tireDiameterInches" value={values.tireDiameterInches} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
        <NumberField label="Target speed (mph)" name="targetSpeedMph" value={values.targetSpeedMph} onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))} />
      </div>
      <div className="detail-panel">
        <strong>Solver</strong>
        <p>{message}</p>
        {results.length > 0 ? (
          <ResultList results={results} />
        ) : (
          <p>Right now the solver supports leaving either `Target speed` or `Motor KV` blank.</p>
        )}
      </div>
    </div>
  );
}

function PlaceholderTool({ calculator }: { calculator: CalculatorDefinition }) {
  return (
    <div className="detail-panel">
      <strong>Calculator UI pending</strong>
      <p>
        The page structure is ready, but this specific calculator still needs its interactive form
        wired into `packages/formulas`. I prioritized the drivetrain tools first because they share
        the core math and were blocking your current page.
      </p>
      <div className="pill-row">
        {calculator.outputs.map((item) => (
          <span className="pill" key={item}>
            planned: {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CalculatorRuntime({ calculator }: { calculator: CalculatorDefinition }) {
  if (calculator.slug === "top-speed") {
    return <TopSpeedTool />;
  }

  if (calculator.slug === "rollout-ratio") {
    return <RolloutRatioTool />;
  }

  if (calculator.slug === "scale-speed") {
    return <ScaleSpeedTool />;
  }

  if (calculator.slug === "solver") {
    return <SolverTool />;
  }

  if (calculator.slug === "gear-calc") {
    return <GearCalcTool />;
  }

  if (calculator.slug === "charger") {
    return <ChargerTool />;
  }

  if (calculator.slug === "wire-resistance") {
    return <WireResistanceTool />;
  }

  if (calculator.slug === "oil-mixer") {
    return <OilMixerTool />;
  }

  if (calculator.slug === "led") {
    return <LedTool />;
  }

  if (calculator.slug === "bec") {
    return <BecTool />;
  }

  if (calculator.slug === "no-spark") {
    return <NoSparkTool />;
  }

  if (calculator.slug === "speed-amp") {
    return <SpeedAmpTool />;
  }

  if (calculator.slug === "car-setup") {
    return <CarSetupTool />;
  }

  if (calculator.slug === "lipo-wiring") {
    return <LipoWiringTool />;
  }

  if (calculator.slug === "system-wiring") {
    return <SystemWiringTool />;
  }

  if (calculator.slug === "shocks") {
    return <ShockTableTool />;
  }

  if (calculator.slug === "dogbones") {
    return <DogboneTableTool />;
  }

  return <PlaceholderTool calculator={calculator} />;
}
