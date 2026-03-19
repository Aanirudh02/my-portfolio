/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef, useCallback } from "react";

// ─── Asset imports ──────────────────────────────────────────────────────────
import mernCert from '../assets/mern.jpg';
import sqlCert from '../assets/sql_mastery.jpg';
import linuxCert from '../assets/linux.jpg';
import deepCert from '../assets/pdf/deep.pdf';
import quantum1Cert from '../assets/pdf/quantum1.pdf';
import quantum2Cert from '../assets/pdf/quantum2.pdf';

// ─── Cert data – reverse-chronological ──────────────────────────────────────
const CERTS = [
  {
    id: 1,
    name: "Quantum Business Foundations",
    issuer: "Quantum Institute",
    date: "2026",
    year: 2026,
    category: "aiml",
    asset: quantum1Cert,
    assetType: "pdf",
    tags: ["Quantum", "Algorithms", "Qubits"],
    color: "#c084fc",
    accentRgb: "192,132,252",
    credlyLink: "https://www.credly.com/badges/1dfbaa43-cecb-480a-b9d1-19d7181f1b11",
    points: [
      "Basics of quantum computing principles",
      "Qubits, superposition and entanglement",
      "Intro to quantum algorithms",
    ],
  },
  {
    id: 2,
    name: "Introduction to Quantum Information",
    issuer: "Quantum Research Lab",
    date: "2026",
    year: 2026,
    category: "aiml",
    asset: quantum2Cert,
    assetType: "pdf",
    tags: ["Quantum Info", "Measurement", "States"],
    color: "#f472b6",
    accentRgb: "244,114,182",
    credlyLink: "https://www.credly.com/badges/12217f7a-61ec-47fd-969b-3b461e5ad227",
    points: [
      "Quantum information theory basics",
      "Measurement and quantum states",
      "Future applications overview",
    ],
  },
  {
    id: 3,
    name: "Full Stack Development (MERN)",
    issuer: "Certification Authority",
    date: "Aug – Nov 2025",
    year: 2025,
    category: "webdev",
    asset: mernCert,
    assetType: "image",
    tags: ["MongoDB", "Express", "React", "Node"],
    color: "#22d3ee",
    accentRgb: "34,211,238",
    credlyLink: null,
    points: [
      "Built full-stack apps using MongoDB, Express, React, Node",
      "Developed REST APIs and dynamic UI components",
      "Hands-on deployment and project structuring",
    ],
  },
  {
    id: 4,
    name: "Introduction to Deep Learning",
    issuer: "Great Learning",
    date: "2025",
    year: 2025,
    category: "aiml",
    asset: deepCert,
    assetType: "pdf",
    tags: ["Deep Learning", "TensorFlow", "Keras"],
    color: "#fb923c",
    accentRgb: "251,146,60",
    credlyLink: null,
    points: [
      "Neural networks fundamentals and architecture",
      "Model training, evaluation and tuning",
      "Intro to TensorFlow / Keras framework",
    ],
  },
  {
    id: 5,
    name: "Linux Command Line Workshop",
    issuer: "FOSS CIT",
    date: "2024",
    year: 2024,
    category: "systems",
    asset: linuxCert,
    assetType: "image",
    tags: ["Linux", "Shell", "DevOps"],
    color: "#4ade80",
    accentRgb: "74,222,128",
    credlyLink: null,
    points: [
      "Mastered Linux commands and shell scripting",
      "File system navigation, permissions and processes",
      "Developer environment setup and tooling",
    ],
  },
  {
    id: 6,
    name: "SQL Mastery",
    issuer: "Datalytics Club",
    date: "2024",
    year: 2024,
    category: "systems",
    asset: sqlCert,
    assetType: "image",
    tags: ["SQL", "Analytics", "Database"],
    color: "#a78bfa",
    accentRgb: "167,139,250",
    credlyLink: null,
    points: [
      "Advanced SQL queries, joins and subqueries",
      "Query optimisation techniques",
      "Data analysis and reporting use cases",
    ],
  },
];

const FILTERS = [
  { id: "all",     label: "All"      },
  { id: "webdev",  label: "Web Dev"  },
  { id: "aiml",    label: "AI / ML"  },
  { id: "systems", label: "Systems"  },
];

const MILESTONES = [
  { year: "2024", label: "Systems & Databases", color: "#a78bfa" },
  { year: "2025", label: "Full Stack & AI",      color: "#22d3ee" },
  { year: "2026", label: "Quantum Computing",    color: "#f472b6" },
];

// ─── PDF placeholder thumbnail ───────────────────────────────────────────────
const PdfPlaceholder = ({ color, accentRgb }) => (
  <div style={{
    width: "100%", height: "100%", position: "relative",
    background: `radial-gradient(ellipse at 30% 30%, rgba(${accentRgb},.18) 0%, #0b0d14 70%)`,
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: 10,
  }}>
    <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:.07 }} viewBox="0 0 200 140" preserveAspectRatio="none">
      {[0,20,40,60,80,100,120,140,160,180,200].map(x => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="140" stroke={color} strokeWidth=".5"/>
      ))}
      {[0,20,40,60,80,100,120,140].map(y => (
        <line key={`h${y}`} x1="0" y1={y} x2="200" y2={y} stroke={color} strokeWidth=".5"/>
      ))}
    </svg>
    <svg width="38" height="46" viewBox="0 0 38 46" fill="none">
      <rect x="1" y="1" width="36" height="44" rx="4" stroke={color} strokeWidth="1.5" fill={`rgba(${accentRgb},.08)`}/>
      <line x1="8" y1="16" x2="30" y2="16" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="8" y1="22" x2="30" y2="22" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="8" y1="28" x2="22" y2="28" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M23 1V10H32" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span style={{ fontFamily:"'Space Mono',monospace", fontSize:10, color, letterSpacing:2, opacity:.8 }}>PDF</span>
  </div>
);

// ─── Shared Tag chip ──────────────────────────────────────────────────────────
function Tag({ label, color, accentRgb }) {
  const [h, setH] = useState(false);
  return (
    <span
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Space Mono',monospace", fontSize: ".58rem",
        padding: "3px 9px", borderRadius: 20, cursor: "default",
        background: h ? `rgba(${accentRgb},.2)` : `rgba(${accentRgb},.08)`,
        border: `1px solid ${color}${h ? "55" : "28"}`,
        color,
        boxShadow: h ? `0 0 14px rgba(${accentRgb},.35)` : "none",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        transition: "all .18s",
        letterSpacing: ".4px",
      }}
    >{label}</span>
  );
}

// ─── Holographic Cert Card ────────────────────────────────────────────────────
function CertCard({ cert, onClick, index, visible }) {
  const cardRef  = useRef(null);
  const [tilt,    setTilt]    = useState({ x:0, y:0 });
  const [spot,    setSpot]    = useState({ x:50, y:50 });
  const [hovered, setHovered] = useState(false);

  const onMove = useCallback((e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const dx = (e.clientX - (r.left + r.width  / 2)) / (r.width  / 2);
    const dy = (e.clientY - (r.top  + r.height / 2)) / (r.height / 2);
    setTilt({ x: dy * -10, y: dx * 10 });
    setSpot({ x: ((e.clientX - r.left) / r.width) * 100,
              y: ((e.clientY - r.top)  / r.height) * 100 });
  }, []);

  const onLeave = () => { setTilt({x:0,y:0}); setSpot({x:50,y:50}); setHovered(false); };

  return (
    <div
      ref={cardRef}
      onClick={() => onClick(cert)}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        position: "relative", borderRadius: 18, cursor: "pointer", overflow: "hidden",
        transform: visible
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -8 : 0}px)`
          : "translateY(28px)",
        opacity: visible ? 1 : 0,
        transition: hovered
          ? "transform .12s ease, box-shadow .3s ease"
          : `transform .5s cubic-bezier(.22,1,.36,1) ${index*70}ms, opacity .5s ease ${index*70}ms, box-shadow .3s ease`,
        background: "rgba(13,15,25,.72)",
        border: `1px solid ${hovered ? cert.color+"55" : "rgba(255,255,255,.06)"}`,
        backdropFilter: "blur(24px)",
        boxShadow: hovered
          ? `0 0 0 1px ${cert.color}20, 0 20px 60px rgba(0,0,0,.6), 0 0 80px ${cert.color}15`
          : "0 4px 30px rgba(0,0,0,.4)",
        animationName: visible ? "certFloat" : "none",
        animationDuration: "7s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
        animationDelay: `${index * 0.6}s`,
        willChange: "transform",
      }}
    >
      {/* Foil shimmer */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none", zIndex:1, borderRadius:18,
        background:`linear-gradient(115deg, transparent 30%, ${cert.color}0e 50%, transparent 70%)`,
        backgroundSize:"200% 100%",
        animation:"foilShimmer 3.5s linear infinite",
        animationDelay:`${index*.4}s`,
      }} />
      {/* Cursor spotlight */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none", zIndex:2, borderRadius:18,
        background:`radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(${cert.accentRgb},.12) 0%, transparent 65%)`,
        opacity: hovered ? 1 : 0, transition:"opacity .25s",
      }} />

      {/* Top image/PDF strip */}
      <div style={{ width:"100%", height:130, overflow:"hidden", position:"relative", flexShrink:0 }}>
        {cert.assetType === "pdf"
          ? <PdfPlaceholder color={cert.color} accentRgb={cert.accentRgb} />
          : <img src={cert.asset} alt={cert.name}
              style={{ width:"100%", height:"100%", objectFit:"cover" }}
              onError={e => { e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#0b0d14;font-size:2.5rem">🎓</div>`; }}
            />
        }
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, transparent 40%, rgba(13,15,25,.92) 100%)" }} />
        <span style={{
          position:"absolute", top:10, right:10, zIndex:3,
          fontFamily:"'Space Mono',monospace", fontSize:9, letterSpacing:2,
          padding:"3px 9px", borderRadius:20,
          background:`rgba(${cert.accentRgb},.16)`, border:`1px solid ${cert.color}40`,
          color: cert.color,
        }}>{cert.date}</span>
      </div>

      {/* Card body */}
      <div style={{ padding:"1rem 1.2rem 1.2rem", position:"relative", zIndex:3 }}>
        <h3 style={{
          fontFamily:"'Syne',sans-serif", fontSize:".9rem", fontWeight:700,
          color:"#e8edf5", marginBottom:3, lineHeight:1.25,
        }}>{cert.name}</h3>
        <p style={{
          fontFamily:"'Space Mono',monospace", fontSize:".62rem",
          color:"#465570", marginBottom:".75rem", letterSpacing:".5px",
        }}>{cert.issuer}</p>
        <div style={{ height:1, background:`linear-gradient(90deg, ${cert.color}40, transparent)`, marginBottom:".75rem" }} />
        <ul style={{ listStyle:"none", padding:0, margin:"0 0 .9rem" }}>
          {cert.points.map((pt,i) => (
            <li key={i} style={{
              fontSize:".7rem", color:"#6b7a99", lineHeight:1.55,
              marginBottom:4, paddingLeft:"1rem", position:"relative",
              fontFamily:"'DM Sans',sans-serif",
            }}>
              <span style={{ position:"absolute", left:0, color:cert.color, fontWeight:700 }}>›</span>
              {pt}
            </li>
          ))}
        </ul>
        <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
          {cert.tags.map((tag,i) => <Tag key={i} label={tag} color={cert.color} accentRgb={cert.accentRgb} />)}
        </div>
        <div style={{
          marginTop:".85rem", display:"flex", alignItems:"center", gap:6,
          opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(4px)",
          transition:"all .2s",
        }}>
          <div style={{ flex:1, height:1, background:`${cert.color}30` }} />
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:".58rem", color:cert.color, letterSpacing:"1.5px" }}>PREVIEW →</span>
        </div>
      </div>
    </div>
  );
}

// ─── Timeline Item ────────────────────────────────────────────────────────────
function TimelineItem({ cert, index, visible, onClick }) {
  const [h, setH] = useState(false);
  return (
    <div
      onClick={() => onClick(cert)}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display:"flex", gap:"1.5rem", alignItems:"flex-start",
        marginBottom:"1.25rem", cursor:"pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-24px)",
        transition:`all .55s cubic-bezier(.22,1,.36,1) ${index*90}ms`,
      }}
    >
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", paddingTop:3, flexShrink:0 }}>
        <div style={{
          width:13, height:13, borderRadius:"50%",
          background: cert.color,
          boxShadow:`0 0 ${h ? 22 : 12}px ${cert.color}`,
          border:"2px solid rgba(13,15,25,.8)",
          outline:`1px solid ${cert.color}60`,
          transition:"box-shadow .25s, transform .2s",
          transform: h ? "scale(1.35)" : "scale(1)",
        }} />
      </div>
      <div style={{
        flex:1, padding:".9rem 1.1rem", borderRadius:14,
        background: h ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.02)",
        border:`1px solid ${h ? cert.color+"45" : "rgba(255,255,255,.06)"}`,
        backdropFilter:"blur(16px)",
        boxShadow: h ? `0 0 28px ${cert.color}15` : "none",
        transition:"all .25s",
      }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:5, flexWrap:"wrap", gap:6 }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:".88rem", fontWeight:700, color:"#dde3f0" }}>{cert.name}</h3>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:".6rem", color:cert.color, letterSpacing:"1px", flexShrink:0 }}>{cert.date}</span>
        </div>
        <p style={{ fontSize:".7rem", color:"#465570", marginBottom:8, fontFamily:"'DM Sans',sans-serif" }}>{cert.issuer}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
          {cert.tags.map((t,i) => <Tag key={i} label={t} color={cert.color} accentRgb={cert.accentRgb} />)}
        </div>
      </div>
    </div>
  );
}

// ─── Preview Modal ────────────────────────────────────────────────────────────
// FIX: position:fixed + zIndex:9999 ensures it sits above everything.
// FIX: overflow on the card is "visible" so the X button (placed OUTSIDE the
//      card, inside the overlay) is never clipped. The content area uses
//      overflowY:auto so it scrolls independently on small screens.
function Modal({ cert, onClose }) {
  useEffect(() => {
    const fn = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    // Lock body scroll while modal is open
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = "";
    };
  }, []);

  if (!cert) return null;

  return (
    // Backdrop — clicking it closes the modal
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        zIndex: 9999,
        background: "rgba(4,5,12,.85)",
        backdropFilter: "blur(18px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 14,
        padding: "1.5rem",
        animation: "fadeBg .25s ease",
        overflowY: "auto",
      }}
    >
      {/* Modal card */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: 700, width: "100%", borderRadius: 22,
          background: "rgba(10,12,22,.97)",
          border: `1px solid ${cert.color}38`,
          backdropFilter: "blur(40px)",
          boxShadow: `0 0 80px ${cert.color}18, 0 40px 100px rgba(0,0,0,.7)`,
          overflow: "hidden",
          animation: "modalPop .35s cubic-bezier(.34,1.56,.64,1)",
          position: "relative",
          maxHeight: "calc(100vh - 6rem)",
          display: "flex", flexDirection: "column",
        }}
      >
        {/* Preview panel – fixed height */}
        <div style={{ position:"relative", height:280, flexShrink:0, background:"#090b14" }}>
          {cert.assetType === "pdf"
            ? <iframe src={cert.asset} title={cert.name} style={{ width:"100%", height:"100%", border:"none" }} />
            : <img src={cert.asset} alt={cert.name}
                style={{ width:"100%", height:"100%", objectFit:"cover" }}
                onError={e => { e.target.style.display = "none"; }}
              />
          }
          {/* Gradient scrim */}
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, transparent 55%, rgba(10,12,22,.97) 100%)", pointerEvents:"none" }} />
          {/* Decorative corner brackets */}
          <div style={{ position:"absolute", top:16, left:16, width:28, height:28, borderTop:`2px solid ${cert.color}`, borderLeft:`2px solid ${cert.color}`, borderRadius:"3px 0 0 0", pointerEvents:"none" }} />
          <div style={{ position:"absolute", bottom:16, right:54, width:28, height:28, borderBottom:`2px solid ${cert.color}`, borderRight:`2px solid ${cert.color}`, borderRadius:"0 0 3px 0", pointerEvents:"none" }} />

          {/* X close button — inside the preview, top-right, always visible and themed */}
          <button
            onClick={e => { e.stopPropagation(); onClose(); }}
            style={{
              position: "absolute", top: 12, right: 12, zIndex: 20,
              width: 34, height: 34, borderRadius: "50%",
              background: "rgba(10,12,22,.78)",
              border: `1px solid ${cert.color}60`,
              color: cert.color, fontSize: "1.1rem", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background .15s, box-shadow .15s, transform .15s",
              lineHeight: 1, fontWeight: 300,
              boxShadow: `0 0 14px ${cert.color}35`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = `rgba(${cert.accentRgb},.28)`;
              e.currentTarget.style.boxShadow = `0 0 22px ${cert.color}65`;
              e.currentTarget.style.transform = "scale(1.12) rotate(90deg)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(10,12,22,.78)";
              e.currentTarget.style.boxShadow = `0 0 14px ${cert.color}35`;
              e.currentTarget.style.transform = "scale(1) rotate(0deg)";
            }}
            aria-label="Close preview"
          >×</button>
        </div>

        {/* Scrollable content */}
        <div style={{ padding:"1.5rem 1.75rem 1.75rem", overflowY:"auto" }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.2rem", fontWeight:800, color:"#edf2ff", marginBottom:4 }}>
            {cert.name}
          </h2>
          <p style={{ fontSize:".76rem", color:"#465570", fontFamily:"'DM Sans',sans-serif", marginBottom:"1rem" }}>
            {cert.issuer}
            <span style={{ color:cert.color, fontFamily:"'Space Mono',monospace", fontSize:".62rem" }}> · {cert.date}</span>
          </p>

          <div style={{ height:1, background:`linear-gradient(90deg, ${cert.color}40, transparent)`, marginBottom:"1rem" }} />

          <ul style={{ listStyle:"none", padding:0, margin:"0 0 1.1rem" }}>
            {cert.points.map((pt,i) => (
              <li key={i} style={{
                fontSize:".76rem", color:"#8191b0", lineHeight:1.65,
                marginBottom:6, paddingLeft:"1rem", position:"relative",
                fontFamily:"'DM Sans',sans-serif",
              }}>
                <span style={{ position:"absolute", left:0, color:cert.color }}>›</span>
                {pt}
              </li>
            ))}
          </ul>

          <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:"1.25rem" }}>
            {cert.tags.map((t,i) => <Tag key={i} label={t} color={cert.color} accentRgb={cert.accentRgb} />)}
          </div>

          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {cert.assetType === "pdf" && (<>
              <a href={cert.asset} target="_blank" rel="noopener noreferrer" style={btnStyle(cert.color, cert.accentRgb, "filled")}>
                VIEW PDF →
              </a>
              <a href={cert.asset} download style={btnStyle(cert.color, cert.accentRgb, "ghost")}>
                ↓ DOWNLOAD
              </a>
            </>)}
            {cert.credlyLink && (
              <a href={cert.credlyLink} target="_blank" rel="noopener noreferrer" style={btnStyle("#f97316","249,115,22","credly")}>
                🏅 VERIFY ON CREDLY
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Click-outside hint */}
      <div style={{
        fontFamily: "'Space Mono',monospace", fontSize: ".58rem",
        color: "rgba(255,255,255,.18)", letterSpacing: "2px",
        textAlign: "center", pointerEvents: "none",
        userSelect: "none",
      }}>
        ESC OR CLICK OUTSIDE TO CLOSE
      </div>
    </div>
  );
}

const btnStyle = (color, accentRgb, variant) => ({
  display:"inline-flex", alignItems:"center", gap:6,
  padding:"8px 18px", borderRadius:9, cursor:"pointer",
  fontFamily:"'Space Mono',monospace", fontSize:".68rem", letterSpacing:".5px",
  textDecoration:"none", transition:"all .2s",
  ...(variant === "filled"
    ? { background:`rgba(${accentRgb},.18)`, border:`1px solid ${color}50`, color }
    : variant === "ghost"
    ? { background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.12)", color:"#8191b0" }
    : { background:"rgba(249,115,22,.15)", border:"1px solid rgba(249,115,22,.45)", color:"#f97316" }),
});

// ─── Main section ─────────────────────────────────────────────────────────────
export default function Certifications() {
  const [filter,   setFilter]   = useState("all");
  const [view,     setView]     = useState("grid");
  const [selected, setSelected] = useState(null);
  const [visible,  setVisible]  = useState(false);
  const [lineH,    setLineH]    = useState(0);
  const sectionRef = useRef(null);

  // Scroll-reveal
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold:.1 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Animated timeline line
  useEffect(() => {
    if (view === "timeline" && visible) {
      setLineH(0);
      let v = 0;
      const t = setInterval(() => { v += 1.2; setLineH(Math.min(v,100)); if (v>=100) clearInterval(t); }, 16);
      return () => clearInterval(t);
    }
  }, [view, visible]);

  const filtered = CERTS.filter(c => filter === "all" || c.category === filter);

  const particles = Array.from({ length:35 }, (_,i) => ({
    id:i, x:Math.random()*100, y:Math.random()*100,
    size:Math.random()*2.2+.6,
    dur:Math.random()*12+8, delay:Math.random()*8,
    color:["#22d3ee","#a78bfa","#f472b6","#4ade80","#fb923c"][i%5],
  }));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&family=Syne:wght@400;600;700;800&display=swap');
        @keyframes certFloat  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes foilShimmer{ 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes fadeBg     { from{opacity:0} to{opacity:1} }
        @keyframes modalPop   { from{opacity:0;transform:scale(.92) translateY(18px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes particleDrift {
          0%{transform:translateY(0) translateX(0);opacity:0}
          15%{opacity:.9} 85%{opacity:.9}
          100%{transform:translateY(-70px) translateX(18px);opacity:0}
        }
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#090b14}
        ::-webkit-scrollbar-thumb{background:#1e2535;border-radius:3px}
      `}</style>

      {/* ── id="certifications" is the anchor the navbar href="#certifications" targets ── */}
      <section
        id="certifications"
        ref={sectionRef}
        style={{
          minHeight:"100vh",
          padding:"clamp(5rem,10vw,8rem) clamp(1.5rem,6vw,6rem)",
          background:"#080a14",
          position:"relative", overflow:"hidden",
          fontFamily:"'DM Sans',sans-serif",
        }}
      >
        {/* Scanline texture */}
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none", zIndex:0,
          background:"repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,.013) 2px, rgba(255,255,255,.013) 4px)",
        }} />

        {/* Particles */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:0 }}>
          {particles.map(p => (
            <div key={p.id} style={{
              position:"absolute", left:`${p.x}%`, top:`${p.y}%`,
              width:p.size, height:p.size, borderRadius:"50%",
              background:p.color, boxShadow:`0 0 ${p.size*3}px ${p.color}`,
              animation:`particleDrift ${p.dur}s ${p.delay}s infinite`,
            }} />
          ))}
        </div>

        {/* Ambient glows */}
        <div style={{ position:"absolute", top:"5%",    left:"-5%",  width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,#22d3ee06 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />
        <div style={{ position:"absolute", bottom:"10%", right:"-5%", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,#f472b606 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />

        <div style={{ maxWidth:1240, margin:"0 auto", position:"relative", zIndex:1 }}>

          {/* Section header */}
          <div style={{
            marginBottom:"3rem",
            opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(22px)",
            transition:"all .7s cubic-bezier(.22,1,.36,1)",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
              <div style={{ width:28, height:1, background:"#22d3ee" }} />
              <span style={{ fontFamily:"'Space Mono',monospace", fontSize:".65rem", color:"#22d3ee", letterSpacing:"3px" }}>CREDENTIALS</span>
            </div>
            <h2 style={{
              fontFamily:"'Syne',sans-serif", fontWeight:800,
              fontSize:"clamp(2.2rem,5vw,3.4rem)", lineHeight:1.05,
              background:"linear-gradient(135deg, #edf2ff 30%, #465570 100%)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            }}>Certifications</h2>
          </div>

          {/* Learning arc progress bar */}
          <div style={{
            marginBottom:"2.5rem", padding:"1.1rem 1.4rem",
            borderRadius:14, background:"rgba(255,255,255,.018)",
            border:"1px solid rgba(255,255,255,.055)",
            opacity: visible ? 1 : 0, transition:"opacity .7s ease .15s",
          }}>
            <p style={{ fontFamily:"'Space Mono',monospace", fontSize:".58rem", color:"#2e3a52", letterSpacing:"2.5px", marginBottom:12, textTransform:"uppercase" }}>
              Learning Arc
            </p>
            <div style={{ display:"flex", alignItems:"center" }}>
              {MILESTONES.map((m,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", flex:1 }}>
                  <div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:".58rem", color:m.color, letterSpacing:"1px", marginBottom:4 }}>{m.year}</div>
                    <div style={{ fontSize:".68rem", color:"#5a6a88", fontFamily:"'DM Sans',sans-serif", whiteSpace:"nowrap" }}>{m.label}</div>
                  </div>
                  {i < MILESTONES.length-1 && (
                    <div style={{ flex:1, height:2, margin:"0 14px", marginBottom:14, position:"relative", background:"rgba(255,255,255,.04)", borderRadius:1 }}>
                      <div style={{
                        position:"absolute", inset:0, borderRadius:1,
                        background:`linear-gradient(90deg, ${m.color}, ${MILESTONES[i+1].color})`,
                        width: visible ? "100%" : "0%",
                        transition:`width 1.1s ease ${.5+i*.35}s`,
                        boxShadow:`0 0 8px ${m.color}60`,
                      }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Controls row */}
          <div style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            flexWrap:"wrap", gap:12, marginBottom:"2.25rem",
            opacity: visible ? 1 : 0, transition:"opacity .7s ease .25s",
          }}>
            {/* Filter chips */}
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {FILTERS.map(f => {
                const active = filter === f.id;
                return (
                  <button key={f.id} onClick={() => setFilter(f.id)} style={{
                    padding:"6px 16px", borderRadius:22, cursor:"pointer",
                    fontFamily:"'Space Mono',monospace", fontSize:".62rem", letterSpacing:".5px",
                    background: active ? "rgba(34,211,238,.12)" : "rgba(255,255,255,.03)",
                    border:`1px solid ${active ? "#22d3ee55" : "rgba(255,255,255,.07)"}`,
                    color: active ? "#22d3ee" : "#465570",
                    boxShadow: active ? "0 0 22px rgba(34,211,238,.18)" : "none",
                    transition:"all .2s",
                  }}>{f.label}</button>
                );
              })}
            </div>

            {/* Grid / Timeline toggle */}
            <div style={{ display:"flex", background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.07)", borderRadius:22, overflow:"hidden" }}>
              {[{id:"grid",label:"⊞ Grid"},{id:"timeline",label:"◈ Timeline"}].map(v => (
                <button key={v.id} onClick={() => { setView(v.id); setLineH(0); }} style={{
                  padding:"6px 16px", border:"none", cursor:"pointer",
                  fontFamily:"'Space Mono',monospace", fontSize:".6rem", letterSpacing:".4px",
                  background: view===v.id ? "rgba(34,211,238,.1)" : "transparent",
                  color: view===v.id ? "#22d3ee" : "#465570",
                  transition:"all .2s",
                }}>{v.label}</button>
              ))}
            </div>
          </div>

          {/* Grid view */}
          {view === "grid" && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(290px, 1fr))", gap:"1.25rem" }}>
              {filtered.map((cert,i) => (
                <CertCard key={cert.id} cert={cert} index={i} visible={visible} onClick={setSelected} />
              ))}
            </div>
          )}

          {/* Timeline view */}
          {view === "timeline" && (
            <div style={{ display:"flex", gap:"1.75rem" }}>
              <div style={{ width:2, flexShrink:0, marginLeft:5, background:"rgba(255,255,255,.04)", position:"relative", borderRadius:1 }}>
                <div style={{
                  position:"absolute", top:0, left:0, width:"100%",
                  height:`${lineH}%`,
                  background:"linear-gradient(to bottom, #22d3ee, #a78bfa, #f472b6)",
                  boxShadow:"0 0 14px #22d3ee80",
                  transition:"height .04s linear",
                  borderRadius:1,
                }} />
              </div>
              <div style={{ flex:1 }}>
                {filtered.map((cert,i) => (
                  <TimelineItem key={cert.id} cert={cert} index={i} visible={visible} onClick={setSelected} />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Modal rendered outside the section so it can't be clipped by overflow:hidden */}
      {selected && <Modal cert={selected} onClose={() => setSelected(null)} />}
    </>
  );
}