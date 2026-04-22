import { notFound } from "next/navigation";

import { getReferenceBySlug } from "../../../lib/site-data";

interface ReferencePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ReferenceDetailPage({ params }: ReferencePageProps) {
  const { slug } = await params;
  const reference = getReferenceBySlug(slug);

  if (!reference) {
    notFound();
  }

  const copy: Record<string, { intro: string; bullets: string[] }> = {
    "radio-explainer": {
      intro: "Radio-system behavior pages should explain PWM timing, trim, EPA, reversing, and what the receiver is actually seeing.",
      bullets: ["PWM signal basics", "Trim and endpoint concepts", "Reversing and servo direction", "Interactive demos planned"]
    },
    glossary: {
      intro: "The glossary should define RC and electrical terms consistently across calculators and guides.",
      bullets: ["KV", "Rollout", "BEC", "C-rating"]
    },
    units: {
      intro: "Units pages should help users convert and interpret values before they even touch a calculator.",
      bullets: ["MPH and KPH", "LiPo cell counts", "Tire diameter and circumference", "Pitch and module"]
    },
    "how-to": {
      intro: "How-to pages should be concrete and task-based, like choosing gearing or sizing a charger.",
      bullets: ["How to choose gearing", "How to size a charger", "How to wire packs safely", "How to compare BEC options"]
    }
  };
  const content = copy[slug] ?? { intro: "Reference content is being expanded.", bullets: [] };

  return (
    <main className="content-width">
      <section className="page-hero">
        <span className="eyebrow">Reference</span>
        <h1>{reference.title}</h1>
        <p className="lede">{reference.summary}</p>
      </section>
      <section className="detail-layout">
        <article className="detail-panel">
          <strong>Content model</strong>
          <p>{content.intro}</p>
          <div className="pill-row">
            {content.bullets.map((item) => (
              <span className="pill" key={item}>
                {item}
              </span>
            ))}
          </div>
        </article>
        <aside className="detail-panel">
          <strong>Migration note</strong>
          <p>Keep educational pages distinct from calculator implementations and wire them through the migration ledger.</p>
        </aside>
      </section>
    </main>
  );
}
