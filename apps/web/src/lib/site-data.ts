import type {
  CalculatorDefinition,
  ReferenceDefinition,
  SectionDefinition,
  UtilityPageLink
} from "../types/site";

export const sections: SectionDefinition[] = [
  {
    slug: "drivetrain-speed",
    title: "Drivetrain & Speed",
    summary: "Gearing, rollout, solver tools, scale speed, and power-to-speed analysis.",
    href: "/drivetrain-speed"
  },
  {
    slug: "power-electronics",
    title: "Power & Electronics",
    summary: "Battery, wiring, BEC, charger, LED, and hookup-resistor calculations.",
    href: "/power-electronics"
  },
  {
    slug: "setup-handling",
    title: "Setup & Handling",
    summary: "Vehicle recommendation tools and fitment references for shocks and dogbones.",
    href: "/setup-handling"
  },
  {
    slug: "reference",
    title: "Reference",
    summary: "Guides, glossary, unit notes, and hobby explainers with light tooling.",
    href: "/reference"
  }
];

export const calculators: CalculatorDefinition[] = [
  {
    slug: "car-setup",
    title: "Car/Truck Setup Guide",
    legacyPage: "car_setup.html",
    summary: "Guided baseline recommendations for motor KV, battery voltage, and gearing.",
    section: "setup-handling",
    kind: "calculator",
    standalone: true,
    inputs: ["desired speed", "vehicle weight", "gear ratios", "spur gear", "tire diameter"],
    outputs: ["motor KV", "battery voltage", "pinion tooth count", "estimated speed"]
  },
  {
    slug: "top-speed",
    title: "Top Speed Calculator",
    legacyPage: "top_speed.html",
    summary: "Estimate theoretical maximum vehicle speed from gearing, voltage, KV, and tire size.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: true,
    inputs: ["diff ratio", "transmission ratio", "spur", "pinion", "battery voltage", "KV", "tire diameter"],
    outputs: ["rollout", "motor speed", "vehicle speed", "torque", "power"]
  },
  {
    slug: "speed-amp",
    title: "Battery Power Requirements",
    legacyPage: "speed_amp.html",
    summary: "Find the power and amperage required to hit a speed target in a given time.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: false,
    inputs: ["vehicle size", "gearing", "drive config", "voltage", "target speed", "time to speed"],
    outputs: ["input power", "current", "motor torque", "required KV"]
  },
  {
    slug: "rollout-ratio",
    title: "Rollout Ratio Calculator",
    legacyPage: "rollout_ratio.html",
    summary: "Solve missing gearing or tire values from rollout ratio.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: false,
    inputs: ["diff ratio", "transmission ratio", "spur", "pinion", "tire diameter"],
    outputs: ["rollout ratio"]
  },
  {
    slug: "solver",
    title: "Random Parameter Solver",
    legacyPage: "solver.html",
    summary: "Leave one value blank and solve for the missing drivetrain or speed variable.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: false,
    inputs: ["ratios", "spur", "pinion", "voltage", "KV", "tire diameter", "top speed"],
    outputs: ["unknown field value"]
  },
  {
    slug: "gear-calc",
    title: "Gear Parameter Calculator",
    legacyPage: "gear_calc.html",
    summary: "Solve gear diameter, pitch, tooth count, and shaft distance relationships.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: false,
    inputs: ["tooth count", "diameter", "pitch"],
    outputs: ["gear diameter", "gear tooth count", "gear pitch", "shaft distance"]
  },
  {
    slug: "scale-speed",
    title: "Scale Speed Calculator",
    legacyPage: "scalespeed.html",
    summary: "Convert actual speed to true scale speed rather than simple scale multiplication.",
    section: "drivetrain-speed",
    kind: "calculator",
    standalone: false,
    inputs: ["vehicle scale", "actual speed"],
    outputs: ["scale speed"]
  },
  {
    slug: "bec",
    title: "BEC Calculator",
    legacyPage: "bec.html",
    summary: "Compare linear and switching BEC behavior with heat and efficiency considerations.",
    section: "power-electronics",
    kind: "calculator",
    standalone: false,
    inputs: ["battery voltage", "output voltage", "load current"],
    outputs: ["power loss", "heat", "efficiency"]
  },
  {
    slug: "wire-resistance",
    title: "Power Wire Resistance",
    legacyPage: "wire_resistance.html",
    summary: "Model voltage drop, resistance, and wire heating for RC power wiring.",
    section: "power-electronics",
    kind: "calculator",
    standalone: false,
    inputs: ["supply voltage", "wire gauge", "wire length", "current"],
    outputs: ["voltage available", "voltage drop", "wire resistance", "power dissipation"]
  },
  {
    slug: "led",
    title: "LED Calculator",
    legacyPage: "led.html",
    summary: "Calculate resistor values, current draw, and layout guidance for LED strings.",
    section: "power-electronics",
    kind: "calculator",
    standalone: false,
    inputs: ["layout", "number of LEDs", "supply voltage", "forward voltage", "forward current"],
    outputs: ["resistor value", "power rating", "total current draw"]
  },
  {
    slug: "no-spark",
    title: "No Spark Resistor",
    legacyPage: "nospark.html",
    summary: "Size a pre-charge resistor and document safe hookup sequences for ESC capacitors.",
    section: "power-electronics",
    kind: "calculator",
    standalone: false,
    inputs: ["battery voltage", "charge time", "ESC capacitance"],
    outputs: ["resistor value", "charge curve"]
  },
  {
    slug: "lipo-wiring",
    title: "LiPo Wiring",
    legacyPage: "lipo.html",
    summary: "Document cell series/parallel relationships, balance leads, and pack wiring layouts.",
    section: "power-electronics",
    kind: "wiring",
    standalone: false,
    inputs: ["series count", "parallel count", "cell specs"],
    outputs: ["pack voltage", "capacity", "discharge current"]
  },
  {
    slug: "system-wiring",
    title: "System Wiring",
    legacyPage: "wiring.html",
    summary: "Show system wiring variations for ESC, BEC, receiver pack, fan, and battery options.",
    section: "power-electronics",
    kind: "wiring",
    standalone: false,
    inputs: ["ESC type", "receiver power mode", "battery pack layout", "fan count", "LVC mode"],
    outputs: ["wiring diagram", "connection notes"]
  },
  {
    slug: "charger",
    title: "Required Charger Calculator",
    legacyPage: "chargercalc.html",
    summary: "Calculate minimum charger specs and matching power-supply requirements.",
    section: "power-electronics",
    kind: "calculator",
    standalone: true,
    inputs: ["series cells", "cell type", "capacity", "charge C rating"],
    outputs: ["charger requirements", "power supply current at output voltages"]
  },
  {
    slug: "oil-mixer",
    title: "Silicone Oil Mixture Calculator",
    legacyPage: "oil_mixer.html",
    summary: "Blend two silicone oil viscosities to reach a target mixture value.",
    section: "power-electronics",
    kind: "calculator",
    standalone: false,
    inputs: ["fluid A viscosity", "fluid B viscosity", "target viscosity"],
    outputs: ["mixing percentage A", "mixing percentage B"]
  },
  {
    slug: "shocks",
    title: "Shock Dimension Table",
    legacyPage: "shocks.html",
    summary: "Reference table for comparing shock dimensions and compatibility.",
    section: "setup-handling",
    kind: "reference-table",
    standalone: false,
    inputs: ["selected shock row"],
    outputs: ["dimension callouts", "fitment reference"]
  },
  {
    slug: "dogbones",
    title: "Dogbone Dimension Table",
    legacyPage: "dogbones.html",
    summary: "Reference table for dogbone dimensions and compatible replacements.",
    section: "setup-handling",
    kind: "reference-table",
    standalone: false,
    inputs: ["selected dogbone row"],
    outputs: ["dimension callouts", "fitment reference"]
  }
];

export const references: ReferenceDefinition[] = [
  {
    slug: "radio-explainer",
    title: "How R/C Radios Work",
    summary: "PWM basics, EPA, trim, signal behavior, and radio-system concepts."
  },
  {
    slug: "glossary",
    title: "Glossary",
    summary: "Plain-English definitions for RC, gearing, and electrical terms used across the site."
  },
  {
    slug: "units",
    title: "Units & Conversions",
    summary: "Cross-reference page for common unit assumptions, conversions, and rounding notes."
  },
  {
    slug: "how-to",
    title: "How-To Pages",
    summary: "Instructional pages, troubleshooting notes, and educational support content."
  }
];

export const popularCalculatorSlugs = [
  "top-speed",
  "car-setup",
  "charger",
  "wire-resistance",
  "led",
  "shocks"
] as const;

export const quickJobs: Array<{
  title: string;
  summary: string;
  href: UtilityPageLink;
}> = [
  {
    title: "Find gearing",
    summary: "Jump into top speed, rollout, solver, and gear sizing tools.",
    href: "/drivetrain-speed"
  },
  {
    title: "Size power systems",
    summary: "Calculate charger requirements, BEC overhead, and wire losses.",
    href: "/power-electronics"
  },
  {
    title: "Compare parts",
    summary: "Use shock and dogbone fitment tables for replacement planning.",
    href: "/setup-handling"
  },
  {
    title: "Learn the basics",
    summary: "Read guides, glossary entries, and radio-system explainers.",
    href: "/guides"
  }
];

export const utilityPages: Array<{
  title: string;
  href: UtilityPageLink;
  summary: string;
}> = [
  {
    title: "Calculators",
    href: "/calculators",
    summary: "Browse every tool in one place with section grouping."
  },
  {
    title: "Data Tables",
    href: "/data-tables",
    summary: "Motor, tire, spur, transmission, and fitment reference tables."
  },
  {
    title: "FAQ",
    href: "/faq",
    summary: "Formula assumptions, XML data notes, and common usage answers."
  },
  {
    title: "Guides",
    href: "/guides",
    summary: "Practical walkthroughs for gearing, BEC sizing, and pack wiring."
  },
  {
    title: "Safety",
    href: "/safety",
    summary: "Warnings and best practices for LiPo packs, hookups, and high current."
  },
  {
    title: "Units & Conversions",
    href: "/units-conversions",
    summary: "Common RC conversion helpers and interpretation notes."
  },
  {
    title: "Feedback",
    href: "/feedback",
    summary: "Report missing data, wrong specs, or request new calculators."
  }
];

export function getSectionCalculators(sectionSlug: SectionDefinition["slug"]) {
  return calculators.filter((calculator) => calculator.section === sectionSlug);
}

export function getCalculatorBySlug(slug: string) {
  return calculators.find((calculator) => calculator.slug === slug);
}

export function getReferenceBySlug(slug: string) {
  return references.find((reference) => reference.slug === slug);
}
