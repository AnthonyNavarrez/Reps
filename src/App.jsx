import { useState, useRef, useCallback } from "react";
import fireIcon from "./assets/Fire-Icon.png";

const SUBJECTS = [
  "Album cover", "Event poster", "404 error page", "App login screen",
  "Magazine spread", "Business card", "Zine cover", "Movie poster",
  "Restaurant menu", "Book cover", "Concert flyer", "Record label logo",
  "Skateboard deck", "Brand identity card", "Festival wristband",
  "Vinyl sleeve", "Newspaper front page", "Exhibition poster",
  "Streetwear tag", "Packaging box", "Social media banner", "Splash screen",
  "Protest poster", "Ticket stub", "Sticker sheet", "Trading card",
  "Band t-shirt", "Podcast cover", "App icon", "Billboard ad",
];

const STYLES = [
  "Brutalist", "Grunge", "Swiss / International", "Y2K", "Art Nouveau",
  "Vaporwave", "Bauhaus", "Memphis", "Psychedelic", "Minimalist",
  "Art Deco", "Cyberpunk", "Retro-Futurism", "De Stijl", "Constructivist",
  "Acid Graphics", "Ukiyo-e Inspired", "Glitch Art", "Neo-Expressionist",
  "Op Art", "Dadaist", "Low-fi / DIY Punk", "Risograph", "Woodblock",
];

const COLORS = [
  { name: "Crimson Red", bg: "#DC2626", text: "#fff", label: "#7F1D1D" },
  { name: "Hot Orange", bg: "#EA580C", text: "#fff", label: "#7C2D12" },
  { name: "Sunflower Yellow", bg: "#EAB308", text: "#1a1a1a", label: "#713F12" },
  { name: "Emerald Green", bg: "#059669", text: "#fff", label: "#064E3B" },
  { name: "Ocean Blue", bg: "#2563EB", text: "#fff", label: "#1E3A8A" },
  { name: "Electric Indigo", bg: "#4F46E5", text: "#fff", label: "#312E81" },
  { name: "Violet Purple", bg: "#7C3AED", text: "#fff", label: "#4C1D95" },
  { name: "Hot Pink", bg: "#DB2777", text: "#fff", label: "#831843" },
  { name: "Coral", bg: "#F97316", text: "#1a1a1a", label: "#7C2D12" },
  { name: "Teal", bg: "#0D9488", text: "#fff", label: "#134E4A" },
  { name: "Slate Gray", bg: "#64748B", text: "#fff", label: "#1E293B" },
  { name: "Charcoal", bg: "#374151", text: "#fff", label: "#111827" },
  { name: "Off-White", bg: "#F5F0E6", text: "#1a1a1a", label: "#78716C" },
  { name: "Warm Beige", bg: "#D4A574", text: "#1a1a1a", label: "#6B4226" },
  { name: "Forest Green", bg: "#166534", text: "#fff", label: "#052E16" },
  { name: "Navy", bg: "#1E3A5F", text: "#fff", label: "#0C1B2E" },
  { name: "Burnt Sienna", bg: "#A0522D", text: "#fff", label: "#5C2E15" },
  { name: "Mint", bg: "#6EE7B7", text: "#1a1a1a", label: "#065F46" },
  { name: "Lavender", bg: "#C4B5FD", text: "#1a1a1a", label: "#4C1D95" },
  { name: "Peach", bg: "#FDBA74", text: "#1a1a1a", label: "#7C2D12" },
  { name: "Rust", bg: "#B45309", text: "#fff", label: "#5C2A04" },
  { name: "Ice Blue", bg: "#BAE6FD", text: "#1a1a1a", label: "#0C4A6E" },
  { name: "Olive", bg: "#65783E", text: "#fff", label: "#2E3A1B" },
  { name: "Maroon", bg: "#7F1D1D", text: "#fff", label: "#3B0D0D" },
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const STORAGE_KEY = "reps-gym-entries";
const STREAK_KEY = "reps-streak";

const FlameIcon = () => (
  <img src={fireIcon} alt="" style={{ width: 24, height: 24, objectFit: "contain" }} />
);

const StreakBadge = ({ count, C }) => (
  <div style={{ display: "flex", alignItems: "stretch", border: `3px solid ${C.black}`, boxShadow: "5px 5px 0 rgba(26,26,26,0.2)", flexShrink: 0 }}>
    <div style={{ background: C.red, padding: "6px 10px 6px 8px", display: "flex", alignItems: "center", gap: 5, borderRight: `3px solid ${C.black}` }}>
      <FlameIcon />
      <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 38, color: "#fff", lineHeight: 1 }}>{count}</span>
    </div>
    <div style={{ background: C.black, padding: "6px 12px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 1 }}>
      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, color: C.red, letterSpacing: 3, lineHeight: 1 }}>DAY</div>
      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, color: "rgba(240,235,224,0.3)", letterSpacing: 3, lineHeight: 1 }}>STREAK</div>
    </div>
  </div>
);

const LockIcon = ({ locked, onDark }) => {
  const color = locked
    ? (onDark ? "#F0EBE0" : "#CC2200")
    : (onDark ? "rgba(240,235,224,0.35)" : "rgba(26,26,26,0.25)");
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {locked ? (
        <>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>
      ) : (
        <>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 9.9-1" />
        </>
      )}
    </svg>
  );
};

const GrainOverlay = () => (
  <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.13,pointerEvents:"none",zIndex:5}} xmlns="http://www.w3.org/2000/svg">
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="5" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <rect width="100%" height="100%" filter="url(#grain)"/>
  </svg>
);
const HalftoneOverlay = () => (
  <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:6,opacity:0.04}} xmlns="http://www.w3.org/2000/svg">
    <pattern id="ht" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#1a1a1a"/></pattern>
    <rect width="100%" height="100%" fill="url(#ht)"/>
  </svg>
);
const HatchOverlay = () => (
  <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:7,opacity:0.03}} xmlns="http://www.w3.org/2000/svg">
    <pattern id="hch" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="12" stroke="#1a1a1a" strokeWidth="0.5"/></pattern>
    <rect width="100%" height="100%" fill="url(#hch)"/>
  </svg>
);
const SplatterOverlay = () => (
  <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:8,opacity:0.05}} xmlns="http://www.w3.org/2000/svg">
    <filter id="spl"><feTurbulence type="turbulence" baseFrequency="0.015" numOctaves="3" seed="2"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 0 0 0 0 0 1 1"/></feComponentTransfer></filter>
    <rect width="100%" height="100%" filter="url(#spl)" fill="#1a1a1a"/>
  </svg>
);

export default function Reps() {
  const [subject, setSubject] = useState(() => pick(SUBJECTS));
  const [style, setStyle] = useState(() => pick(STYLES));
  const [color, setColor] = useState(() => pick(COLORS));
  const [lockSubject, setLockSubject] = useState(false);
  const [lockStyle, setLockStyle] = useState(false);
  const [lockColor, setLockColor] = useState(false);
  const [view, setView] = useState("prompt");
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
const [uploading, setUploading] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [rollCount, setRollCount] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [streak, setStreak] = useState(() => {
    try {
      const saved = localStorage.getItem(STREAK_KEY);
      return saved ? JSON.parse(saved) : { count: 0, lastDate: null };
    } catch { return { count: 0, lastDate: null }; }
  });
  const fileRef = useRef(null);

  const C = {
    bg: "#D8CFC0", card: "#F0EBE0", red: "#CC2200",
    blue: "#3040CC", black: "#1a1a1a", textLight: "#F0EBE0",
  };

  const saveEntries = useCallback((e) => {
    setEntries(e);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(e)); } catch { /* ignore */ }
  }, []);

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    setStreak(prev => {
      let count;
      if (prev.lastDate === today) {
        count = prev.count;
      } else if (prev.lastDate === yesterday) {
        count = prev.count + 1;
      } else if (prev.lastDate === null) {
        count = 1;
      } else {
        count = 0;
      }
      const next = { count, lastDate: today };
      try { localStorage.setItem(STREAK_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const generate = () => {
    setRolling(true);
    setRollCount(c => c + 1);
    if (!lockSubject) setSubject(pick(SUBJECTS));
    if (!lockStyle) setStyle(pick(STYLES));
    if (!lockColor) setColor(pick(COLORS));
    setTimeout(() => setRolling(false), 450);
  };

  const handleUpload = () => {
    if (!subject || !style) return;
    fileRef.current?.click();
  };

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        const MAX = 800;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          if (w > h) { h = (h / w) * MAX; w = MAX; } else { w = (w / h) * MAX; h = MAX; }
        }
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        const entry = {
          id: Date.now().toString(), subject, style,
          color: color.name, colorBg: color.bg,
          image: dataUrl,
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        };
        saveEntries([entry, ...entries]);
        updateStreak();
        setUploading(false);
        setView("gallery");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const deleteEntry = (id) => {
    saveEntries(entries.filter(e => e.id !== id));
    setSelectedEntry(null);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Archivo+Black&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes rollIn {
          0% { transform: translateY(18px) scaleY(0.6); opacity: 0; filter: blur(3px); }
          60% { transform: translateY(-3px) scaleY(1.02); opacity: 1; filter: blur(0); }
          100% { transform: translateY(0) scaleY(1); opacity: 1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .roll-anim { animation: rollIn 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
        .fade-up { animation: fadeUp 0.4s ease backwards; }

        .card-base {
          border: 4px solid ${C.black};
          box-shadow: 8px 8px 0 rgba(26,26,26,0.15);
          padding: 14px 16px;
          margin-bottom: 10px;
          position: relative;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .card-base:hover { transform: translate(-1px, -1px); box-shadow: 10px 10px 0 rgba(26,26,26,0.18); }

        .lock-btn {
          width: 30px; height: 30px; border: 3px solid ${C.black}; background: ${C.bg};
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: all 0.15s;
        }
        .lock-btn:hover { background: rgba(26,26,26,0.08); }
        .lock-btn.locked { background: ${C.black}; }
        .lock-btn.on-dark { border-color: rgba(240,235,224,0.3); background: rgba(0,0,0,0.2); }
        .lock-btn.on-dark:hover { background: rgba(255,255,255,0.12); }
        .lock-btn.on-dark.locked { background: rgba(240,235,224,0.15); border-color: rgba(240,235,224,0.5); }
        .lock-btn.on-color { border-color: rgba(0,0,0,0.2); background: rgba(255,255,255,0.15); }
        .lock-btn.on-color:hover { background: rgba(255,255,255,0.25); }
        .lock-btn.on-color.locked { background: rgba(0,0,0,0.2); border-color: rgba(0,0,0,0.3); }

        .upload-btn {
          border: 4px solid ${C.black}; padding: 14px; text-align: center;
          background: ${C.black}; cursor: pointer; width: 100%;
          transition: all 0.15s; box-shadow: 8px 8px 0 rgba(204,34,0,0.3);
          font-family: 'Archivo Black', sans-serif;
        }
        .upload-btn:hover { box-shadow: 10px 10px 0 rgba(204,34,0,0.5); transform: translate(-1px, -1px); }
        .upload-btn:active { transform: translate(2px, 2px); box-shadow: 4px 4px 0 rgba(204,34,0,0.3); }
        .upload-btn:disabled { opacity: 0.3; cursor: not-allowed; box-shadow: none; }
        .upload-btn:disabled:hover { transform: none; }

        .reroll-btn {
          border: 3px solid ${C.black}; padding: 8px; text-align: center;
          background: ${C.bg}; cursor: pointer; width: 100%; margin-top: 6px;
          transition: all 0.15s; font-family: 'DM Mono', monospace;
        }
        .reroll-btn:hover { background: ${C.black}; }
        .reroll-btn:hover span { color: ${C.bg} !important; }
        .reroll-btn:active { transform: scale(0.98); }

        .tab-btn {
          padding: 5px 14px; border: 2px solid ${C.black}; cursor: pointer;
          transition: all 0.15s; font-family: 'DM Mono', monospace;
          font-size: 11px; font-weight: 500; letter-spacing: 3px;
        }
        .tab-active { background: ${C.red}; color: ${C.bg}; }
        .tab-inactive { background: ${C.bg}; color: rgba(26,26,26,0.25); border-left: 0; }

        .gallery-card {
          cursor: pointer; border: 4px solid ${C.black}; overflow: hidden;
          transition: all 0.2s; position: relative; background: ${C.card};
        }
        .gallery-card:hover { transform: translate(-2px, -2px); box-shadow: 8px 8px 0 rgba(26,26,26,0.15); }
        .gallery-card:hover .gallery-info { opacity: 1; }
        .gallery-info {
          position: absolute; inset: 0; background: rgba(26,26,26,0.88);
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 12px; opacity: 0; transition: opacity 0.25s;
        }

        .modal-bg {
          position: fixed; inset: 0; background: rgba(26,26,26,0.9);
          display: flex; align-items: center; justify-content: center;
          z-index: 200; padding: 20px;
        }

        .ghost-text {
          position: absolute; top: 60px; right: -15px;
          font-family: 'Archivo Black', sans-serif; font-size: 180px;
          color: rgba(26,26,26,0.03); line-height: 0.8;
          pointer-events: none; z-index: 0; transform: rotate(-5deg);
          user-select: none;
        }

        .gallery-grid {
          display: grid; grid-template-columns: repeat(1, 1fr); gap: 10px;
        }

        @media (min-width: 480px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 900px) {
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (min-width: 640px) {
          .content-wrap { max-width: 720px; }
        }

        @media (min-width: 900px) {
          .content-wrap { max-width: 960px; }
        }
      `}</style>

      <GrainOverlay /><HalftoneOverlay /><HatchOverlay /><SplatterOverlay />
      <input type="file" ref={fileRef} accept="image/*" style={{ display: "none" }} onChange={onFileChange} />

      <div className="content-wrap" style={{ maxWidth: 480, margin: "0 auto", padding: "0 20px 60px", position: "relative", zIndex: 9 }}>

        {/* HEADER */}
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ padding: "16px 0 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 4 }}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 44, color: C.black, lineHeight: 0.85, letterSpacing: -2 }}>
              REPS
            </div>
            <StreakBadge count={streak.count} C={C} />
          </div>
          <div style={{ height: 4, background: C.black, marginBottom: 4 }} />
          <div style={{ height: 1, background: C.black, marginBottom: 14 }} />
        </div>

        {/* TABS */}
        <div style={{ display: "flex", marginBottom: 18 }}>
          <button className={`tab-btn ${view === "prompt" ? "tab-active" : "tab-inactive"}`}
            style={view === "prompt" ? {} : { borderLeft: `2px solid ${C.black}` }}
            onClick={() => setView("prompt")}>PROMPT</button>
          <button className={`tab-btn ${view === "gallery" ? "tab-active" : "tab-inactive"}`}
            onClick={() => { setView("gallery"); setSelectedEntry(null); }}>
            GALLERY{entries.length > 0 ? ` [${entries.length}]` : ""}
          </button>
        </div>
        </div>

        {view === "prompt" ? (
          <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
            <div className="ghost-text">R<br/>E<br/>P<br/>S</div>

            {/* SUBJECT */}
            <div className="card-base fade-up" style={{ background: C.card, transform: "rotate(-0.5deg)", animationDelay: "0.05s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: 3, color: C.red, marginBottom: 4 }}>SUBJECT</div>
                  <div key={subject + rollCount} className={!lockSubject && rolling ? "roll-anim" : ""}
                    style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, color: C.black, lineHeight: 1, textTransform: "uppercase" }}>
                    {subject}
                  </div>
                </div>
                <button className={`lock-btn ${lockSubject ? "locked" : ""}`}
                  style={{ transform: "rotate(2deg)" }}
                  onClick={() => setLockSubject(!lockSubject)}>
                  <LockIcon locked={lockSubject} />
                </button>
              </div>
            </div>

            {/* STYLE */}
            <div className="card-base fade-up" style={{ background: C.red, transform: "rotate(0.6deg)", animationDelay: "0.15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: 3, color: C.black, opacity: 0.4, marginBottom: 4 }}>STYLE</div>
                  <div key={style + rollCount} className={!lockStyle && rolling ? "roll-anim" : ""}
                    style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, color: C.textLight, lineHeight: 1, textTransform: "uppercase" }}>
                    {style}
                  </div>
                </div>
                <button className={`lock-btn on-dark ${lockStyle ? "locked" : ""}`}
                  style={{ transform: "rotate(-1deg)" }}
                  onClick={() => setLockStyle(!lockStyle)}>
                  <LockIcon locked={lockStyle} onDark />
                </button>
              </div>
            </div>

            {/* COLOR */}
            <div className="card-base fade-up" style={{
              background: color.bg, transform: "rotate(-0.3deg)", marginBottom: 22, animationDelay: "0.25s",
              transition: "background 0.35s ease, transform 0.15s ease, box-shadow 0.15s ease",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: 3, color: color.label, opacity: 0.7, marginBottom: 4 }}>COLOR</div>
                  <div key={color.name + rollCount} className={!lockColor && rolling ? "roll-anim" : ""}
                    style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, color: color.text, lineHeight: 1, textTransform: "uppercase" }}>
                    {color.name}
                  </div>
                </div>
                <button className={`lock-btn on-color ${lockColor ? "locked" : ""}`}
                  style={{ transform: "rotate(1deg)", borderColor: `${color.text}33` }}
                  onClick={() => setLockColor(!lockColor)}>
                  <LockIcon locked={lockColor} onDark={color.text === "#fff"} />
                </button>
              </div>
            </div>

            {/* UPLOAD (primary) */}
            <button className="upload-btn fade-up" style={{ animationDelay: "0.35s" }} onClick={handleUpload}
              disabled={!subject || !style || uploading}>
              <span style={{ color: C.bg, fontSize: 16, letterSpacing: 6 }}>
                {uploading ? "PROCESSING..." : "\u2191 UPLOAD DESIGN"}
              </span>
            </button>

            {/* REROLL (secondary, smaller) */}
            <button className="reroll-btn fade-up" style={{ animationDelay: "0.42s" }} onClick={generate}>
              <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: 3, color: C.black }}>
                REROLL &#8635;
              </span>
            </button>

            {/* LOCK HINT */}
            <div className="fade-up" style={{
              marginTop: 16, textAlign: "center", fontFamily: "'DM Mono', monospace",
              fontSize: 11, color: "rgba(26,26,26,0.2)", letterSpacing: 1, lineHeight: 1.6,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 16, animationDelay: "0.5s",
            }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(26,26,26,0.25)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>
                </svg>
                unlocked
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#CC2200" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                locked
              </span>
            </div>
          </div>
        ) : (
          /* GALLERY */
          <div>
            {entries.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 64, color: "rgba(26,26,26,0.05)", lineHeight: 1 }}>EMPTY</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "rgba(26,26,26,0.25)", marginTop: 8, letterSpacing: 2 }}>NO REPS YET</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(26,26,26,0.15)", marginTop: 4 }}>Generate a prompt. Make something. Upload it.</div>
              </div>
            ) : (
              <div className="gallery-grid">
                {entries.map((entry, i) => (
                  <div key={entry.id} className="gallery-card fade-up"
                    style={{ animationDelay: `${i * 0.06}s` }}
                    onClick={() => setSelectedEntry(entry)}>
                    <div style={{ aspectRatio: "1", overflow: "hidden" }}>
                      <img src={entry.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div className="gallery-info">
                      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 15, color: C.textLight, lineHeight: 1.1, textTransform: "uppercase" }}>{entry.subject}</div>
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.red, marginTop: 3, letterSpacing: 1, fontWeight: 500 }}>{entry.style}</div>
                    </div>
                    <div style={{ borderTop: `4px solid ${C.black}`, padding: "8px 10px", background: C.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12, color: C.black, lineHeight: 1.1, textTransform: "uppercase" }}>{entry.subject}</div>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.red, letterSpacing: 1, fontWeight: 500, marginTop: 1 }}>{entry.style}</div>
                      </div>
                      {entry.colorBg && (
                        <div style={{ width: 18, height: 18, background: entry.colorBg, border: `2px solid ${C.black}`, flexShrink: 0 }} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL */}
      {selectedEntry && (
        <div className="modal-bg" onClick={() => setSelectedEntry(null)}>
          <div onClick={e => e.stopPropagation()} className="fade-up" style={{
            background: C.bg, border: `4px solid ${C.black}`, maxWidth: 440,
            width: "100%", maxHeight: "90vh", overflow: "auto", position: "relative",
            boxShadow: "12px 12px 0 rgba(26,26,26,0.2)",
          }}>
            <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.1,pointerEvents:"none",zIndex:2}} xmlns="http://www.w3.org/2000/svg">
              <filter id="mgrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
              <rect width="100%" height="100%" filter="url(#mgrain)"/>
            </svg>

            <img src={selectedEntry.image} alt="" style={{
              width: "100%", display: "block", borderBottom: `4px solid ${C.black}`, position: "relative", zIndex: 1,
            }} />

            <div style={{ padding: "16px 20px 20px", position: "relative", zIndex: 3 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500, letterSpacing: 3, color: "rgba(26,26,26,0.3)", marginBottom: 10 }}>
                {selectedEntry.date}
              </div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 28, color: C.black, lineHeight: 1, textTransform: "uppercase" }}>
                {selectedEntry.subject}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <div style={{ display: "inline-block", background: C.red, border: `2px solid ${C.black}`, padding: "2px 8px", transform: "rotate(-1deg)" }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, letterSpacing: 2, color: C.bg }}>{selectedEntry.style}</span>
                </div>
                {selectedEntry.colorBg && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, border: `2px solid ${C.black}`, padding: "2px 8px", background: selectedEntry.colorBg }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500, letterSpacing: 1, color: selectedEntry.colorBg === "#F5F0E6" || selectedEntry.colorBg === "#EAB308" || selectedEntry.colorBg === "#F97316" || selectedEntry.colorBg === "#6EE7B7" || selectedEntry.colorBg === "#C4B5FD" || selectedEntry.colorBg === "#FDBA74" || selectedEntry.colorBg === "#BAE6FD" || selectedEntry.colorBg === "#D4A574" ? "#1a1a1a" : "#fff" }}>
                      {selectedEntry.color}
                    </span>
                  </div>
                )}
              </div>

              <button onClick={() => deleteEntry(selectedEntry.id)} style={{
                width: "100%", marginTop: 20, padding: "10px", cursor: "pointer",
                background: "transparent", border: `3px solid ${C.red}`,
                fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 500,
                letterSpacing: 3, color: C.red, transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.target.style.background = C.red; e.target.style.color = C.bg; }}
                onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = C.red; }}
              >DELETE FROM GALLERY</button>
            </div>

            <button onClick={() => setSelectedEntry(null)} style={{
              position: "absolute", top: 10, right: 10, width: 32, height: 32, zIndex: 10,
              background: C.bg, border: `3px solid ${C.black}`, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'DM Mono', monospace", fontSize: 14, fontWeight: 500, color: C.black,
            }}>X</button>
          </div>
        </div>
      )}
    </div>
  );
}
