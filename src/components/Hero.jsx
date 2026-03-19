/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import meImg from '../assets/me.jpg'
import collegeImg from '../assets/college.png'
import resumePDF from "../assets/pdf/resume.pdf";
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ─────────────────────────────────────────────
   THREE.JS: Particle Field (primary — cyan)
───────────────────────────────────────────── */
function ParticleField({ mouse }) {
  const mesh = useRef()
  const count = 160

  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return pos
  })

  const [speeds] = useState(() =>
    Array.from({ length: count }, () => 0.12 + Math.random() * 0.35)
  )

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * 0.003
      pos[i * 3]     += Math.sin(t * 0.3 + i) * 0.0005
      if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.x = mouse.y * 0.035
    mesh.current.rotation.y = mouse.x * 0.055
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#00d4ff" transparent opacity={0.45} sizeAttenuation />
    </points>
  )
}

/* Depth layer — purple, further back */
function ParticleFieldDepth({ mouse }) {
  const mesh = useRef()
  const count = 60

  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3 - 2
    }
    return pos
  })

  const [speeds] = useState(() =>
    Array.from({ length: count }, () => 0.08 + Math.random() * 0.2)
  )

  useFrame(() => {
    if (!mesh.current) return
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * 0.002
      if (pos[i * 3 + 1] > 6) pos[i * 3 + 1] = -6
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.x = mouse.y * 0.02
    mesh.current.rotation.y = mouse.x * 0.03
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#a855f7" transparent opacity={0.25} sizeAttenuation />
    </points>
  )
}

function FloatingOrb({ mouse }) {
  const mesh = useRef()
  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    mesh.current.position.x = Math.sin(t * 0.4) * 1.6 + mouse.x * 0.5
    mesh.current.position.y = Math.cos(t * 0.3) * 0.9 + mouse.y * 0.35
    mesh.current.rotation.y = t * 0.25
    mesh.current.rotation.x = t * 0.1
  })
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[0.6, 1]} />
      <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.35}
        transparent opacity={0.1} wireframe />
    </mesh>
  )
}

function Scene({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.4} color="#a855f7" />
      <ParticleField mouse={mouse} />
      <ParticleFieldDepth mouse={mouse} />
      <FloatingOrb mouse={mouse} />
    </>
  )
}

/* ─────────────────────────────────────────────
   CURSOR GLOW — dual-layer, enhanced
───────────────────────────────────────────── */
function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 })
  useEffect(() => {
    const fn = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])
  return (
    <>
      <motion.div
        animate={{ left: pos.x - 300, top: pos.y - 300 }}
        transition={{ type: 'spring', stiffness: 60, damping: 28, mass: 0.6 }}
        style={{
          position: 'fixed', width: 600, height: 600,
          borderRadius: '50%', pointerEvents: 'none', zIndex: 9996,
          background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 65%)',
        }}
      />
      <motion.div
        animate={{ left: pos.x - 160, top: pos.y - 160 }}
        transition={{ type: 'spring', stiffness: 90, damping: 22, mass: 0.4 }}
        style={{
          position: 'fixed', width: 320, height: 320,
          borderRadius: '50%', pointerEvents: 'none', zIndex: 9997,
          background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 65%)',
        }}
      />
    </>
  )
}

/* ─────────────────────────────────────────────
   CURSOR TRAIL — alternating cyan/purple
───────────────────────────────────────────── */
function CursorTrail() {
  const [trails, setTrails] = useState([])
  const idRef = useRef(0)
  useEffect(() => {
    const fn = (e) => {
      const id = idRef.current++
      setTrails(prev => [...prev.slice(-16), { id, x: e.clientX, y: e.clientY }])
    }
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
      {trails.map((t, i) => (
        <motion.div key={t.id}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0.1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{
            position: 'fixed', left: t.x - 5, top: t.y - 5,
            width: 10, height: 10, borderRadius: '50%',
            background: i % 3 === 0
              ? 'radial-gradient(circle, rgba(168,85,247,0.8), transparent 70%)'
              : 'radial-gradient(circle, rgba(0,212,255,0.8), transparent 70%)',
            filter: 'blur(2px)', pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   SCROLL PROGRESS — tricolor glow
───────────────────────────────────────────── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const fn = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? window.scrollY / total : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '2px', zIndex: 9998, background: 'rgba(15,23,42,0.9)' }}>
      <motion.div
        style={{
          height: '100%',
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #00d4ff, #a855f7, #e879f9)',
          boxShadow: '0 0 12px #00d4ff, 0 0 24px rgba(0,212,255,0.4)',
        }}
        transition={{ ease: 'linear', duration: 0.05 }}
      />
    </div>
  )
}

/* ─────────────────────────────────────────────
   TYPING ANIMATION — fade between roles + glow cursor
───────────────────────────────────────────── */
function TypingRole() {
  const roles = ['AI Engineer', 'Full-Stack Developer', 'ML Enthusiast']
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const role = roles[roleIdx]
    let timeout
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 58)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 32)
      } else {
        setVisible(false)
        timeout = setTimeout(() => {
          setRoleIdx((roleIdx + 1) % roles.length)
          setTyping(true)
          setVisible(true)
        }, 200)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  return (
    <motion.span
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
      style={{
        background: 'linear-gradient(90deg, #a855f7 0%, #e879f9 35%, #00d4ff 55%, #a855f7 100%)',
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'shimmer 3.5s linear infinite',
        display: 'inline',
      }}
    >
      {displayed}
      <span style={{
        WebkitTextFillColor: '#00d4ff',
        animation: 'blink 1s step-end infinite',
        marginLeft: '1px',
        textShadow: '0 0 8px rgba(0,212,255,0.9)',
      }}>|</span>
    </motion.span>
  )
}

/* ─────────────────────────────────────────────
   RESUME DOWNLOAD BUTTON — cinematic state machine
   idle → loading → success → idle
   All existing styles / magnetic / ripple / shimmer
   are kept exactly as before.
───────────────────────────────────────────── */
// dl-state: 'idle' | 'loading' | 'success'
function ResumeButton({ resumeHref }) {
  const ref = useRef()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })
  const [ripples, setRipples]   = useState([])
  const [hovered, setHovered]   = useState(false)
  const [dlState, setDlState]   = useState('idle') // 'idle'|'loading'|'success'
  const idRef = useRef(0)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0); setHovered(false) }
  const handleMouseDown  = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const id = idRef.current++
    setRipples(prev => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700)
  }

  const handleClick = (e) => {
    // Prevent default anchor navigation; we control the download manually
    e.preventDefault()
    if (dlState !== 'idle') return

    // Trigger the actual download via a hidden <a>
    const link = document.createElement('a')
    link.href = resumeHref
    link.download = 'Aanirudh_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // State machine: idle → loading → success → idle
    setDlState('loading')
    setTimeout(() => setDlState('success'),  650)
    setTimeout(() => setDlState('idle'),     2400)
  }

  // ── Colours driven by dlState (same base neon palette) ──
  const isSuccess = dlState === 'success'
  const isLoading = dlState === 'loading'

  const neonStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    padding: '0.75rem 1.8rem', borderRadius: 10,
    background: isSuccess
      ? 'linear-gradient(135deg, rgba(0,20,10,0.9), rgba(0,40,20,0.9))'
      : hovered
        ? 'linear-gradient(135deg, rgba(0,10,20,0.85), rgba(30,0,50,0.85))'
        : 'rgba(0,0,0,0.3)',
    border: isSuccess
      ? '1.5px solid #4ade80'
      : hovered ? '1.5px solid #e879f9' : '1.5px solid #00d4ff',
    color: isSuccess ? '#4ade80' : hovered ? '#ffffff' : '#00d4ff',
    textShadow: isSuccess
      ? '0 0 12px rgba(74,222,128,0.9)'
      : hovered
        ? '0 0 14px rgba(232,121,249,1), 0 0 30px rgba(232,121,249,0.5)'
        : '0 0 8px rgba(0,212,255,0.7)',
    fontSize: '0.8rem', letterSpacing: '1.5px', fontWeight: 600,
    cursor: dlState !== 'idle' ? 'default' : 'pointer',
    boxShadow: isSuccess
      ? '0 0 24px rgba(74,222,128,0.35), inset 0 0 16px rgba(74,222,128,0.08)'
      : hovered
        ? '0 0 30px rgba(168,85,247,0.5), 0 0 60px rgba(168,85,247,0.18), inset 0 0 20px rgba(168,85,247,0.06)'
        : '0 0 18px rgba(0,212,255,0.22), inset 0 0 18px rgba(0,212,255,0.04)',
    transition: 'all 0.35s ease',
    position: 'relative', overflow: 'hidden',
    backdropFilter: 'blur(4px)',
    minWidth: '9rem',       // prevent layout shift between states
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.45rem',
  }

  return (
    <motion.a
      ref={ref}
      href={resumeHref}
      style={neonStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => dlState === 'idle' && setHovered(true)}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      animate={{ x: sx, y: sy }}
      whileHover={dlState === 'idle' ? { scale: 1.05 } : {}}
      whileTap={dlState === 'idle' ? { scale: 0.96 } : {}}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
    >
      {/* Shimmer sweep — only in idle+hover */}
      {hovered && dlState === 'idle' && (
        <motion.span
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '220%', opacity: [0, 0.25, 0] }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: 0, left: 0,
            width: '55%', height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)',
            pointerEvents: 'none', zIndex: 1,
            transform: 'skewX(-15deg)',
          }}
        />
      )}

      {/* ── Label area — AnimatePresence swaps between states ── */}
      <AnimatePresence mode="wait" initial={false}>
        {dlState === 'idle' && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            ↓ &nbsp;Resume
          </motion.span>
        )}

        {dlState === 'loading' && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '0.45rem', letterSpacing: '1px' }}
          >
            {/* Inline CSS spinner — no extra library */}
            <span style={{
              width: 11, height: 11, borderRadius: '50%', flexShrink: 0,
              border: '1.5px solid rgba(0,212,255,0.25)',
              borderTopColor: '#00d4ff',
              animation: 'spinBtn 0.65s linear infinite',
              display: 'inline-block',
            }} />
            Downloading…
          </motion.span>
        )}

        {dlState === 'success' && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.8, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.22, ease: [0.34, 1.36, 0.64, 1] }}
            style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: '0.42rem' }}
          >
            {/* Tick icon — inline SVG, no dependency */}
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, delay: 0.05, ease: 'easeOut' }}
              width="13" height="13" viewBox="0 0 13 13" fill="none"
              style={{ flexShrink: 0 }}
            >
              <motion.path
                d="M2 6.5L5.2 9.5L11 3.5"
                stroke="#4ade80" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.28, delay: 0.06, ease: 'easeOut' }}
              />
            </motion.svg>
            Downloaded
          </motion.span>
        )}
      </AnimatePresence>

      {/* Ripples */}
      {ripples.map(r => (
        <motion.span key={r.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            position: 'absolute', left: r.x - 10, top: r.y - 10,
            width: 20, height: 20, borderRadius: '50%',
            background: 'rgba(168,85,247,0.4)',
            pointerEvents: 'none', zIndex: 0,
          }}
        />
      ))}
    </motion.a>
  )
}

/* ─────────────────────────────────────────────
   MAGNETIC BUTTON — all other buttons unchanged
───────────────────────────────────────────── */
function MagneticButton({ children, onClick, variant = 'neon', href, download }) {
  const ref = useRef()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })
  const [ripples, setRipples] = useState([])
  const [hovered, setHovered] = useState(false)
  const idRef = useRef(0)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0); setHovered(false) }
  const handleMouseDown  = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const id = idRef.current++
    setRipples(prev => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700)
  }

  const neonStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    padding: '0.75rem 1.8rem', borderRadius: 10,
    background: hovered
      ? 'linear-gradient(135deg, rgba(0,10,20,0.85), rgba(30,0,50,0.85))'
      : 'rgba(0,0,0,0.3)',
    border: hovered ? '1.5px solid #e879f9' : '1.5px solid #00d4ff',
    color: hovered ? '#ffffff' : '#00d4ff',
    textShadow: hovered
      ? '0 0 14px rgba(232,121,249,1), 0 0 30px rgba(232,121,249,0.5)'
      : '0 0 8px rgba(0,212,255,0.7)',
    fontSize: '0.8rem', letterSpacing: '1.5px', fontWeight: 600,
    cursor: 'pointer',
    boxShadow: hovered
      ? '0 0 30px rgba(168,85,247,0.5), 0 0 60px rgba(168,85,247,0.18), inset 0 0 20px rgba(168,85,247,0.06)'
      : '0 0 18px rgba(0,212,255,0.22), inset 0 0 18px rgba(0,212,255,0.04)',
    transition: 'all 0.3s ease',
    position: 'relative', overflow: 'hidden',
    backdropFilter: 'blur(4px)',
  }

  const ghostStyle = {
    fontFamily: "'JetBrains Mono', monospace",
    padding: '0.75rem 1.8rem', borderRadius: 10,
    background: hovered ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)',
    border: hovered ? '1.5px solid rgba(255,255,255,0.35)' : '1.5px solid rgba(255,255,255,0.1)',
    color: hovered ? '#f1f5f9' : '#94a3b8',
    textShadow: hovered ? '0 0 10px rgba(255,255,255,0.5)' : 'none',
    fontSize: '0.8rem', letterSpacing: '1.5px', fontWeight: 500,
    cursor: 'pointer',
    boxShadow: hovered ? '0 0 24px rgba(255,255,255,0.08)' : 'none',
    transition: 'all 0.3s ease',
    position: 'relative', overflow: 'hidden',
    backdropFilter: 'blur(4px)',
  }

  const Tag = href ? motion.a : motion.button
  const extraProps = href ? { href, download } : { onClick }

  return (
    <Tag
      ref={ref}
      style={variant === 'neon' ? neonStyle : ghostStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      onMouseDown={handleMouseDown}
      {...extraProps}
      animate={{ x: sx, y: sy }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
    >
      {hovered && (
        <motion.span
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '220%', opacity: [0, 0.25, 0] }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: 0, left: 0,
            width: '55%', height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)',
            pointerEvents: 'none', zIndex: 1,
            transform: 'skewX(-15deg)',
          }}
        />
      )}
      <span style={{ position: 'relative', zIndex: 2 }}>{children}</span>
      {ripples.map(r => (
        <motion.span key={r.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            position: 'absolute', left: r.x - 10, top: r.y - 10,
            width: 20, height: 20, borderRadius: '50%',
            background: variant === 'neon' ? 'rgba(168,85,247,0.4)' : 'rgba(255,255,255,0.18)',
            pointerEvents: 'none', zIndex: 0,
          }}
        />
      ))}
    </Tag>
  )
}

/* ─────────────────────────────────────────────
   SKILL TAG — lift + glow outline on hover
───────────────────────────────────────────── */
function SkillTag({ children, delay = 0 }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + 1.0, duration: 0.4 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4, scale: 1.06 }}
      style={{
        display: 'inline-block',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.58rem', letterSpacing: '1.5px',
        color: hovered ? '#e2e8f0' : '#00d4ff',
        border: hovered ? '1px solid rgba(0,212,255,0.75)' : '1px solid rgba(0,212,255,0.25)',
        borderRadius: 100, padding: '0.3rem 0.8rem',
        background: hovered
          ? 'linear-gradient(135deg, rgba(0,212,255,0.14), rgba(168,85,247,0.09))'
          : 'rgba(0,212,255,0.05)',
        boxShadow: hovered
          ? '0 0 16px rgba(0,212,255,0.45), 0 0 32px rgba(0,212,255,0.12), inset 0 0 8px rgba(0,212,255,0.07)'
          : 'none',
        cursor: 'default',
        transition: 'all 0.22s ease',
        textShadow: hovered ? '0 0 8px rgba(0,212,255,0.7)' : 'none',
      }}
    >
      {children}
    </motion.span>
  )
}

/* ─────────────────────────────────────────────
   ORBITAL PARTICLES — enhanced glow
───────────────────────────────────────────── */
function OrbitalParticles({ hovered }) {
  const particles = [
    { angle: 0,   radius: 138, size: 6,  color: '#00d4ff', speed: 1 },
    { angle: 120, radius: 138, size: 4,  color: '#a855f7', speed: 1 },
    { angle: 240, radius: 138, size: 5,  color: '#00d4ff', speed: 1 },
    { angle: 60,  radius: 155, size: 3,  color: '#e879f9', speed: 0.65 },
    { angle: 180, radius: 155, size: 3,  color: '#00d4ff', speed: 0.65 },
    { angle: 300, radius: 155, size: 4,  color: '#a855f7', speed: 0.65 },
  ]
  return (
    <>
      {particles.map((p, i) => (
        <motion.div key={i}
          style={{
            position: 'absolute', width: p.size, height: p.size,
            borderRadius: '50%', background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}, 0 0 ${p.size}px ${p.color}`,
            top: '50%', left: '50%',
            marginTop: -p.size / 2, marginLeft: -p.size / 2,
          }}
          animate={{ rotate: [p.angle, p.angle + 360] }}
          transition={{ duration: hovered ? 2.5 / p.speed : 6 / p.speed, repeat: Infinity, ease: 'linear' }}
          transformTemplate={({ rotate }) =>
            `rotate(${rotate}) translateX(${p.radius}px) rotate(calc(-1 * ${rotate}))`
          }
        />
      ))}
    </>
  )
}

/* ─────────────────────────────────────────────
   PROFILE IMAGE — layered depth, 3D shadow,
   cursor-follow micro-shift, shimmer on hover
───────────────────────────────────────────── */
function ProfileImage({ hovered, setHovered }) {
  const shiftX = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const shiftY = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
  const containerRef = useRef()

  const onMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    shiftX.set((e.clientX - (rect.left + rect.width / 2)) * 0.04)
    shiftY.set((e.clientY - (rect.top + rect.height / 2)) * 0.04)
  }
  const onMouseLeave = () => {
    setHovered(false)
    shiftX.set(0)
    shiftY.set(0)
  }

  return (
    <motion.div
      ref={containerRef}
      style={{ position: 'relative', width: 270, height: 270, cursor: 'pointer' }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 180, damping: 24 }}
      onMouseMove={onMouseMove}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={onMouseLeave}
    >
      {/* Deep blur glow behind everything */}
      <motion.div
        animate={{ opacity: hovered ? 0.7 : 0.3, scale: hovered ? 1.15 : 1.05 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: -30, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.22) 0%, rgba(168,85,247,0.12) 50%, transparent 75%)',
          filter: 'blur(22px)', pointerEvents: 'none', zIndex: 0,
        }}
      />
      {/* Purple offset glow */}
      <motion.div
        animate={{ opacity: hovered ? 0.5 : 0.18 }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'absolute', width: '100%', height: '100%',
          top: 16, left: -10, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.28) 0%, transparent 70%)',
          filter: 'blur(18px)', pointerEvents: 'none', zIndex: 0,
        }}
      />

      {/* Outer rotating dashed ring — SLOW */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: hovered ? 4 : 10, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', inset: -20, borderRadius: '50%',
          border: '1.5px dashed rgba(0,212,255,0.4)',
          pointerEvents: 'none', zIndex: 1,
        }}
      >
        <motion.div
          animate={{ boxShadow: hovered ? '0 0 18px #00d4ff' : '0 0 8px #00d4ff' }}
          style={{
            position: 'absolute', top: -5, left: '50%', marginLeft: -5,
            width: 10, height: 10, borderRadius: '50%', background: '#00d4ff',
          }}
        />
      </motion.div>

      {/* Counter-rotating dashed ring — purple */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: hovered ? 6 : 16, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', inset: -38, borderRadius: '50%',
          border: '1px dashed rgba(168,85,247,0.25)',
          pointerEvents: 'none', zIndex: 1,
        }}
      >
        <div style={{
          position: 'absolute', bottom: -4, left: '50%', marginLeft: -4,
          width: 8, height: 8, borderRadius: '50%',
          background: '#a855f7', boxShadow: '0 0 10px #a855f7',
        }} />
      </motion.div>

      {/* Pulsing neon solid ring */}
      <motion.div
        animate={{
          opacity: hovered ? [0.8, 1, 0.8] : [0.45, 0.7, 0.45],
          scale:   hovered ? [1, 1.04, 1] : [1, 1.02, 1],
          boxShadow: hovered
            ? [
                '0 0 35px rgba(0,212,255,0.65), 0 0 70px rgba(0,212,255,0.3)',
                '0 0 55px rgba(0,212,255,0.85), 0 0 100px rgba(0,212,255,0.42)',
                '0 0 35px rgba(0,212,255,0.65), 0 0 70px rgba(0,212,255,0.3)',
              ]
            : '0 0 16px rgba(0,212,255,0.42)',
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: -6, borderRadius: '50%',
          border: '2px solid #00d4ff', pointerEvents: 'none', zIndex: 2,
        }}
      />

      {/* Image with micro cursor-follow + 3D depth shadow */}
      <motion.div
        style={{
          position: 'relative', zIndex: 10,
          width: 270, height: 270, borderRadius: '50%', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))',
          x: shiftX, y: shiftY,
          filter: hovered
            ? 'drop-shadow(0 22px 44px rgba(0,0,0,0.65)) drop-shadow(0 0 32px rgba(0,212,255,0.28))'
            : 'drop-shadow(0 10px 22px rgba(0,0,0,0.4)) drop-shadow(0 0 15px rgba(0,212,255,0.1))',
          transition: 'filter 0.4s ease',
        }}
      >
        <img
          src={meImg}
          alt="Aanirudh"
          onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            borderRadius: '50%', display: 'block',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.45s ease',
          }}
        />
        <div style={{
          display: 'none', width: '100%', height: '100%',
          alignItems: 'center', justifyContent: 'center',
          fontSize: '5rem', borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))',
        }}>
          🧑‍💻
        </div>
      </motion.div>

      {/* Open to Work badge */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            '0 0 14px rgba(34,197,94,0.6)',
            '0 0 24px rgba(34,197,94,0.85)',
            '0 0 14px rgba(34,197,94,0.6)',
          ],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: 14, right: 6, zIndex: 20,
          background: 'linear-gradient(135deg, #4ade80, #10b981)',
          color: '#052e16', fontSize: '10px', fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif",
          padding: '4px 11px', borderRadius: 100,
          backdropFilter: 'blur(8px)', whiteSpace: 'nowrap',
          letterSpacing: '0.3px',
        }}
      >
        ● Open to Work
      </motion.div>

      <OrbitalParticles hovered={hovered} />
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   COLLEGE SECTION — enhanced hover glow + lift
───────────────────────────────────────────── */
function CollegeSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        width: '100%',
        background: 'linear-gradient(135deg, rgba(0,212,255,0.04), rgba(168,85,247,0.04))',
        border: '1px solid rgba(0,212,255,0.15)',
        borderRadius: 16,
        padding: '1rem 1.4rem',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 0 30px rgba(0,212,255,0.05)',
        display: 'flex', alignItems: 'center', gap: '1.2rem',
        flexWrap: 'wrap', cursor: 'default',
      }}
      whileHover={{
        boxShadow: '0 0 50px rgba(0,212,255,0.14), 0 0 100px rgba(168,85,247,0.06), 0 14px 32px rgba(0,0,0,0.3)',
        borderColor: 'rgba(0,212,255,0.4)',
        y: -4,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
    >
      <motion.div
        whileHover={{ scale: 1.08, boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}
        style={{
          width: 56, height: 56, borderRadius: 12, overflow: 'hidden', flexShrink: 0,
          border: '1px solid rgba(0,212,255,0.2)',
          boxShadow: '0 0 14px rgba(0,212,255,0.12)',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))',
          transition: 'all 0.3s ease',
        }}
      >
        <img
          src={collegeImg}
          alt="CIT"
          onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ display: 'none', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem' }}>🏛️</div>
      </motion.div>

      <div style={{ flex: 1, minWidth: 160 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: '#e2e8f0' }}>
            Coimbatore Institute of Technology
          </span>
          <motion.span
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))',
              border: '1px solid rgba(0,212,255,0.3)',
              color: '#00d4ff', fontSize: '0.55rem', fontWeight: 600,
              fontFamily: "'JetBrains Mono', monospace",
              padding: '2px 8px', borderRadius: 100,
              letterSpacing: '1px', whiteSpace: 'nowrap',
            }}
          >
            🎓 2023–2028
          </motion.span>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.3px', margin: 0 }}>
          M.Sc Software Systems
        </p>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   PROJECT CARD — enhanced glow bar + stagger
───────────────────────────────────────────── */
function ProjectCard({ title, description, tech, github, demo, delay = 0 }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        flex: '1 1 320px', maxWidth: 480,
        background: hovered
          ? 'linear-gradient(135deg, rgba(0,212,255,0.07), rgba(168,85,247,0.06))'
          : 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
        border: hovered ? '1px solid rgba(0,212,255,0.4)' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: 18, padding: '1.6rem 1.8rem',
        backdropFilter: 'blur(12px)',
        boxShadow: hovered
          ? '0 0 60px rgba(0,212,255,0.14), 0 0 120px rgba(168,85,247,0.06), 0 24px 56px rgba(0,0,0,0.4)'
          : '0 4px 24px rgba(0,0,0,0.2)',
        transition: 'all 0.35s ease',
        cursor: 'default',
        transform: hovered ? 'translateY(-7px)' : 'translateY(0)',
      }}
    >
      <motion.div
        animate={{
          background: hovered
            ? 'linear-gradient(90deg, #00d4ff, #a855f7, #e879f9)'
            : 'linear-gradient(90deg, rgba(0,212,255,0.3), rgba(168,85,247,0.3))',
          boxShadow: hovered ? '0 0 14px rgba(0,212,255,0.6), 0 0 28px rgba(168,85,247,0.3)' : 'none',
        }}
        transition={{ duration: 0.35 }}
        style={{ height: 2, borderRadius: 1, marginBottom: '1.2rem' }}
      />
      <h3 style={{
        fontFamily: "'Syne', sans-serif", fontSize: '1.05rem', fontWeight: 700,
        color: hovered ? '#f1f5f9' : '#cbd5e1', marginBottom: '0.6rem',
        transition: 'color 0.3s ease',
        textShadow: hovered ? '0 0 20px rgba(0,212,255,0.3)' : 'none',
      }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.82rem', color: '#475569', lineHeight: 1.7, marginBottom: '1rem' }}>
        {description}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
        {tech.map(t => (
          <span key={t} style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem',
            letterSpacing: '1px', color: '#a855f7',
            border: '1px solid rgba(168,85,247,0.25)', borderRadius: 100,
            padding: '0.2rem 0.65rem', background: 'rgba(168,85,247,0.06)',
            transition: 'all 0.2s ease',
          }}>{t}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
        {github && (
          <motion.a href={github} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
              letterSpacing: '1px', color: '#64748b',
              border: '1px solid rgba(255,255,255,0.12)', borderRadius: 7,
              padding: '0.4rem 0.9rem', background: 'rgba(255,255,255,0.04)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'all 0.25s ease',
            }}
          >⌥ GitHub</motion.a>
        )}
        {demo && (
          <motion.a href={demo} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.06, y: -2, boxShadow: '0 0 20px rgba(0,212,255,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
              letterSpacing: '1px', color: '#00d4ff',
              border: '1px solid rgba(0,212,255,0.3)', borderRadius: 7,
              padding: '0.4rem 0.9rem', background: 'rgba(0,212,255,0.06)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'all 0.25s ease',
            }}
          >↗ Live Demo</motion.a>
        )}
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   MAIN HERO COMPONENT
───────────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef()
  const [profileHovered, setProfileHovered] = useState(false)
  const [leftHovered, setLeftHovered]   = useState(false)
  const [rightHovered, setRightHovered] = useState(false)
  const [threeMouseRef, setThreeMouseRef] = useState({ x: 0, y: 0 })

  const titleMX = useSpring(useMotionValue(0), { stiffness: 80, damping: 22 })
  const titleMY = useSpring(useMotionValue(0), { stiffness: 80, damping: 22 })
  const bgX  = useSpring(useMotionValue(0), { stiffness: 30, damping: 25 })
  const bgY  = useSpring(useMotionValue(0), { stiffness: 30, damping: 25 })
  const midX = useSpring(useMotionValue(0), { stiffness: 50, damping: 25 })
  const midY = useSpring(useMotionValue(0), { stiffness: 50, damping: 25 })
  const fgX  = useSpring(useMotionValue(0), { stiffness: 70, damping: 25 })
  const fgY  = useSpring(useMotionValue(0), { stiffness: 70, damping: 25 })

  const onMouseMove = useCallback((e) => {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
    const ny = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
    setThreeMouseRef({ x: nx, y: ny })
    titleMX.set(nx * 10);  titleMY.set(ny * 7)
    bgX.set(nx * -16);     bgY.set(ny * -11)
    midX.set(nx * -28);    midY.set(ny * -18)
    fgX.set(nx * 12);      fgY.set(ny * 8)
  }, [])

  const projects = [
    {
      title: 'AI Chat Assistant',
      description: 'A production-grade LLM-powered chat interface with context memory, streaming responses, and multi-model support.',
      tech: ['React', 'FastAPI', 'LangChain', 'OpenAI', 'Redis'],
      github: 'https://github.com',
      demo: 'https://demo.example.com',
    },
    {
      title: 'ML Pipeline Dashboard',
      description: 'Real-time machine learning pipeline monitoring with auto-retraining triggers, metrics visualization, and alerting.',
      tech: ['Python', 'Streamlit', 'MLflow', 'Docker', 'PostgreSQL'],
      github: 'https://github.com',
      demo: null,
    },
  ]

  return (
    <>
      <CursorGlow />
      <CursorTrail />
      <ScrollProgress />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=JetBrains+Mono:wght@400;600&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes shimmer       { to { background-position: 200% center } }
        @keyframes blink         { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse         { 0%,100%{opacity:1} 50%{opacity:0.25} }
        @keyframes spinBtn       { to { transform: rotate(360deg) } }
        @keyframes ambientPulse  {
          0%,100% { opacity: 0.05; transform: scale(1); }
          50%     { opacity: 0.09; transform: scale(1.05); }
        }
        @keyframes glowPulse {
          0%   { box-shadow: 0 0 20px rgba(0,212,255,0.3),  0 0 40px rgba(0,212,255,0.1); }
          100% { box-shadow: 0 0 35px rgba(0,212,255,0.55), 0 0 65px rgba(0,212,255,0.2); }
        }

        * { box-sizing: border-box; }
        a { text-decoration: none; }
      `}</style>

      {/* ══ HERO SECTION ══ */}
      <section
        ref={sectionRef}
        id="home"
        onMouseMove={onMouseMove}
        style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center',
          padding: '0 clamp(1.5rem, 4vw, 5rem)',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Three.js canvas */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Canvas camera={{ position: [0, 0, 6], fov: 60 }}
            gl={{ antialias: false, alpha: true }}
            style={{ width: '100%', height: '100%' }}>
            <Scene mouse={threeMouseRef} />
          </Canvas>
        </div>

        {/* Parallax grid */}
        <motion.div className="grid-bg"
          style={{ position: 'absolute', inset: 0, opacity: 0.3, zIndex: 1, x: bgX, y: bgY }} />

        {/* Ambient orbs — slow pulse */}
        <motion.div style={{ position: 'absolute', inset: 0, zIndex: 1, x: midX, y: midY, pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', width: 750, height: 750, borderRadius: '50%',
            background: 'rgba(0,212,255,0.05)', filter: 'blur(130px)',
            top: '-18%', right: '-14%',
            animation: 'ambientPulse 8s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', width: 550, height: 550, borderRadius: '50%',
            background: 'rgba(168,85,247,0.05)', filter: 'blur(110px)',
            bottom: '-8%', left: '-10%',
            animation: 'ambientPulse 10s ease-in-out infinite 2s',
          }} />
          <div style={{
            position: 'absolute', width: 320, height: 320, borderRadius: '50%',
            background: 'rgba(232,121,249,0.03)', filter: 'blur(80px)',
            top: '30%', right: '20%',
            animation: 'ambientPulse 12s ease-in-out infinite 4s',
          }} />
        </motion.div>

        {/* ══ MAIN CONTENT ══ */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '3rem',
          alignItems: 'center', justifyContent: 'center',
          width: '100%', maxWidth: 1400, margin: '0 auto',
          paddingTop: '6rem', paddingBottom: '4rem',
          position: 'relative', zIndex: 3,
        }}>

          {/* ── LEFT ── */}
          <motion.div
            style={{
              flex: '1 1 380px', maxWidth: 520,
              opacity: rightHovered ? 0.28 : 1,
              transition: 'opacity 0.45s ease',
              x: fgX, y: fgY,
            }}
            onHoverStart={() => setLeftHovered(true)}
            onHoverEnd={() => setLeftHovered(false)}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
                letterSpacing: '3px', color: '#00d4ff', textTransform: 'uppercase',
                marginBottom: '1.1rem', textShadow: '0 0 12px rgba(0,212,255,0.5)',
              }}
            >
              &gt; Hello, World —
            </motion.p>

            <motion.h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(2.6rem, 6.5vw, 5rem)',
                fontWeight: 800, lineHeight: 1.05, color: '#f1f5f9',
                letterSpacing: '-2px', marginBottom: '0.5rem',
                x: titleMX, y: titleMY, display: 'block',
              }}
            >
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} style={{ display: 'inline-block' }}>
                I'm{' '}
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
                style={{ display: 'inline-block', color: '#00d4ff', textShadow: '0 0 40px rgba(0,212,255,0.55), 0 0 80px rgba(0,212,255,0.2)' }}>
                Aanirudh
              </motion.span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(1.1rem, 2.8vw, 1.55rem)',
                fontWeight: 600, marginBottom: '1rem', minHeight: '2.2rem',
              }}
            >
              <TypingRole />
            </motion.h2>

            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.6 }}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: '#475569', lineHeight: 1.8, marginBottom: '1.1rem' }}>
              Building intelligent systems where code meets creativity. Passionate about turning complex problems into elegant digital solutions.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
              {['React', 'Python', 'LLMs', 'Three.js', 'FastAPI', 'ML', 'TypeScript', 'Docker'].map((s, i) => (
                <SkillTag key={s} delay={i * 0.07}>{s}</SkillTag>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.5 }}
              style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              <ResumeButton resumeHref={resumePDF} />
              <MagneticButton variant="ghost" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Me
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              style={{ marginTop: '1.5rem' }}
            >
              <CollegeSection />
            </motion.div>
          </motion.div>

          {/* ── RIGHT ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.9, type: 'spring' }}
            style={{
              flex: '0 0 auto', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '1.2rem',
              opacity: leftHovered ? 0.28 : 1,
              transition: 'opacity 0.45s ease',
            }}
            onHoverStart={() => setRightHovered(true)}
            onHoverEnd={() => setRightHovered(false)}
          >
            <ProfileImage hovered={profileHovered} setHovered={setProfileHovered} />

            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(0,212,255,0.45)', boxShadow: '0 0 24px rgba(0,212,255,0.2)', y: -2 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.7rem',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                padding: '0.55rem 1.2rem', borderRadius: 100,
                backdropFilter: 'blur(8px)', transition: 'all 0.3s ease',
              }}
            >
              <span style={{ fontSize: '1.6rem', filter: 'drop-shadow(0 0 8px rgba(0,255,255,0.6))', lineHeight: 1 }}>🎓</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', letterSpacing: '1px', color: '#64748b' }}>
                CIT · M.SC SOFTWARE SYSTEMS(5 Years Intergrated)
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '0.4rem', zIndex: 4,
        }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', color: '#334155', letterSpacing: '2px' }}>SCROLL</span>
          <div style={{
            width: 1, height: 40,
            background: 'linear-gradient(to bottom, #00d4ff, transparent)',
            animation: 'pulse 2s ease-in-out infinite',
            boxShadow: '0 0 6px rgba(0,212,255,0.4)',
          }} />
        </div>
      </section>

      
    </>
  )
}