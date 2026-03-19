/* eslint-disable no-unused-vars */
import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import certificatePDF from '../assets/pdf/certificate.pdf'

// ─── Constants ────────────────────────────────────────────────────────────────

const CYAN   = '#00d4ff'
const PURPLE = '#a855f7'
const BLUE   = '#3b82f6'

const contributions = [
  { id: 0, text: 'Engineered and tested scalable RESTful APIs using Node.js & Express for seamless client-server communication', tags: ['Node.js', 'Express.js', 'REST APIs'] },
  { id: 1, text: 'Developed responsive React interfaces for dynamic user interactions and smooth UX', tags: ['React'] },
  { id: 2, text: 'Integrated MongoDB Atlas (Cloud) for efficient and scalable data management', tags: ['MongoDB'] },
  { id: 3, text: 'Performed API testing and debugging using Postman across development cycles', tags: ['Postman', 'REST APIs'] },
  { id: 4, text: 'Built a full-stack live application implementing authentication, CRUD operations, and API workflows', tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { id: 5, text: 'Simulated real-world development through structured assignments and iterative improvements', tags: [] },
  { id: 6, text: 'Delivered a functional product demonstrating end-to-end full-stack development capabilities', tags: [] },
]

const techStack = ['React', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'REST APIs']

const techColors = {
  'React':       '#61dafb',
  'Node.js':     '#6cc24a',
  'Express.js':  '#e2e8f0',
  'MongoDB':     '#47a248',
  'Postman':     '#ff6c37',
  'REST APIs':   CYAN,
}

// ─── Noise texture ────────────────────────────────────────────────────────────

const NoiseTexture = () => (
  <svg
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.025,
      pointerEvents: 'none', borderRadius: 'inherit', zIndex: 2 }}
    xmlns="http://www.w3.org/2000/svg"
  >
    <filter id="noiseExp">
      <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseExp)" />
  </svg>
)

// ─── Magnetic Ripple Button ───────────────────────────────────────────────────

function MagneticButton({ children, onClick, color, style }) {
  const ref = useRef(null)
  const [ripples, setRipples] = useState([])
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 280, damping: 18 })
  const sy = useSpring(y, { stiffness: 280, damping: 18 })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28)
  }
  const handleLeave = () => { x.set(0); y.set(0) }

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = Date.now()
    setRipples(r => [...r, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }])
    setTimeout(() => setRipples(r => r.filter(rpl => rpl.id !== id)), 700)
    onClick?.(e)
  }

  return (
    <motion.button
      ref={ref}
      style={{ x: sx, y: sy, position: 'relative', overflow: 'hidden', ...style }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      whileHover={{ scale: 1.07, boxShadow: `0 0 20px ${color}44` }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      {ripples.map(r => (
        <span key={r.id} style={{
          position: 'absolute', left: r.x - 40, top: r.y - 40,
          width: 80, height: 80, borderRadius: '50%',
          background: color + '45', pointerEvents: 'none',
          animation: 'rippleExp 0.65s ease-out forwards',
        }} />
      ))}
      {children}
    </motion.button>
  )
}

// ─── 3D Tilt + Glow Card ──────────────────────────────────────────────────────

function BentoCard({ children, style, glowColor = CYAN, delay = 0, isInView }) {
  const ref = useRef(null)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const srx = useSpring(rotX, { stiffness: 180, damping: 22 })
  const sry = useSpring(rotY, { stiffness: 180, damping: 22 })
  const [hovered, setHovered] = useState(false)

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    rotX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 9)
    rotY.set( ((e.clientX - rect.left) / rect.width - 0.5) * 9)
  }
  const handleLeave = () => { rotX.set(0); rotY.set(0); setHovered(false) }

  return (
    <motion.div
      initial={{ opacity: 0, y: 44, filter: 'blur(12px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100, height: '100%' }}
    >
      <motion.div
        ref={ref}
        style={{
          rotateX: srx, rotateY: sry,
          transformStyle: 'preserve-3d',
          position: 'relative', borderRadius: 20,
          overflow: 'hidden', height: '100%',
          background: 'rgba(255,255,255,0.026)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: hovered
            ? `1px solid ${glowColor}55`
            : '1px solid rgba(255,255,255,0.07)',
          boxShadow: hovered
            ? `0 0 0 1px ${glowColor}20, 0 12px 70px rgba(0,0,0,0.55), 0 0 50px ${glowColor}18, inset 0 1px 0 rgba(255,255,255,0.08)`
            : '0 4px 44px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
          transition: 'border-color 0.35s, box-shadow 0.35s',
          ...style,
        }}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        whileHover={{ scale: 1.018, y: -5 }}
        transition={{ scale: { duration: 0.3 }, y: { duration: 0.3 } }}
      >
        {/* Hover glow layer */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute', inset: 0, borderRadius: 20,
            background: `radial-gradient(ellipse at 30% 20%, ${glowColor}10, transparent 60%)`,
            pointerEvents: 'none', zIndex: 1,
          }}
        />
        <NoiseTexture />
        <div style={{ position: 'relative', zIndex: 3, height: '100%' }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function Experience() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  // Section-level mouse spotlight
  const mouseX = useMotionValue(-500)
  const mouseY = useMotionValue(-500)
  const smx = useSpring(mouseX, { stiffness: 55, damping: 18 })
  const smy = useSpring(mouseY, { stiffness: 55, damping: 18 })

  const [activeTech, setActiveTech] = useState(null)

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }, [mouseX, mouseY])

  const isBulletHighlighted = (b) => activeTech && b.tags.includes(activeTech)
  const isBulletDimmed      = (b) => activeTech && !b.tags.includes(activeTech) && b.tags.length > 0

  return (
    <section
      ref={sectionRef}
      id="experience"
      onMouseMove={handleMouseMove}
      style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)', background: '#06090f', position: 'relative', overflow: 'hidden' }}
    >
      {/* ── Global styles ── */}
      <style>{`
        @keyframes rippleExp {
          from { transform: scale(0); opacity: 1; }
          to   { transform: scale(5); opacity: 0; }
        }
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-template-rows: auto auto;
          gap: 1rem;
        }
        .bento-main   { grid-column: span 2; }
        .bento-stack  { grid-column: span 1; grid-row: span 2; }
        .bento-impact { grid-column: span 1; }
        .bento-cert   { grid-column: span 2; }
        @media (max-width: 860px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-main, .bento-stack, .bento-impact, .bento-cert {
            grid-column: span 1 !important;
            grid-row: auto !important;
          }
        }
      `}</style>

      {/* ── Mouse spotlight ── */}
      <motion.div
        style={{
          position: 'absolute', left: smx, top: smy,
          width: 560, height: 560, borderRadius: '50%',
          background: `radial-gradient(circle, ${CYAN}0b 0%, transparent 65%)`,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none', zIndex: 0, mixBlendMode: 'screen',
        }}
      />

      {/* ── Ambient orbs ── */}
      {[
        { c: CYAN,   top: '4%',  left: '-7%',  s: 400 },
        { c: PURPLE, bottom: '8%', right: '-5%', s: 320 },
        { c: BLUE,   top: '50%', left: '40%',  s: 220 },
      ].map((o, i) => (
        <motion.div key={i}
          animate={{ y: [0, -22, 0], x: [0, 10, 0], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 9 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 1.8 }}
          style={{
            position: 'absolute', width: o.s, height: o.s, borderRadius: '50%',
            background: `radial-gradient(circle, ${o.c}1e 0%, transparent 70%)`,
            filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0,
            top: o.top, bottom: o.bottom, left: o.left, right: o.right,
          }}
        />
      ))}

      {/* ── Floating particles ── */}
      {[...Array(14)].map((_, i) => (
        <motion.div key={`p${i}`}
          animate={{ y: [0, -(28 + i * 7), 0], x: [0, (i % 2 ? 1 : -1) * (4 + i * 2.5), 0], opacity: [0, 0.55, 0] }}
          transition={{ duration: 4.5 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.35 }}
          style={{
            position: 'absolute', width: i % 3 === 0 ? 3 : 2, height: i % 3 === 0 ? 3 : 2,
            borderRadius: '50%', background: i % 2 === 0 ? CYAN : PURPLE,
            left: `${6 + i * 6.5}%`, top: `${15 + (i % 6) * 12}%`,
            pointerEvents: 'none', zIndex: 0,
            boxShadow: `0 0 5px ${i % 2 === 0 ? CYAN : PURPLE}`,
          }}
        />
      ))}

      {/* ── Content ── */}
      <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '2.75rem' }}
        >
          <p className="section-label">04 — Career</p>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        {/* ══ BENTO GRID ══ */}
        <div className="bento-grid">

          {/* ── Cell 1: Main role card (col 1–2, row 1) ── */}
          <div className="bento-main">
            <BentoCard glowColor={CYAN} delay={0.12} isInView={isInView} style={{ padding: '2.2rem 2rem' }}>

              {/* Role header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.45rem' }}>
                    <motion.span
                      animate={{ opacity: [1, 0.3, 1], boxShadow: [`0 0 6px ${CYAN}`, `0 0 14px ${CYAN}`, `0 0 6px ${CYAN}`] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      style={{ width: 7, height: 7, borderRadius: '50%', background: CYAN, display: 'inline-block', flexShrink: 0 }}
                    />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', letterSpacing: '2px', textTransform: 'uppercase', color: CYAN + 'aa' }}>
                      Internship · Remote
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(1rem, 2.4vw, 1.3rem)', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0 }}>
                    Full-Stack Developer Intern{' '}
                    <span style={{ color: CYAN, fontWeight: 700 }}>(MERN)</span>
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: CYAN + 'bb', marginTop: '0.35rem', letterSpacing: '0.03em' }}>
                    Edu Tantr
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', color: '#334155', letterSpacing: '0.06em', lineHeight: 1.9 }}>
                    <div>August 2025</div>
                    <div style={{ color: CYAN + '55' }}>—</div>
                    <div>November 2025</div>
                  </div>
                </div>
              </div>

              {/* Gradient divider */}
              <motion.div
                initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.45, duration: 0.9, ease: 'easeOut' }}
                style={{ height: 1, background: `linear-gradient(90deg, ${CYAN}55, ${PURPLE}33, transparent)`, marginBottom: '1.45rem', transformOrigin: 'left' }}
              />

              {/* Bullet contributions */}
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {contributions.map((c, j) => {
                  const hi  = isBulletHighlighted(c)
                  const dim = isBulletDimmed(c)
                  return (
                    <motion.li
                      key={c.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.48 + j * 0.09, duration: 0.42, ease: 'easeOut' }}
                      style={{
                        display: 'flex', gap: '0.65rem', alignItems: 'flex-start',
                        opacity: dim ? 0.2 : 1,
                        padding: hi ? '0.3rem 0.6rem' : '0',
                        borderRadius: hi ? 8 : 0,
                        background: hi ? CYAN + '0d' : 'transparent',
                        borderLeft: hi ? `2px solid ${CYAN}88` : '2px solid transparent',
                        transition: 'all 0.28s ease',
                      }}
                    >
                      <span style={{ color: hi ? CYAN : CYAN + '55', marginTop: '0.22rem', fontSize: '0.58rem', flexShrink: 0, filter: hi ? `drop-shadow(0 0 5px ${CYAN})` : 'none', transition: 'all 0.28s' }}>▸</span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.81rem', color: hi ? '#d1dff0' : '#48607a', lineHeight: 1.8, transition: 'color 0.28s' }}>
                        {c.text}
                      </span>
                    </motion.li>
                  )
                })}
              </ul>

              {/* Micro note */}
              <motion.p
                initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.3, duration: 0.5 }}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', color: '#263445', fontStyle: 'italic', marginTop: '1.25rem', borderTop: '1px solid #ffffff07', paddingTop: '0.9rem', lineHeight: 1.65 }}
              >
                Learned to build scalable full-stack systems and connect frontend-backend seamlessly in real-world workflows.
              </motion.p>
            </BentoCard>
          </div>

          {/* ── Cell 2: Tech Stack (col 3, row 1–2 span) ── */}
          <div className="bento-stack">
            <BentoCard glowColor={PURPLE} delay={0.22} isInView={isInView} style={{ padding: '1.75rem' }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.3rem' }}>
                <span style={{ fontSize: '0.78rem' }}>⚙️</span>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.68rem', fontWeight: 700, color: PURPLE, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Tech Stack
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {techStack.map((t, k) => {
                  const tc = techColors[t] || CYAN
                  const active = activeTech === t
                  const useCount = contributions.filter(c => c.tags.includes(t)).length
                  return (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, x: 18 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.32 + k * 0.09, duration: 0.4, ease: 'easeOut' }}
                      onMouseEnter={() => setActiveTech(t)}
                      onMouseLeave={() => setActiveTech(null)}
                      whileHover={{ x: 5 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.6rem',
                        padding: '0.48rem 0.8rem', borderRadius: 10,
                        background: active ? tc + '16' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${active ? tc + '66' : 'rgba(255,255,255,0.06)'}`,
                        cursor: 'default', transition: 'all 0.25s ease',
                        boxShadow: active ? `0 0 18px ${tc}25` : 'none',
                      }}
                    >
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: tc, boxShadow: active ? `0 0 9px ${tc}` : 'none', flexShrink: 0, transition: 'box-shadow 0.25s' }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.63rem', letterSpacing: '0.04em', color: active ? tc : '#4a6278', transition: 'color 0.25s', flex: 1 }}>
                        {t}
                      </span>
                      {active && useCount > 0 && (
                        <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.5rem', color: tc + '88' }}>
                          {useCount}×
                        </motion.span>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* Hint */}
              <motion.p
                animate={{ opacity: activeTech ? 0 : 0.4 }}
                transition={{ duration: 0.3 }}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.63rem', color: '#334155', marginTop: '1.2rem', fontStyle: 'italic', lineHeight: 1.55 }}
              >
                Hover a tag to highlight related bullets in the main card.
              </motion.p>

              {/* Progress bar */}
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: '#2a3a4a', letterSpacing: '1px' }}>COVERAGE</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: PURPLE + '99' }}>6 / 6</span>
                </div>
                <div style={{ height: 3, background: 'rgba(255,255,255,0.04)', borderRadius: 100, overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }} animate={isInView ? { width: '100%' } : {}}
                    transition={{ delay: 0.7, duration: 1.2, ease: 'easeOut' }}
                    style={{ height: '100%', borderRadius: 100, background: `linear-gradient(90deg, ${PURPLE}, ${CYAN})` }}
                  />
                </div>
              </div>
            </BentoCard>
          </div>

          {/* ── Cell 3: Impact Line (col 1, row 2) ── */}
          <div className="bento-impact">
            <BentoCard glowColor={BLUE} delay={0.34} isInView={isInView} style={{ padding: '1.6rem' }}>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
                <span style={{ fontSize: '0.8rem' }}>⚡</span>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.68rem', fontWeight: 700, color: BLUE, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Impact
                </span>
              </div>

              <motion.p
                initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', color: '#577080', lineHeight: 1.78, margin: '0 0 1.1rem' }}
              >
                Delivered a fully functional{' '}
                <span style={{ color: CYAN + 'cc', fontWeight: 600 }}>multi-role platform</span>
                {' '}with authentication, real-time workflows, and optimized API handling.
              </motion.p>

              <MagneticButton
                color={CYAN}
                onClick={() => {
                  const el = document.getElementById('projects')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                  else window.location.href = '/projects'
                }}
                style={{
                  background: 'transparent',
                  border: `1px solid ${CYAN}33`,
                  color: CYAN, padding: '7px 18px',
                  borderRadius: 100,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.6rem', letterSpacing: '0.07em',
                  cursor: 'pointer',
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  transition: 'border-color 0.25s',
                }}
              >
                View Project →
              </MagneticButton>
            </BentoCard>
          </div>

          {/* ── Cell 4: Certificate (col 2–3, row 2) ── */}
          <div className="bento-cert">
            <BentoCard glowColor={PURPLE} delay={0.46} isInView={isInView} style={{ padding: '1.65rem 2rem' }}>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.12 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      width: 50, height: 50, borderRadius: 14,
                      background: `linear-gradient(135deg, ${PURPLE}22, ${CYAN}12)`,
                      border: `1px solid ${PURPLE}33`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.5rem', flexShrink: 0,
                    }}
                  >
                    🏅
                  </motion.div>
                  <div>
                    <h4 style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: '#c8d8e8', margin: 0, letterSpacing: '-0.01em' }}>
                      Internship Certificate
                    </h4>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.7rem', color: '#2a3a4a', margin: '0.2rem 0 0', letterSpacing: '0.02em' }}>
                      Edu Tantr · Full-Stack Development(MERN) · 2025
                    </p>
                  </div>
                </div>

                <MagneticButton
                  color={PURPLE}
                  onClick={() => window.open(certificatePDF, '_blank')}
                  style={{
                    background: `linear-gradient(135deg, ${PURPLE}18, ${CYAN}08)`,
                    border: `1px solid ${PURPLE}44`,
                    color: PURPLE, padding: '9px 22px',
                    borderRadius: 100,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem', letterSpacing: '0.07em',
                    cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    whiteSpace: 'nowrap',
                    transition: 'border-color 0.25s',
                  }}
                >
                  <span>View Certificate</span>
                  <span style={{ fontSize: '0.78rem' }}>↗</span>
                </MagneticButton>
              </div>

              {/* Scroll-progress shimmer bar */}
              <motion.div
                initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.85, duration: 1.1, ease: 'easeOut' }}
                style={{ height: 2, marginTop: '1.25rem', background: `linear-gradient(90deg, ${PURPLE}77, ${CYAN}55, transparent)`, transformOrigin: 'left', borderRadius: 2 }}
              />
            </BentoCard>
          </div>

        </div>{/* end .bento-grid */}
      </div>
    </section>
  )
}