/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";
import techspringimg from '../assets/techspring.png';
import webcertificate from '../assets/webagentahckathon.png';
import meliniaCert from '../assets/meliniahackathon.png';

// ─── DATA ────────────────────────────────────────────────────────────────────

const FEATURED = {
  id: "techsprint",
  name: "Tech Sprint — GDG CIT",
  tagline: "AI-powered career guidance platform using Google ecosystem",
  result: "Top 20 Finalist",
  color: "#00d4ff",
  icon: "🏆",
  tags: ["AI", "Finalist"],
  problem: "Students lack structured, personalized career guidance",
  solution:
    "Designed an AI-driven system that analyzes user + GitHub data to generate personalized career roadmaps",
  built: [
    { label: "Personalized profile analysis system", icon: "🧠" },
    { label: "GitHub-based skill evaluation", icon: "⚙️" },
    { label: "AI-powered course & certification recommendations", icon: "🎯" },
    { label: "Quiz-based feedback loop for continuous improvement", icon: "🔄" },
  ],
  ux: [
    "Designed structured onboarding to capture academic + skill data",
    "Focused on actionable insights instead of generic suggestions",
    "Created feedback loop using quizzes to reinforce learning",
  ],
  tech: ["Firebase", "Firestore", "Google Auth", "Cloudinary", "Nodemailer"],
  demo: "https://career-guidance-eef4b.web.app/",
  github: "https://github.com/Aanirudh02/CareerGudiance",
  certImg: techspringimg,
};

const LIVE = {
  id: "etgenai",
  name: "ET Gen AI Hackathon",
  tagline: "National-scale GenAI innovation challenge",
  result: "Round 2 Selected",
  rank: "6,549 / 50,000+",
  color: "#22c55e",
  icon: "🚀",
  tags: ["AI", "Finalist"],
  status: "live",
  phases: [
    { label: "Phase 1: MCQ + Idea", done: true },
    { label: "Phase 2: Prototype", active: true },
    { label: "Phase 3: Finale", done: false },
  ],
  ux: "Working on a real-world problem with business impact focus",
};

const OTHERS = [
  {
    id: "hacktherank",
    name: "HackTheRank",
    icon: "📊",
    color: "#a78bfa",
    tags: ["Web"],
    result: "Rank 1044 / 2140",
    subtitle: "Final round ongoing",
    ux: "Demonstrates strong problem-solving consistency",
    hasProgress: true,
    progress: 0.49,
    certImg: null,
  },
  {
    id: "webagent",
    name: "Web Agent Hackathon",
    subtitle: "Intellina'26",
    icon: "🌐",
    color: "#f472b6",
    tags: ["Web", "AI", "Finalist"],
    result: "Top 25 / 338",
    built: [
      "Top 25 Finalist out of 338 participants",
      "Designed concept for web-based intelligent agent",
      "Focused on system flow & interaction design",
      "Emphasized architecture thinking over implementation",
    ],
    ux: "Emphasized architecture thinking over implementation",
    certImg: webcertificate,
  },
  {
    id: "melinia",
    name: "Melinia Hackathon",
    subtitle: "Exploration",
    icon: "🚑",
    color: "#fb923c",
    tags: ["Web"],
    result: "Participant",
    built: [
      "Built ambulance emergency response prototype",
      "Focused on location-based alert system",
      "Explored real-time emergency UX interaction flow",
    ],
    ux: "Explored real-time emergency interaction flow",
    certImg: meliniaCert,
  },
];

const FILTERS = ["All", "AI", "Web", "Finalist", "Concept"];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── ATOMS ───────────────────────────────────────────────────────────────────

function Tag({ label, color }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.6rem",
      letterSpacing: "0.08em",
      color,
      border: `1px solid ${color}55`,
      background: color + "12",
      padding: "3px 10px",
      borderRadius: 100,
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 10px ${color}55`)}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
    >{label}</span>
  );
}

function TechPill({ label, color }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.62rem",
      color,
      background: color + "14",
      padding: "3px 10px",
      borderRadius: 100,
      border: `1px solid ${color}30`,
    }}>{label}</span>
  );
}

function GlowButton({ children, color, href, onClick, style = {} }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a href={href || "#"} onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: "0.4rem",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.68rem", letterSpacing: "0.05em",
        color: hovered ? "#0a0f1a" : color,
        background: hovered ? color : "transparent",
        border: `1px solid ${color}`,
        padding: "7px 18px", borderRadius: 100,
        textDecoration: "none",
        transition: "all 0.22s cubic-bezier(0.23,1,0.32,1)",
        boxShadow: hovered ? `0 0 20px ${color}60` : "none",
        cursor: "pointer",
        ...style,
      }}>{children}</a>
  );
}

// ─── CERT PREVIEW ─────────────────────────────────────────────────────────────

function CertPreview({ src, alt, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ marginTop: "1.25rem" }}>
      <p style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.6rem", letterSpacing: "0.1em",
        color: "#334155", marginBottom: "0.6rem",
        textTransform: "uppercase",
      }}>Certificate Preview</p>
      <div
        onClick={() => window.open(src, "_blank")}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          display: "inline-block",
          borderRadius: 14,
          overflow: "hidden",
          cursor: "pointer",
          border: `1px solid ${hovered ? color + "55" : "#ffffff10"}`,
          boxShadow: hovered ? `0 8px 32px ${color}25` : "0 2px 12px #00000040",
          transform: hovered ? "scale(1.03)" : "scale(1)",
          transition: "all 0.3s cubic-bezier(0.23,1,0.32,1)",
          background: "rgba(10,15,26,0.6)",
          backdropFilter: "blur(8px)",
          maxWidth: 320,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            maxWidth: 320,
            height: "auto",
            borderRadius: 13,
            filter: hovered ? "brightness(1.08)" : "brightness(0.92)",
            transition: "filter 0.3s ease",
          }}
        />
        {/* Open in new tab overlay icon */}
        <div style={{
          position: "absolute", top: 8, right: 8,
          background: "rgba(10,15,26,0.75)",
          backdropFilter: "blur(6px)",
          border: `1px solid ${color}40`,
          borderRadius: 8,
          width: 28, height: 28,
          display: "flex", alignItems: "center", justifyContent: "center",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.8)",
          transition: "all 0.2s ease",
        }}>
          <span style={{ color, fontSize: "0.75rem" }}>↗</span>
        </div>
      </div>
    </div>
  );
}

// ─── FEATURED CARD ────────────────────────────────────────────────────────────

function FeaturedCard({ data, onExpand }) {
  const [ref, visible] = useInView();
  const [hovered, setHovered] = useState(false);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTiltX(x); setTiltY(y);
  }

  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateX(-40px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setTiltX(0); setTiltY(0); }}
        onMouseMove={handleMouseMove}
        style={{
          perspective: 1000,
          borderRadius: 20,
          position: "relative",
          cursor: "pointer",
          transform: `perspective(1000px) rotateY(${tiltX}deg) rotateX(${tiltY}deg) scale(${hovered ? 1.015 : 1})`,
          transition: "transform 0.35s cubic-bezier(0.23,1,0.32,1)",
        }}
        onClick={() => onExpand(data)}
      >
        {/* Glow border */}
        <div style={{
          position: "absolute", inset: -1, borderRadius: 21,
          background: `linear-gradient(135deg, ${data.color}88, transparent 60%, ${data.color}33)`,
          opacity: hovered ? 1 : 0.35,
          transition: "opacity 0.3s",
          zIndex: 0,
        }} />

        <div style={{
          position: "relative", zIndex: 1,
          background: "rgba(10,15,26,0.85)",
          backdropFilter: "blur(24px)",
          borderRadius: 20,
          padding: "2.5rem",
          overflow: "hidden",
        }}>
          {/* BG glow blob */}
          <div style={{
            position: "absolute", top: -60, right: -60,
            width: 300, height: 300, borderRadius: "50%",
            background: data.color + "08",
            filter: "blur(50px)",
            pointerEvents: "none",
          }} />

          {/* Header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <div style={{
                fontSize: "2.4rem",
                background: data.color + "15",
                width: 60, height: 60,
                borderRadius: 14,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${data.color}30`,
                flexShrink: 0,
              }}>{data.icon}</div>
              <div>
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.3rem" }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem", letterSpacing: "0.1em",
                    color: data.color, background: data.color + "15",
                    padding: "2px 10px", borderRadius: 100,
                  }}>FEATURED</span>
                  {data.tags.map(t => <Tag key={t} label={t} color={data.color} />)}
                </div>
                <h3 style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                  fontWeight: 800, color: "#f1f5f9", margin: 0, lineHeight: 1.2,
                }}>{data.name}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#64748b", marginTop: "0.25rem" }}>{data.tagline}</p>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{
                fontFamily: "'Syne', sans-serif", fontSize: "1.1rem",
                fontWeight: 700, color: data.color,
              }}>🏆 {data.result}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", color: "#475569", marginTop: "0.25rem" }}>Click to explore →</div>
            </div>
          </div>

          {/* Content grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {/* Problem / Solution */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ background: "#ffffff05", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>💡 PROBLEM</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6 }}>{data.problem}</p>
              </div>
              <div style={{ background: "#ffffff05", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>🚀 SOLUTION</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.6 }}>{data.solution}</p>
              </div>
            </div>

            {/* What I Built */}
            <div style={{ background: "#ffffff05", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>🧩 WHAT I BUILT</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {data.built.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <span style={{ fontSize: "0.9rem" }}>{b.icon}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94a3b8" }}>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* UX Thinking */}
            <div style={{ background: "#ffffff05", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>🎨 UX THINKING</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {data.ux.map((u, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.5rem" }}>
                    <span style={{ color: data.color, fontSize: "0.7rem", marginTop: "0.15rem", flexShrink: 0 }}>▸</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#94a3b8", lineHeight: 1.5 }}>{u}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid #ffffff08" }}>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {data.tech.map(t => <TechPill key={t} label={t} color={data.color} />)}
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <GlowButton
                color={data.color}
                href={data.demo}
                onClick={e => { e.stopPropagation(); window.open(data.demo, "_blank"); e.preventDefault(); }}
              >Live Demo ↗</GlowButton>
              <GlowButton
                color="#475569"
                href={data.github}
                onClick={e => { e.stopPropagation(); window.open(data.github, "_blank"); e.preventDefault(); }}
              >GitHub</GlowButton>
            </div>
          </div>

          {/* Certificate Preview */}
          {data.certImg && (
            <div onClick={e => e.stopPropagation()}>
              <CertPreview src={data.certImg} alt={`${data.name} Certificate`} color={data.color} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── LIVE CARD ────────────────────────────────────────────────────────────────

function LiveCard({ data }) {
  const [ref, visible] = useInView();
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setPulse(p => !p), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateX(-30px)",
      transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
    }}>
      <div style={{
        background: "rgba(10,15,26,0.85)",
        backdropFilter: "blur(20px)",
        borderRadius: 18,
        padding: "2rem",
        border: `1px solid ${data.color}30`,
        boxShadow: `0 0 40px ${data.color}12`,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -30, right: -30,
          width: 200, height: 200, borderRadius: "50%",
          background: data.color + "06", filter: "blur(40px)",
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", gap: "0.85rem", alignItems: "center" }}>
            {/* Live indicator */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: data.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>{data.icon}</div>
              <div style={{
                position: "absolute", top: -3, right: -3,
                width: 12, height: 12, borderRadius: "50%",
                background: data.color,
                boxShadow: pulse ? `0 0 10px ${data.color}` : "none",
                transition: "box-shadow 0.4s",
              }} />
            </div>
            <div>
              <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.2rem" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", color: data.color, letterSpacing: "0.1em", background: data.color + "15", padding: "2px 8px", borderRadius: 100 }}>🔴 LIVE</span>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.15rem", fontWeight: 700, color: "#f1f5f9", margin: 0 }}>{data.name}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#64748b", marginTop: "0.15rem" }}>{data.tagline}</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: data.color }}>{data.result}</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", color: "#475569", marginTop: "0.2rem" }}>Rank {data.rank}</div>
          </div>
        </div>

        {/* Phase Progress */}
        <div style={{ background: "#ffffff04", borderRadius: 12, padding: "1.25rem", border: "1px solid #ffffff08" }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "1rem" }}>📊 PROGRESS</p>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
            {data.phases.map((phase, i) => (
              <div key={i} style={{ flex: 1 }}>
                <div style={{
                  height: 5, borderRadius: 100,
                  background: phase.done ? data.color : phase.active ? data.color + "60" : "#1e293b",
                  boxShadow: phase.active ? `0 0 12px ${data.color}80` : "none",
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: phase.active ? "hidden" : "visible",
                }}>
                  {phase.active && (
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                      background: `linear-gradient(90deg, transparent, ${data.color}, transparent)`,
                      animation: "shimmer 1.8s infinite",
                    }} />
                  )}
                </div>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem",
                  color: phase.done ? data.color : phase.active ? "#f1f5f9" : "#475569",
                  marginTop: "0.4rem", lineHeight: 1.3,
                }}>{phase.label} {phase.done ? "✓" : phase.active ? "⟳" : ""}</p>
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#64748b", marginTop: "1rem", fontStyle: "italic" }}>"{data.ux}"</p>
      </div>
    </div>
  );
}

// ─── MINI CARD ────────────────────────────────────────────────────────────────

function MiniCard({ data, delay = 0 }) {
  const [ref, visible] = useInView();
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateY(20px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: "rgba(10,15,26,0.85)",
          backdropFilter: "blur(20px)",
          borderRadius: 16,
          padding: "1.5rem",
          border: `1px solid ${hovered ? data.color + "50" : "#ffffff0a"}`,
          boxShadow: hovered ? `0 0 30px ${data.color}18` : "none",
          transform: hovered ? "scale(1.025) translateY(-2px)" : "scale(1)",
          transition: "all 0.3s cubic-bezier(0.23,1,0.32,1)",
          position: "relative",
          overflow: "hidden",
          cursor: "pointer",
        }}
        onClick={() => setExpanded(e => !e)}
      >
        <div style={{
          position: "absolute", top: -20, right: -20,
          width: 100, height: 100, borderRadius: "50%",
          background: data.color + "06", filter: "blur(25px)",
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <div style={{ fontSize: "1.5rem", background: data.color + "12", width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{data.icon}</div>
            <div>
              <h4 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#f1f5f9", margin: 0 }}>{data.name}</h4>
              {data.subtitle && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "#475569", marginTop: "0.1rem" }}>{data.subtitle}</p>}
            </div>
          </div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem",
            color: data.color, background: data.color + "12",
            padding: "3px 10px", borderRadius: 100, border: `1px solid ${data.color}30`,
            flexShrink: 0,
          }}>{data.result}</span>
        </div>

        {data.hasProgress && (
          <div style={{ marginBottom: "0.75rem" }}>
            <div style={{ height: 4, borderRadius: 100, background: "#1e293b", overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 100,
                width: `${data.progress * 100}%`,
                background: `linear-gradient(90deg, ${data.color}, ${data.color}aa)`,
                transition: "width 1.2s ease",
              }} />
            </div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", marginTop: "0.3rem" }}>Progress: {Math.round(data.progress * 100)}%</p>
          </div>
        )}

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#64748b", fontStyle: "italic" }}>{data.ux}</p>

        {/* Expandable */}
        <div style={{
          maxHeight: expanded ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.45s cubic-bezier(0.23,1,0.32,1)",
        }}>
          <div style={{ paddingTop: "0.75rem", borderTop: "1px solid #ffffff08", marginTop: "0.75rem" }}>
            {data.built && (
              <div style={{ marginBottom: "0.75rem" }}>
                {data.built.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.4rem", marginBottom: "0.3rem" }}>
                    <span style={{ color: data.color, fontSize: "0.65rem", marginTop: "0.15rem", flexShrink: 0 }}>▸</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#94a3b8" }}>{b}</span>
                  </div>
                ))}
              </div>
            )}
            {data.certImg && (
              <CertPreview src={data.certImg} alt={`${data.name} Certificate`} color={data.color} />
            )}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.75rem" }}>
          <div style={{ display: "flex", gap: "0.35rem" }}>
            {data.tags.map(t => <Tag key={t} label={t} color={data.color} />)}
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#334155" }}>{expanded ? "▲ less" : "▼ more"}</span>
        </div>
      </div>
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

function Modal({ data, onClose }) {
  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  if (!data) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(10px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "2rem",
        animation: "fadeIn 0.25s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "rgba(10,15,26,0.97)",
          border: `1px solid ${data.color}44`,
          borderRadius: 24,
          padding: "2.5rem",
          maxWidth: 700, width: "100%",
          maxHeight: "90vh", overflowY: "auto",
          boxShadow: `0 0 80px ${data.color}20`,
          animation: "slideUp 0.3s cubic-bezier(0.23,1,0.32,1)",
          position: "relative",
        }}
      >
        <button onClick={onClose} style={{
          position: "absolute", top: "1.25rem", right: "1.25rem",
          background: "#ffffff10", border: "1px solid #ffffff15",
          borderRadius: "50%", width: 34, height: 34,
          color: "#94a3b8", cursor: "pointer", fontSize: "1rem",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>✕</button>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2rem", background: data.color + "15", width: 56, height: 56, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{data.icon}</div>
          <div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.5rem", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>{data.name}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#64748b", marginTop: "0.2rem" }}>{data.tagline}</p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {[
            { label: "💡 Problem", content: data.problem },
            { label: "🚀 Solution", content: data.solution },
          ].map(({ label, content }) => (
            <div key={label} style={{ background: "#ffffff04", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>{label}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.87rem", color: "#94a3b8", lineHeight: 1.7 }}>{content}</p>
            </div>
          ))}
          <div style={{ background: "#ffffff04", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>🧩 WHAT I BUILT</p>
            {data.built.map((b, i) => (
              <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.4rem" }}>
                <span>{b.icon}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8" }}>{b.label}</span>
              </div>
            ))}
          </div>
          <div style={{ background: "#ffffff04", borderRadius: 12, padding: "1rem", border: "1px solid #ffffff08" }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>🎨 UX THINKING</p>
            {data.ux.map((u, i) => (
              <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.35rem" }}>
                <span style={{ color: data.color, flexShrink: 0 }}>▸</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.5 }}>{u}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {data.tech.map(t => <TechPill key={t} label={t} color={data.color} />)}
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <GlowButton
              color={data.color}
              href={data.demo}
              onClick={e => { window.open(data.demo, "_blank"); e.preventDefault(); }}
            >Live Demo ↗</GlowButton>
            <GlowButton
              color="#475569"
              href={data.github}
              onClick={e => { window.open(data.github, "_blank"); e.preventDefault(); }}
            >GitHub</GlowButton>
          </div>
          {data.certImg && (
            <CertPreview src={data.certImg} alt={`${data.name} Certificate`} color={data.color} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────

export default function Hackathons() {
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [headerRef, headerVisible] = useInView(0.2);

  const matchesFilter = (item) => {
    if (filter === "All") return true;
    return item.tags?.includes(filter);
  };

  const filteredOthers = OTHERS.filter(matchesFilter);
  const showFeatured = filter === "All" || FEATURED.tags?.includes(filter);
  const showLive = filter === "All" || LIVE.tags?.includes(filter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .filter-btn {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.08em;
          padding: 7px 18px;
          border-radius: 100px;
          border: 1px solid #ffffff10;
          background: transparent;
          color: #64748b;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn:hover {
          border-color: #ffffff25;
          color: #94a3b8;
        }
        .filter-btn.active {
          background: #00d4ff15;
          border-color: #00d4ff50;
          color: #00d4ff;
          box-shadow: 0 0 15px #00d4ff18;
        }
      `}</style>

      <section
        id="hackathons"
        style={{
          padding: "clamp(4rem,8vw,8rem) clamp(1.5rem,6vw,6rem)",
          fontFamily: "'DM Sans', sans-serif",
          background: "transparent",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          {/* Header */}
          <div ref={headerRef} style={{
            marginBottom: "3rem",
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "none" : "translateY(-20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem", letterSpacing: "0.15em", color: "#475569",
              textTransform: "uppercase", marginBottom: "0.5rem",
            }}>05 — Compete</p>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800, color: "#f1f5f9", margin: 0, lineHeight: 1.1,
            }}>Hackathons</h2>
          </div>

          {/* Featured */}
          {showFeatured && (
            <div style={{ marginBottom: "1.5rem" }}>
              <FeaturedCard data={FEATURED} onExpand={setModal} />
            </div>
          )}

          {/* Live */}
          {showLive && (
            <div style={{ marginBottom: "1.5rem" }}>
              <LiveCard data={LIVE} />
            </div>
          )}

          {/* Filter Bar */}
          <div style={{
            display: "flex", gap: "0.5rem", flexWrap: "wrap",
            marginBottom: "1.5rem", paddingTop: "0.5rem",
          }}>
            {FILTERS.map(f => (
              <button key={f} className={`filter-btn${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>

          {/* Others grid */}
          {filteredOthers.length > 0 && (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}>
              {filteredOthers.map((h, i) => (
                <MiniCard key={h.id} data={h} delay={i * 100} />
              ))}
            </div>
          )}

          {filteredOthers.length === 0 && !showFeatured && !showLive && (
            <div style={{
              textAlign: "center", padding: "3rem",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem", color: "#334155",
            }}>
              No hackathons match this filter yet.
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {modal && <Modal data={modal} onClose={() => setModal(null)} />}
    </>
  );
}