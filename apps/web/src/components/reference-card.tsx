import Link from "next/link";

import type { ReferenceDefinition } from "../types/site";

export function ReferenceCard({ reference }: { reference: ReferenceDefinition }) {
  return (
    <article className="reference-card">
      <span className="card-meta">reference</span>
      <h3>{reference.title}</h3>
      <p>{reference.summary}</p>
      <Link className="card-link" href={`/reference/${reference.slug}`}>
        Read page
      </Link>
    </article>
  );
}

