import { useState, useRef } from "react";

function usePopMessage(defaultMessage) {
  const [msg, setMsg] = useState("");
  const [animClass, setAnimClass] = useState("");
  const timerRef = useRef(null);

  const trigger = (cls, customMessage) => {
    setAnimClass("");
    requestAnimationFrame(() => {
      setAnimClass(cls);
      setMsg(customMessage || defaultMessage);
    });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setMsg("");
      setAnimClass("");
    }, 1800);
  };

  return { msg, animClass, trigger };
}

export function MegaMendungCloud({
  className = "",
  width = 165,
  flip = false,
  note = "Awan Mega Mendung dari PDF Christhoper",
}) {
  const { msg, animClass, trigger } = usePopMessage(note);

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("cloud-puff", note)}
      aria-label={`Interaksi ornamen awan: ${note}`}
      title="Klik ornamen awan"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg
        width={width}
        height={Math.round(width * 0.48)}
        viewBox="0 0 200 96"
        fill="none"
        aria-hidden="true"
        style={{ transform: flip ? "scaleX(-1)" : undefined }}
      >
        <path
          d="M14 64C22 46 38 40 54 44C62 24 88 12 114 20C128 10 156 12 172 28C188 34 194 52 184 66C174 80 152 84 134 76C122 86 96 86 84 74C68 84 42 82 28 70C20 74 10 72 14 64Z"
          stroke="#0F9EB8"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#F6F4EE"
        />
        <path
          d="M58 52C64 38 82 32 98 38C108 42 110 54 102 60C95 65 86 60 88 53"
          stroke="#0F9EB8"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M126 42C136 34 152 36 158 46C163 54 156 64 146 62C140 60 140 52 146 50"
          stroke="#0F9EB8"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

export function SpiralSun({ className = "", size = 104 }) {
  const [spins, setSpins] = useState(0);
  const { msg, animClass, trigger } = usePopMessage("Sinar ide menyala!");

  const handleClick = () => {
    const next = spins + 1;
    setSpins(next);
    trigger("spin-once", next > 1 ? `Putaran ke-${next}!` : "Sinar ide menyala!");
  };

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={handleClick}
      aria-label="Putar ornamen matahari spiral"
      title="Klik untuk memutar matahari"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path
          d="M60 60C60 55 66 54 68 58C71 64 64 72 56 71C46 69 43 56 49 48C56 38 72 39 79 49C86 60 80 78 66 82C51 86 36 74 37 58"
          stroke="#F5A623"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <g stroke="#F5A623" strokeWidth="5" strokeLinecap="round">
          <line x1="60" y1="8" x2="60" y2="23" />
          <line x1="60" y1="97" x2="60" y2="112" />
          <line x1="8" y1="60" x2="23" y2="60" />
          <line x1="97" y1="60" x2="112" y2="60" />
          <line x1="22" y1="22" x2="33" y2="33" />
          <line x1="87" y1="87" x2="98" y2="98" />
          <line x1="98" y1="22" x2="87" y2="33" />
          <line x1="33" y1="87" x2="22" y2="98" />
        </g>
      </svg>
    </button>
  );
}

export function CrownOrnament({
  className = "",
  width = 112,
  note = "3rd International Poster Winner!",
}) {
  const { msg, animClass, trigger } = usePopMessage(note);

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("bounce-once", note)}
      aria-label={`Interaksi mahkota: ${note}`}
      title="Klik mahkota"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg
        width={width}
        height={Math.round(width * 0.72)}
        viewBox="0 0 140 100"
        fill="none"
        aria-hidden="true"
        style={{ transform: "rotate(-10deg)" }}
      >
        <path
          d="M18 82L12 32L44 54L70 18L96 54L128 32L122 82H18Z"
          fill="#F5C74C"
          stroke="#E5B02B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="27" r="6" fill="#F5C74C" />
        <circle cx="70" cy="12" r="7" fill="#F5C74C" />
        <circle cx="128" cy="27" r="6" fill="#F5C74C" />
        <rect x="20" y="84" width="100" height="7" rx="3.5" fill="#F5C74C" />
      </svg>
    </button>
  );
}

export function PinkFlower({ className = "", size = 260, onSpin }) {
  const [angle, setAngle] = useState(0);
  const { msg, trigger } = usePopMessage("Bunga studio berputar!");

  const handleClick = () => {
    setAngle((prev) => prev + 72);
    trigger("", "Kelopak berputar!");
    if (onSpin) onSpin();
  };

  return (
    <button
      type="button"
      className={`ornament-btn ${className}`}
      onClick={handleClick}
      aria-label="Putar ornamen bunga merah muda"
      title="Klik untuk memutar bunga"
      style={{ padding: 0 }}
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        style={{
          transform: `rotate(${angle}deg)`,
          transition: "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="120"
            cy="64"
            rx="38"
            ry="56"
            fill="#F5B5CA"
            transform={`rotate(${deg} 120 120)`}
          />
        ))}
        <circle cx="120" cy="120" r="28" fill="#D5869C" />
      </svg>
    </button>
  );
}

export function OrangeSunburst({ className = "", size = 96, note = "Energi kreatif!" }) {
  const { msg, animClass, trigger } = usePopMessage(note);

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("spin-once", note)}
      aria-label={`Putar ornamen bintang oranye: ${note}`}
      title="Klik ornamen bintang oranye"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path
          d="M60 4L70 40L103 18L82 50L117 60L82 70L103 102L70 80L60 116L50 80L17 102L38 70L3 60L38 50L17 18L50 40L60 4Z"
          fill="#F07235"
        />
      </svg>
    </button>
  );
}

export function BraidedRopeConnector() {
  const [lit, setLit] = useState(false);

  const ignite = () => {
    setLit(true);
    setTimeout(() => setLit(false), 1200);
  };

  return (
    <div className="rope-bridge">
      <button
        type="button"
        className="ornament-btn"
        onClick={ignite}
        aria-label="Nyalakan percikan tali perjalanan dari Pendidikan ke Pengalaman Kerja"
        title="Klik percikan sumbu untuk menyalakan jalur pengalaman"
        style={{ width: "100%", justifyContent: "flex-start", gap: 0 }}
      >
        {lit && (
          <span className="ornament-pop" role="status" style={{ left: "12%" }}>
            Lanjut ke Pengalaman Kerja!
          </span>
        )}
        <svg
          viewBox="0 0 1160 88"
          fill="none"
          aria-hidden="true"
          style={{ width: "100%", height: "auto", maxHeight: "80px" }}
        >
          {/* Braided rope path matching PDF p.4 */}
          <path
            d="M72 46 C 240 82, 420 12, 620 44 C 820 76, 980 22, 1148 44"
            stroke="#C69C6D"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />
          <path
            d="M72 46 C 240 82, 420 12, 620 44 C 820 76, 980 22, 1148 44"
            stroke={lit ? "#F07235" : "#A67C52"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="14 10"
            style={{ transition: "stroke 0.25s ease" }}
          />
          {/* Spark starburst at the fuse tip */}
          <g transform={lit ? "translate(44,44) scale(1.25) rotate(25)" : "translate(44,44)"}>
            <path
              d="M0 -34 L8 -10 L32 -20 L14 0 L32 20 L8 10 L0 34 L-8 10 L-32 20 L-14 0 L-32 -20 L-8 -10 Z"
              fill="#F07235"
            />
            <path
              d="M0 -18 L5 -5 L18 -10 L8 0 L18 10 L5 5 L0 18 L-5 5 L-18 10 L-8 0 L-18 -10 L-5 -5 Z"
              fill="#F5C74C"
            />
          </g>
        </svg>
      </button>
    </div>
  );
}

export function OctopusTentacle({ className = "", flip = false }) {
  const { msg, animClass, trigger } = usePopMessage("Halo dari Assets Illust!");

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("wiggle-once", "Tentakel ikut menyapa!")}
      aria-label="Gerakkan ornamen tentakel ungu"
      title="Klik tentakel"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg
        width="104"
        height="112"
        viewBox="0 0 110 120"
        fill="none"
        aria-hidden="true"
        style={{ transform: flip ? "scaleX(-1)" : undefined }}
      >
        <path
          d="M12 112 C 42 104, 52 72, 42 46 C 36 28, 52 12, 72 16 C 88 20, 92 38, 80 46 C 72 52, 62 46, 66 36"
          stroke="#4F449C"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M18 106 C 46 98, 54 70, 46 46 C 42 32, 54 18, 70 21"
          stroke="#7B6FD6"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />
      </svg>
    </button>
  );
}

export function ExclamationBadge({ className = "" }) {
  const { msg, animClass, trigger } = usePopMessage("Semua poster siap dilihat detail!");

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("bounce-once", "Klik karya mana saja untuk zoom!")}
      aria-label="Interaksi ornamen tanda seru"
      title="Klik tanda seru"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg width="56" height="86" viewBox="0 0 64 96" fill="none" aria-hidden="true">
        <path
          d="M14 6 L54 10 L44 64 L16 62 Z"
          fill="#E8F043"
          stroke="#141414"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M21 12 L46 15 L39 58 L22 57 Z" fill="#0B5ED7" />
        <rect
          x="16"
          y="70"
          width="28"
          height="22"
          rx="4"
          fill="#E8F043"
          stroke="#141414"
          strokeWidth="3"
        />
        <rect x="21" y="74" width="18" height="14" rx="2" fill="#0B5ED7" />
      </svg>
    </button>
  );
}

export function OrangeArch({ className = "" }) {
  const { msg, animClass, trigger } = usePopMessage("Maranatha DKV 2024 - sekarang");

  return (
    <button
      type="button"
      className={`ornament-btn ${className} ${animClass}`}
      onClick={() => trigger("bounce-once", "Maranatha DKV!")}
      aria-label="Interaksi ornamen lengkung oranye"
      title="Klik ornamen lengkung"
    >
      {msg && <span className="ornament-pop" role="status">{msg}</span>}
      <svg width="110" height="62" viewBox="0 0 120 68" fill="none" aria-hidden="true">
        <path
          d="M16 60 A 44 44 0 0 1 104 60"
          stroke="#F07235"
          strokeWidth="24"
          strokeLinecap="butt"
        />
      </svg>
    </button>
  );
}
