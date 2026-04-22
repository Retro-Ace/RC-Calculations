export default function AboutPage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">About</span>
        <h1>Why this repo is structured this way.</h1>
        <p className="lede">
          The project is set up to separate authored content, datasets, formulas, and migration
          records so every future calculator port stays auditable and easier to test.
        </p>
      </section>
    </main>
  );
}

