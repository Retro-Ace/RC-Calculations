export type SiteSectionSlug =
  | "drivetrain-speed"
  | "power-electronics"
  | "setup-handling"
  | "reference";

export type CalculatorSlug =
  | "car-setup"
  | "top-speed"
  | "speed-amp"
  | "rollout-ratio"
  | "solver"
  | "gear-calc"
  | "scale-speed"
  | "bec"
  | "wire-resistance"
  | "led"
  | "no-spark"
  | "lipo-wiring"
  | "system-wiring"
  | "charger"
  | "oil-mixer"
  | "shocks"
  | "dogbones";

export type ReferenceSlug = "radio-explainer" | "glossary" | "units" | "how-to";

export interface CalculatorDefinition {
  slug: CalculatorSlug;
  title: string;
  legacyPage: string;
  summary: string;
  section: Exclude<SiteSectionSlug, "reference"> | "reference";
  kind: "calculator" | "wiring" | "reference-table";
  standalone: boolean;
  inputs: string[];
  outputs: string[];
}

export interface SectionDefinition {
  slug: SiteSectionSlug;
  title: string;
  summary: string;
  href: "/" | "/drivetrain-speed" | "/power-electronics" | "/setup-handling" | "/reference";
}

export type UtilityPageLink =
  | "/"
  | "/drivetrain-speed"
  | "/power-electronics"
  | "/setup-handling"
  | "/reference"
  | "/about"
  | "/calculators"
  | "/data-tables"
  | "/faq"
  | "/guides"
  | "/safety"
  | "/units-conversions"
  | "/feedback";

export interface ReferenceDefinition {
  slug: ReferenceSlug;
  title: string;
  summary: string;
}
