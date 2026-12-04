"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { navItems, profile } from "@/lib/content";

type Theme = "light" | "dark";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme | null>(null);

  // Le script inline du layout a déjà posé data-theme avant le rendu : on le relit ici.
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  // Échap referme le menu mobile.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Stockage indisponible (navigation privée) : le thème reste valable pour la session.
    }
  };

  const themeLabel =
    theme === null ? "Changer de thème" : theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre";

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden="true">SS</span>
          <span className="brand__name">{profile.shortName}</span>
        </a>

        <nav aria-label="Navigation principale" className="site-nav" id="site-nav" data-open={menuOpen}>
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="site-nav__link" onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            <Icon name="moon" className="icon icon--theme-light" />
            <Icon name="sun" className="icon icon--theme-dark" />
          </button>
          <button
            type="button"
            className="icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
