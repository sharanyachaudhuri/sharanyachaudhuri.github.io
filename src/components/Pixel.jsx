import { useEffect, useState } from 'react'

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

function WalkingCat({ palette, className }) {
  const frame = useFrame(2, 200)
  return (
    <div className={`walker ${className}`}>
      <PixelArt rows={catFrames[frame]} size={5} palette={palette} />
    </div>
  )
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

export function DeskPets() {
  return (
    <div className="pets" aria-hidden="true">
      <div className="cat-track">
        <WalkingCat
          className="walker-1"
          palette={{ o: '#8a76b8', w: '#fbf8ff', e: '#5b4a86', p: '#f2a7c3' }}
        />
        <WalkingCat
          className="walker-2"
          palette={{ o: '#1f1830', w: '#3d3160', e: '#7ff0cc', p: '#b07aa0' }}
        />
      </div>
      <CoffeeMug />
    </div>
  )
}
