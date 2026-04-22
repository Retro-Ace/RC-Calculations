const utilities = [
  "MPH to KPH",
  "LiPo cells to nominal voltage",
  "Tire diameter to circumference",
  "AWG lookup notes",
  "Pitch and module conversions"
];

export default function UnitsConversionsPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Utility layer</span>
        <h1>Units & conversions</h1>
        <p className="lede">
          Lightweight helpers for the numbers people repeatedly need while using the main calculators.
        </p>
      </section>
      <section className="section">
        <div className="utility-grid">
          {utilities.map((utility) => (
            <article className="utility-card" key={utility}>
              <span className="card-meta">Converter</span>
              <h3>{utility}</h3>
              <p>Planned as a compact utility or embedded support block for the main tools.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

