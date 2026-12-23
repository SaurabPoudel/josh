import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "THE DIFFERENCE", href: "#difference" },
  { label: "THE PEOPLE", href: "#people" },
  { label: "OUR STORY", href: "#manifesto" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <a
          className="wordmark"
          href="#top"
          aria-label="JOSH! — home"
          onClick={() => setOpen(false)}
        >
          JOSH<span>!</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#launch">
          GET THE FIRST DROP <ArrowUpRight size={15} strokeWidth={2.5} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>
      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        {links.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <span>0{index + 1}</span> {link.label}
          </a>
        ))}
        <a
          className="mobile-menu-cta"
          href="#launch"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          GET THE FIRST DROP <ArrowUpRight size={17} />
        </a>
      </div>
    </>
  );
}
