import Link from "next/link";

import { utilityPages } from "../lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width">
        <div className="footer-grid">
          <div>
            <h3>RC Calculations</h3>
            <p>
              Built to help you size gearing, plan power systems, wire safely, and compare fitment
              data without digging through scattered hobby forum math.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              {utilityPages.map((page) => (
                <Link href={page.href} key={page.href}>
                  {page.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Method</h3>
            <p>
              Every page is being rebuilt with separated formulas, datasets, content, diagrams, and
              migration records so the math can be verified instead of hand-waved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
