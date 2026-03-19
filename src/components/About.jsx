import React, { useRef, useEffect, useState, useCallback } from "react"
import { Reveal } from '../hooks/useReveal'

// ─── Keyframes ────────────────────────────────────────────────────────────────
const KEYFRAMES = `
  @keyframes breathe {
    0%, 100% { transform: scale(1); }
    50%       { transform: scale(1.07); }
  }
  @keyframes twinkle {
    0%   { opacity: 0.15; }
    100% { opacity: 1; }
  }
  @keyframes arm1Spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes arm2Spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes arm3Spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes outerDustSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes corePulse {
    0%, 100% { opacity: 0.85; transform: scale(1); }
    50%      { opacity: 1;    transform: scale(1.1); }
  }
  @keyframes ringPulseOut {
    0%   { transform: translate(-50%,-50%) scale(0.4); opacity: 0.9; }
    100% { transform: translate(-50%,-50%) scale(2.5); opacity: 0; }
  }
  @keyframes tooltipIn {
    from { opacity: 0; transform: translateX(-50%) translateY(8px); }
    to   { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  @keyframes lineReveal {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes dustFloat {
    0%,100% { opacity: 0.4; }
    50%     { opacity: 0.65; }
  }
  @keyframes statBarFill {
    from { width: 0%; }
    to   { width: var(--bar-width); }
  }
  @keyframes badgePop {
    0%   { transform: scale(0.8); opacity: 0; }
    60%  { transform: scale(1.08); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
`

// ─── Stars ────────────────────────────────────────────────────────────────────
const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  cx: Math.random() * 100,
  cy: Math.random() * 100,
  r:  Math.random() * 1.5 + 0.3,
  delay: Math.random() * 5,
  dur:   Math.random() * 3 + 1.5,
  bright: Math.random() > 0.87,
}))

// ─── Orbit data ───────────────────────────────────────────────────────────────
const ORBIT_ITEMS = [
  { id:0, label:"AI Impact",        icon:"⚡", color:"#c084fc", angle:0,
    desc:"Engineering AI systems that move the needle — from research to real-world deployment." },
  { id:1, label:"Product Thinking", icon:"🧠", color:"#38bdf8", angle:60,
    desc:"Building features users actually need, not just features that are technically impressive." },
  { id:2, label:"UX Craft",         icon:"✦",  color:"#f9a8d4", angle:120,
    desc:"Pixel-perfect interfaces with purposeful micro-interactions. Every hover, transition, and layout decision is deliberate — crafting experiences that feel effortless." },
  { id:3, label:"Cloud Scale",      icon:"☁",  color:"#6ee7b7", angle:180,
    desc:"AWS-backed systems designed to handle whatever the world throws at them." },
  { id:4, label:"Hackathons",       icon:"🚀", color:"#fde68a", angle:240,
    desc:"48 hours from idea to shipped product — this is where instincts sharpen." },
  { id:5, label:"Leadership",       icon:"◈",  color:"#fdba74", angle:300,
    desc:"Great software is built by teams. I lead with clarity, empathy, and a bias for action." },
]

// ─── Galaxy SVG ───────────────────────────────────────────────────────────────
function GalaxyBackground({ pulse }) {
  return (
    <svg
      viewBox="0 0 500 500"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position:"absolute", inset:0,
        width:"100%", height:"100%",
        borderRadius:"inherit",
      }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="spaceBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#100325"/>
          <stop offset="45%"  stopColor="#080118"/>
          <stop offset="100%" stopColor="#020008"/>
        </radialGradient>
        <radialGradient id="galCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#fff9f5" stopOpacity="1"/>
          <stop offset="15%"  stopColor="#ffd8c8" stopOpacity="0.98"/>
          <stop offset="32%"  stopColor="#f08090" stopOpacity="0.85"/>
          <stop offset="55%"  stopColor="#8833cc" stopOpacity="0.5"/>
          <stop offset="80%"  stopColor="#330066" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#050010" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="armBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#a0d8ff" stopOpacity="0"/>
          <stop offset="35%"  stopColor="#55aaff" stopOpacity="0.55"/>
          <stop offset="70%"  stopColor="#8844ee" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#0a0020"  stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="armPink" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#ffaad8" stopOpacity="0"/>
          <stop offset="30%"  stopColor="#dd44aa" stopOpacity="0.5"/>
          <stop offset="65%"  stopColor="#7711bb" stopOpacity="0.28"/>
          <stop offset="100%" stopColor="#100018"  stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="dustOuter" cx="50%" cy="65%" r="55%">
          <stop offset="0%"   stopColor="#5533bb" stopOpacity="0.45"/>
          <stop offset="55%"  stopColor="#2211aa" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="#000010"  stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="armTeal" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#00efff" stopOpacity="0"/>
          <stop offset="45%"  stopColor="#00ccee" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#001a33"  stopOpacity="0"/>
        </radialGradient>
        <filter id="softBlur">  <feGaussianBlur stdDeviation="16"/></filter>
        <filter id="midBlur">   <feGaussianBlur stdDeviation="8"/> </filter>
        <filter id="coreGlow">
          <feGaussianBlur stdDeviation="7" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="starGlow">
          <feGaussianBlur stdDeviation="2.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="500" height="500" fill="url(#spaceBg)"/>
      <g style={{transformOrigin:"250px 250px", animation:"outerDustSpin 90s linear infinite"}}>
        <ellipse cx="250" cy="250" rx="245" ry="140"
          fill="url(#dustOuter)" filter="url(#softBlur)"
          style={{animation:"dustFloat 7s ease-in-out infinite"}}/>
      </g>
      <g style={{transformOrigin:"250px 250px", animation:"arm1Spin 45s linear infinite"}}>
        <ellipse cx="250" cy="250" rx="225" ry="78"
          fill="url(#armBlue)" filter="url(#softBlur)" opacity="0.95"/>
        <ellipse cx="250" cy="250" rx="185" ry="52"
          fill="url(#armTeal)"  filter="url(#softBlur)" opacity="0.7"
          transform="rotate(60 250 250)"/>
      </g>
      <g style={{transformOrigin:"250px 250px", animation:"arm2Spin 30s linear infinite"}}>
        <ellipse cx="250" cy="250" rx="195" ry="66"
          fill="url(#armPink)" filter="url(#softBlur)" opacity="0.9"
          transform="rotate(28 250 250)"/>
        <ellipse cx="250" cy="250" rx="155" ry="44"
          fill="url(#armBlue)" filter="url(#softBlur)" opacity="0.55"
          transform="rotate(80 250 250)"/>
      </g>
      <g style={{transformOrigin:"250px 250px", animation:"arm3Spin 20s linear infinite"}}>
        <ellipse cx="250" cy="250" rx="118" ry="36"
          fill="url(#armPink)" filter="url(#midBlur)" opacity="0.7"
          transform="rotate(12 250 250)"/>
        <ellipse cx="250" cy="250" rx="96"  ry="26"
          fill="url(#armBlue)" filter="url(#midBlur)" opacity="0.55"
          transform="rotate(68 250 250)"/>
      </g>
      <circle cx="250" cy="250" r="130"
        fill="url(#galCore)" filter="url(#softBlur)"
        style={{animation:"corePulse 4.5s ease-in-out infinite"}}/>
      <circle cx="250" cy="250" r="60"
        fill="url(#galCore)" filter="url(#coreGlow)"
        style={{animation:"corePulse 3.5s ease-in-out infinite"}}/>
      <circle cx="250" cy="250" r="20" fill="#fff6ee" opacity="0.95" filter="url(#coreGlow)"/>
      <circle cx="250" cy="250" r="9"  fill="#ffffff" opacity="1"    filter="url(#coreGlow)"/>
      <circle cx="250" cy="250" r="4"  fill="#ffffff" opacity="1"/>

      {[
        {cx:75,  cy:38,  s:4.5},
        {cx:428, cy:68,  s:3.5},
        {cx:465, cy:345, s:4},
        {cx:48,  cy:390, s:3},
        {cx:315, cy:462, s:3.5},
        {cx:140, cy:455, s:2.8},
      ].map((f,i) => (
        <g key={i} filter="url(#starGlow)">
          <line x1={f.cx-f.s*6} y1={f.cy} x2={f.cx+f.s*6} y2={f.cy}
            stroke="white" strokeWidth="0.7" opacity="0.85"/>
          <line x1={f.cx} y1={f.cy-f.s*6} x2={f.cx} y2={f.cy+f.s*6}
            stroke="white" strokeWidth="0.7" opacity="0.85"/>
          <line x1={f.cx-f.s*3} y1={f.cy-f.s*3} x2={f.cx+f.s*3} y2={f.cy+f.s*3}
            stroke="white" strokeWidth="0.4" opacity="0.4"/>
          <line x1={f.cx+f.s*3} y1={f.cy-f.s*3} x2={f.cx-f.s*3} y2={f.cy+f.s*3}
            stroke="white" strokeWidth="0.4" opacity="0.4"/>
          <circle cx={f.cx} cy={f.cy} r={f.s} fill="white"/>
        </g>
      ))}

      {STARS.map(s => (
        <circle key={s.id}
          cx={`${s.cx}%`} cy={`${s.cy}%`}
          r={s.bright ? s.r*1.9 : s.r}
          fill={s.bright ? "#e8f4ff" : "#b0c8ee"}
          style={{
            animation:`twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`,
            filter: s.bright ? "url(#starGlow)" : "none",
          }}
        />
      ))}

      {pulse && (
        <circle cx="250" cy="250" r="40"
          fill="none" stroke="rgba(210,160,255,0.65)" strokeWidth="1.5"
          style={{animation:"ringPulseOut 1.1s ease-out forwards"}}
        />
      )}

      <g opacity="0.055">
        {Array.from({length:13},(_,i)=>(
          <line key={`h${i}`} x1="0" y1={i*40} x2="500" y2={i*40}
            stroke="#00d4ff" strokeWidth="0.5"/>
        ))}
        {Array.from({length:13},(_,i)=>(
          <line key={`v${i}`} x1={i*40} y1="0" x2={i*40} y2="500"
            stroke="#00d4ff" strokeWidth="0.5"/>
        ))}
      </g>
    </svg>
  )
}

// ─── Orbit Item ───────────────────────────────────────────────────────────────
function OrbitItem({ item, orbitR, globalAngle, onHover, onLeave, activeId }) {
  const rad = ((item.angle + globalAngle) * Math.PI) / 180
  const x   = Math.cos(rad) * orbitR
  const y   = Math.sin(rad) * orbitR
  const isActive = activeId === item.id

  return (
    <div style={{
      position:"absolute", left:"50%", top:"50%",
      transform:`translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
      zIndex: isActive ? 30 : 10,
      willChange:"transform",
    }}>
      {isActive && (
        <div style={{
          position:"absolute",
          bottom:"calc(100% + 10px)",
          left:"50%",
          background:"rgba(6,2,18,0.9)",
          border:`1px solid ${item.color}55`,
          backdropFilter:"blur(20px)",
          borderRadius:"10px",
          padding:"0.65rem 0.9rem",
          width:"168px",
          pointerEvents:"none",
          boxShadow:`0 0 28px ${item.color}44`,
          animation:"tooltipIn 0.2s ease forwards",
          zIndex:50,
        }}>
          <p style={{
            fontSize:"0.68rem", fontWeight:700, color:item.color,
            fontFamily:"'JetBrains Mono',monospace", marginBottom:"0.28rem",
          }}>{item.icon} {item.label}</p>
          <p style={{
            fontSize:"0.62rem", color:"#94a3b8", lineHeight:1.55,
            fontFamily:"'DM Sans',sans-serif",
          }}>{item.desc}</p>
        </div>
      )}

      <div
        onMouseEnter={() => onHover(item.id)}
        onMouseLeave={onLeave}
        style={{
          display:"flex", alignItems:"center", gap:"5px",
          padding:"5px 11px",
          background: isActive
            ? `linear-gradient(135deg,${item.color}28,${item.color}10)`
            : "rgba(6,2,18,0.7)",
          border:`1px solid ${isActive ? item.color+"aa" : item.color+"44"}`,
          borderRadius:"20px",
          backdropFilter:"blur(12px)",
          boxShadow: isActive
            ? `0 0 22px ${item.color}66, 0 0 55px ${item.color}22`
            : `0 0 8px ${item.color}22`,
          transform: isActive ? "scale(1.15)" : "scale(1)",
          transition:"all 0.25s ease",
          cursor:"pointer",
          whiteSpace:"nowrap",
        }}
      >
        <span style={{fontSize:"0.7rem"}}>{item.icon}</span>
        <span style={{
          fontSize:"0.61rem", fontWeight:700,
          color: isActive ? item.color : "#ccd8e8",
          fontFamily:"'JetBrains Mono',monospace",
          letterSpacing:"0.04em",
        }}>{item.label}</span>
      </div>
    </div>
  )
}

// ─── Cosmic System ────────────────────────────────────────────────────────────
function CosmicSystem() {
  const containerRef  = useRef(null)
  const rafRef        = useRef(null)
  const angleRef      = useRef(0)
  const tiltRef       = useRef({x:0,y:0})
  const targetTiltRef = useRef({x:0,y:0})
  const speedRef      = useRef(0.16)
  const pausedRef     = useRef(false)

  const [displayAngle, setDisplayAngle] = useState(0)
  const [tilt,         setTilt]         = useState({x:0,y:0})
  const [activeId,     setActiveId]     = useState(null)
  const [pulse,        setPulse]        = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      setPulse(true)
      setTimeout(() => setPulse(false), 1200)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    let last = performance.now()
    const loop = (now) => {
      const dt = now - last; last = now
      if (!pausedRef.current) angleRef.current += speedRef.current * (dt / 16)
      tiltRef.current.x += (targetTiltRef.current.x - tiltRef.current.x) * 0.06
      tiltRef.current.y += (targetTiltRef.current.y - tiltRef.current.y) * 0.06
      setDisplayAngle(angleRef.current)
      setTilt({x: tiltRef.current.x, y: tiltRef.current.y})
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const handleMouseMove = useCallback((e) => {
    const el = containerRef.current; if (!el) return
    const r  = el.getBoundingClientRect()
    const nx = ((e.clientX - r.left)  / r.width  - 0.5) * 2
    const ny = ((e.clientY - r.top)   / r.height - 0.5) * 2
    targetTiltRef.current = {x: ny * -10, y: nx * 10}
  },[])

  const handleMouseLeave = useCallback(() => {
    targetTiltRef.current = {x:0,y:0}
  },[])

  const handleHover = useCallback((id) => {
    setActiveId(id)
    pausedRef.current = true
    speedRef.current  = 0
  },[])

  const handleLeave = useCallback(() => {
    setActiveId(null)
    pausedRef.current = false
    speedRef.current  = 0.16
  },[])

  const orbitR = 142

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position:"absolute", inset:0,
        display:"flex", alignItems:"center", justifyContent:"center",
        overflow:"visible",
      }}
    >
      <div style={{
        width:"100%", height:"100%", position:"relative",
        display:"flex", alignItems:"center", justifyContent:"center",
        transform:`perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition:"transform 0.08s linear",
        willChange:"transform",
      }}>
        <GalaxyBackground pulse={pulse}/>

        {/* Orbit ring */}
        <div style={{
          position:"absolute", left:"50%", top:"50%",
          width:orbitR*2+60, height:orbitR*2+60,
          borderRadius:"50%",
          border:"1px solid rgba(192,132,252,0.2)",
          boxShadow:"0 0 16px rgba(192,132,252,0.08)",
          transform:"translate(-50%,-50%)",
          pointerEvents:"none", zIndex:5,
        }}/>

        {/* Central orb */}
        <div style={{
          position:"absolute", left:"50%", top:"50%",
          transform:"translate(-50%,-50%)",
          zIndex:20, pointerEvents:"none",
        }}>
          <div style={{
            position:"absolute", left:"50%", top:"50%",
            width:"84px", height:"84px", borderRadius:"50%",
            background:"radial-gradient(circle, rgba(210,130,255,0.38) 0%, rgba(60,180,255,0.18) 50%, transparent 70%)",
            filter:"blur(12px)",
            transform:"translate(-50%,-50%)",
            animation:"breathe 3s ease-in-out infinite",
          }}/>
          <div style={{
            width:"48px", height:"48px", borderRadius:"50%",
            background:"radial-gradient(circle at 30% 28%, #f4e0ff, #b055f5 32%, #5808b8 66%, #1a0040)",
            boxShadow:"0 0 18px rgba(185,80,255,0.95), 0 0 42px rgba(185,80,255,0.5), 0 0 80px rgba(185,80,255,0.2), inset 0 0 12px rgba(255,255,255,0.2)",
            animation:"breathe 3s ease-in-out infinite",
            position:"relative", zIndex:2,
          }}>
            <div style={{
              position:"absolute", top:"13%", left:"17%",
              width:"32%", height:"18%", borderRadius:"50%",
              background:"rgba(255,255,255,0.58)", filter:"blur(3px)",
            }}/>
          </div>
          {pulse && (
            <div style={{
              position:"absolute", left:"50%", top:"50%",
              width:"48px", height:"48px", borderRadius:"50%",
              border:"1.5px solid rgba(210,150,255,0.75)",
              animation:"ringPulseOut 1.1s ease-out forwards",
              pointerEvents:"none",
            }}/>
          )}
        </div>

        {/* Orbit items */}
        {ORBIT_ITEMS.map(item => (
          <OrbitItem
            key={item.id}
            item={item}
            orbitR={orbitR}
            globalAngle={displayAngle}
            onHover={handleHover}
            onLeave={handleLeave}
            activeId={activeId}
          />
        ))}

        <div style={{
          position:"absolute", bottom:"10px", left:"50%",
          transform:"translateX(-50%)",
          fontSize:"0.54rem",
          fontFamily:"'JetBrains Mono',monospace",
          color:"rgba(148,163,184,0.35)",
          letterSpacing:"0.14em", textTransform:"uppercase",
          whiteSpace:"nowrap", zIndex:25,
        }}>
          hover orbit nodes to explore
        </div>
      </div>
    </div>
  )
}

// ─── Code lines ───────────────────────────────────────────────────────────────
const CODE_LINES = [
  { color:"#475569", text:"// about.js" },
  { parts:[{c:"#a855f7",t:"const "},{c:"#00d4ff",t:"dev"},{c:"#cbd5e1",t:" = {"}] },
  { indent:true, parts:[{c:"#64748b",t:"name: "},{c:"#86efac",t:'"Aanirudh",'}] },
  { indent:true, parts:[{c:"#64748b",t:"role: "},{c:"#86efac",t:'"Full-Stack + AI Dev",'}] },
  { indent:true, parts:[{c:"#64748b",t:"college: "},{c:"#86efac",t:'"Coimbatore Inst. of Tech",'}] },
  { indent:true, parts:[{c:"#64748b",t:"cgpa: "},{c:"#f9a8d4",t:"8.05,"}] },
  { indent:true, parts:[{c:"#64748b",t:"hindi_exams: "},{c:"#fde68a",t:"8,  "},{c:"#475569",t:"// completed"}] },
  { indent:true, parts:[{c:"#64748b",t:"passion: "},{c:"#86efac",t:'"Building AI solutions",'}] },
  { indent:true, parts:[{c:"#64748b",t:"status: "},{c:"#fbbf24",t:'"Open to Opportunities",'}] },
  { color:"#cbd5e1", text:"}" },
]

// ─── Decorative Framework Stats ───────────────────────────────────────────────
const FRAMEWORK_STATS = [
  { label:"CGPA",           value:"8.05 / 10", bar:80.5, color:"#c084fc", icon:"🎓" },
  { label:"Hindi Exams",    value:"8 Cleared",  bar:100,  color:"#fde68a", icon:"📜" },
  { label:"UI/UX Projects", value:"6+ Built",   bar:72,   color:"#f9a8d4", icon:"✦"  },
  { label:"AI Integrations",value:"10+ Shipped", bar:85,  color:"#38bdf8", icon:"⚡" },
]

function FrameworkStats() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      marginTop:"1.8rem",
      padding:"1.25rem 1.5rem",
      borderRadius:"14px",
      background:"rgba(10,4,28,0.7)",
      border:"1px solid rgba(192,132,252,0.18)",
      backdropFilter:"blur(18px)",
      boxShadow:"0 0 40px rgba(120,50,200,0.1)",
    }}>
      {/* Header */}
      <p style={{
        fontFamily:"'JetBrains Mono',monospace",
        fontSize:"0.56rem", color:"#475569",
        letterSpacing:"0.14em", textTransform:"uppercase",
        marginBottom:"1rem",
      }}>// dev_framework.stats</p>

      <div style={{display:"flex", flexDirection:"column", gap:"0.85rem"}}>
        {FRAMEWORK_STATS.map((s, i) => (
          <div key={i} style={{
            animation: visible ? `badgePop 0.4s ease forwards` : "none",
            animationDelay:`${i * 90}ms`,
            opacity: visible ? undefined : 0,
          }}>
            <div style={{
              display:"flex", justifyContent:"space-between", alignItems:"center",
              marginBottom:"0.32rem",
            }}>
              <span style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:"0.62rem", color:"#94a3b8",
                display:"flex", alignItems:"center", gap:"0.4rem",
              }}>
                <span>{s.icon}</span>
                {s.label}
              </span>
              <span style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:"0.62rem", fontWeight:700,
                color: s.color,
                background:`linear-gradient(90deg, ${s.color}, #fff8, ${s.color})`,
                backgroundSize:"200% auto",
                WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",
                animation: visible ? "shimmer 2.5s linear infinite" : "none",
                animationDelay:`${i * 200}ms`,
              }}>{s.value}</span>
            </div>
            {/* Bar track */}
            <div style={{
              height:"4px", borderRadius:"4px",
              background:"rgba(255,255,255,0.06)",
              overflow:"hidden",
            }}>
              <div style={{
                height:"100%", borderRadius:"4px",
                background:`linear-gradient(90deg, ${s.color}88, ${s.color})`,
                boxShadow:`0 0 8px ${s.color}66`,
                width: visible ? `${s.bar}%` : "0%",
                transition:`width 1s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms`,
              }}/>
            </div>
          </div>
        ))}
      </div>

      {/* UX/UI note */}
      <div style={{
        marginTop:"1rem",
        paddingTop:"0.8rem",
        borderTop:"1px solid rgba(192,132,252,0.1)",
        display:"flex", gap:"0.5rem", flexWrap:"wrap",
      }}>
        {["React.js","Framer Motion","Tailwind","Micro-interactions","Accessibility"].map((tag,i) => (
          <span key={i} style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:"0.55rem", letterSpacing:"0.06em",
            padding:"3px 9px", borderRadius:"20px",
            background:"rgba(249,168,212,0.08)",
            border:"1px solid rgba(249,168,212,0.2)",
            color:"#f9a8d4",
            animation: visible ? `badgePop 0.35s ease forwards` : "none",
            animationDelay:`${(i + FRAMEWORK_STATS.length) * 70}ms`,
            opacity: visible ? undefined : 0,
          }}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <>
      <style>{KEYFRAMES}</style>

      <section id="about" style={{
        padding:"clamp(4rem,8vw,8rem) clamp(1.5rem,6vw,6rem)",
        maxWidth:1200, margin:"0 auto",
      }}>
        <p className="section-label">01 — About</p>
        <h2 className="section-title" style={{marginBottom:"2.5rem"}}>Who Am I?</h2>

        {/* Two-column grid */}
        <div style={{
          display:"grid",
          gridTemplateColumns:"minmax(260px,330px) 1fr",
          gap:"3rem",
          alignItems:"start",
        }}>

          {/* ── LEFT: code card + bio + framework stats ── */}
          <Reveal direction="left" delay={0}>
            <div style={{display:"flex", flexDirection:"column", gap:"1.5rem"}}>

              {/* Code card */}
              <div className="glass-card" style={{
                padding:"1.75rem", borderRadius:"12px",
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:"0.75rem", lineHeight:1.9,
              }}>
                {CODE_LINES.map((line, i) => (
                  <p key={i} style={{
                    paddingLeft: line.indent ? "1.25rem" : 0,
                    marginBottom: i===0 ? "0.5rem" : 0,
                    animation:`lineReveal 0.4s ease forwards`,
                    animationDelay:`${i * 85}ms`,
                    opacity:0,
                  }}>
                    {line.color
                      ? <span style={{color:line.color}}>{line.text}</span>
                      : line.parts?.map((p,j)=><span key={j} style={{color:p.c}}>{p.t}</span>)
                    }
                  </p>
                ))}
              </div>

              {/* Bio */}
              <div style={{display:"flex", flexDirection:"column", gap:"0.9rem"}}>
                {[
                  "I'm a MSc Software Systems student at Coimbatore Institute of Technology with a deep passion for building AI-powered web applications that are both functional and visually compelling.",
                  "My journey spans full-stack development using React, machine learning, and cloud technologies — from crafting pixel-perfect UI/UX experiences to deploying intelligent backend systems on AWS. I care deeply about design: every layout, micro-interaction, and transition is intentional.",
                  "I've cleared all 8 Hindi language examinations, reflecting my commitment to communication and cultural depth beyond technical skills.",
                  "I thrive in hackathons and collaborative environments. Beyond code, I'm a leader — Treasurer of the Fit India Club — believing great software is built by people who care as much about teamwork as technology.",
                ].map((p,i)=>(
                  <p key={i} style={{
                    fontFamily:"'DM Sans',sans-serif",
                    fontSize:"0.88rem", color:"#94a3b8", lineHeight:1.8,
                  }}>{p}</p>
                ))}
              </div>

              {/* ── Decorative Framework Stats ── */}
              <FrameworkStats />

            </div>
          </Reveal>

          {/* ── RIGHT: Cosmic Identity Engine ── */}
          <Reveal direction="right" delay={150}>
            <div style={{display:"flex", flexDirection:"column"}}>
              <p style={{
                fontFamily:"'JetBrains Mono',monospace",
                fontSize:"0.58rem", color:"#475569",
                letterSpacing:"0.12em", textTransform:"uppercase",
                marginBottom:"0.6rem",
              }}>// what_drives_me.orbit</p>

              {/* Fixed-height cosmic container */}
              <div style={{
                height:"440px",
                borderRadius:"18px",
                border:"1px solid rgba(192,132,252,0.22)",
                boxShadow:"0 0 60px rgba(120,50,200,0.18), 0 0 120px rgba(0,212,255,0.06)",
                position:"relative",
                overflow:"hidden",
              }}>
                <CosmicSystem/>
              </div>
            </div>
          </Reveal>

        </div>
      </section>
    </>
  )
}