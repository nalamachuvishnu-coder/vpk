import { useState } from "react";
import data from "../data";

const items = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const initials = data.name.split(" ").map((w) => w[0]).join("");

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="Back to top">{initials}</a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Toggle menu</span>
          <span aria-hidden="true">{open ? "×" : "≡"}</span>
        </button>
        <nav id="nav-menu" className={open ? "nav-links open" : "nav-links"} aria-label="Main">
          {items.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
