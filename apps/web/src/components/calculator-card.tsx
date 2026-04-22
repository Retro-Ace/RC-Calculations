import Link from "next/link";

import type { CalculatorDefinition } from "../types/site";

export function CalculatorCard({ calculator }: { calculator: CalculatorDefinition }) {
  return (
    <article className="calculator-card">
      <span className="card-meta">
        {calculator.kind} · {calculator.legacyPage}
      </span>
      <h3>{calculator.title}</h3>
      <p>{calculator.summary}</p>
      <div className="pill-row">
        {calculator.inputs.slice(0, 3).map((item) => (
          <span className="pill" key={item}>
            {item}
          </span>
        ))}
      </div>
      <Link className="card-link" href={`/calculators/${calculator.slug}`}>
        Open page
      </Link>
    </article>
  );
}

