import { useEffect, useState } from "react";
import { navLinks, profile } from "./../../data/portfolio";
import { useScrollState } from "./hooks";
const ids = navLinks.map((l) => l.id);
export function Nav() {
  const { active, progress, scrolled } = useScrollState(ids);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <span className="nav__logo-mark">R</span>
          <span className="nav__logo-text">
            {profile.firstName}
            <span className="accent">.</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {navLinks.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav__link ${active === l.id ? "is-active" : ""}`}
              style={{ ["--i"]: i }}
              onClick={() => setOpen(false)}
            >
              <span className="nav__link-num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline btn--sm nav__cta"
          >
            Resume
          </a>
        </nav>

        <button
          className="nav__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
