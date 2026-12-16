import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = [
    { label: "WORK", href: "/#work" },
    { label: "ABOUT", href: "/#about" },
    { label: "CONTACT", href: "/#contact" },
  ];
  return (
    <header className="nav-wrap">
      <nav className="nav shell">
        <Link to="/" className="wordmark" onClick={() => setOpen(false)}>
          ROSID<span>®</span>
        </Link>
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.label} href={location.pathname === "/" ? l.href : l.href}>
              {l.label}
            </a>
          ))}
          <a className="nav-cta" href="mailto:hello@rosyid.dev">
            LET'S TALK <ArrowUpRight size={13} />
          </a>
        </div>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="mobile-menu">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="mailto:hello@rosyid.dev">LET'S TALK ↗</a>
        </div>
      )}
    </header>
  );
}
