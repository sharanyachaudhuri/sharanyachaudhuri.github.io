import { useEffect, useRef, useState } from 'react'

// Small hand-made pixel art pieces: a dusk skyline, walking cats, and a steaming mug.

// Deterministic random numbers so the skyline looks the same on every load.
function rng(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildings(seed, { width, height, minH, maxH, minW, maxW, lit }) {
  const r = rng(seed)
  const out = []
  let x = -2
  while (x < width) {
    const w = Math.round(minW + r() * (maxW - minW))
    const h = Math.round(minH + r() * (maxH - minH))
    const windows = []
    for (let wy = height - h + 3; wy < height - 3; wy += 3) {
      for (let wx = x + 2; wx < x + w - 2; wx += 3) {
        const roll = r()
        if (roll < lit) windows.push({ x: wx, y: wy, tone: roll < lit * 0.35 ? 'mint' : roll < lit * 0.7 ? 'peach' : 'lilac' })
      }
    }
    out.push({ x, w, h, windows })
    x += w + (r() < 0.3 ? 1 : 0)
  }
  return out
}

const W = 480
const H = 120
const back = buildings(7, { width: W, height: H, minH: 45, maxH: 85, minW: 10, maxW: 22, lit: 0.12 })
const front = buildings(21, { width: W, height: H, minH: 18, maxH: 52, minW: 8, maxW: 18, lit: 0.18 })
const windowFill = { mint: '#9ee6cf', peach: '#f6c9a8', lilac: '#d9ccf2' }

export function Skyline({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {back.map((b) => (
        <rect key={`b${b.x}`} x={b.x} y={H - b.h} width={b.w} height={b.h} fill="#9a86c6" />
      ))}
      {back.flatMap((b) => b.windows).map((w) => (
        <rect key={`bw${w.x}-${w.y}`} x={w.x} y={w.y} width="1" height="1" fill={windowFill[w.tone]} opacity="0.7" />
      ))}
      {front.map((b) => (
        <rect key={`f${b.x}`} x={b.x} y={H - b.h} width={b.w} height={b.h} fill="#6f5b9e" />
      ))}
      {front.flatMap((b) => b.windows).map((w) => (
        <rect key={`fw${w.x}-${w.y}`} x={w.x} y={w.y} width="1" height="1" fill={windowFill[w.tone]} />
      ))}
      <rect x="0" y={H - 4} width={W} height="4" fill="#4f3f7a" />
    </svg>
  )
}

export function PixelArt({ rows, palette, size = 4, flip = false, className = '', label }) {
  const cells = []
  rows.forEach((row, y) => {
    const chars = flip ? [...row].reverse() : [...row]
    chars.forEach((c, x) => {
      if (palette[c]) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={palette[c]} />)
    })
  })
  const w = rows[0].length
  const h = rows.length
  return (
    <svg
      className={className}
      width={w * size}
      height={h * size}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      {cells}
    </svg>
  )
}

// Steps through animation frames; stays on the first frame for reduced-motion users.
function useFrame(count, ms) {
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setFrame((f) => (f + 1) % count), ms)
    return () => clearInterval(id)
  }, [count, ms])
  return frame
}

// Side-view cat facing right. Two frames swap the legs to make a walk cycle.
const catBody = [
  '............o...o.',
  '............oo.oo.',
  'o...........owwwwo',
  'o...........owewwo',
  'o..oooooooooowwwwp',
  '.oowwwwwwwwwwwwwwo',
  '..owwwwwwwwwwwwwo.',
  '..owwwwwwwwwwwwwo.',
  '..ooooooooooooooo.',
]
const catFrames = [
  [...catBody, '...o..o.....o..o..', '...o..o.....o..o..'],
  [...catBody, '..o....o...o....o.', '.o......o.o......o'],
]
// Startled pose: puffed-up tail and stiff, splayed legs.
const catScared = [
  'o...........o...o.',
  'oo..........oo.oo.',
  'oo..........owwwwo',
  'oo..........owewwo',
  'oo.oooooooooowwwwp',
  '.oowwwwwwwwwwwwwwo',
  '..owwwwwwwwwwwwwo.',
  '..owwwwwwwwwwwwwo.',
  '..ooooooooooooooo.',
  '..o....o...o....o.',
  '.o......o.o......o',
]

function CatSprite({ palette, flip, scared }) {
  const frame = useFrame(2, 200)
  return <PixelArt rows={scared ? catScared : catFrames[frame]} size={5} palette={palette} flip={flip} />
}

// Mug with wisps of steam that rise and sway.
const mugBody = [
  'oooooooo..',
  'occccccooo',
  'owwwwwwo.o',
  'owwwwwwo.o',
  'owwwwwwooo',
  'owwwwwwo..',
  '.oooooo...',
]
const STEAM_ROWS = 5
const mugFrames = Array.from({ length: 4 }, (_, k) => {
  const rows = []
  for (let r = 0; r < STEAM_ROWS; r++) {
    const row = Array(10).fill('.')
    const rise = (r + k) % 4
    // Each wisp drifts sideways as it rises and breaks up near the top.
    if (rise !== 3) row[2 + ((r + k) % 2)] = r === 0 ? 'n' : 'm'
    if ((r + k + 2) % 4 !== 3) row[5 + ((r + k + 1) % 2)] = r === 0 ? 'n' : 'm'
    rows.push(row.join(''))
  }
  return [...rows, ...mugBody]
})

function CoffeeMug() {
  const frame = useFrame(mugFrames.length, 260)
  return (
    <PixelArt
      rows={mugFrames[frame]}
      size={5}
      className="mug"
      palette={{ o: '#4a3d6e', w: '#ffffff', c: '#6b4a3a', m: '#7fe0c4', n: '#c4f5e5' }}
    />
  )
}

const CAT_W = 90 // 18 pixels × size 5
const SCARE_MS = 550 // how long a cat freezes after a fright
const DASH_MS = 1200 // how long it runs off afterwards
const BUMP_GAP = CAT_W - 28 // how close two cats get before they bump

const cats = [
  { name: 'white', palette: { o: '#8a76b8', w: '#fbf8ff', e: '#5b4a86', p: '#f2a7c3' }, speed: 38, start: 0.05, dir: 1 },
  { name: 'black', palette: { o: '#1f1830', w: '#3d3160', e: '#7ff0cc', p: '#b07aa0' }, speed: 46, start: 0.85, dir: -1 },
]

// Two cats pace along the card. Click one and it jumps, then turns and runs the other way.
// If they bump into each other, both get startled and turn around.
export function DeskPets() {
  const trackRef = useRef(null)
  const catEls = useRef([])
  const sim = useRef(null)
  const [view, setView] = useState(() => cats.map((c) => ({ dir: c.dir, scared: false })))

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const track = trackRef.current
    const maxX = () => Math.max(0, track.clientWidth - CAT_W - 30)

    const state = cats.map((c) => ({ x: c.start * maxX(), dir: c.dir, speed: c.speed, scaredUntil: 0, dashUntil: 0, scared: false }))
    let dirty = false

    const startle = (c, now) => {
      if (c.scared) return
      c.scared = true
      c.scaredUntil = now + SCARE_MS
      dirty = true
    }
    const publish = () => setView(state.map((c) => ({ dir: c.dir, scared: c.scared })))
    sim.current = {
      // Clicks show the fright right away instead of waiting for the next frame.
      startle: (i) => {
        startle(state[i], performance.now())
        dirty = false
        publish()
      },
    }

    let last = performance.now()
    let raf
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const limit = maxX()

      for (const c of state) {
        if (c.scared) {
          if (now >= c.scaredUntil) {
            c.scared = false
            c.dir *= -1
            c.dashUntil = now + DASH_MS
            dirty = true
          }
          continue
        }
        if (reduced) continue
        const speed = c.speed * (now < c.dashUntil ? 2.6 : 1)
        c.x += c.dir * speed * dt
        // Turn around calmly at either end of the card.
        if (c.x <= 0) { c.x = 0; c.dir = 1; dirty = true }
        if (c.x >= limit) { c.x = limit; c.dir = -1; dirty = true }
      }

      // Bump check: only the cat walking into the other one gets a fright.
      const [a, b] = state
      const left = a.x <= b.x ? a : b
      const right = left === a ? b : a
      if (right.x - left.x < BUMP_GAP) {
        if (left.dir === 1 && !left.scared) startle(left, now)
        if (right.dir === -1 && !right.scared) startle(right, now)
      }

      state.forEach((c, i) => {
        const el = catEls.current[i]
        if (el) el.style.transform = `translateX(${c.x}px)`
      })
      if (dirty) {
        dirty = false
        publish()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="pets">
      <div className="cat-track" ref={trackRef}>
        {cats.map((c, i) => (
          <button
            key={c.name}
            type="button"
            ref={(el) => (catEls.current[i] = el)}
            className={`walker${view[i].scared ? ' is-scared' : ''}`}
            aria-label={`Startle the ${c.name} cat`}
            title="Boo!"
            onClick={() => sim.current?.startle(i)}
          >
            {view[i].scared && <span className="bang" aria-hidden="true">!</span>}
            <CatSprite palette={c.palette} flip={view[i].dir < 0} scared={view[i].scared} />
          </button>
        ))}
      </div>
      <div aria-hidden="true">
        <CoffeeMug />
      </div>
    </div>
  )
}
