export default function FeedbackPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Feedback</span>
        <h1>Report missing data or request a tool.</h1>
        <p className="lede">
          A good hobby utility site needs a fast way to flag wrong specs, missing rows, or feature requests.
        </p>
      </section>
      <section className="section">
        <div className="detail-panel">
          <strong>Planned intake categories</strong>
          <div className="pill-row">
            <span className="pill">Wrong formula result</span>
            <span className="pill">Missing table row</span>
            <span className="pill">Need new calculator</span>
            <span className="pill">Need clearer safety note</span>
          </div>
        </div>
      </section>
    </main>
  );
}
