// The home page scene: someone with a lantern, and their cat, in an endless
// but cosy warehouse.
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

// hanging lamps: x, cord length, size. Wide screens and small screens crop the
// scene differently, so each has its own set.
const lamps = [
  [742, 330, 1, 'wide-only lamp-mid'], [960, 300, 1.1, 'wide-only'], [1118, 196, 0.9, 'wide-only'],
  [664, 432, 0.85, 'small-only'], [972, 412, 0.95, 'small-only']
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
    <Box aria-hidden="true" overflow="hidden" {...props}>
      {/* Below the lg breakpoint the scene is a picture of its own under the
          copy, zoomed in with the traveller and cat in the middle. */}
      <Box
        ref={root}
        position="absolute"
        top={{ base: 'auto', lg: 0 }}
        left={0}
        h={{ base: '182%', lg: 'auto' }}
        bottom={{ base: '-10%', lg: 0 }}
        right={{ base: 'calc(50% - 320px)', sm: 'calc(50% - 448px)', md: 'calc(50% - 533px)', lg: 0 }}
      >
      {/* drawn wider than most screens and pinned to the right, so a wide
          monitor shows more shelves instead of zooming in */}
      <svg {...svgProps}>
        <defs>
          <radialGradient id="ha-mist" gradientUnits="userSpaceOnUse" cx="790" cy="480" r="900">
            <stop offset="0" stopColor="#c9c3ae" />
            <stop offset=".16" stopColor="#8fb0b8" />
            <stop offset=".42" stopColor="#3f6d88" />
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
          {/* small screens: a pool of light around the traveller */}
          <radialGradient id="ha-pool" gradientUnits="userSpaceOnUse" cx="832" cy="560" r="470">
            <stop offset=".12" stopColor="#0b1626" stopOpacity="0" />
            <stop offset=".5" stopColor="#0b1626" stopOpacity=".52" />
            <stop offset="1" stopColor="#0b1626" stopOpacity=".94" />
          </radialGradient>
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
        <g className="not-phone">
          <use href="#ha-near" fill="#12273f" />
          <path d={nearLit} fill="#d9a45c" opacity=".55" />
        </g>
        <rect className="wide-only" x="-900" width="2180" height="670" fill="url(#ha-veil)" />
        <rect x="-900" width="2180" height="210" fill="url(#ha-top)" />
        <rect className="small-only" x="-900" width="2180" height="670" fill="url(#ha-pool)" />
        {lamps.map(([x, y, k, show]) => (
          <g key={x} className={show} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d="M0 -480 V-14" stroke="#0b1626" strokeWidth="3" />
            <circle cy="14" r="120" fill="url(#ha-glow)" opacity=".6" />
            <path d="M-20 4 Q-18 -16 0 -16 Q18 -16 20 4 Z" fill="#1b3550" />
            <path d="M-9 4 H9 Q9 17 0 17 Q-9 17 -9 4 Z" fill="#fff3cf" />
          </g>
        ))}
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

        {/* the traveller, from behind */}
        <g transform="translate(772 520)">
          <path d="M-10 128 H6 V146 H-14 Z M14 128 H30 V146 H12 Z" fill="#3a2a2c" />
          <path d="M-34 134 Q-42 74 -18 44 Q2 34 24 44 Q46 76 40 134 Q4 142 -34 134 Z" fill="#2f6488" />
          <path d="M24 44 Q46 76 40 134 L27 136 Q34 84 14 42 Z" fill="#ffcf85" />
          <path d="M-24 104 H20 V108 H-24 Z" fill="#24506e" />
          <path d="M-12 26 H16 V48 H-12 Z" fill="#a9694f" />
          <path d="M-22 44 Q2 60 27 44 L25 56 Q4 69 -20 56 Z M-16 53 Q-46 58 -64 46 Q-54 72 -18 66 Z" fill="#d9614f" />
          <path d="M-28 22 Q-38 8 -26 -4 Q-26 -20 -10 -20 Q0 -32 14 -24 Q30 -24 31 -8 Q42 4 33 18 Q34 34 18 36 Q4 44 -10 37 Q-26 37 -28 22 Z" fill="#4a3030" />
          <path d="M14 -24 Q30 -24 31 -8 Q42 4 33 18 Q34 34 18 36 Q26 24 21 12 Q27 0 18 -8 Q20 -18 14 -24 Z" fill="#e39a5c" />
          <path d="M28 72 L55 32" stroke="#2f6488" strokeWidth="11" strokeLinecap="round" />
          <circle cx="56" cy="29" r="6" fill="#a9694f" />
          <path d="M46 36 Q46 20 57 20 Q68 20 68 36" fill="none" stroke="#4a3527" strokeWidth="3.500" />
          <path d="M43 38 H71 L75 70 H39 Z" fill="#fffdf0" />
          <path d="M57 46 Q66 56 57 65 Q48 56 57 46 Z" fill="#ff9d3c" />
          <path d="M41 32 H73 L70 40 H44 Z M37 68 H77 V76 H37 Z" fill="#4a3527" />
          <path d="M43 40 L40 68 M71 40 L74 68" stroke="#4a3527" strokeWidth="3" />
        </g>

        {/* the cat */}
        <g transform="translate(878 604)">
          <path d="M34 52 Q58 52 54 32 Q53 24 47 27" fill="none" stroke="#e08a4a" strokeWidth="7" strokeLinecap="round" />
          <path d="M6 58 Q2 34 14 24 Q30 20 38 36 Q44 50 40 58 Z" fill="#f0a35e" />
          <path d="M-1 14 L0 -3 L10 5 H18 L28 -3 L29 14 Q30 29 14 30 Q-2 29 -1 14 Z" fill="#f0a35e" />
          <path d="M8 58 Q8 42 15 36 Q21 44 20 58 Z" fill="#fff1dc" />
          <path d="M10 5 L12 11 M14 4 V11 M18 5 L16 11 M39 42 L33 44 M40 49 L34 50" stroke="#c96f35" strokeWidth="2.500" strokeLinecap="round" />
          <path d="M4 17 q3 -4 6 0 M18 17 q3 -4 6 0" fill="none" stroke="#3a2a2c" strokeWidth="2.200" strokeLinecap="round" />
          <path d="M12.500 21 H15.500 L14 23 Z" fill="#d9614f" />
        </g>

        {/* parcels waiting to go out */}
        <g className="not-phone">
          <path d="M1108 600 H1186 V670 H1108 Z" fill="#b57f4c" />
          <path d="M1108 600 H1122 V670 H1108 Z" fill="#dba468" />
          <path d="M1142 600 H1156 V624 H1142 Z" fill="#f3dfbd" />
          <path d="M1180 574 H1284 V672 H1180 Z" fill="#94663f" />
          <path d="M1180 574 H1194 V672 H1180 Z" fill="#c48d55" />
          <path d="M1226 574 H1242 V606 H1226 Z" fill="#e3caa2" />
          <path d="M1124 556 H1174 V600 H1124 Z" fill="#a8743f" />
          <path d="M1124 556 H1134 V600 H1124 Z" fill="#dba468" />
        </g>

        <g fill="#ffe3a3">
          {fireflies.map(([x, y, r], i) => (
            <circle key={x} className="firefly" cx={x} cy={y} r={r} style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${8 + (i % 4) * 2}s` }} />
          ))}
        </g>
        <rect x="-900" y="690" width="2180" height="72" fill="url(#ha-out)" />
      </svg>
      </Box>
      <Box display={{ lg: 'none' }} position="absolute" top={0} left={0} right={0} h="64px" bgGradient="linear(to-b, #0b1626, rgba(11, 22, 38, 0))" />
    </Box>
  )
}

export default HeroArt
