'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

// ─── WebGL Shader Sources ──────────────────────────────────────────────────────

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform float u_t;
uniform vec2  u_res;
uniform vec2  u_mouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.545); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}

float fbm(vec2 p) {
  float v=0.0, a=0.5;
  mat2 r = mat2(.8,.6,-.6,.8);
  for(int i=0;i<7;i++){ v+=a*noise(p); p=r*p*2.1+vec2(100); a*=0.48; }
  return v;
}

float star(vec2 uv, float density) {
  vec2 g = floor(uv*density);
  vec2 j = vec2(hash(g), hash(g+42.0));
  vec2 sp = (g+j)/density;
  float br = hash(g+99.0);
  float tw = .5+.5*sin(u_t*br*4.0+br*6.28);
  return smoothstep(.0018,.0, length(uv-sp)) * br * tw;
}

void main() {
  vec2 uv  = gl_FragCoord.xy / u_res;
  vec2 uvc = (gl_FragCoord.xy - u_res*.5) / min(u_res.x, u_res.y);
  vec2 muv = u_mouse / u_res;

  /* ── deep space base ── */
  vec3 col = vec3(.008,.003,.018);

  /* ── animated nebula layers ── */
  float s = u_t * .04;
  vec2  p = uvc * 2.8;
  float n1 = fbm(p + vec2(s*.3, s*.1));
  float n2 = fbm(p + vec2(-s*.2, s*.15) + n1*.9);
  float n3 = fbm(p + vec2(s*.1, -s*.2)  + n2*.6);
  float n4 = fbm(p * 1.4 - vec2(s*.25, s*.05) + n3*.4);

  col += vec3(.28,.04,.70) * pow(n1,2.2) * .90;
  col += vec3(.00,.25,.85) * pow(n2,2.8) * .70;
  col += vec3(.00,.80,.70) * pow(n3,3.2) * .45;
  col += vec3(.80,.10,.50) * pow(n4,4.0) * .30;

  /* ── core luminescence ── */
  float cd = length(uvc);
  col += vec3(.08,.00,.35) * exp(-cd*2.8) * .5;
  col += vec3(.00,.50,.90) * exp(-cd*6.0) * .2;

  /* ── mouse aurora ── */
  float md = length(uv - muv);
  col += vec3(.00,.85,1.00) * exp(-md*5.5) * .18;
  col += vec3(.55,.00,1.00) * exp(-md*9.0) * .10;

  /* ── perspective holographic grid ── */
  vec2 gu = uvc + vec2(0,.4);
  float pers = clamp(1.0/(gu.y+.6),0.0,8.0);
  vec2 gf = fract(gu * pers * 4.0 + vec2(0, u_t*.08)) - .5;
  float gl1 = smoothstep(.04,.0,abs(gf.x)) + smoothstep(.04,.0,abs(gf.y));
  float ga  = smoothstep(-.1,.6,gu.y+.4) * .35;
  col += vec3(.00,.55,1.00) * gl1 * ga;
  col += vec3(.40,.00,1.00) * gl1 * ga * .4;

  /* ── secondary grid (tilted) ── */
  vec2 gf2 = fract((gu * pers * 4.0 + vec2(u_t*.04,0)) * mat2(.87,-.5,.5,.87)) - .5;
  float gl2 = smoothstep(.04,.0,abs(gf2.x)) + smoothstep(.04,.0,abs(gf2.y));
  col += vec3(.00,.80,.60) * gl2 * ga * .15;

  /* ── star layers ── */
  col += vec3(star(uv, 60.0));
  col += vec3(star(uv*1.4+vec2(13,7), 100.0)) * .7;
  col += vec3(star(uv*.8+vec2(5,22),  160.0)) * .4;
  col += vec3(star(uv*2.0+vec2(31,11),220.0)) * vec3(.6,.7,1.0) * .3;

  /* ── vignette ── */
  col *= 1.0 - smoothstep(.35,1.3,cd);

  /* ── scanline flicker ── */
  float scan = .96 + .04*sin(gl_FragCoord.y*.8 + u_t*12.0);
  col *= scan;

  col = pow(max(col,0.0), vec3(.75));
  gl_FragColor = vec4(col, 1.0);
}
`

// ─── Types ────────────────────────────────────────────────────────────────────

interface Particle {
  x: number; y: number; vx: number; vy: number
  r: number; opacity: number; color: string; pulse: number; speed: number
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const COLORS = ['#00FFFF','#7B2FFF','#FF0080','#00FF88','#4488FF','#FFB800']

function mkParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random()-.5)*.5, vy: (Math.random()-.5)*.5,
    r: Math.random()*2+.8,
    opacity: Math.random()*.6+.4,
    color: COLORS[Math.floor(Math.random()*COLORS.length)],
    pulse: Math.random()*Math.PI*2,
    speed: .5+Math.random()*1.5,
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SciFiUniverse() {
  const glRef   = useRef<HTMLCanvasElement>(null)
  const p2dRef  = useRef<HTMLCanvasElement>(null)
  const mouse   = useRef({ x: 0, y: 0 })
  const raf     = useRef<number>(0)
  const [ready, setReady] = useState(false)
  const [tick,  setTick]  = useState(0)

  /* ── ticker for CSS animations ── */
  useEffect(() => {
    const id = setInterval(() => setTick(t => t+1), 50)
    return () => clearInterval(id)
  }, [])

  /* ── main WebGL + particle loop ── */
  useEffect(() => {
    const glCanvas = glRef.current!
    const p2d      = p2dRef.current!
    const gl       = glCanvas.getContext('webgl')
    const ctx      = p2d.getContext('2d')!
    if (!gl) return

    const resize = () => {
      glCanvas.width  = p2d.width  = window.innerWidth
      glCanvas.height = p2d.height = window.innerHeight
      gl.viewport(0, 0, glCanvas.width, glCanvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouse = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY } }
    const onTouch = (e: TouchEvent) => {
      mouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('touchmove',  onTouch, { passive: true })

    /* ── compile shaders ── */
    const mkShader = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src); gl.compileShader(sh); return sh
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, mkShader(gl.VERTEX_SHADER,   VERT))
    gl.attachShader(prog, mkShader(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    /* fullscreen quad */
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uT     = gl.getUniformLocation(prog, 'u_t')
    const uRes   = gl.getUniformLocation(prog, 'u_res')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')

    /* ── particles ── */
    let particles: Particle[] = []
    const initParticles = () => {
      particles = Array.from({ length: 220 }, () =>
        mkParticle(p2d.width, p2d.height))
    }
    initParticles()
    window.addEventListener('resize', initParticles)

    /* ── data-stream drops ── */
    interface Drop { x: number; y: number; speed: number; opacity: number; char: string }
    const chars = '01アイウエオカキクケコサシスセソABCDEF'.split('')
    const drops: Drop[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      speed: .4 + Math.random() * 1.2,
      opacity: Math.random() * .4,
      char: chars[Math.floor(Math.random()*chars.length)],
    }))

    const start = performance.now()

    const loop = (now: number) => {
      const t  = (now - start) / 1000
      const W  = glCanvas.width
      const H  = glCanvas.height
      const mx = mouse.current.x
      const my = mouse.current.y

      /* WebGL render */
      gl.uniform1f(uT,     t)
      gl.uniform2f(uRes,   W, H)
      gl.uniform2f(uMouse, mx, H - my)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      /* Particle + stream canvas */
      ctx.clearRect(0, 0, W, H)

      /* data stream drops */
      drops.forEach(d => {
        d.y += d.speed
        if (d.y > H) { d.y = -20; d.x = Math.random()*W }
        if (Math.random() < .01) d.char = chars[Math.floor(Math.random()*chars.length)]
        ctx.font = '10px monospace'
        ctx.fillStyle = `rgba(0,255,136,${d.opacity})`
        ctx.fillText(d.char, d.x, d.y)
      })

      /* particles */
      particles.forEach((p, i) => {
        /* drift */
        p.pulse += .02 * p.speed
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0

        /* mouse repulsion */
        const dx = p.x - mx, dy = p.y - my
        const d  = Math.sqrt(dx*dx + dy*dy)
        if (d < 140) {
          const f = ((140-d)/140) * .9
          p.vx += (dx/d)*f * .12
          p.vy += (dy/d)*f * .12
        }
        p.vx *= .97; p.vy *= .97

        /* connections */
        for (let j = i+1; j < Math.min(i+8, particles.length); j++) {
          const q   = particles[j]
          const dx2 = p.x - q.x, dy2 = p.y - q.y
          const d2  = Math.sqrt(dx2*dx2 + dy2*dy2)
          if (d2 < 110) {
            const alpha = ((1 - d2/110) * .5 * 255)|0
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = p.color + alpha.toString(16).padStart(2,'0')
            ctx.lineWidth   = .6
            ctx.stroke()
          }
        }

        /* glow draw */
        const pulsedR = p.r + Math.sin(p.pulse) * .6
        const alpha   = (.4 + Math.sin(p.pulse)*.3) * p.opacity
        const g = ctx.createRadialGradient(p.x,p.y,0, p.x,p.y,pulsedR*4)
        g.addColorStop(0,   p.color + 'FF')
        g.addColorStop(.4,  p.color + '66')
        g.addColorStop(1,   p.color + '00')
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(p.x, p.y, pulsedR*4, 0, Math.PI*2)
        ctx.fillStyle = g
        ctx.fill()
        ctx.globalAlpha = 1
      })

      raf.current = requestAnimationFrame(loop)
    }

    raf.current = requestAnimationFrame(loop)
    setTimeout(() => setReady(true), 200)

    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('resize',    resize)
      window.removeEventListener('resize',    initParticles)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [])

  /* ── card tilt on hover ── */
  const onCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx   = rect.left + rect.width / 2
    const cy   = rect.top  + rect.height / 2
    const rx   = ((e.clientY - cy) / rect.height) * 14
    const ry   = -((e.clientX - cx) / rect.width)  * 14
    e.currentTarget.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`
  }
  const onCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = `perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)`
  }

  return (
    <>
      {/* ── inject keyframe CSS ── */}
      <style>{`
        @keyframes floatCard {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          33%      { transform: translateY(-18px) rotate(.5deg); }
          66%      { transform: translateY(-8px) rotate(-.4deg); }
        }
        @keyframes glitchShift {
          0%,90%,100% { clip-path: none; transform: none; }
          91% { clip-path: inset(10% 0 80% 0); transform: translate(-3px,0); }
          92% { clip-path: inset(60% 0 20% 0); transform: translate(3px,0); }
          93% { clip-path: inset(30% 0 50% 0); transform: translate(-2px,0); }
          94% { clip-path: none; }
        }
        @keyframes neonPulse {
          0%,100% { opacity:1; text-shadow: 0 0 20px #00FFFF, 0 0 40px #00FFFF88, 0 0 80px #00FFFF44; }
          50%      { opacity:.85; text-shadow: 0 0 10px #00FFFF, 0 0 20px #00FFFF66; }
        }
        @keyframes borderSpin {
          from { background-position: 0% 50%; }
          to   { background-position: 200% 50%; }
        }
        @keyframes scanDown {
          0%   { transform: translateY(-100%); opacity:.6; }
          100% { transform: translateY(100vh); opacity:0; }
        }
        @keyframes orbitDot {
          from { transform: rotate(0deg) translateX(38px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(38px) rotate(-360deg); }
        }
        @keyframes fadeInUp {
          from { opacity:0; transform:translateY(40px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes pulseRing {
          0%   { transform: scale(1);    opacity:.7; }
          100% { transform: scale(2.2);  opacity:0; }
        }
        @keyframes warpIn {
          0%   { opacity:0; transform: scaleX(0) skewX(-20deg); }
          60%  { transform: scaleX(1.05) skewX(2deg); }
          100% { opacity:1; transform: scaleX(1) skewX(0); }
        }
        .card-float { animation: floatCard 7s ease-in-out infinite; }
        .card-float:nth-child(2) { animation-delay:-2.3s; animation-duration:8.5s; }
        .card-float:nth-child(3) { animation-delay:-4.7s; animation-duration:6.8s; }
        .neon-text   { animation: neonPulse 3s ease-in-out infinite; }
        .glitch      { animation: glitchShift 6s steps(1) infinite; }
        .scan-line   { animation: scanDown 4s linear infinite; }
        .fade-in-up  { animation: fadeInUp .9s cubic-bezier(.16,1,.3,1) forwards; }
        .warp-in     { animation: warpIn .7s cubic-bezier(.16,1,.3,1) forwards; }
      `}</style>

      <div className="relative w-full min-h-screen overflow-x-hidden bg-[#030008]" dir="rtl">

        {/* ── WebGL Nebula Background ── */}
        <canvas ref={glRef}  className="fixed inset-0 w-full h-full" style={{ zIndex:0 }} />

        {/* ── Particle + Data-stream Canvas ── */}
        <canvas ref={p2dRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex:1 }} />

        {/* ── Scanline sweep ── */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex:2 }}>
          <div className="scan-line absolute inset-x-0 h-24"
            style={{ background: 'linear-gradient(to bottom,transparent,rgba(0,255,255,.04),transparent)' }} />
        </div>

        {/* ── CRT grain overlay ── */}
        <div className="fixed inset-0 pointer-events-none" style={{
          zIndex:3,
          backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,.04) 3px,rgba(0,0,0,.04) 4px)',
        }} />

        {/* ═══════════════════════════════════════════════
            HERO SECTION
        ═══════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20" style={{ zIndex:10 }}>

          {/* orbit badge */}
          <div className="relative mx-auto mb-12 w-20 h-20 flex items-center justify-center"
            style={{ opacity: ready ? 1 : 0, transition:'opacity .6s' }}>
            <div className="absolute inset-0 rounded-full"
              style={{ background:'radial-gradient(circle,rgba(0,255,255,.2),transparent)', border:'1px solid rgba(0,255,255,.3)' }} />
            <div className="absolute inset-0 rounded-full" style={{ animation:'pulseRing 2s ease-out infinite',
              border:'1px solid rgba(0,255,255,.5)' }} />
            <div className="absolute inset-0 rounded-full" style={{ animation:'pulseRing 2s ease-out .7s infinite',
              border:'1px solid rgba(123,47,255,.4)' }} />
            <div style={{ animation:'orbitDot 3s linear infinite', position:'absolute',
              width:6, height:6, borderRadius:'50%', background:'#00FFFF',
              boxShadow:'0 0 10px #00FFFF, 0 0 20px #00FFFF' }} />
            <span className="text-[10px] tracking-[.4em] uppercase text-cyan-300 font-mono">M</span>
          </div>

          {/* eyebrow */}
          <div style={{
            opacity: ready ? 1 : 0, transform: ready ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all .7s .1s',
          }}>
            <span className="text-[10px] tracking-[.7em] uppercase font-mono"
              style={{ color:'#00FF88', textShadow:'0 0 10px #00FF88' }}>
              ◈ MELIFA // UNIVERSE 2.0 ◈
            </span>
          </div>

          {/* Main title */}
          <div className="mt-8 mb-6 overflow-hidden" style={{
            opacity: ready ? 1 : 0, transition:'opacity .5s .3s'
          }}>
            <h1 className="glitch neon-text font-bold leading-none select-none" style={{
              fontSize: 'clamp(3.5rem, 12vw, 10rem)',
              fontFamily:'Georgia, serif',
              background: 'linear-gradient(135deg, #00FFFF 0%, #7B2FFF 40%, #FF0080 70%, #00FFFF 100%)',
              WebkitBackgroundClip:'text',
              WebkitTextFillColor:'transparent',
              backgroundClip:'text',
              filter:'drop-shadow(0 0 30px rgba(0,255,255,.4))',
            }}>
              Melifa
            </h1>
          </div>

          {/* Sub-title in Persian */}
          <div style={{
            opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(30px)',
            transition:'all .8s .5s',
          }}>
            <p className="text-white/70 font-light leading-relaxed" style={{
              fontSize:'clamp(1.1rem,3vw,1.6rem)',
              textShadow:'0 0 20px rgba(123,47,255,.5)',
              maxWidth:'38ch', margin:'0 auto',
            }}>
              هر لباس، یک <span style={{ color:'#00FFFF' }}>کیهان</span> از
              خلاقیت — فقط برای <span style={{ color:'#FF0080' }}>شما</span>
            </p>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12" style={{
            opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(30px)',
            transition:'all .9s .7s',
          }}>
            <Link href="/custom-order" style={{
              display:'inline-flex', alignItems:'center', gap:10,
              padding:'14px 32px', borderRadius:4,
              background:'linear-gradient(135deg,#7B2FFF,#00FFFF)',
              color:'#000', fontWeight:700, fontSize:13, letterSpacing:'.3em', textTransform:'uppercase',
              boxShadow:'0 0 30px rgba(0,255,255,.4), inset 0 1px 0 rgba(255,255,255,.2)',
              transition:'all .3s',
            }}>
              <span>⬡</span> سفارش اختصاصی
            </Link>
            <Link href="/collections" style={{
              display:'inline-flex', alignItems:'center', gap:10,
              padding:'14px 32px', borderRadius:4,
              border:'1px solid rgba(0,255,255,.4)',
              background:'rgba(0,255,255,.05)',
              backdropFilter:'blur(10px)',
              color:'#00FFFF', fontWeight:400, fontSize:13, letterSpacing:'.3em', textTransform:'uppercase',
              boxShadow:'0 0 20px rgba(0,255,255,.1)',
              transition:'all .3s',
            }}>
              کالکشن‌ها →
            </Link>
          </div>

          {/* scroll hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ opacity: ready ? .5 : 0, transition:'opacity 1s 1.2s' }}>
            <span className="text-[9px] tracking-[.5em] text-cyan-300/60 uppercase font-mono">scroll</span>
            <div style={{ width:1, height:40, background:'linear-gradient(to bottom,#00FFFF66,transparent)' }} />
          </div>
        </section>


        {/* ═══════════════════════════════════════════════
            HOLOGRAPHIC STATS BAR
        ═══════════════════════════════════════════════ */}
        <section className="relative py-16 px-6" style={{ zIndex:10 }}>
          <div style={{
            maxWidth:900, margin:'0 auto',
            background:'rgba(0,0,0,.55)',
            border:'1px solid rgba(0,255,255,.15)',
            borderRadius:8,
            backdropFilter:'blur(20px)',
            padding:'2px',
            boxShadow:'0 0 60px rgba(0,255,255,.08), inset 0 0 60px rgba(123,47,255,.05)',
          }}>
            {/* animated border gradient */}
            <div style={{
              borderRadius:7,
              background:'rgba(5,0,20,.85)',
              padding:'28px 32px',
            }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { n:'+۱۵',  l:'مدل طراحی‌شده',   c:'#00FFFF' },
                  { n:'۱۰۰٪', l:'شخصی‌دوزی',       c:'#7B2FFF' },
                  { n:'+۵۰',  l:'مشتری راضی',       c:'#FF0080' },
                  { n:'∞',    l:'امکانات سفارش',    c:'#00FF88' },
                ].map((s, i) => (
                  <div key={i} className="relative">
                    <div className="absolute inset-x-0 top-0 h-px"
                      style={{ background:`linear-gradient(to right, transparent, ${s.c}44, transparent)` }} />
                    <p className="font-mono font-bold" style={{
                      fontSize:'clamp(1.8rem,4vw,2.8rem)',
                      color: s.c,
                      textShadow:`0 0 20px ${s.c}88`,
                    }}>{s.n}</p>
                    <p className="text-white/40 text-xs tracking-widest mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* ═══════════════════════════════════════════════
            FLOATING HOLOGRAPHIC CARDS
        ═══════════════════════════════════════════════ */}
        <section className="relative py-24 px-6" style={{ zIndex:10 }}>
          <div className="text-center mb-16">
            <span className="text-[10px] tracking-[.7em] uppercase font-mono" style={{ color:'#7B2FFF', textShadow:'0 0 10px #7B2FFF' }}>
              ◈ COLLECTION INTERFACE ◈
            </span>
            <h2 className="mt-4 font-light" style={{
              fontSize:'clamp(2rem,6vw,4rem)',
              background:'linear-gradient(135deg,#fff 0%,#00FFFF 50%,#7B2FFF 100%)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            }}>
              آتلیه دیجیتال ما
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon:'◈', label:'DESIGN MATRIX',
                title:'طراحی اختصاصی',
                desc:'هر لباس بر اساس اندازه، سلیقه و شخصیت شما از صفر طراحی می‌شود.',
                accent:'#00FFFF',
                delay:0,
              },
              {
                icon:'⬡', label:'MATERIAL CORE',
                title:'پارچه‌های برتر',
                desc:'انتخاب از میان صدها پارچه لوکس با بافت و رنگ‌بندی بی‌نظیر.',
                accent:'#7B2FFF',
                delay:.15,
              },
              {
                icon:'◇', label:'DELIVERY PROTOCOL',
                title:'تحویل سراسری',
                desc:'ارسال سریع و مطمئن به سراسر ایران با بسته‌بندی ویژه.',
                accent:'#FF0080',
                delay:.3,
              },
            ].map((card, i) => (
              <div key={i} className="card-float" style={{ animationDelay:`${card.delay}s` }}>
                <div
                  onMouseMove={onCardMove}
                  onMouseLeave={onCardLeave}
                  style={{
                    background:'rgba(5,0,20,.75)',
                    border:`1px solid ${card.accent}33`,
                    borderRadius:12,
                    backdropFilter:'blur(24px)',
                    padding:'32px 28px',
                    transition:'transform .25s ease, box-shadow .25s ease',
                    boxShadow:`0 0 40px ${card.accent}11, inset 0 0 40px rgba(0,0,0,.3)`,
                    cursor:'pointer',
                    position:'relative',
                    overflow:'hidden',
                  }}
                >
                  {/* corner accents */}
                  {['top-0 right-0','top-0 left-0','bottom-0 right-0','bottom-0 left-0'].map((pos,j) => (
                    <div key={j} className={`absolute ${pos} w-4 h-4`} style={{
                      borderTop: pos.includes('top')    ? `2px solid ${card.accent}88` : 'none',
                      borderBottom: pos.includes('bottom') ? `2px solid ${card.accent}88` : 'none',
                      borderRight: pos.includes('right') ? `2px solid ${card.accent}88` : 'none',
                      borderLeft:  pos.includes('left')  ? `2px solid ${card.accent}88` : 'none',
                    }} />
                  ))}

                  {/* top bar */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[9px] tracking-[.5em] font-mono" style={{ color:`${card.accent}88` }}>
                      {card.label}
                    </span>
                    <div className="flex gap-1.5">
                      {[0,1,2].map(d => (
                        <div key={d} style={{
                          width:6, height:6, borderRadius:'50%',
                          background: d===0 ? card.accent : `${card.accent}33`,
                          boxShadow: d===0 ? `0 0 8px ${card.accent}` : 'none',
                          animation: d===0 ? `neonPulse ${1.5+d*.5}s ease-in-out infinite` : 'none',
                        }} />
                      ))}
                    </div>
                  </div>

                  {/* icon */}
                  <div className="text-5xl mb-6" style={{
                    color: card.accent,
                    textShadow:`0 0 20px ${card.accent}, 0 0 40px ${card.accent}44`,
                    lineHeight:1,
                  }}>
                    {card.icon}
                  </div>

                  <h3 className="text-white font-light text-xl mb-3" style={{
                    textShadow:`0 0 10px ${card.accent}44`
                  }}>
                    {card.title}
                  </h3>
                  <p className="text-white/45 text-sm leading-relaxed">{card.desc}</p>

                  {/* bottom divider */}
                  <div className="mt-8 pt-4 flex items-center justify-between"
                    style={{ borderTop:`1px solid ${card.accent}22` }}>
                    <span className="text-[9px] font-mono tracking-widest" style={{ color:`${card.accent}55` }}>
                      SYS.ACTIVE
                    </span>
                    <span style={{ color: card.accent, fontSize:18, textShadow:`0 0 10px ${card.accent}` }}>→</span>
                  </div>

                  {/* hover shimmer */}
                  <div style={{
                    position:'absolute', inset:0, borderRadius:12, pointerEvents:'none',
                    background:`radial-gradient(circle at 50% 0%, ${card.accent}08 0%, transparent 70%)`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ═══════════════════════════════════════════════
            HOLOGRAPHIC DATA PANEL — how it works
        ═══════════════════════════════════════════════ */}
        <section className="relative py-24 px-6" style={{ zIndex:10 }}>
          <div className="max-w-5xl mx-auto">

            <div style={{
              display:'grid', gridTemplateColumns:'1fr 1px 1fr',
              gap:0, alignItems:'stretch',
              background:'rgba(0,0,0,.6)',
              border:'1px solid rgba(0,255,255,.12)',
              borderRadius:12,
              backdropFilter:'blur(24px)',
              overflow:'hidden',
            }}>
              {/* Left panel — steps */}
              <div style={{ padding:'48px 40px' }}>
                <span className="block text-[9px] tracking-[.7em] uppercase font-mono mb-8"
                  style={{ color:'#00FF8888' }}>
                  PROCESS // v2.0
                </span>
                {[
                  { n:'۰۱', t:'ارسال عکس یا انتخاب مدل',  c:'#00FFFF' },
                  { n:'۰۲', t:'مشاوره، رنگ و خرج‌کار',    c:'#7B2FFF' },
                  { n:'۰۳', t:'اندازه‌گیری و دوخت',        c:'#FF0080' },
                  { n:'۰۴', t:'تحویل لباس نهایی',           c:'#00FF88' },
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-5 mb-8 last:mb-0">
                    <span className="font-mono font-light flex-shrink-0" style={{
                      fontSize:'2rem', color: step.c, opacity:.6,
                      lineHeight:1, textShadow:`0 0 10px ${step.c}`,
                    }}>{step.n}</span>
                    <div>
                      <p className="text-white/70 text-sm leading-relaxed">{step.t}</p>
                      <div className="mt-2 h-px" style={{
                        width:40, background:`linear-gradient(to right, ${step.c}66, transparent)`
                      }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* divider */}
              <div style={{ background:'linear-gradient(to bottom,transparent,rgba(0,255,255,.3),transparent)' }} />

              {/* Right panel — terminal-style quote */}
              <div style={{ padding:'48px 40px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                <span className="block text-[9px] tracking-[.7em] uppercase font-mono mb-6"
                  style={{ color:'#FF008088' }}>
                  SYSTEM MESSAGE
                </span>
                <div style={{
                  fontFamily:'monospace', fontSize:13, lineHeight:2,
                  color:'rgba(255,255,255,.55)',
                }}>
                  <p><span style={{ color:'#00FF88' }}>&gt;</span> connecting to atelier...</p>
                  <p><span style={{ color:'#00FF88' }}>&gt;</span> authenticating client profile...</p>
                  <p><span style={{ color:'#00FFFF' }}>&gt;</span> loading design matrix <span className="animate-pulse">▋</span></p>
                </div>
                <blockquote className="mt-8" style={{
                  fontSize:'clamp(1.2rem,2.5vw,1.8rem)', fontWeight:300,
                  lineHeight:1.5, color:'#fff',
                  textShadow:'0 0 20px rgba(0,255,255,.3)',
                }}>
                  «هر لباس، یک <span style={{ color:'#00FFFF' }}>نسخه اختصاصی</span> از شخصیت شماست.»
                </blockquote>
                <div className="mt-8">
                  <Link href="/custom-order" style={{
                    display:'inline-flex', alignItems:'center', gap:8,
                    padding:'12px 28px', borderRadius:4,
                    background:'linear-gradient(135deg,#FF008033,#7B2FFF33)',
                    border:'1px solid rgba(255,0,128,.4)',
                    color:'#FF0080', fontSize:12, letterSpacing:'.4em', textTransform:'uppercase',
                    fontFamily:'monospace',
                    boxShadow:'0 0 20px rgba(255,0,128,.15)',
                  }}>
                    INITIATE ORDER →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ═══════════════════════════════════════════════
            FINAL CTA — cinematic full-bleed
        ═══════════════════════════════════════════════ */}
        <section className="relative py-40 px-6 text-center overflow-hidden" style={{ zIndex:10 }}>
          {/* large decorative rings */}
          {[1,2,3].map(n => (
            <div key={n} className="absolute top-1/2 left-1/2" style={{
              width: n*340, height: n*340,
              transform:'translate(-50%,-50%)',
              border:`1px solid rgba(0,255,255,${.15/n})`,
              borderRadius:'50%',
              animation:`pulseRing ${2.5+n*.8}s ease-out ${n*.4}s infinite`,
            }} />
          ))}

          <div className="relative">
            <span className="text-[10px] tracking-[.7em] uppercase font-mono block mb-8"
              style={{ color:'#00FF88', textShadow:'0 0 10px #00FF88' }}>
              ◈ BEGIN YOUR JOURNEY ◈
            </span>

            <h2 className="font-light leading-none mb-10" style={{
              fontSize:'clamp(4rem,18vw,14rem)',
              background:'linear-gradient(135deg,#fff 0%,#00FFFF 30%,#7B2FFF 60%,#FF0080 100%)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
              filter:'drop-shadow(0 0 40px rgba(0,255,255,.3))',
            }}>
              آماده‌ای؟
            </h2>

            <p className="text-white/40 text-sm tracking-widest font-mono mb-12">
              SYSTEM STATUS: READY TO CONNECT
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/custom-order" style={{
                display:'inline-flex', alignItems:'center', gap:10,
                padding:'18px 44px', borderRadius:4,
                background:'linear-gradient(135deg,#7B2FFF,#00FFFF)',
                color:'#000', fontWeight:800, fontSize:14, letterSpacing:'.3em', textTransform:'uppercase',
                boxShadow:'0 0 50px rgba(0,255,255,.5), 0 0 100px rgba(123,47,255,.3)',
              }}>
                ⬡ سفارش اختصاصی
              </Link>
              <a href="https://t.me/" style={{
                display:'inline-flex', alignItems:'center', gap:10,
                padding:'18px 44px', borderRadius:4,
                border:'1px solid rgba(0,255,255,.3)',
                background:'rgba(0,255,255,.05)',
                backdropFilter:'blur(12px)',
                color:'#00FFFF', fontSize:14, letterSpacing:'.3em', textTransform:'uppercase',
                boxShadow:'0 0 20px rgba(0,255,255,.1)',
              }}>
                تماس در تلگرام →
              </a>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}
