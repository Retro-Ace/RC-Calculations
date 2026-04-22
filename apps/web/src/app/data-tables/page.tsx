const dataTables = [
  "Motor data",
  "Transmission data",
  "Differential data",
  "Tire data",
  "Spur gear data",
  "Shock dimensions",
  "Dogbone dimensions"
];

export default function DataTablesPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Reference data</span>
        <h1>Data tables</h1>
        <p className="lede">
          The original site relied heavily on shared lookup tables. This section is where those
          searchable datasets belong in the rebuild.
        </p>
      </section>
      <section className="section">
        <div className="utility-grid">
          {dataTables.map((table) => (
            <article className="utility-card" key={table}>
              <span className="card-meta">Dataset</span>
              <h3>{table}</h3>
              <p>Planned as filterable reference data for calculators and fitment pages.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

