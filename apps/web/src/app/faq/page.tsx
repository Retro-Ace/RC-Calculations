const faqs = [
  "How accurate are the speed estimates?",
  "Why does real-world speed come in lower than the calculator?",
  "What data is shared across the calculators?",
  "How should XML or table data be contributed later?",
  "Which inputs matter most for a first-pass estimate?"
];

export default function FaqPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Help</span>
        <h1>FAQ</h1>
        <p className="lede">
          Formula assumptions, workflow notes, and the practical caveats behind the tools.
        </p>
      </section>
      <section className="section">
        <div className="utility-grid">
          {faqs.map((item) => (
            <article className="utility-card" key={item}>
              <span className="card-meta">FAQ</span>
              <h3>{item}</h3>
              <p>Planned as a first-class help article, not just tooltip spillover.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

