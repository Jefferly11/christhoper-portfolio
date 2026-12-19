import { useState, useEffect, useRef } from "react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Illustration", href: "#illustration" },
  { label: "Graphic Design", href: "#graphic-design" },
  { label: "Photography", href: "#photography" },
  { label: "Sertifikat", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenCv }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand-mark" aria-label="Beranda Christhoper Bryan Muliawan">
          <span className="brand-monogram">CBM.</span>
          <span className="brand-sub">Creative Journey</span>
        </a>

        <nav aria-label="Navigasi utama">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-outline btn-compact desktop-only"
            onClick={onOpenCv}
          >
            Preview CV
          </button>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="btn btn-accent btn-compact nav-cv-btn"
          >
            Unduh CV
          </a>
          <button
            ref={triggerRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
      >
        <nav aria-label="Navigasi mobile">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="btn btn-accent"
            style={{ flex: "1 1 160px" }}
            onClick={() => setMenuOpen(false)}
          >
            Unduh CV (PDF)
          </a>
          <button
            type="button"
            className="btn btn-outline"
            style={{ flex: "1 1 140px" }}
            onClick={() => {
              setMenuOpen(false);
              onOpenCv();
            }}
          >
            Preview CV
          </button>
        </div>
      </div>
    </header>
  );
}
