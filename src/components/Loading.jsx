/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useCallback } from 'react'

const ROLES = ['AI ENGINEER', 'FULL STACK DEVELOPER', 'INTELLIGENT SYSTEMS ARCHITECT', 'PROBLEM SOLVER']

// ─── TIMING CONSTANTS (ms) ──────────────────────────────────────────────────
const T = {
  PARTICLES_START:   300,
  GRID_SHOW:         800,
  SPHERE_SHOW:      1600,
  CIRCUIT_SHOW:     3500,   // Phase 2 start
  TERMINAL_START:   3600,
  PROGRESS_55:      5000,
  IDENTITY_REVEAL:  7000,   // Phase 3 – Name reveal
  ROLE_START:       9500,   // Phase 4 – Role cycling
  SKILLS_START:    12500,   // Phase 5 – Skills
  NEURAL_START:    17000,   // Phase 6 – Neural net
  SIGNATURE_START: 21000,   // Phase 7 – "SYSTEM READY"
  PROGRESS_100:    23000,
  FLASH:           24000,   // Phase 8 – flash + hand off
  DONE:            25200,   // call done() after fade-out
}

export default function Loading({ onDone }) {
  const loaderRef    = useRef(null)
  const pCanvasRef   = useRef(null)
  const gCanvasRef   = useRef(null)
  const particlesRef = useRef([])
  const pActiveRef   = useRef(false)
  const timersRef    = useRef([])
  const roleTimerRef = useRef(null)
  const roleIdxRef   = useRef(0)
  const rafRef       = useRef(null)

  const t = (fn, ms) => {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }

  const lerp = (a, b, n) => a + (b - a) * n

  const spawnParticle = useCallback(() => {
    const c = pCanvasRef.current
    if (!c) return null
    return {
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.6 - 0.1,
      life: 1,
      decay: Math.random() * 0.003 + 0.001,
      r: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.6 ? '#00f5ff' : Math.random() > 0.5 ? '#a855f7' : '#ff2bd6',
    }
  }, [])

  const animateParticles = useCallback(() => {
    const c = pCanvasRef.current
    if (!c || !pActiveRef.current) return
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, c.width, c.height)
    while (particlesRef.current.length < 60) {
      const p = spawnParticle()
      if (p) particlesRef.current.push(p)
    }
    particlesRef.current = particlesRef.current.filter(p => p.life > 0)
    particlesRef.current.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.life -= p.decay
      ctx.save()
      ctx.globalAlpha = p.life * 0.6
      ctx.fillStyle = p.color
      ctx.shadowBlur = 6; ctx.shadowColor = p.color
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    })
    rafRef.current = requestAnimationFrame(animateParticles)
  }, [spawnParticle])

  const drawGrid = useCallback(() => {
    const c = gCanvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    const w = c.width, h = c.height
    ctx.clearRect(0, 0, w, h)
    const vp = { x: w / 2, y: h * 0.3 }
    const rows = 14, cols = 14
    ctx.strokeStyle = '#00f5ff18'; ctx.lineWidth = 0.5
    for (let r = 0; r <= rows; r++) {
      const y = r * 60
      const xL = lerp(vp.x, 0, r / rows)
      const xR = lerp(vp.x, w, r / rows)
      ctx.beginPath()
      ctx.moveTo(xL, vp.y + (y - rows * 30) * 0.5)
      ctx.lineTo(xR, vp.y + (y - rows * 30) * 0.5)
      ctx.stroke()
    }
    for (let col = 0; col <= cols; col++) {
      const x = lerp(0, w, col / cols)
      ctx.beginPath(); ctx.moveTo(vp.x, vp.y); ctx.lineTo(x, h); ctx.stroke()
    }
  }, [])

  const morphRole = useCallback(() => {
    const el = loaderRef.current?.querySelector('#roleWrap')
    if (!el) return
    el.style.transition = 'opacity 0.3s'
    el.style.opacity = '0'
    setTimeout(() => {
      el.textContent = ROLES[roleIdxRef.current % ROLES.length]
      el.style.transition = 'opacity 0.5s'
      el.style.opacity = '1'
      roleIdxRef.current++
      roleTimerRef.current = setTimeout(morphRole, 1800)
    }, 320)
  }, [])

  const typeTerminal = useCallback(() => {
    const loader = loaderRef.current
    if (!loader) return
    const term = loader.querySelector('#terminal')
    if (term) term.style.opacity = '1'
    const full = [
      '> system.boot()',
      '> initializing neural core...',
      '> syncing modules...',
      '> identity trace detected...'
    ]
    ;['t1','t2','t3','t4'].forEach((id, i) => {
      setTimeout(() => {
        const el = loader.querySelector(`#${id}`)
        if (el) el.style.width = (full[i].length * 7.5) + 'px'
      }, i * 700)   // stagger each line 700ms
    })
  }, [])

  const setProgress = useCallback((pct) => {
    const fill = loaderRef.current?.querySelector('#progressFill')
    if (fill) fill.style.width = pct + '%'
  }, [])

  const show = useCallback((id, transition = 'opacity 0.8s') => {
    const el = loaderRef.current?.querySelector(`#${id}`)
    if (el) { el.style.transition = transition; el.style.opacity = '1' }
  }, [])

  const hide = useCallback((id, transition = 'opacity 0.6s') => {
    const el = loaderRef.current?.querySelector(`#${id}`)
    if (el) { el.style.transition = transition; el.style.opacity = '0' }
  }, [])

  useEffect(() => {
    const loader   = loaderRef.current
    const pCanvas  = pCanvasRef.current
    const gCanvas  = gCanvasRef.current
    if (!loader || !pCanvas || !gCanvas) return

    const resize = () => {
      pCanvas.width  = loader.offsetWidth;  pCanvas.height  = loader.offsetHeight
      gCanvas.width  = loader.offsetWidth;  gCanvas.height  = loader.offsetHeight
    }
    resize()
    drawGrid()

    // ── Phase 1 · 0–3.5s · Dimensional Boot ──────────────────────────────────
    t(() => {
      pActiveRef.current = true
      animateParticles()
      show('progressWrap')
      setProgress(0)
    }, T.PARTICLES_START)

    t(() => { show('gridCanvas', 'opacity 1.5s'); setProgress(10) }, T.GRID_SHOW)
    t(() => {
      show('sphere', 'opacity 1s')
      ;['cTL','cTR','cBL','cBR'].forEach(id => show(id))
      setProgress(22)
    }, T.SPHERE_SHOW)

    // ── Phase 2 · 3.5–7s · System Activation ─────────────────────────────────
    t(() => { show('circuitSvg', 'opacity 0.8s'); typeTerminal(); setProgress(38) }, T.CIRCUIT_SHOW)
    t(() => setProgress(50), T.PROGRESS_55)

    // ── Phase 3 · 7–9.5s · Identity Reveal ───────────────────────────────────
    t(() => {
      hide('circuitSvg')
      hide('sphere')
      hide('terminal')
      const gc = loader.querySelector('#gridCanvas')
      if (gc) { gc.style.transition = 'opacity 0.8s'; gc.style.opacity = '0.25' }
      setTimeout(() => show('nameWrap', 'opacity 0.8s'), 500)
      setProgress(62)
    }, T.IDENTITY_REVEAL)

    // ── Phase 4 · 9.5–12.5s · Role Synthesis ─────────────────────────────────
    t(() => {
      show('roleWrap', 'opacity 0.6s')
      morphRole()
      setProgress(70)
    }, T.ROLE_START)

    // ── Phase 5 · 12.5–17s · Skill Deployment ────────────────────────────────
    t(() => {
      hide('nameWrap')
      hide('roleWrap')
      clearTimeout(roleTimerRef.current)
      setTimeout(() => {
        show('skillsWrap', 'opacity 0.5s')
        ;['sk0','sk1','sk2','sk3','sk4','sk5'].forEach((id, i) => {
          setTimeout(() => {
            const el = loader.querySelector(`#${id}`)
            if (el) {
              el.style.opacity = '1'
              el.style.transform = (el.dataset.baseTransform || '') + ' scale(1)'
              el.style.boxShadow = '0 0 12px #00f5ff44'
            }
          }, i * 350)
        })
      }, 400)
      setProgress(78)
    }, T.SKILLS_START)

    // ── Phase 6 · 17–21s · Neural Visualization ──────────────────────────────
    t(() => {
      hide('skillsWrap')
      setTimeout(() => show('neuralSvg', 'opacity 1s'), 500)
      setProgress(86)
    }, T.NEURAL_START)

    // ── Phase 7 · 21–24s · Signature ─────────────────────────────────────────
    t(() => {
      hide('neuralSvg')
      setTimeout(() => {
        const sig = loader.querySelector('#sigWrap')
        if (sig) {
          sig.innerHTML = `
            <div style="font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:4px;color:#00f5ff66;margin-bottom:14px;">
              ─ &nbsp; SYSTEM READY &nbsp; ─
            </div>
            <div style="font-family:'Orbitron',monospace;font-size:clamp(12px,2.5vw,18px);letter-spacing:5px;
              background:linear-gradient(135deg,#00f5ff,#a855f7,#ff2bd6);
              -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
              filter:drop-shadow(0 0 12px #00f5ff88);">
              ENTERING DIGITAL CONSCIOUSNESS
            </div>
          `
          sig.style.transition = 'opacity 1.2s'
          sig.style.opacity = '1'
        }
      }, 500)
      setProgress(94)
    }, T.SIGNATURE_START)

    t(() => setProgress(100), T.PROGRESS_100)

    // ── Phase 8 · 24–25.2s · Flash + Done ────────────────────────────────────
    t(() => {
      hide('sigWrap')
      hide('progressWrap')
      ;['cTL','cTR','cBL','cBR'].forEach(id => hide(id))
      setTimeout(() => {
        const flash = loader.querySelector('#flashOverlay')
        if (flash) {
          flash.style.transition = 'opacity 0.18s'
          flash.style.opacity = '0.7'
          setTimeout(() => {
            flash.style.transition = 'opacity 0.7s'
            flash.style.opacity = '0'
            pActiveRef.current = false
            cancelAnimationFrame(rafRef.current)
          }, 220)
        }
      }, 300)
    }, T.FLASH)

    t(() => {
      if (typeof onDone === 'function') onDone()
    }, T.DONE)

    return () => {
      timersRef.current.forEach(clearTimeout)
      clearTimeout(roleTimerRef.current)
      cancelAnimationFrame(rafRef.current)
      pActiveRef.current = false
    }
  }, [animateParticles, drawGrid, morphRole, typeTerminal, setProgress, show, hide])

  // ── Static data ─────────────────────────────────────────────────────────────
  const circuitPaths = [
    { d: 'M 0 150 H 100 V 100 H 250 V 150 H 400',   color: '#00f5ff' },
    { d: 'M 800 200 H 650 V 250 H 500 V 200 H 350',  color: '#a855f7' },
    { d: 'M 0 450 H 150 V 400 H 300',                color: '#00f5ff' },
    { d: 'M 800 350 H 620 V 420 H 480',              color: '#a855f7' },
    { d: 'M 200 0 V 80 H 300 V 150',                 color: '#ff2bd6' },
    { d: 'M 600 600 V 500 H 500 V 430',              color: '#ff2bd6' },
  ]

  const nodes = [[400,300],[200,150],[600,150],[150,350],[650,350],[250,450],[550,450],[100,250],[700,250]]
  const edges = [[0,1],[0,2],[0,3],[0,4],[1,7],[2,8],[3,5],[4,6],[1,2],[3,4]]
  const nodeColors = ['#ff2bd6','#a855f7','#a855f7','#00f5ff','#00f5ff','#00f5ff','#00f5ff','#00f5ff','#00f5ff']

  const skills = [
    { id: 'sk0', label: 'ARTIFICIAL INTELLIGENCE', style: { top: '20px',  left: '50%', transform: 'translateX(-50%)' } },
    { id: 'sk1', label: 'MACHINE LEARNING',         style: { top: '80px',  left: '20px' } },
    { id: 'sk2', label: 'FULL STACK DEV',            style: { top: '80px',  right: '20px' } },
    { id: 'sk3', label: 'COMPUTER VISION',           style: { top: '150px', left: '40px' } },
    { id: 'sk4', label: 'SYSTEM DESIGN',             style: { top: '150px', right: '40px' } },
    { id: 'sk5', label: 'PROBLEM SOLVING',           style: { top: '220px', left: '50%', transform: 'translateX(-50%)' } },
  ]

  return (
    <div
      ref={loaderRef}
      style={{
        position: 'fixed', inset: 0,
        background: '#05070d',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 9000,
        overflow: 'hidden',
      }}
    >
      {/* ── Scanline ── */}
      <div style={{
        position: 'absolute', left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg,transparent,#00f5ff44,transparent)',
        animation: 'scanMove 3s linear infinite', opacity: 0.5,
      }} />

      {/* ── Corner brackets ── */}
      {[
        { id:'cTL', style:{ top:16,    left:16,  borderTop:'1px solid #00f5ff88',    borderLeft:'1px solid #00f5ff88'  } },
        { id:'cTR', style:{ top:16,    right:16, borderTop:'1px solid #00f5ff88',    borderRight:'1px solid #00f5ff88' } },
        { id:'cBL', style:{ bottom:16, left:16,  borderBottom:'1px solid #00f5ff88', borderLeft:'1px solid #00f5ff88'  } },
        { id:'cBR', style:{ bottom:16, right:16, borderBottom:'1px solid #00f5ff88', borderRight:'1px solid #00f5ff88' } },
      ].map(c => (
        <div key={c.id} id={c.id} style={{
          position:'absolute', width:20, height:20, opacity:0, ...c.style,
        }} />
      ))}

      {/* ── Canvases ── */}
      <canvas ref={gCanvasRef} id="gridCanvas" style={{ position:'absolute', inset:0, opacity:0 }} />
      <canvas ref={pCanvasRef} style={{ position:'absolute', inset:0, pointerEvents:'none' }} />

      {/* ── Neural SVG ── */}
      <svg id="neuralSvg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"
        style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0, pointerEvents:'none' }}>
        {edges.map(([a,b],i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke="#00f5ff" strokeWidth="0.5" opacity="0.2">
            <animate attributeName="opacity" values="0.1;0.35;0.1" dur={`${2+i*0.2}s`} repeatCount="indefinite"/>
          </line>
        ))}
        {nodes.map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i===0?8:5} fill={nodeColors[i]} opacity="0.6">
              <animate attributeName="opacity" values="0.4;0.8;0.4" dur={`${1.5+i*0.2}s`} repeatCount="indefinite"/>
              <animate attributeName="r" values={`${i===0?8:5};${i===0?12:7};${i===0?8:5}`} dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
            </circle>
            <circle cx={x} cy={y} r={i===0?20:12} fill="none" stroke={nodeColors[i]} strokeWidth="0.5" opacity="0.15">
              <animate attributeName="r" values={`${i===0?20:12};${i===0?30:20};${i===0?20:12}`} dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
            </circle>
          </g>
        ))}
      </svg>

      {/* ── Circuit SVG ── */}
      <svg id="circuitSvg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"
        style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0, pointerEvents:'none' }}>
        {circuitPaths.map((p,i) => (
          <g key={i}>
            <path d={p.d} fill="none" stroke={p.color} strokeWidth="0.5" opacity="0.4"
              strokeDasharray="300" strokeDashoffset="300">
              <animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.5s" begin={`${i*0.25}s`} fill="freeze"/>
            </path>
            <circle r="3" fill={p.color} opacity="0.6">
              <animateMotion path={p.d} dur="2s" begin={`${i*0.25}s`} fill="freeze"/>
            </circle>
          </g>
        ))}
      </svg>

      {/* ── Holographic Sphere ── */}
      <div id="sphere" style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)',
        width:160, height:160, opacity:0,
      }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            position:'absolute', inset:0, borderRadius:'50%',
            border:`1px solid ${['#00f5ff33','#a855f733','#ff2bd633'][i]}`,
            transform:['none','rotateX(60deg)','rotateY(60deg)'][i],
            animation:`spinRing ${[4,5,6][i]}s linear infinite${i===1?' reverse':''}`,
          }}/>
        ))}
        <div style={{
          position:'absolute', inset:30, borderRadius:'50%',
          background:'radial-gradient(circle at 40% 35%,#00f5ff15,#a855f708 60%,transparent)',
          border:'1px solid #00f5ff22',
          animation:'corePulse 2s ease-in-out infinite',
        }}/>
      </div>

      {/* ── Terminal ── */}
      <div id="terminal" style={{
        position:'absolute', bottom:60, left:40,
        fontFamily:"'JetBrains Mono',monospace",
        fontSize:11, color:'#00f5ff88', lineHeight:1.8, opacity:0,
        transition:'opacity 0.8s',
      }}>
        {['t1','t2','t3','t4'].map((id, i) => (
          <div key={id} id={id} style={{
            overflow:'hidden', whiteSpace:'nowrap', width:0,
            transition:'width 0.5s ease',
          }}>
            {[
              '> system.boot()',
              '> initializing neural core...',
              '> syncing modules...',
              <span key="4">&gt; identity trace detected...
                <span style={{ animation:'blink 0.8s step-end infinite', color:'#00f5ff' }}>█</span>
              </span>,
            ][i]}
          </div>
        ))}
      </div>

      {/* ── Name ── */}
      <div id="nameWrap" style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)',
        textAlign:'center', opacity:0, zIndex:10,
      }}>
        <div style={{
          fontFamily:"'Orbitron',monospace",
          fontSize:'clamp(36px,8vw,64px)', fontWeight:900, letterSpacing:8,
          background:'linear-gradient(135deg,#00f5ff,#a855f7,#ff2bd6)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          filter:'drop-shadow(0 0 20px #00f5ff66)',
          animation:'nameFlicker 6s ease-in-out infinite',
        }}>
          Aanirudh
        </div>
        <div style={{
          fontFamily:"'JetBrains Mono',monospace",
          fontSize:11, letterSpacing:6, color:'#ffffff33',
          marginTop:12,
        }}>
          AI ENGINEER &nbsp;·&nbsp; FULL STACK DEVELOPER
        </div>
      </div>

      {/* ── Role ── */}
      <div id="roleWrap" style={{
        position:'absolute', top:'calc(50% + 64px)', left:'50%',
        transform:'translateX(-50%)',
        fontFamily:"'Orbitron',monospace",
        fontSize:12, letterSpacing:4, color:'#a855f7aa',
        textAlign:'center', opacity:0, whiteSpace:'nowrap',
      }}/>

      {/* ── Skills ── */}
      <div id="skillsWrap" style={{
        position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)',
        width:540, height:300, opacity:0,
      }}>
        {skills.map(sk => (
          <div key={sk.id} id={sk.id} style={{
            position:'absolute',
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:10, letterSpacing:2, color:'#00f5ffcc',
            background:'linear-gradient(135deg,#00f5ff08,#a855f708)',
            border:'1px solid #00f5ff33',
            padding:'7px 16px', borderRadius:2,
            opacity:0,
            transition:'opacity 0.5s, box-shadow 0.3s',
            whiteSpace:'nowrap',
            ...sk.style,
          }}>
            <span style={{
              display:'inline-block', width:5, height:5,
              borderRadius:'50%', background:'#00f5ff',
              marginRight:8, verticalAlign:'middle',
              boxShadow:'0 0 6px #00f5ff',
              animation:'dotPulse 1.5s ease-in-out infinite',
            }}/>
            {sk.label}
          </div>
        ))}
      </div>

      {/* ── Signature ── */}
      <div id="sigWrap" style={{
        position:'absolute', bottom:80, left:'50%',
        transform:'translateX(-50%)',
        textAlign:'center', opacity:0, whiteSpace:'nowrap',
      }}/>

      {/* ── Progress bar ── */}
      <div id="progressWrap" style={{
        position:'absolute', bottom:28, left:'50%',
        transform:'translateX(-50%)',
        width:300, opacity:0,
      }}>
        <div style={{
          fontFamily:"'JetBrains Mono',monospace",
          fontSize:9, letterSpacing:3, color:'#ffffff22',
          marginBottom:6, textAlign:'center',
        }}>
          INITIALIZING PORTFOLIO
        </div>
        <div style={{ height:1, background:'#ffffff0a', borderRadius:1, overflow:'hidden' }}>
          <div id="progressFill" style={{
            height:'100%', width:'0%', borderRadius:1,
            background:'linear-gradient(90deg,#00f5ff,#a855f7,#ff2bd6)',
            transition:'width 0.4s ease',
            boxShadow:'0 0 8px #00f5ff66',
          }}/>
        </div>
      </div>

      {/* ── Flash overlay ── */}
      <div id="flashOverlay" style={{
        position:'absolute', inset:0,
        background:'#ffffff', opacity:0, pointerEvents:'none',
      }}/>

      {/* ── Keyframe styles ── */}
      <style>{`
        @keyframes scanMove {
          0%   { top: -2px }
          100% { top: 100% }
        }
        @keyframes spinRing {
          from { transform: rotate(0deg) }
          to   { transform: rotate(360deg) }
        }
        @keyframes corePulse {
          0%, 100% { opacity: 0.6; transform: scale(1) }
          50%      { opacity: 1;   transform: scale(1.06) }
        }
        @keyframes nameFlicker {
          0%,100% { opacity:1; filter:drop-shadow(0 0 20px #00f5ff66) }
          92%     { opacity:1 }
          93%     { opacity:0.4 }
          94%     { opacity:1 }
          96%     { opacity:0.6 }
          97%     { opacity:1 }
        }
        @keyframes blink {
          0%,100% { opacity:1 }
          50%     { opacity:0 }
        }
        @keyframes dotPulse {
          0%,100% { opacity:1; transform:scale(1) }
          50%     { opacity:0.4; transform:scale(0.7) }
        }
      `}</style>
    </div>
  )
}