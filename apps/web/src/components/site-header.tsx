import Link from "next/link";

import type { UtilityPageLink } from "../types/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/calculators", label: "Calculators" },
  { href: "/drivetrain-speed", label: "Drivetrain & Speed" },
  { href: "/power-electronics", label: "Power & Electronics" },
  { href: "/setup-handling", label: "Setup & Handling" },
  { href: "/reference", label: "Reference" },
  { href: "/data-tables", label: "Data Tables" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" }
] as const;

const quickLink: { href: UtilityPageLink; label: string } = {
  href: "/guides",
  label: "Start Here"
};

export function SiteHeader() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand-lockup" href="/">
          <strong>RC Calculations</strong>
          <span>Precision field manual for gearing, power, and RC setup</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <Link className="nav-cta" href={quickLink.href}>
          {quickLink.label}
        </Link>
      </div>
    </header>
  );
}
