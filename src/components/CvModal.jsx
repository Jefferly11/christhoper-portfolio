import { useEffect, useRef } from "react";
import { PROFILE, EDUCATION, EXPERIENCE } from "../data/portfolioData";

export default function CvModal({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: "780px" }}>
        <div className="modal-header">
          <div>
            <span
              style={{
                fontSize: "0.76rem",
                fontWeight: 700,
                color: "var(--teal-text)",
                textTransform: "uppercase",
              }}
            >
              Curriculum Vitae
            </span>
            <h2 id="cv-modal-title">{PROFILE.name}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="btn btn-outline btn-compact"
            onClick={onClose}
            aria-label="Tutup ringkasan CV"
          >
            Tutup (Esc)
          </button>
        </div>

        <div className="modal-body">
          <div
            style={{
              background: "var(--ink)",
              color: "var(--paper)",
              padding: "18px 20px",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <p style={{ margin: "0 0 4px", fontWeight: 800, fontSize: "1.1rem" }}>
              {PROFILE.role} ({PROFILE.university})
            </p>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "#dcd6c8" }}>
              {PROFILE.contact.phoneDisplay} | {PROFILE.contact.email} |{" "}
              {PROFILE.contact.instagramHandle}
            </p>
          </div>

          <div>
            <h3 style={{ margin: "0 0 8px", fontSize: "0.95rem", color: "var(--teal-text)" }}>
              WORK &amp; ORGANIZATION EXPERIENCE
            </h3>
            <div style={{ display: "grid", gap: "10px" }}>
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: "12px 14px",
                    background: "var(--paper-card)",
                    border: "1.5px solid var(--border-soft)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                    <strong>{item.organization}</strong>
                    <span style={{ color: "var(--teal-text)", fontWeight: 700, fontSize: "0.86rem" }}>
                      {item.period}
                    </span>
                  </div>
                  <div style={{ fontStyle: "italic", color: "var(--orange-text)", fontSize: "0.88rem", fontWeight: 600 }}>
                    {item.role}
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "var(--ink-soft)" }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ margin: "0 0 8px", fontSize: "0.95rem", color: "var(--teal-text)" }}>
              EDUCATIONAL ATTAINMENT
            </h3>
            <div style={{ display: "grid", gap: "8px" }}>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                    padding: "10px 14px",
                    background: "var(--paper-card)",
                    border: "1.5px solid var(--border-soft)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div>
                    <strong>{edu.institution}</strong>{" "}
                    <span style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
                      ({edu.subtitle})
                    </span>
                  </div>
                  <span style={{ color: "var(--orange-text)", fontWeight: 700, fontSize: "0.86rem" }}>
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>
            Format: A4 PDF siap cetak dan ATS-friendly
          </span>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="btn btn-accent"
          >
            Unduh CV PDF Sekarang
          </a>
        </div>
      </div>
    </div>
  );
}
