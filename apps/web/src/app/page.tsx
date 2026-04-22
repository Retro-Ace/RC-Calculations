import Link from "next/link";

import { CalculatorCard } from "../components/calculator-card";
import { ReferenceCard } from "../components/reference-card";
import {
  calculators,
  popularCalculatorSlugs,
  quickJobs,
  references,
  sections,
  utilityPages
} from "../lib/site-data";

export default function HomePage() {
  const popularSet = new Set<string>(popularCalculatorSlugs);
  const popularTools = calculators.filter((calculator) => popularSet.has(calculator.slug));

  return (
    <main>
      <section className="hero">
        <div className="hero-stage">
          <div className="content-width hero-grid">
            <div>
              <span className="eyebrow">Precision workshop</span>
              <h1>Pick gearing, size power, wire safely, and compare RC parts faster.</h1>
              <p className="lede">
                RC Calculations turns the original Script Asylum toolbox into a more modern field
                manual for speed runs, brushless setups, battery systems, and fitment research.
              </p>
              <div className="hero-actions">
                <Link className="hero-button hero-button-primary" href="/calculators">
                  Browse calculators
                </Link>
                <Link className="hero-button" href="/guides">
                  Explore guides
                </Link>
              </div>
            </div>

            <div className="hero-panel hero-showcase">
              <div>
                <strong>Popular jobs</strong>
                <p>Jump into the tools hobbyists reach for most when building, tuning, and troubleshooting.</p>
              </div>
              <div className="metric-grid">
                <div className="metric">
                  <b>Top Speed</b>
                  <span>Estimate theoretical MPH from KV, voltage, and gearing.</span>
                </div>
                <div className="metric">
                  <b>Charger</b>
                  <span>Work out charger wattage and supply requirements for your pack.</span>
                </div>
                <div className="metric">
                  <b>Wire Loss</b>
                  <span>Check voltage drop and heating before current becomes a problem.</span>
                </div>
                <div className="metric">
                  <b>Fitment</b>
                  <span>Compare shocks and dogbones without guessing from brand names alone.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="section-heading">
            <h2>Choose your job</h2>
            <p className="lede">
              Start from the task you are trying to solve instead of hunting through a flat index.
            </p>
          </div>
          <div className="job-grid">
            {quickJobs.map((job) => (
              <Link className="job-card" href={job.href} key={job.title}>
                <span className="card-meta">Workflow</span>
                <h3>{job.title}</h3>
                <p>{job.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="section-heading">
            <h2>Popular tools</h2>
            <p className="lede">
              Fast entry points for the calculators and fitment tables people use most often.
            </p>
          </div>
          <div className="section-grid">
            {popularTools.map((calculator) => (
              <CalculatorCard calculator={calculator} key={calculator.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="section-heading">
            <h2>Browse by section</h2>
            <p className="lede">
              Each section groups related tools, reference content, and future dataset-backed pickers.
            </p>
          </div>
          <div className="section-grid">
            {sections.map((section) => (
              <article className="section-panel section-card" key={section.slug}>
                <span className="card-meta">Section</span>
                <h3>{section.title}</h3>
                <p>{section.summary}</p>
                <Link className="card-link" href={section.href}>
                  Explore section
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="trust-band">
            <div>
              <span className="card-meta">Trust & accuracy</span>
              <h2>Built like a real workshop reference, not a mystery calculator.</h2>
            </div>
            <div className="trust-list">
              <p>Formula assumptions are being separated from page copy for cleaner verification.</p>
              <p>Legacy source pages are tracked in a migration ledger so parity work stays visible.</p>
              <p>Safety-heavy topics like LiPo wiring, BEC heat, and hookup spark get dedicated treatment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="section-heading">
            <h2>Guides, help, and utilities</h2>
            <p className="lede">
              The original site worked because it paired calculators with explainers, data tables,
              and help pages. This layer is now explicit.
            </p>
          </div>
          <div className="utility-grid">
            {utilityPages.map((page) => (
              <Link className="utility-card" href={page.href} key={page.href}>
                <span className="card-meta">Utility page</span>
                <h3>{page.title}</h3>
                <p>{page.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content-width">
          <div className="section-heading">
            <h2>Reference layer</h2>
            <p className="lede">
              Educational pages, glossary content, and unit explainers stay close to the tools so
              users can actually interpret the outputs.
            </p>
          </div>
          <div className="section-grid">
            {references.map((reference) => (
              <ReferenceCard key={reference.slug} reference={reference} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
