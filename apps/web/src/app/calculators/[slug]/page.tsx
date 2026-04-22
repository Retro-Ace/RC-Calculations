import { notFound } from "next/navigation";

import { CalculatorRuntime } from "../../../components/calculator-runtime";
import { getCalculatorBySlug } from "../../../lib/site-data";

interface CalculatorPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CalculatorPage({ params }: CalculatorPageProps) {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);

  if (!calculator) {
    notFound();
  }

  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">{calculator.section.replace("-", " ")}</span>
        <h1>{calculator.title}</h1>
        <p className="lede">{calculator.summary}</p>
      </section>

      <section className="detail-layout">
        <article className="detail-panel">
          <strong>Calculator scope</strong>
          <p>
            This page now renders live calculator UI where the formula module exists. Structured
            content, formula definitions, notes, and validation cases still stay separated in the
            repo so the math remains auditable.
          </p>
          <div className="pill-row">
            {calculator.inputs.map((item) => (
              <span className="pill" key={item}>
                input: {item}
              </span>
            ))}
          </div>
        </article>

        <aside className="detail-panel">
          <strong>Outputs</strong>
          <div className="pill-row">
            {calculator.outputs.map((item) => (
              <span className="pill" key={item}>
                {item}
              </span>
            ))}
          </div>
          <p>Legacy source: {calculator.legacyPage}</p>
          <p>{calculator.standalone ? "Anchor page" : "Section-linked tool"}</p>
        </aside>
      </section>

      <CalculatorRuntime calculator={calculator} />
    </main>
  );
}
