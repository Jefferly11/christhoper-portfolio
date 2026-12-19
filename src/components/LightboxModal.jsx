import { useEffect, useRef } from "react";

export default function LightboxModal({ work, works, onClose, onSelect }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!work) return;
    closeBtnRef.current?.focus();

    const currentIndex = works.findIndex((w) => w.id === work.id);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && works.length > 1) {
        onSelect(works[(currentIndex + 1) % works.length]);
      }
      if (e.key === "ArrowLeft" && works.length > 1) {
        onSelect(works[(currentIndex - 1 + works.length) % works.length]);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [work, works, onClose, onSelect]);

  if (!work) return null;

  const currentIndex = works.findIndex((w) => w.id === work.id);
  const prevWork = works[(currentIndex - 1 + works.length) % works.length];
  const nextWork = works[(currentIndex + 1) % works.length];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--teal-text)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {work.subLabel}
            </span>
            <h2 id="lightbox-title">{work.title}</h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-outline btn-compact"
            onClick={onClose}
            aria-label="Tutup pratinjau karya"
          >
            Tutup (Esc)
          </button>
        </div>

        <div className="modal-body">
          <div className="lightbox-stage">
            <img
              src={work.image}
              alt={work.title}
              width={work.width}
              height={work.height}
            />
          </div>
          <div>
            <p style={{ margin: "0 0 12px", color: "var(--ink-soft)", fontSize: "0.98rem" }}>
              {work.description}
            </p>
            {work.isCertificate ? (
              <div className="work-tools">
                <span className="work-tool-pill">Penerbit: {work.issuer}</span>
                <span className="work-tool-pill">Tanggal: {work.date}</span>
                {work.credentialId && (
                  <span className="work-tool-pill">ID: {work.credentialId}</span>
                )}
              </div>
            ) : (
              <div className="work-tools">
                {(work.tools || []).map((tool) => (
                  <span key={tool} className="work-tool-pill">
                    Created using: {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-outline btn-compact"
            onClick={() => onSelect(prevWork)}
          >
            {work.isCertificate ? "Sertifikat Sebelumnya" : "Karya Sebelumnya"}
          </button>
          <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--ink-muted)" }}>
            {currentIndex + 1} / {works.length}
          </span>
          <button
            type="button"
            className="btn btn-primary btn-compact"
            onClick={() => onSelect(nextWork)}
          >
            {work.isCertificate ? "Sertifikat Berikutnya" : "Karya Berikutnya"}
          </button>
        </div>
      </div>
    </div>
  );
}
