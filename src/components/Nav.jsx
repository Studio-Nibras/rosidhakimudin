import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);
  const links = [
    { number: "01", label: "WORK", href: "/#work" },
    { number: "02", label: "ABOUT", href: "/#about" },
    { number: "03", label: "CONTACT", href: "/#contact" },
  ];

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      const lastLink = document.querySelector(
        "#mobile-navigation a:last-of-type",
      );
      if (
        event.key === "Tab" &&
        event.shiftKey &&
        document.activeElement === toggleRef.current
      ) {
        event.preventDefault();
        lastLink?.focus();
      } else if (
        event.key === "Tab" &&
        !event.shiftKey &&
        document.activeElement === lastLink
      ) {
        event.preventDefault();
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header
        className={`nav-wrap${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      >
        <nav className="nav shell">
          <Link to="/" className="wordmark" onClick={() => setOpen(false)}>
            ROSID<span>®</span>
          </Link>
          <div className="nav-links">
            {links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <a className="nav-cta" href="mailto:rosidhakimudin@gmail.com">
              LET'S TALK <ArrowUpRight size={13} />
            </a>
          </div>
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            <span className="menu-line menu-line-short" />
            <span className="menu-line menu-line-long" />
          </button>
        </nav>
      </header>
      <div className="nav-spacer" aria-hidden="true" />
      <div
        className={`mobile-menu${open ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="mobile-menu-links" aria-label="Main navigation">
          {links.map((l, index) => (
            <a
              key={l.label}
              href={l.href}
              ref={index === 0 ? firstLinkRef : undefined}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu-number">{l.number} /</span>
              <span className="mobile-menu-label">{l.label}</span>
              <ArrowUpRight className="mobile-menu-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mobile-menu-footer mono">
          <span>SOFTWARE DEVELOPER</span>
          <span>INDONESIA</span>
        </div>
      </div>
    </>
  );
}
