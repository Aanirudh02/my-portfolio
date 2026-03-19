/* eslint-disable react-hooks/refs */
/* eslint-disable no-unused-vars */
// TechStack.jsx — Orbital Energy System
// Drop-in replacement. Keep your Reveal import and className utilities.
// External deps needed: framer-motion (already in most Next/Vite setups)

import { useRef, useEffect, useState, useCallback, useMemo } from 'react'

// ─── Inline Reveal stub (replace with your actual import) ─────────────────────
// import { Reveal } from '../hooks/useReveal'
function Reveal({ children, delay = 0 }) {
  const [show, setShow] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setTimeout(() => setShow(true), delay) } }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])
  return (
    <div ref={ref} style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

// ─── Professional SVG Icon Components ─────────────────────────────────────────
const Icons = {
  React: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="12" rx="2" ry="2" fill={color} stroke="none"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color}/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} transform="rotate(120 12 12)"/>
    </svg>
  ),
  JavaScript: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-4"/>
      <path d="M8 3V1m0 2h8M16 3V1"/>
      <path d="M9 12v4c0 1 .5 2 2 2s2-1 2-2"/>
      <path d="M15 12v6"/>
      <path d="M13 15h3"/>
    </svg>
  ),
  HTML: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z"/>
      <path d="M8 8h8l-.5 5-3.5 1-3.5-1L8 10"/>
    </svg>
  ),
  CSS: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>
      <path d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4"/>
      <path d="M16 8v4"/>
      <path d="M12 2v4M12 18v4"/>
    </svg>
  ),
  Tailwind: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 9C7.5 6 9.5 4.5 12 4.5s4 2 3.5 4c-1 3-3 4.5-5.5 4.5-3 0-5 2-5.5 5"/>
      <path d="M10.5 14.5c1-3 3-4.5 5.5-4.5 2.5 0 4.5-2 5-5"/>
    </svg>
  ),
  Python: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.5 2 7 3.5 7 5v3h5v1H5.5C3.5 9 2 10.5 2 13s1.5 4 3.5 4H7v-3c0-1.5 1.5-3 3-3h4c1.5 0 3-1.5 3-3V5c0-1.5-1.5-3-5-3z"/>
      <path d="M12 22c3.5 0 5-1.5 5-3v-3h-5v-1h6.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H17v3c0 1.5-1.5 3-3 3H10c-1.5 0-3 1.5-3 3v3c0 1.5 1.5 3 5 3z"/>
      <circle cx="9.5" cy="5.5" r=".75" fill={color} stroke="none"/>
      <circle cx="14.5" cy="18.5" r=".75" fill={color} stroke="none"/>
    </svg>
  ),
  Java: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 19c3.5 1 7 .5 7-1.5s-2.5-2.5-4-3c-2-.5-4-1.5-4-3.5s2-3.5 6-3"/>
      <path d="M6 22s3.5 1.5 8 0"/>
      <path d="M13 5.5C13 4 11.5 3 10 3s-3 1-3 2.5c0 3 5 3.5 5 7"/>
      <path d="M14 10s2-1 2-2-2-1.5-3-1"/>
    </svg>
  ),
  SQL: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3"/>
      <path d="M4 5v4c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
      <path d="M4 12v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4"/>
    </svg>
  ),
  NodeJS: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L3 7v10l9 5 9-5V7L12 2z"/>
      <path d="M12 12V22"/>
      <path d="M3 7l9 5 9-5"/>
      <circle cx="12" cy="12" r="2.5" fill={color} stroke="none" opacity=".6"/>
    </svg>
  ),
  Git: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2"/>
      <circle cx="6" cy="18" r="2"/>
      <circle cx="18" cy="10" r="2"/>
      <path d="M6 8v8"/>
      <path d="M8 6h5a5 5 0 0 1 5 5"/>
    </svg>
  ),
  MySQL: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3"/>
      <path d="M4 5v3c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
      <path d="M4 11v3c0 1.7 3.6 3 8 3s8-1.3 8-3v-3"/>
      <path d="M4 17v2c0 1.7 3.6 3 8 3s8-1.3 8-3v-2"/>
    </svg>
  ),
  MongoDB: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2c-3 4-4 7-4 10a4 4 0 0 0 8 0c0-3-1-6-4-10z"/>
      <path d="M12 22v-8"/>
    </svg>
  ),
  PostgreSQL: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  ),
  GitHub: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8.5 14.5s-.5 2 1 3c2 1 3.5.5 4.5-.5"/>
      <path d="M12 8c-1.5 0-3 .5-3 2.5 0 1.5.5 2 1.5 2.5-1 .5-2.5 1-2.5 3.5v.5"/>
      <path d="M12 8c1.5 0 3 .5 3 2.5 0 1.5-.5 2-1.5 2.5 1 .5 2.5 1 2.5 3.5v.5"/>
    </svg>
  ),
  Postman: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/>
      <path d="M15 8l4 4-4 4"/>
      <path d="M9 8l-4 4 4 4"/>
    </svg>
  ),
  PowerBI: ({ size = 24, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="14" width="4" height="7" rx="1"/>
      <rect x="9" y="9" width="4" height="12" rx="1"/>
      <rect x="15" y="4" width="4" height="17" rx="1"/>
      <path d="M3 3h4"/>
    </svg>
  ),
}

// ─── Tech data grouped by orbital rings ──────────────────────────────────────
const ORBITAL_GROUPS = [
  {
    id: 'frontend',
    label: 'Frontend',
    sublabel: 'Create',
    theme: '#00d4ff',
    orbitRadius: 155,
    orbitSpeed: 18,
    nodes: [
      { name: 'React',      icon: 'React',      color: '#00d4ff', proficiency: 95 },
      { name: 'JavaScript', icon: 'JavaScript',  color: '#fbbf24', proficiency: 92 },
      { name: 'HTML',       icon: 'HTML',        color: '#f97316', proficiency: 97 },
      { name: 'CSS',        icon: 'CSS',         color: '#ef4444', proficiency: 90 },
      { name: 'Tailwind',   icon: 'Tailwind',    color: '#06b6d4', proficiency: 88 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    sublabel: 'Engine',
    theme: '#10b981',
    orbitRadius: 155,
    orbitSpeed: 22,
    nodes: [
      { name: 'Python',  icon: 'Python', color: '#10b981', proficiency: 88 },
      { name: 'Java',    icon: 'Java',   color: '#f59e0b', proficiency: 80 },
      { name: 'SQL',     icon: 'SQL',    color: '#8b5cf6', proficiency: 85 },
      { name: 'Node.js', icon: 'NodeJS', color: '#22d3ee', proficiency: 82 },
      { name: 'Git',     icon: 'Git',    color: '#f97316', proficiency: 93 },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    sublabel: 'Store',
    theme: '#ec4899',
    orbitRadius: 130,
    orbitSpeed: 26,
    nodes: [
      { name: 'MySQL',      icon: 'MySQL',      color: '#ec4899', proficiency: 86 },
      { name: 'MongoDB',    icon: 'MongoDB',    color: '#14b8a6', proficiency: 80 },
      { name: 'PostgreSQL', icon: 'PostgreSQL', color: '#a855f7', proficiency: 83 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    sublabel: 'Ship',
    theme: '#fbbf24',
    orbitRadius: 130,
    orbitSpeed: 20,
    nodes: [
      { name: 'GitHub',  icon: 'GitHub',  color: '#fbbf24', proficiency: 92 },
      { name: 'Postman', icon: 'Postman', color: '#3b82f6', proficiency: 87 },
      { name: 'PowerBI', icon: 'PowerBI', color: '#f59e0b', proficiency: 45 },
    ],
  },
]

// ─── Progress Ring ─────────────────────────────────────────────────────────────
function ProgressRing({ r = 26, color, pct, pulse }) {
  const circ = 2 * Math.PI * r
  const [prog, setProg] = useState(0)
  useEffect(() => {
    let raf; let v = 0; const target = pct / 100
    const step = () => { v = Math.min(v + 0.025, target); setProg(v); if (v < target) raf = requestAnimationFrame(step) }
    const t = setTimeout(() => { raf = requestAnimationFrame(step) }, 400)
    return () => { clearTimeout(t); cancelAnimationFrame(raf) }
  }, [pct])
  return (
    <svg width={r * 2 + 8} height={r * 2 + 8} style={{ position: 'absolute', inset: 0, margin: 'auto', pointerEvents: 'none' }}>
      <circle cx={r + 4} cy={r + 4} r={r} fill="none" stroke={color + '22'} strokeWidth="2.5"/>
      <circle cx={r + 4} cy={r + 4} r={r} fill="none" stroke={color} strokeWidth="2.5"
        strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)}
        strokeLinecap="round" transform={`rotate(-90 ${r + 4} ${r + 4})`}
        style={{
          filter: `drop-shadow(0 0 ${4 + pulse * 4}px ${color})`,
          transition: 'stroke-dashoffset 0.04s linear',
        }}
      />
    </svg>
  )
}

// ─── Energy Canvas (connects nearby orbiting nodes) ──────────────────────────
function EnergyCanvas({ nodes, width, height }) {
  const ref = useRef(null)
  const nodesRef = useRef(nodes)
  nodesRef.current = nodes

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const pts = nodesRef.current
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 160
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35
            const grad = ctx.createLinearGradient(pts[i].x, pts[i].y, pts[j].x, pts[j].y)
            grad.addColorStop(0, pts[i].color + Math.round(alpha * 255).toString(16).padStart(2, '0'))
            grad.addColorStop(1, pts[j].color + Math.round(alpha * 255).toString(16).padStart(2, '0'))
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = grad
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [width, height])

  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}/>
}

// ─── Orbital Ring ──────────────────────────────────────────────────────────────
function OrbitalRing({ group, globalTime, mouseOffset, isMobile }) {
  const [hoveredNode, setHoveredNode] = useState(null)
  const [pulseT, setPulseT] = useState(0)
  const [nodePositions, setNodePositions] = useState([])

  const R = isMobile ? group.orbitRadius * 0.78 : group.orbitRadius
  const CX = isMobile ? 180 : 220
  const CY = isMobile ? 180 : 220
  const W = CX * 2, H = CY * 2

  useEffect(() => {
    let raf; let t = 0
    const step = () => {
      t += 0.01
      setPulseT(t)
      const positions = group.nodes.map((node, i) => {
        const angleOffset = (2 * Math.PI * i) / group.nodes.length
        const speed = 1 / group.orbitSpeed
        const angle = t * speed * Math.PI * 2 + angleOffset
        const mx = (mouseOffset.x - 0.5) * 12
        const my = (mouseOffset.y - 0.5) * 12
        return {
          ...node,
          x: CX + Math.cos(angle) * R + mx,
          y: CY + Math.sin(angle) * R + my,
          angle,
        }
      })
      setNodePositions(positions)
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [group, mouseOffset, R, CX, CY])

  const coreGlow = 0.5 + Math.sin(pulseT * 2) * 0.3
  const ringOpacity = 0.15 + Math.sin(pulseT * 1.5) * 0.07

  return (
    <div style={{ position: 'relative', width: W, height: H, flexShrink: 0 }}>
      {/* Energy connection canvas */}
      <EnergyCanvas nodes={nodePositions} width={W} height={H}/>

      {/* Orbit ring SVG */}
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        {/* Dashed orbit path */}
        <circle cx={CX} cy={CY} r={R}
          fill="none" stroke={group.theme}
          strokeWidth="1" strokeOpacity={ringOpacity}
          strokeDasharray="4 8"/>
        {/* Outer soft glow ring */}
        <circle cx={CX} cy={CY} r={R + 6}
          fill="none" stroke={group.theme}
          strokeWidth="8" strokeOpacity={ringOpacity * 0.3}/>
        {/* Core center circle */}
        <circle cx={CX} cy={CY} r={36}
          fill={group.theme + '12'} stroke={group.theme}
          strokeWidth="1.5" strokeOpacity="0.5"
          style={{ filter: `drop-shadow(0 0 ${10 + coreGlow * 10}px ${group.theme}88)` }}/>
        <circle cx={CX} cy={CY} r={28}
          fill={group.theme + '18'} stroke={group.theme}
          strokeWidth="1" strokeOpacity="0.8"/>
      </svg>

      {/* Center label */}
      <div style={{
        position: 'absolute', top: CY - 24, left: CX - 40, width: 80, textAlign: 'center',
        pointerEvents: 'none', zIndex: 5,
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: isMobile ? '0.55rem' : '0.6rem',
          fontWeight: 700, color: group.theme, letterSpacing: '2px', textTransform: 'uppercase',
          textShadow: `0 0 12px ${group.theme}`,
        }}>{group.label}</div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '0.5rem',
          color: 'rgba(255,255,255,0.3)', letterSpacing: '1px', textTransform: 'uppercase', marginTop: 2,
        }}>{group.sublabel}</div>
      </div>

      {/* Orbiting nodes */}
      {nodePositions.map((node) => {
        const IconComp = Icons[node.icon]
        const isHov = hoveredNode === node.name
        const nodePulse = 0.5 + Math.sin(pulseT * 1.8 + node.name.length) * 0.3
        const nodeSize = isMobile ? 44 : 52

        return (
          <div
            key={node.name}
            onMouseEnter={() => setHoveredNode(node.name)}
            onMouseLeave={() => setHoveredNode(null)}
            style={{
              position: 'absolute',
              left: node.x - nodeSize / 2,
              top: node.y - nodeSize / 2,
              width: nodeSize, height: nodeSize,
              zIndex: isHov ? 20 : 10,
              cursor: 'pointer',
              transition: 'z-index 0s',
            }}
          >
            {/* Progress ring */}
            <ProgressRing r={nodeSize / 2 - 1} color={node.color} pct={node.proficiency} pulse={nodePulse}/>

            {/* Card */}
            <div style={{
              position: 'absolute',
              inset: 5,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${node.color}22 0%, rgba(6,9,15,0.95) 70%)`,
              border: `1px solid ${node.color}${isHov ? 'aa' : '44'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 ${isHov ? 24 : 8 + nodePulse * 6}px ${node.color}${isHov ? '88' : '44'}`,
              transform: isHov ? 'scale(1.25)' : 'scale(1)',
              transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, border-color 0.3s ease',
            }}>
              {IconComp && <IconComp size={isMobile ? 14 : 17} color={node.color}/>}
            </div>

            {/* Tooltip on hover */}
            {isHov && (
              <div style={{
                position: 'absolute',
                top: -(isMobile ? 52 : 60),
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(10,14,24,0.96)',
                border: `1px solid ${node.color}55`,
                borderRadius: 10,
                padding: '0.4rem 0.75rem',
                minWidth: 90,
                textAlign: 'center',
                boxShadow: `0 0 20px ${node.color}33, 0 8px 24px rgba(0,0,0,0.6)`,
                backdropFilter: 'blur(12px)',
                zIndex: 50,
                whiteSpace: 'nowrap',
                animation: 'tooltipIn 0.2s ease forwards',
              }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', fontWeight: 700, color: '#fff', marginBottom: 2 }}>{node.name}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: node.color }}>{node.proficiency}%</div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Main TechStack Export ─────────────────────────────────────────────────────
export default function TechStack() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const [globalTime, setGlobalTime] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const sectionRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    let t = 0
    const step = () => { t += 0.01; setGlobalTime(t); rafRef.current = requestAnimationFrame(step) }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect(); if (!rect) return
    setMousePos({ x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height })
  }, [])

  const rows = isMobile
    ? ORBITAL_GROUPS.map(g => [g])  // single column on mobile
    : [ORBITAL_GROUPS.slice(0, 2), ORBITAL_GROUPS.slice(2, 4)]  // 2 per row on desktop

  return (
    <section
      id="techstack"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{
        padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)',
        background: '#06090f',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap');
        @keyframes tooltipIn { from { opacity:0; transform:translateX(-50%) translateY(6px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulseRing { 0%,100%{opacity:.4;} 50%{opacity:.9;} }
        .section-label { font-family:'JetBrains Mono',monospace; font-size:.65rem; letter-spacing:3px; color:rgba(255,255,255,.35); text-transform:uppercase; margin:0 0 .5rem; }
        .section-title { font-family:'JetBrains Mono',monospace; font-size:clamp(1.8rem,4vw,3rem); font-weight:700; color:#fff; letter-spacing:-1px; margin:0; text-shadow:0 0 40px rgba(0,212,255,.25); }
      `}</style>

      {/* Background atmosphere */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'15%', left:'10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(0,212,255,.04) 0%, transparent 65%)' }}/>
        <div style={{ position:'absolute', bottom:'10%', right:'8%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(16,185,129,.04) 0%, transparent 65%)' }}/>
        <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:800, height:800, borderRadius:'50%', background:'radial-gradient(circle, rgba(139,92,246,.025) 0%, transparent 60%)' }}/>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '.6rem',
              padding: '.35rem 1.1rem', borderRadius: 40,
              background: 'rgba(0,212,255,.07)', border: '1px solid rgba(0,212,255,.2)',
              marginBottom: '1.1rem',
            }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'#00d4ff', boxShadow:'0 0 8px #00d4ff', animation:'pulseRing 2s infinite' }}/>
              <span className="section-label" style={{ margin: 0 }}>02 — Skills</span>
            </div>
            <h2 className="section-title">Technical Skills</h2>
            <p style={{
              marginTop: '.9rem', fontFamily:"'JetBrains Mono',monospace",
              fontSize: '.7rem', letterSpacing: '1px',
              color: 'rgba(255,255,255,.3)', maxWidth: 420, margin: '.9rem auto 0',
            }}>
              Hover a node to inspect · Energy rings show mastery depth
            </p>
          </div>
        </Reveal>

        {/* Orbital grid: 2 per row desktop, stacked mobile */}
        {rows.map((row, ri) => (
          <div key={ri} style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: isMobile ? '1rem' : '2rem',
            marginBottom: isMobile ? '1rem' : '2rem',
            flexWrap: 'wrap',
          }}>
            {row.map((group, gi) => (
              <Reveal key={group.id} delay={ri * 120 + gi * 80}>
                <div style={{
                  position: 'relative',
                  borderRadius: 24,
                  background: 'rgba(255,255,255,.025)',
                  border: `1px solid ${group.theme}22`,
                  backdropFilter: 'blur(8px)',
                  boxShadow: `0 0 40px ${group.theme}0a, 0 16px 48px rgba(0,0,0,.4)`,
                  overflow: 'visible',
                  padding: '1rem',
                }}>
                  <OrbitalRing
                    group={group}
                    globalTime={globalTime}
                    mouseOffset={mousePos}
                    isMobile={isMobile}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}