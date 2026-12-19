import { useState, useMemo, useEffect } from "react";
import { useScrollMotion } from "./hooks/useScrollMotion";
import {
  PROFILE,
  EDUCATION,
  EXPERIENCE,
  ILLUSTRATION_WORKS,
  GRAPHIC_DESIGN_WORKS,
  PHOTOGRAPHY_WORKS,
  CERTIFICATES,
  ALL_WORKS,
} from "./data/portfolioData";
import Navbar from "./components/Navbar";
import LightboxModal from "./components/LightboxModal";
import CvModal from "./components/CvModal";
import {
  MegaMendungCloud,
  SpiralSun,
  CrownOrnament,
  PinkFlower,
  OrangeSunburst,
  BraidedRopeConnector,
  OctopusTentacle,
  ExclamationBadge,
  OrangeArch,
} from "./components/Ornaments";

const ILLUST_FILTERS = [
  { id: "all", label: "Semua Ilustrasi" },
  { id: "artwork", label: "Artwork & Poster" },
  { id: "character", label: "Character & Comic" },
  { id: "assets", label: "Assets & Stickers" },
];

const GD_FILTERS = [
  { id: "all", label: "Semua Desain Grafis" },
  { id: "posters", label: "Poster" },
  { id: "branding", label: "Branding (Nextone)" },
  { id: "packaging", label: "Packaging (Fin Tastic)" },
  { id: "logos", label: "Graphic Logo" },
  { id: "merchandise", label: "Merchandise" },
  { id: "clothing", label: "Clothing" },
];

const CERT_FILTERS = [
  { id: "all", label: "Semua Sertifikat" },
  { id: "award", label: "Penghargaan & HAKI" },
  { id: "leadership", label: "Kepemimpinan & Panitia" },
  { id: "seminar", label: "Seminar & Pelatihan" },
];

function sanitizeText(value) {
  return String(value || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 800);
}

export default function App() {
  const [illustFilter, setIllustFilter] = useState("all");
  const [gdFilter, setGdFilter] = useState("all");
  const [certFilter, setCertFilter] = useState("all");
  const [activeWork, setActiveWork] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  // Interactive fun states for PDF ornaments
  const [flowerBlooms, setFlowerBlooms] = useState(0);
  const [shutterCount, setShutterCount] = useState(0);
  const [flashActive, setFlashActive] = useState(false);
  const [copiedField, setCopiedField] = useState("");

  // Contact form state
  const [formState, setFormState] = useState({ name: "", email: "", message: "", honey: "" });
  const [formError, setFormError] = useState("");
  const [formSending, setFormSending] = useState(false);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("motion-paused", motionPaused);
  }, [motionPaused]);

  useScrollMotion(motionPaused, `${illustFilter}-${gdFilter}-${certFilter}`);

  const filteredIllustrations = useMemo(() => {
    if (illustFilter === "all") return ILLUSTRATION_WORKS;
    return ILLUSTRATION_WORKS.filter((item) => item.subCategory === illustFilter);
  }, [illustFilter]);

  const filteredGraphicDesign = useMemo(() => {
    if (gdFilter === "all") return GRAPHIC_DESIGN_WORKS;
    return GRAPHIC_DESIGN_WORKS.filter((item) => item.subCategory === gdFilter);
  }, [gdFilter]);

  const filteredCertificates = useMemo(() => {
    if (certFilter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((item) => item.category === certFilter);
  }, [certFilter]);

  const triggerShutter = () => {
    setShutterCount((prev) => prev + 1);
    if (!motionPaused) {
      setFlashActive(true);
      setTimeout(() => setFlashActive(false), 320);
    }
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setCopiedField(`${label}-fallback`);
      setTimeout(() => setCopiedField(""), 2000);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formSending) return;

    // Honeypot spam trap
    if (formState.honey) return;

    const cleanName = sanitizeText(formState.name);
    const cleanEmail = sanitizeText(formState.email);
    const cleanMessage = sanitizeText(formState.message);

    if (cleanName.length < 2) {
      setFormError("Mohon isi nama kamu minimal 2 karakter.");
      setFormSent(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError("Mohon masukkan alamat email yang valid.");
      setFormSent(false);
      return;
    }
    if (cleanMessage.length < 8) {
      setFormError("Tuliskan pesan singkat minimal 8 karakter agar konteksnya jelas.");
      setFormSent(false);
      return;
    }

    setFormError("");
    setFormSent(false);
    setFormSending(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.contact.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
            _replyto: cleanEmail,
            _subject: `Pesan Portofolio Baru dari ${cleanName}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false") {
        throw new Error(data.message || "Gagal mengirim email.");
      }

      setFormSent(true);
      setFormState({ name: "", email: "", message: "", honey: "" });
    } catch {
      setFormError(
        `Pengiriman otomatis sedang terkendala jaringan. Kamu bisa klik tombol Chat WhatsApp atau kirim langsung ke ${PROFILE.contact.email}.`
      );
    } finally {
      setFormSending(false);
    }
  };

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      {flashActive && <div className="camera-flash" aria-hidden="true" />}

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" />
      </div>

      <Navbar onOpenCv={() => setCvOpen(true)} />

      <main id="main-content">
        {/* ================================================================
            SECTION 1: HERO COVER (PDF p.1 Staggered PORTFOLIO + Ornaments)
           ================================================================ */}
        <section className="hero-section" aria-label="Sampul Portofolio">
          <div className="hero-cloud-tr">
            <MegaMendungCloud width={185} note="Awan Mega Mendung dari sampul PDF" />
          </div>
          <div className="hero-cloud-bl">
            <MegaMendungCloud width={175} flip note="Klik ornamen lain di halaman ini!" />
          </div>

          <div className="container hero-inner">
            <p className="hero-kicker">{PROFILE.tagline}</p>

            <div className="hero-stage">
              <h1 className="hero-title" aria-label="Portfolio Christhoper Bryan Muliawan">
                <span className="hero-letter">P</span>
                <span className="hero-letter drop">O</span>
                <span className="hero-letter has-bar">R</span>
                <span className="hero-letter tall hero-letter-flower">
                  T
                  <button
                    type="button"
                    className="ornament-btn hero-flower-pin"
                    onClick={() => setFlowerBlooms((n) => n + 1)}
                    aria-label="Putar ornamen bunga biru cat air"
                    title="Klik bunga biru"
                  >
                    <img
                      src="/assets/hero-blue-flower.webp"
                      alt=""
                      width={185}
                      height={190}
                      className="hero-flower-img"
                      style={{
                        transform: `rotate(${flowerBlooms * 45}deg)`,
                        transition: "transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    />
                  </button>
                </span>
                <span className="hero-letter">F</span>
                <span className="hero-letter drop">O</span>
                <span className="hero-letter tall">L</span>
                <span className="hero-letter">I</span>
                <span className="hero-letter drop">O</span>
              </h1>

              <div className="hero-sun-wrap">
                <SpiralSun size={102} />
              </div>

              <div className="hero-crown-wrap">
                <CrownOrnament width={116} note="3rd International Poster Winner!" />
              </div>
            </div>

            <div className="hero-bottom-bar">
              <div className="hero-author-block">
                <p className="hero-author-name">{PROFILE.name}</p>
                <p className="hero-author-sub">
                  {PROFILE.role}, {PROFILE.university}. Illustration, Graphic Design, and Photography.
                </p>
              </div>

              <div className="hero-cta-group">
                <a href="#illustration" className="btn btn-primary">
                  Lihat Karya Pilihan
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="btn btn-accent"
                >
                  Unduh CV (PDF)
                </a>
              </div>
            </div>

            <div className="hero-hint">
              <span>
                Tip: Ornamen matahari, bunga, mahkota, awan, tali, dan kamera di halaman ini bisa diklik.
              </span>
              <button
                type="button"
                className="motion-toggle-btn"
                aria-pressed={motionPaused}
                onClick={() => setMotionPaused((prev) => !prev)}
              >
                {motionPaused ? "Animasi: Dijeda" : "Animasi: Aktif"}
              </button>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: ABOUT ME & STUDIO ID SPREAD (PDF p.2)
           ================================================================ */}
        <section id="about" className="about-section" aria-labelledby="about-heading">
          <div className="about-ornament-tr">
            <OrangeSunburst size={78} note="Bintang studio dari halaman About Me!" />
          </div>
          <div className="about-ornament-br">
            <MegaMendungCloud width={145} flip note="Awan toska halaman About Me" />
          </div>
          <div className="container about-grid">
            <div className="portrait-stage" data-reveal="left">
              <div className="portrait-flower-bg">
                <PinkFlower size={300} />
              </div>
              <figure className="portrait-frame" style={{ margin: 0 }}>
                <img
                  src="/assets/profile-about.webp"
                  alt="Foto profil Christhoper Bryan Muliawan"
                  width={555}
                  height={735}
                  fetchPriority="high"
                />
                <figcaption className="portrait-caption">
                  <span>DKV Maranatha</span>
                  <span>Est. 2024</span>
                </figcaption>
              </figure>
            </div>

            <div data-reveal="right">
              <h2 id="about-heading" className="section-display">
                ABOUT ME
              </h2>
              <p className="about-greeting">HI I&apos;M, {PROFILE.name}</p>
              <p className="about-lead">{PROFILE.bioLead}</p>
              <p className="about-text">{PROFILE.bioDetail}</p>

              <ul className="spec-list" aria-label="Spesialisasi utama">
                {PROFILE.specializations.map((spec) => (
                  <li key={spec} className="spec-tag">
                    {spec}
                  </li>
                ))}
              </ul>

              <div className="toolkit-block">
                <p className="toolkit-label">Software &amp; Creative Tools</p>
                <div className="toolkit-row">
                  {PROFILE.tools.map((tool) => (
                    <span key={tool.code} className="tool-chip">
                      {tool.icon ? (
                        <img
                          src={tool.icon}
                          alt=""
                          width={28}
                          height={28}
                          className="tool-square-img"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="tool-square"
                          style={{ backgroundColor: tool.bg, color: tool.fg }}
                          aria-hidden="true"
                        >
                          {tool.code}
                        </span>
                      )}
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-bottom-row">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="btn btn-accent"
                >
                  Unduh CV Lengkap
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setCvOpen(true)}
                >
                  Ringkasan CV
                </button>
                <img
                  src="/assets/excitement-badge.webp"
                  alt="Stempel Excitement Est. 2023"
                  width={280}
                  height={140}
                  loading="lazy"
                  className="excitement-stamp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 3: STUDIO CONTENTS INDEX (Connected Navigation Hub)
           ================================================================ */}
        <section className="contents-section" aria-labelledby="contents-heading">
          <div className="container">
            <div className="contents-header">
              <h2 id="contents-heading" className="contents-title">
                CONTENTS
              </h2>
              <p className="contents-sub">
                Pilih bab untuk langsung melompat ke riwayat atau kategori karya.
              </p>
            </div>

            <div className="contents-grid">
              <a href="#journey" className="content-card" data-reveal="up" style={{ "--reveal-delay": "0ms" }}>
                <span className="content-num">01</span>
                <div>
                  <h3>Education &amp; Experience</h3>
                  <p>Jalur pendidikan DKV dan pengalaman organisasi hingga magang FSRD.</p>
                </div>
              </a>

              <a href="#illustration" className="content-card" data-reveal="up" style={{ "--reveal-delay": "70ms" }}>
                <span className="content-num">02</span>
                <div>
                  <h3>Illustration &amp; Assets</h3>
                  <p>{ILLUSTRATION_WORKS.length} karya poster ilustrasi, OC, komik, dan aset game.</p>
                </div>
              </a>

              <a href="#graphic-design" className="content-card" data-reveal="up" style={{ "--reveal-delay": "140ms" }}>
                <span className="content-num">03</span>
                <div>
                  <h3>Graphic Design</h3>
                  <p>{GRAPHIC_DESIGN_WORKS.length} karya poster, branding Nextone, packaging Fin Tastic, logo, dan merch.</p>
                </div>
              </a>

              <a href="#photography" className="content-card" data-reveal="up" style={{ "--reveal-delay": "210ms" }}>
                <span className="content-num">04</span>
                <div>
                  <h3>Photography</h3>
                  <p>{PHOTOGRAPHY_WORKS.length} seri foto produk, arsitektur, low-light, dan candid.</p>
                </div>
              </a>

              <a href="#certificates" className="content-card" data-reveal="up" style={{ "--reveal-delay": "280ms" }}>
                <span className="content-num">05</span>
                <div>
                  <h3>Certificates &amp; Honors</h3>
                  <p>{CERTIFICATES.length} sertifikat internasional, HAKI RI, Dean&apos;s List, kepemimpinan, dan seminar.</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 4: CONTINUOUS JOURNEY (Education -> Rope -> Experience)
           ================================================================ */}
        <section id="journey" className="journey-section" aria-labelledby="edu-heading">
          <div className="container">
            <div className="journey-header-row">
              <div>
                <span className="chapter-pill">Chapter 01 / Background</span>
                <h2 id="edu-heading" className="section-display">
                  EDUCATIONAL ATTAINMENT
                </h2>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <OrangeSunburst size={76} note="Mulai fotografi sejak SMP!" />
                <OrangeArch />
              </div>
            </div>

            <div className="edu-timeline">
              {EDUCATION.map((item, idx) => (
                <article
                  key={item.id}
                  className="edu-card"
                  data-reveal="up"
                  style={{ "--reveal-delay": `${idx * 80}ms` }}
                >
                  <span className="edu-dot" aria-hidden="true" />
                  <span className="edu-period">{item.period}</span>
                  <h3>{item.institution}</h3>
                  <p className="edu-subtitle">{item.subtitle}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            {/* Physical braided rope + spark connecting Education to Work Experience (PDF p.4) */}
            <BraidedRopeConnector />

            <div className="journey-header-row" style={{ marginBottom: "24px" }}>
              <div>
                <h2 id="exp-heading" className="section-display">
                  WORK EXPERIENCE
                </h2>
              </div>
              <MegaMendungCloud width={150} note="Pengalaman organisasi & industri" />
            </div>

            <div className="exp-grid">
              {EXPERIENCE.map((item, idx) => (
                <article
                  key={item.id}
                  className="exp-card"
                  data-reveal="up"
                  style={{ "--reveal-delay": `${(idx % 2) * 80}ms` }}
                >
                  <div className="exp-top">
                    <h3 className="exp-org">{item.organization}</h3>
                    <span className="exp-period">{item.period}</span>
                  </div>
                  <p className="exp-role">{item.role}</p>
                  <p className="exp-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: ILLUSTRATION & ASSETS (PDF p.5, 6, 7)
           ================================================================ */}
        <section
          id="illustration"
          className="chapter-section alt-bg"
          aria-labelledby="illust-heading"
        >
          <div className="container">
            <div className="chapter-head">
              <div>
                <span className="chapter-pill">Illustration</span>
                <h2 id="illust-heading" className="section-display">
                  ARTWORK &amp; ASSETS ILLUST
                </h2>
                <p className="chapter-desc">
                  Pilihan karya ilustrasi poster, original character (OC), komik design thinking,
                  hingga paket stiker dan aset karakter aplikasi serta game.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <CrownOrnament width={92} note="3rd International Poster Winner!" />
                <OctopusTentacle />
              </div>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter kategori ilustrasi">
              {ILLUST_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={illustFilter === f.id}
                  onClick={() => setIllustFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredIllustrations.length === 0 ? (
              <div className="state-box">
                <h3>Belum ada karya di filter ini</h3>
                <p>Coba tampilkan semua kategori ilustrasi untuk melihat koleksi lengkap.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIllustFilter("all")}
                >
                  Tampilkan Semua Ilustrasi
                </button>
              </div>
            ) : (
              <div className="gallery-grid">
                {filteredIllustrations.map((work, idx) => (
                  <article
                    key={work.id}
                    className={`work-card ${work.layout === "wide" ? "is-wide" : ""}`}
                    data-reveal="up"
                    style={{ "--reveal-delay": `${(idx % 3) * 65}ms` }}
                  >
                    <button
                      type="button"
                      className="work-trigger"
                      onClick={() => setActiveWork(work)}
                      aria-label={`Buka pratinjau penuh ${work.title}`}
                    >
                      <div className="work-img-wrap">
                        <img
                          src={work.image}
                          alt={work.title}
                          width={work.width}
                          height={work.height}
                          loading="lazy"
                        />
                      </div>
                      {work.badge && (
                        <span className="work-award-ribbon">{work.badge}</span>
                      )}
                    </button>
                    <div className="work-meta">
                      <div className="work-meta-top">
                        <h3 className="work-title">{work.title}</h3>
                        <span className="work-sub">{work.subLabel}</span>
                      </div>
                      <p className="work-desc">{work.description}</p>
                      <div className="work-tools">
                        {work.tools.map((t) => (
                          <span key={t} className="work-tool-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 6: GRAPHIC DESIGN (PDF p.8 - 14 & p.17)
           ================================================================ */}
        <section
          id="graphic-design"
          className="chapter-section"
          aria-labelledby="gd-heading"
        >
          <div className="container">
            <div className="chapter-head">
              <div>
                <span className="chapter-pill">Graphic Design</span>
                <h2 id="gd-heading" className="section-display">
                  POSTER, BRANDING &amp; PACKAGING
                </h2>
                <p className="chapter-desc">
                  Karya tugas kuliah DKV, magang kampus FSRD, sistem identitas brand Nextone,
                  kemasan 3D Fin Tastic, rangkaian logo, dan merchandise GAMA.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <ExclamationBadge />
                <MegaMendungCloud width={150} flip note="Pilih tab untuk fokus ke 1 kategori!" />
              </div>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter kategori desain grafis">
              {GD_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="filter-tab"
                  aria-pressed={gdFilter === f.id}
                  onClick={() => setGdFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredGraphicDesign.length === 0 ? (
              <div className="state-box">
                <h3>Kategori tidak memiliki item</h3>
                <p>Reset filter untuk kembali melihat seluruh karya desain grafis.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setGdFilter("all")}
                >
                  Tampilkan Semua Desain Grafis
                </button>
              </div>
            ) : (
              <div className="gallery-grid">
                {filteredGraphicDesign.map((work, idx) => (
                  <article
                    key={work.id}
                    className={`work-card ${work.layout === "wide" ? "is-wide" : ""}`}
                    data-reveal="up"
                    style={{ "--reveal-delay": `${(idx % 3) * 65}ms` }}
                  >
                    <button
                      type="button"
                      className="work-trigger"
                      onClick={() => setActiveWork(work)}
                      aria-label={`Buka pratinjau penuh ${work.title}`}
                    >
                      <div className="work-img-wrap">
                        <img
                          src={work.image}
                          alt={work.title}
                          width={work.width}
                          height={work.height}
                          loading="lazy"
                        />
                      </div>
                    </button>
                    <div className="work-meta">
                      <div className="work-meta-top">
                        <h3 className="work-title">{work.title}</h3>
                        <span className="work-sub">{work.subLabel}</span>
                      </div>
                      <p className="work-desc">{work.description}</p>
                      <div className="work-tools">
                        {work.tools.map((t) => (
                          <span key={t} className="work-tool-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 7: PHOTOGRAPHY (PDF p.15 Vertical SKILLS + Camera Shutter)
           ================================================================ */}
        <section
          id="photography"
          className="chapter-section photo-chapter"
          aria-labelledby="photo-heading"
        >
          <div className="container photo-layout">
            <div className="vertical-skills" aria-hidden="true">
              SKILLS
            </div>

            <div>
              <div className="chapter-head" style={{ marginBottom: "20px" }}>
                <div>
                  <span className="chapter-pill">Photography</span>
                  <h2 id="photo-heading" className="section-display">
                    STORIES THROUGH THE LENS
                  </h2>
                </div>
              </div>

              <div className="photo-top-bar">
                <div>
                  <p style={{ margin: "0 0 8px", fontSize: "1.02rem", fontWeight: 600 }}>
                    A place where moments are captured, emotions are preserved, and stories are
                    told through the lens.
                  </p>
                  <p className="toolkit-label" style={{ marginBottom: "6px" }}>
                    Captured using &amp; Edited in Lightroom (Lr) + Photoshop (Ps)
                  </p>
                  <ul className="gear-list">
                    {PROFILE.photographyGear.map((gear) => (
                      <li key={gear}>{gear}</li>
                    ))}
                  </ul>
                </div>

                <div className="camera-widget">
                  <button
                    type="button"
                    className="camera-btn"
                    onClick={triggerShutter}
                    aria-label="Klik kamera retro untuk efek shutter"
                    title="Klik untuk memotret!"
                  >
                    <img
                      src="/assets/camera-halftone.webp"
                      alt="Ilustrasi kamera halftone dari portofolio Christhoper"
                      width={445}
                      height={480}
                      loading="lazy"
                    />
                  </button>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--ink-muted)" }}>
                    {shutterCount === 0
                      ? "Klik kamera untuk jepret"
                      : `Jepretan ke-${shutterCount}`}
                  </span>
                </div>
              </div>

              <div className="photo-grid">
                {PHOTOGRAPHY_WORKS.map((work, idx) => (
                  <article
                    key={work.id}
                    className="work-card"
                    data-reveal="up"
                    style={{ "--reveal-delay": `${(idx % 3) * 70}ms` }}
                  >
                    <button
                      type="button"
                      className="work-trigger"
                      onClick={() => setActiveWork(work)}
                      aria-label={`Buka foto ${work.title}`}
                    >
                      <div className="work-img-wrap">
                        <img
                          src={work.image}
                          alt={work.title}
                          width={work.width}
                          height={work.height}
                          loading="lazy"
                        />
                      </div>
                    </button>
                    <div className="work-meta">
                      <div className="work-meta-top">
                        <h3 className="work-title">{work.title}</h3>
                        <span className="work-sub">{work.subLabel}</span>
                      </div>
                      <p className="work-desc">{work.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION 7.5: CERTIFICATES & ACHIEVEMENTS
           ================================================================ */}
        <section
          id="certificates"
          className="chapter-section cert-section"
          aria-labelledby="cert-heading"
        >
          <div className="container">
            <div className="chapter-head">
              <div>
                <span className="chapter-pill">Certificates &amp; Honors</span>
                <h2 id="cert-heading" className="section-display">
                  SERTIFIKAT &amp; PENGHARGAAN
                </h2>
                <p className="chapter-desc">
                  Arsip resmi penghargaan pameran poster internasional, Hak Kekayaan Intelektual
                  (HAKI) Kemenkumham RI, prestasi akademik Dean&apos;s List, kepemimpinan organisasi,
                  dan pelatihan profesional.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <CrownOrnament width={96} note="Gold Award, HAKI RI & Dean's List!" />
                <OrangeSunburst size={72} note="Klik sertifikat untuk zoom penuh" />
              </div>
            </div>

            <div className="cert-summary-strip" aria-label="Ringkasan sertifikat">
              <div className="cert-stat">
                <strong>{CERTIFICATES.length}</strong>
                <span>Total Sertifikat</span>
              </div>
              <div className="cert-stat">
                <strong>Gold Award</strong>
                <span>RE: RASA Biennale 2026</span>
              </div>
              <div className="cert-stat">
                <strong>HAKI RI</strong>
                <span>No. 000937306</span>
              </div>
              <div className="cert-stat">
                <strong>Dean&apos;s List</strong>
                <span>FHIK UK Maranatha</span>
              </div>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter kategori sertifikat">
              {CERT_FILTERS.map((f) => {
                const count =
                  f.id === "all"
                    ? CERTIFICATES.length
                    : CERTIFICATES.filter((c) => c.category === f.id).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className="filter-tab"
                    aria-pressed={certFilter === f.id}
                    onClick={() => setCertFilter(f.id)}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>

            {filteredCertificates.length === 0 ? (
              <div className="state-box">
                <h3>Belum ada sertifikat di kategori ini</h3>
                <p>Reset filter untuk melihat seluruh koleksi sertifikat dan penghargaan.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setCertFilter("all")}
                >
                  Tampilkan Semua Sertifikat
                </button>
              </div>
            ) : (
              <div className="cert-grid">
                {filteredCertificates.map((cert, idx) => (
                  <article
                    key={cert.id}
                    className={`cert-card ${cert.highlight ? "is-highlight" : ""}`}
                    data-reveal="up"
                    style={{ "--reveal-delay": `${(idx % 3) * 65}ms` }}
                  >
                    <button
                      type="button"
                      className="cert-trigger"
                      onClick={() => setActiveWork(cert)}
                      aria-label={`Buka pratinjau penuh sertifikat ${cert.title}`}
                    >
                      <div className="cert-frame">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          width={cert.width}
                          height={cert.height}
                          loading="lazy"
                        />
                      </div>
                      {cert.badge && (
                        <span className="work-award-ribbon">{cert.badge}</span>
                      )}
                    </button>

                    <div className="cert-meta">
                      <div className="cert-meta-top">
                        <span className="cert-category-pill">{cert.subLabel}</span>
                        <span className="cert-date">{cert.date}</span>
                      </div>
                      <h3 className="cert-title">{cert.title}</h3>
                      <p className="cert-issuer">{cert.issuer}</p>
                      <p className="cert-desc">{cert.description}</p>
                      <div className="cert-footer-row">
                        <span className="cert-id">{cert.credentialId}</span>
                        <button
                          type="button"
                          className="cert-zoom-btn"
                          onClick={() => setActiveWork(cert)}
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================
            SECTION 8: CONTACT ME & CURTAIN-CALL (PDF p.16 Tent Photo!)
           ================================================================ */}
        <section id="contact" className="contact-section" aria-labelledby="contact-heading">
          <div className="container contact-grid">
            <div data-reveal="left">
              <figure className="tent-photo-card" style={{ margin: 0 }}>
                <img
                  src="/assets/contact-tent.webp"
                  alt="Foto Christhoper Bryan Muliawan menyapa dari balik tenda"
                  width={418}
                  height={582}
                  loading="lazy"
                />
              </figure>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                <OrangeSunburst size={72} note="Yuk kolaborasi!" />
                <h2 id="contact-heading" className="section-display" style={{ margin: 0 }}>
                  CONTACT ME
                </h2>
              </div>

              <p className="chapter-desc" style={{ marginTop: "12px" }}>
                Terbuka untuk proyek ilustrasi, poster acara, branding, packaging, maupun liputan
                fotografi. Hubungi langsung lewat kontak di bawah atau unduh CV lengkap saya.
              </p>

              <div className="contact-pills">
                <div className="contact-pill-row">
                  <a
                    href={PROFILE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-pill-link"
                  >
                    WhatsApp: {PROFILE.contact.phoneDisplay}
                  </a>
                  <a
                    href={PROFILE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                    style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                  >
                    Chat WhatsApp
                  </a>
                </div>

                <div className="contact-pill-row">
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="contact-pill-link"
                  >
                    {PROFILE.contact.email}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy("email", PROFILE.contact.email)}
                  >
                    {copiedField === "email" ? "Tersalin" : "Salin Email"}
                  </button>
                </div>

                <div className="contact-pill-row">
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-pill-link"
                  >
                    {PROFILE.contact.instagramHandle}
                  </a>
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="copy-btn"
                    style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
                  >
                    Buka Instagram
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleFormSubmit} noValidate>
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.honey}
                  onChange={(e) => setFormState({ ...formState, honey: e.target.value })}
                  style={{ display: "none" }}
                  aria-hidden="true"
                />
                <div className="form-field">
                  <label htmlFor="sender-name">Nama Anda</label>
                  <input
                    id="sender-name"
                    name="name"
                    type="text"
                    placeholder="Nama lengkap atau nama studio"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="sender-email">Email Anda</label>
                  <input
                    id="sender-email"
                    name="email"
                    type="email"
                    placeholder="email@domain.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="sender-message">Pesan Singkat</label>
                  <textarea
                    id="sender-message"
                    name="message"
                    placeholder="Ceritakan kebutuhan ilustrasi, poster, branding, atau fotografi..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                  />
                </div>

                {formError && (
                  <p className="form-error" role="alert">
                    {formError}
                  </p>
                )}
                {formSent && (
                  <p className="form-success" role="status">
                    Pesan berhasil terkirim ke inbox {PROFILE.contact.email}. Terima kasih sudah menghubungi Christhoper!
                  </p>
                )}

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <button type="submit" className="btn btn-primary" disabled={formSending}>
                    {formSending ? "Mengirim Pesan..." : "Kirim Pesan ke Email"}
                  </button>
                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvFilename}
                    className="btn btn-accent"
                  >
                    Unduh CV (PDF)
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{PROFILE.name}</strong> | Creative Journey Portfolio
          </div>
          <div className="footer-links">
            <a href="#top">Kembali ke Atas</a>
            <a href={PROFILE.cvUrl} download={PROFILE.cvFilename}>
              Unduh CV
            </a>
            <a
              href={PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Navigasi cepat mobile">
        <a href="#top" className="mobile-bottom-link">
          <span className="mobile-bottom-num" aria-hidden="true">00</span>
          <span>Atas</span>
        </a>
        <a href="#about" className="mobile-bottom-link">
          <span className="mobile-bottom-num" aria-hidden="true">01</span>
          <span>About</span>
        </a>
        <a href="#illustration" className="mobile-bottom-link">
          <span className="mobile-bottom-num" aria-hidden="true">02</span>
          <span>Ilustrasi</span>
        </a>
        <a href="#graphic-design" className="mobile-bottom-link">
          <span className="mobile-bottom-num" aria-hidden="true">03</span>
          <span>Grafis</span>
        </a>
        <a href="#contact" className="mobile-bottom-link">
          <span className="mobile-bottom-num" aria-hidden="true">04</span>
          <span>Kontak</span>
        </a>
      </nav>

      <LightboxModal
        work={activeWork}
        works={activeWork?.isCertificate ? CERTIFICATES : ALL_WORKS}
        onClose={() => setActiveWork(null)}
        onSelect={(next) => setActiveWork(next)}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
