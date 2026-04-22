import { CalculatorCard } from "../../components/calculator-card";
import { getSectionCalculators } from "../../lib/site-data";

export default function PowerElectronicsPage() {
  const calculators = getSectionCalculators("power-electronics");

  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Section</span>
        <h1>Power & Electronics</h1>
        <p className="lede">
          Battery, charger, BEC, wire, LED, and hookup-resistor tooling with structured diagram support.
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

