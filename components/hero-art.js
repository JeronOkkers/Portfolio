// The home page scene: a traveller with a lantern in an endless warehouse.
// Moving the mouse carries a second pool of light across the shelves.
// Original art.
import { useEffect, useRef } from 'react'
import { Box } from '@chakra-ui/react'
import { shelves } from '../libs/shelves'

const VIEW = '-900 0 2180 760'
const [far] = shelves(11, Array.from({ length: 9 }, (_, i) => [330 + i * 84, 130 + (i % 3) * 34, 66, 530 - (i % 3) * 34, 11]))
const [mid] = shelves(29, [
  [-620, 60, 130, 610, 8],
  [-330, 110, 124, 560, 7],
  [-60, 70, 130, 600, 8],
  [214, 90, 128, 580, 8],
  [930, 150, 124, 510, 7],
  [1078, 60, 136, 600, 8]
])
const [near, nearLit] = shelves(7, [[1010, 74, 230, 596, 5, 1]])

const fireflies = [
  [640, 450, 3], [910, 420, 2.5], [980, 510, 3.5], [700, 380, 2], [1060, 450, 2],
  [590, 560, 2.5], [870, 350, 2], [480, 600, 2], [1130, 580, 2.5]
]

const svgProps = {
  viewBox: VIEW,
  preserveAspectRatio: 'xMaxYMax slice',
  width: '100%',
  height: '100%',
  style: { position: 'absolute', inset: 0, display: 'block' }
}

const HeroArt = props => {
  const root = useRef(null)
  const light = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let frame = 0
    const move = e => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = root.current.getBoundingClientRect()
        const inside = e.clientY < box.bottom && e.clientY > box.top
        light.current.style.opacity = inside ? 1 : 0
        light.current.style.setProperty('--x', `${e.clientX - box.left}px`)
        light.current.style.setProperty('--y', `${e.clientY - box.top}px`)
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <Box ref={root} aria-hidden="true" overflow="hidden" {...props}>
      {/* drawn wider than most screens and pinned to the right, so a wide
          monitor shows more shelves instead of zooming in */}
      <svg {...svgProps}>
        <defs>
          <radialGradient id="ha-mist" gradientUnits="userSpaceOnUse" cx="790" cy="480" r="900">
            <stop offset="0" stopColor="#8fb9cc" />
            <stop offset=".38" stopColor="#3f6d88" />
            <stop offset=".75" stopColor="#17324f" />
            <stop offset="1" stopColor="#0b1626" />
          </radialGradient>
          <radialGradient id="ha-glow">
            <stop offset="0" stopColor="#ffe9b5" stopOpacity=".95" />
            <stop offset=".25" stopColor="#ffc766" stopOpacity=".45" />
            <stop offset="1" stopColor="#ffb84a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ha-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb9cc" stopOpacity="0" />
            <stop offset="1" stopColor="#8fb9cc" stopOpacity=".5" />
          </linearGradient>
          {/* keeps the copy readable */}
          <linearGradient id="ha-veil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1280" y2="0">
            <stop offset="0" stopColor="#0b1626" stopOpacity=".95" />
            <stop offset=".42" stopColor="#0b1626" stopOpacity=".84" />
            <stop offset=".62" stopColor="#0b1626" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ha-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1626" />
            <stop offset=".3" stopColor="#0b1626" />
            <stop offset="1" stopColor="#0b1626" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ha-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#08111f" />
            <stop offset="1" stopColor="#0b1626" />
          </linearGradient>
          <linearGradient id="ha-out" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1626" stopOpacity="0" />
            <stop offset=".95" stopColor="#0b1626" />
          </linearGradient>
          <path id="ha-far" d={far} />
          <path id="ha-mid" d={mid} />
          <path id="ha-near" d={near} />
        </defs>

        <rect x="-900" width="2180" height="700" fill="url(#ha-mist)" />
        <use href="#ha-far" fill="#5f8ea6" />
        <rect x="-900" y="380" width="2180" height="300" fill="url(#ha-floor)" />
        <use href="#ha-mid" fill="#2f5672" />
        <rect x="-900" y="440" width="2180" height="260" fill="url(#ha-floor)" opacity=".6" />
        <use href="#ha-near" fill="#12273f" />
        <path d={nearLit} fill="#d9a45c" opacity=".55" />
        <rect x="-900" width="2180" height="670" fill="url(#ha-veil)" />
        <rect x="-900" width="2180" height="210" fill="url(#ha-top)" />
      </svg>

      <Box
        ref={light}
        position="absolute"
        inset={0}
        opacity={0}
        transition="opacity 0.6s"
        sx={{ maskImage: 'radial-gradient(circle 210px at var(--x, 50%) var(--y, 50%), #000 8%, transparent 100%)' }}
      >
        <svg {...svgProps}>
          <use href="#ha-far" fill="#ffd68a" opacity=".3" />
          <use href="#ha-mid" fill="#e0ab62" opacity=".42" />
          <use href="#ha-near" fill="#a06f3b" opacity=".75" />
        </svg>
      </Box>

      <svg {...svgProps}>
        <circle className="lantern-glow" cx="828" cy="566" r="230" fill="url(#ha-glow)" />
        <path d="M-900 664 H0 Q220 652 430 662 T860 656 T1280 664 V762 H-900 Z" fill="url(#ha-ground)" />
        <path d="M700 660 Q820 646 960 659 Q900 668 826 667 Q750 668 700 660 Z" fill="#e0ab62" opacity=".55" />

        <g transform="translate(772 520)">
          <path d="M-36 142 Q-44 74 -16 38 Q4 26 22 40 Q48 78 42 142 Q24 134 6 143 Q-14 133 -36 142 Z" fill="#0d1b30" />
          <path d="M22 40 Q48 78 42 142 L30 137 Q34 84 14 42 Z" fill="#d9a45c" />
          <path d="M-24 40 Q-32 0 2 -12 Q34 -2 28 40 Q2 56 -24 40 Z" fill="#14263f" />
          <path d="M28 40 Q34 -2 2 -12 Q22 6 18 45 Z" fill="#e0ab62" />
          <path d="M-10 -10 Q-12 -32 6 -36 Q0 -24 8 -22 Q18 -34 26 -26 Q16 -18 14 -6 Z" fill="#0d1b30" />
          <path d="M-20 50 Q4 66 28 50 L24 60 Q4 74 -18 60 Z M-16 58 Q-52 66 -74 54 Q-60 78 -20 70 Z" fill="#b04e44" />
          <path d="M30 74 L56 30" stroke="#0d1b30" strokeWidth="7" strokeLinecap="round" />
          <path d="M46 36 Q46 20 57 20 Q68 20 68 36" fill="none" stroke="#0d1b30" strokeWidth="3.500" />
          <path d="M43 38 H71 L75 70 H39 Z" fill="#fffdf0" />
          <path d="M57 46 Q66 56 57 65 Q48 56 57 46 Z" fill="#ff9d3c" />
          <path d="M41 32 H73 L70 40 H44 Z M37 68 H77 V76 H37 Z" fill="#0d1b30" />
          <path d="M43 40 L40 68 M71 40 L74 68" stroke="#0d1b30" strokeWidth="3" />
        </g>

        <g fill="#ffe3a3">
          {fireflies.map(([x, y, r], i) => (
            <circle key={x} className="firefly" cx={x} cy={y} r={r} style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${8 + (i % 4) * 2}s` }} />
          ))}
        </g>
        <path d="M1280 760 V560 Q1250 620 1240 690 Q1220 610 1196 590 Q1204 680 1180 720 Q1160 690 1138 676 Q1150 730 1120 760 Z" fill="#060d18" />
        <rect x="-900" y="690" width="2180" height="72" fill="url(#ha-out)" />
      </svg>
    </Box>
  )
}

export default HeroArt
