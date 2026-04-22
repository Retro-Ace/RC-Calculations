import { CalculatorCard } from "../../components/calculator-card";
import { getSectionCalculators } from "../../lib/site-data";

export default function DrivetrainSpeedPage() {
  const calculators = getSectionCalculators("drivetrain-speed");

  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Section</span>
        <h1>Drivetrain & Speed</h1>
        <p className="lede">
          Tools for gearing, rollout, speed estimation, solver workflows, and power-to-speed
          analysis.
        </p>
      </section>
      <section className="section">
        <div className="section-grid">
          {calculators.map((calculator) => (
            <CalculatorCard calculator={calculator} key={calculator.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}

