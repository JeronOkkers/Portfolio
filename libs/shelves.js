// Draws racks full of boxes and books as SVG path data. Seeded, so the server
// and the browser draw exactly the same shelves.
const r1 = n => Math.round(n * 10) / 10

// racks: [x, y, width, height, rows, litSide?] where litSide is -1 or 1 for
// racks that catch the lantern light on their left or right edges.
// Returns [racks, litEdges].
export const shelves = (seed, racks) => {
  let s = (seed % 2147483646) + 1
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
  let body = ''
  let lit = ''
  for (const [x, y, w, h, rows, side = 0] of racks) {
    const post = r1(w * 0.06)
    const step = h / rows
    body += `M${x} ${y}h${post}v${h}h${-post}zM${r1(x + w * 0.94)} ${y}h${post}v${h}h${-post}z`
    for (let r = 1; r <= rows; r++) {
      const sy = r1(y + r * step)
      body += `M${x} ${sy}h${w}v${r1(w * 0.035)}h${-w}z`
      let bx = x + w * 0.1
      while (bx < x + w * 0.84) {
        const bw = r1(w * (0.05 + rand() * 0.15))
        const bh = r1(step * (0.3 + rand() * 0.5))
        if (rand() > 0.16) {
          body += `M${r1(bx)} ${r1(sy - bh)}h${bw}v${bh}h${-bw}z`
          if (side) lit += `M${r1(side > 0 ? bx : bx + bw - 3)} ${r1(sy - bh)}h3v${bh}h-3z`
        }
        bx += bw + w * 0.015
      }
    }
  }
  return [body, lit]
}
