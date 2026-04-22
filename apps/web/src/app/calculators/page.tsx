import { CalculatorCard } from "../../components/calculator-card";
import { calculators } from "../../lib/site-data";

export default function CalculatorsIndexPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Directory</span>
        <h1>All calculators</h1>
        <p className="lede">
          Browse every calculator, wiring configurator, and fitment table in one place.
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

