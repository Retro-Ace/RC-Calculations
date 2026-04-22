import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const calculators = [
  ["car-setup", "Car/Truck Setup Guide", "car_setup.html", "setup-handling", "calculator"],
  ["top-speed", "Top Speed Calculator", "top_speed.html", "drivetrain-speed", "calculator"],
  ["speed-amp", "Battery Power Requirements", "speed_amp.html", "drivetrain-speed", "calculator"],
  ["rollout-ratio", "Rollout Ratio Calculator", "rollout_ratio.html", "drivetrain-speed", "calculator"],
  ["solver", "Random Parameter Solver", "solver.html", "drivetrain-speed", "calculator"],
  ["gear-calc", "Gear Parameter Calculator", "gear_calc.html", "drivetrain-speed", "calculator"],
  ["scale-speed", "Scale Speed Calculator", "scalespeed.html", "drivetrain-speed", "calculator"],
  ["bec", "BEC Calculator", "bec.html", "power-electronics", "calculator"],
  ["wire-resistance", "Power Wire Resistance", "wire_resistance.html", "power-electronics", "calculator"],
  ["led", "LED Calculator", "led.html", "power-electronics", "calculator"],
  ["no-spark", "No Spark Resistor", "nospark.html", "power-electronics", "calculator"],
  ["lipo-wiring", "LiPo Wiring", "lipo.html", "power-electronics", "wiring"],
  ["system-wiring", "System Wiring", "wiring.html", "power-electronics", "wiring"],
  ["charger", "Required Charger Calculator", "chargercalc.html", "power-electronics", "calculator"],
  ["oil-mixer", "Silicone Oil Mixture Calculator", "oil_mixer.html", "power-electronics", "calculator"],
  ["shocks", "Shock Dimension Table", "shocks.html", "setup-handling", "reference-table"],
  ["dogbones", "Dogbone Dimension Table", "dogbones.html", "setup-handling", "reference-table"]
];

for (const [slug, title, legacyPage, section, kind] of calculators) {
  const contentDir = path.join(root, "packages/content/pages/calculators", slug);
  const validationDir = path.join(root, "packages/datasets/validation/test-cases", slug);
  const formulaDir = path.join(root, "packages/datasets/formulas", slug);

  fs.mkdirSync(contentDir, { recursive: true });
  fs.mkdirSync(validationDir, { recursive: true });
  fs.mkdirSync(formulaDir, { recursive: true });

  fs.writeFileSync(
    path.join(contentDir, "page.md"),
    `# ${title}\n\nPlaceholder authored copy for \`${slug}\`.\n`,
    "utf8"
  );
  fs.writeFileSync(
    path.join(contentDir, "schema.json"),
    JSON.stringify(
      {
        slug,
        title,
        legacyPage,
        section,
        kind,
        status: "planned"
      },
      null,
      2
    ) + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(contentDir, "notes.md"),
    `# ${title} Notes\n\n- Legacy source: \`${legacyPage}\`\n- Verification status: pending\n`,
    "utf8"
  );
  fs.writeFileSync(
    path.join(formulaDir, "formula.json"),
    JSON.stringify(
      {
        slug,
        title,
        legacyPage,
        formulaStatus: "pending",
        assumptions: [],
        constants: []
      },
      null,
      2
    ) + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(validationDir, "test-cases.json"),
    JSON.stringify(
      {
        slug,
        cases: []
      },
      null,
      2
    ) + "\n",
    "utf8"
  );
}

console.log(`Scaffolded ${calculators.length} calculator content and dataset definitions.`);
