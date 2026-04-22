const safetyTopics = [
  "LiPo handling and balance lead safety",
  "BEC heat and current limits",
  "Connector spark and pre-charge resistor use",
  "High-speed estimation vs real-world vehicle safety"
];

export default function SafetyPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Safety</span>
        <h1>Safety notes</h1>
        <p className="lede">
          Battery systems, connectors, and high-current setups need persistent warnings, not buried disclaimers.
        </p>
      </section>
      <section className="section">
        <div className="utility-grid">
          {safetyTopics.map((topic) => (
            <article className="utility-card" key={topic}>
              <span className="card-meta">Safety</span>
              <h3>{topic}</h3>
              <p>Planned as a reusable warning and best-practice layer across the site.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

