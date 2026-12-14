import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/usePortfolio";
import { VersionToggle } from "./VersionToggle";

const NAV_LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "skills", label: "Skills" },
  { id: "diseno", label: "Diseño" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "contacto", label: "Contacto" },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar({ onShowLegacy, onShowCurrent, legacyOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a className="nav__logo" href="#inicio" onClick={closeMenu}>
          {profile.brand}
        </a>

        <nav
          id="menu-principal"
          className={`nav__menu ${open ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? "is-active" : ""}
                  aria-current={active === link.id ? "true" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <VersionToggle
            legacyOpen={legacyOpen}
            onShowLegacy={() => {
              closeMenu();
              onShowLegacy();
            }}
            onShowCurrent={() => {
              closeMenu();
              onShowCurrent();
            }}
          />
          <a
            className="btn btn--primary nav__cta"
            href="#contacto"
            onClick={closeMenu}
          >
            Hablemos
          </a>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
        </button>
      </div>
    </header>
  );
}
