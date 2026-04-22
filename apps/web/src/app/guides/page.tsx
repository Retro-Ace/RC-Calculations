const guides = [
  "How to choose gearing",
  "How to size a charger and power supply",
  "How to compare linear vs switching BECs",
  "How series and parallel battery wiring changes pack behavior",
  "How to interpret KV, voltage, rollout, and speed together"
];

export default function GuidesPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Learning hub</span>
        <h1>Guides</h1>
        <p className="lede">
          Turn one-off calculator outputs into better decisions with practical how-to pages.
        </p>
      </section>
      <section className="section">
        <div className="utility-grid">
          {guides.map((guide) => (
            <article className="utility-card" key={guide}>
              <span className="card-meta">Guide</span>
              <h3>{guide}</h3>
              <p>Planned as structured reference content tied to the related calculators.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

