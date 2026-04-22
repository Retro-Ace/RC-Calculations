import { CalculatorCard } from "../../components/calculator-card";
import { getSectionCalculators } from "../../lib/site-data";

export default function SetupHandlingPage() {
  const calculators = getSectionCalculators("setup-handling");

  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Section</span>
        <h1>Setup & Handling</h1>
        <p className="lede">
          Guided setup recommendations and fitment reference tables for shocks and dogbones.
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

