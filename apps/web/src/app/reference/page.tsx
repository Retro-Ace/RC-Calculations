import { ReferenceCard } from "../../components/reference-card";
import { references } from "../../lib/site-data";

export default function ReferencePage() {
  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Section</span>
        <h1>Reference</h1>
        <p className="lede">
          Guides, glossary entries, unit notes, and educational support pages for the broader toolset.
        </p>
      </section>
      <section className="section">
        <div className="section-grid">
          {references.map((reference) => (
            <ReferenceCard key={reference.slug} reference={reference} />
          ))}
        </div>
      </section>
    </main>
  );
}

