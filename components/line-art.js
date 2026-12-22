// One small line drawing per project, in an 80 x 80 box, drawn as if lit by
// the lantern. All original.
import { shelves } from '../libs/shelves'

const icons = {
  parcel: 'M18 30 L40 19 L62 30 V53 L40 64 L18 53 Z M18 30 L40 41 L62 30 M40 41 V64 M29 24.500 L51 35.500 V44 L46 46.500',
  printer: 'M24 36 L29 20 H51 L56 36 M18 36 H62 V54 H54 M26 54 H18 V36 M26 46 H54 V64 H26 Z M32 51 V59 M36 51 V59 M39 51 V59 M44 51 V59 M48 51 V59',
  scanner: 'M16 26 L50 20 Q62 20 64 32 L62 38 L20 42 Z M42 40 L48 64 H58 L54 39 M41 46 Q36 48 38 53 L44 51 M10 28 L6 26 M10 34 H5 M11 40 L7 43',
  monitor: 'M14 20 H66 V52 H14 Z M34 52 L32 62 H48 L46 52 M28 62 H52 M24 45 V37 M33 45 V30 M42 45 V34 M51 45 V27',
  plug: 'M12 60 Q24 68 28 54 T40 44 M34 38 L46 26 L58 38 L50 48 Q42 52 36 46 Z M50 28 L58 19 M57 34 L65 26',
  ticket: 'M14 28 H66 V36 Q60 40 66 44 V52 H14 V44 Q20 40 14 36 Z M50 28 V32 M50 36 V40 M50 44 V48 M23 36 H42 M23 44 H37',
  phone: 'M28 14 H52 V66 H28 Z M33 24 H47 M33 32 H42 M33 40 H47 M33 48 H40 M38 60 H42',
  route: 'M18 60 V22 H31 V52 H45 V22 H58 V46 M52 52 L58 62 L64 52 M24 60 H24.100',
  dots: 'M27 14 H53 V66 H27 Z M34 24 h.1 M40 24 h.1 M46 24 h.1 M34 31 h.1 M46 31 h.1 M34 38 h.1 M40 38 h.1 M46 38 h.1 M34 45 h.1 M46 45 h.1 M35 57 H45',
  terminal: 'M14 20 H66 V60 H14 Z M23 32 L31 39 L23 46 M36 47 H49',
  sheet: 'M16 20 H64 V60 H16 Z M16 30 H64 M16 40 H64 M16 50 H64 M32 20 V60 M48 20 V60',
  folder: 'M14 24 H32 L37 30 H66 V58 H14 Z M31 44 L38 51 L50 38',
  book: 'M40 26 Q28 18 14 23 V57 Q28 53 40 61 Q52 53 66 57 V23 Q52 18 40 26 Z M40 26 V61 M21 32 Q28 31 33 34 M21 40 Q28 39 33 42 M47 34 Q52 31 59 32',
  lantern: 'M31 26 Q31 13 40 13 Q49 13 49 26 M26 26 H54 M30 26 L26 58 H54 L50 26 M23 58 H57 V65 H23 Z M40 35 Q47 43 40 50 Q33 43 40 35 Z',
  page: 'M24 14 H48 L58 24 V66 H24 Z M48 14 V24 H58 M31 34 H51 M31 42 H51 M31 50 H51 M41 34 V58',
  clipboard: 'M20 20 H60 V66 H20 Z M32 14 H48 V25 H32 Z M28 36 L32 40 L38 32 M28 52 L32 56 L38 48 M44 37 H53 M44 53 H53'
}

export const LineIcon = ({ name, ...rest }) => (
  <path
    d={icons[name] || icons.parcel}
    fill="none"
    stroke="#ffd68a"
    strokeWidth="2.500"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  />
)

// A project's cover: its drawing, glowing in front of a dim run of shelves.
export const Cover = ({ name, seed }) => {
  const [racks] = shelves(seed, [
    [-14, -8, 74, 200, 5],
    [70, 14, 60, 180, 6],
    [152, 6, 66, 190, 6],
    [236, -12, 80, 210, 5]
  ])
  const id = `cv-${seed}`
  return (
    <svg viewBox="0 0 300 190" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#ffc766" stopOpacity=".42" />
          <stop offset="1" stopColor="#ffb84a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="190" fill="#12273f" />
      <path d={racks} fill="#1d3d59" />
      <circle className="cover-glow" cx="150" cy="95" r="118" fill={`url(#${id})`} />
      <circle cx="150" cy="95" r="58" fill="#0b1626" />
      <LineIcon name={name} transform="translate(100 45) scale(1.25)" />
    </svg>
  )
}
