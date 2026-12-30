/**
 * Windy grassland: a painted hillside in the wind, for a page footer's background.
 *
 *   import { mountWindyGrassland } from './windy-grassland.js'
 *   const scene = mountWindyGrassland(footerElement)            // follows the page's theme
 *   const scene = mountWindyGrassland(el, { theme: 'dark' })    // or 'light', fixed
 *   scene.setTheme('light' | 'dark' | 'auto'); scene.destroy()
 *
 * Everything is drawn in code (WebGL2): no video, no pictures, no libraries.
 * `auto` is dark when <html> has class "dark" or data-theme="dark", light when
 * it says light, and otherwise as the device is set.
 *
 * It stops while off screen or in a hidden tab, holds still for people who ask
 * for less motion, and draws less on slow devices.
 *
 * Lengths are in "units": the scene is laid out as a 1916 x 1038 picture, y down.
 */

const PIC_W = 1916
const PIC_H = 1038
/** The scene goes on past the picture's sides, for very wide footers. */
const WORLD_X0 = -640
const WORLD_X1 = 2560
const GROUND_Y0 = 330
const GROUND_Y1 = 1170
/** A wide footer shows at least this much height, then more of the sides. */
const LEAST_VIEW_H = 640
/** What stays in view when the footer is narrower, or flatter, than the picture. */
const FOCUS_X = 0.62
const FOCUS_Y = 0.42
/** Soft paint needs no more pixels than this to each of the page's. */
const MAX_DPR = 1.5
const THEME_FADE_S = 0.9

/** The top of the hill, left to right. */
const RIDGE = [
  [-640, 250], [-400, 300], [-200, 345], [0, 388], [96, 398], [192, 420], [288, 470], [384, 508], [480, 534],
  [576, 556], [672, 578], [768, 596], [864, 617], [960, 648], [1056, 672], [1152, 692], [1248, 705], [1344, 716],
  [1410, 730], [1500, 766], [1600, 802], [1700, 834], [1800, 862], [1916, 898], [2100, 940], [2300, 968], [2560, 990],
]

/* ------------------------------------------------------------------ chance */

function random(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y)
  let fx = x - ix, fy = y - iy
  fx = fx * fx * (3 - 2 * fx)
  fy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1)
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy
}

const cloudy = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1 + 3) * 0.3 + noise(x * 4.3 + 1, y * 4.3 + 9) * 0.15

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const mix = (a, b, t) => a + (b - a) * t
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
const spot = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2))

function ridgeAt(x) {
  let i = 1
  while (i < RIDGE.length - 2 && RIDGE[i + 1][0] < x) i++
  if (x < RIDGE[1][0]) i = 0
  const p1 = RIDGE[i], p2 = RIDGE[i + 1], p0 = RIDGE[i - 1] || p1, p3 = RIDGE[i + 2] || p2
  const t = clamp((x - p1[0]) / (p2[0] - p1[0]))
  const m1 = ((p2[1] - p0[1]) / (p2[0] - p0[0])) * (p2[0] - p1[0])
  const m2 = ((p3[1] - p1[1]) / (p3[0] - p1[0])) * (p2[0] - p1[0])
  const t2 = t * t, t3 = t2 * t
  return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * p2[1] + (t3 - t2) * m2
}

/* ------------------------------------------------------------------ the hill */

const G = {
  green: hex('#6f8746'), olive: hex('#829050'), sun: hex('#879955'), cool: hex('#5a8543'),
  deep: hex('#6a783b'), russet: hex('#917e50'), far: hex('#7e9452'),
}

/** The hill's own paint, under the grass: broad soft patches. */
function groundAt(x, y) {
  const under = y - ridgeAt(x)
  let c = mix3(G.green, G.olive, smooth(0.34, 0.66, cloudy(x / 330 + 4, y / 210)))
  c = mix3(c, G.sun, 0.75 * spot(x, y, 1000, 700, 420, 110) + 0.35 * spot(x, y, 1500, 850, 300, 120))
  c = mix3(c, G.cool, clamp(smooth(0.52, 0.78, cloudy(x / 120 + 40, y / 200 + 9)) * 0.6 + 0.75 * spot(x, y, 100, 640, 55, 120) + 0.35 * spot(x, y, 640, 800, 120, 90)))
  c = mix3(c, G.russet, clamp(0.42 * spot(x, y, 830, 830, 95, 65) + 0.3 * spot(x, y, 560, 840, 60, 60) + 0.5 * smooth(0.62, 0.85, cloudy(x / 150 + 90, y / 150 + 70))))
  c = mix3(c, G.deep, 0.65 * smooth(760, 1080, y) * smooth(900, 100, x) + 0.4 * smooth(1500, 1950, x) * smooth(820, 1040, y))
  c = mix3(c, G.green, 0.6 * smooth(70, 0, under) * smooth(1000, 300, x))
  return mix3(c, G.far, 0.6 * smooth(60, 0, under) * smooth(900, 1150, x) * smooth(1500, 1300, x))
}

/** How thickly the bright strands stand, 0 to 1: tufts, with calm paint between. */
function tuftsAt(x, y) {
  const n = cloudy(x / 120 + 11, y / 85 + 5)
  const placed =
    0.34 * smooth(520, 80, x) * smooth(560, 760, y) + 0.3 * spot(x, y, 560, 900, 190, 120) + 0.36 * spot(x, y, 800, 690, 120, 48) +
    0.3 * spot(x, y, 1700, 930, 230, 80) + 0.2 * spot(x, y, 1420, 800, 110, 60) + 0.42 * smooth(400, 250, x) * smooth(640, 560, y) + 0.2 * spot(x, y, 420, 760, 160, 60) -
    0.3 * spot(x, y, 900, 850, 210, 110) - 0.22 * spot(x, y, 1240, 900, 220, 90) - 0.34 * spot(x, y, 380, 665, 210, 48) - 0.2 * spot(x, y, 520, 610, 160, 40)
  return clamp((n - 0.45) * 3.1 + placed + 0.1)
}

const TIPS = {
  sun: ['#9aa854', '#a7b45e', '#91a14f', '#adb463', '#96a657'].map(hex),
  cool: ['#80a865', '#749e5b', '#91b681', '#8aae6d', '#6e9954'].map(hex),
  straw: ['#b5b56b', '#c2bd77', '#adab63'].map(hex),
  russet: ['#94855a', '#9c8a5c'].map(hex),
  ridge: ['#5f7d3b', '#6b883f', '#7d9449', '#567a40', '#8a9c50'].map(hex),
}

const BLADE_FLOATS = 15
const FULL_BLADES = 38000

/** Every blade in view, far ones first: root x y, height, width, lean, curl, own number, kind (plus its alpha, 0 to 0.98), how far up it fades in, root colour, tip colour. */
function growGrass(view, share) {
  const rnd = random(20261230)
  const any = (list) => list[Math.floor(rnd() * list.length)]
  const found = []
  const total = Math.round(FULL_BLADES * share)
  for (let i = 0; i < total; i++) {
    const x = WORLD_X0 + rnd() * (WORLD_X1 - WORLD_X0)
    const top = ridgeAt(x)
    const pick = rnd(), a = rnd(), b = rnd(), c = rnd(), d = rnd(), own = rnd()
    const fringe = pick < 0.17
    const y = fringe ? top + 3 + a * 44 : top + 6 + Math.pow(a, 1.12) * (GROUND_Y1 - 10 - top)
    if (x < view.x0 - 170 || x > view.x1 + 170 || y - 190 > view.y1) continue
    const near = clamp((y - top) / 540)
    const size = mix(0.52, 1.3, Math.pow(near, 0.8)) * mix(1.12, 1, smooth(0, 700, x))
    const tufts = tuftsAt(x, y - 40 * size)
    const ground = groundAt(x, y)
    // Whole tufts share a colour, and lie the same way.
    const hue = cloudy(x / 95 + 60, y / 75 + 20) + (b - 0.5) * 0.2 + 0.1 * smooth(500, 0, x) * smooth(700, 900, y) - 0.1 * spot(x, y, 640, 850, 150, 110)
    const lean = 0.26 + 0.36 * smooth(120, 620, x) * smooth(560, 800, y) + 0.2 * smooth(200, 800, x) * smooth(800, 560, y) + (cloudy(x / 130 + 30, y / 100) - 0.5) * 0.9 + (c - 0.5) * 0.62
    let h, w, tip, alpha, kind = 0, foot = 0.4
    if (fringe) {
      // The crest: close together, and solid from the root, so the hill has no hard edge.
      h = (16 + 46 * b * b * (0.5 + 0.7 * noise(x / 26, 5)) + 12 * noise(x / 60, 3) + a * 20) * mix(1.2, 0.8, smooth(100, 1050, x)) * mix(1, 1.15, smooth(1400, 1900, x))
      w = 2.4 + 5 * d * d
      tip = mix3(d < 0.3 && b > 0.4 ? any(TIPS.sun) : any(TIPS.ridge), ground, 0.3 + 0.4 * rnd())
      alpha = 0.3 + 0.55 * rnd()
      foot = 0.12
    } else if (pick < 0.46) {
      // Broad, quiet strokes: the texture of the paint itself.
      h = (50 + 70 * b) * size
      w = (6 + 10 * d) * mix(0.7, 1.15, near)
      const light = (rnd() - 0.45) * 0.13
      tip = ground.map((v, k) => clamp(v + light * [1, 1, 0.6][k]))
      alpha = 0.16 + 0.26 * rnd()
    } else {
      if (rnd() > 0.015 + tufts * 0.86) continue
      const bright = rnd() < 0.14 + 0.44 * tufts
      h = (40 + 62 * b) * size * (0.7 + 0.45 * tufts)
      w = (bright ? 3 + 2.6 * d : 3.4 + 4.8 * d) * mix(0.8, 1.15, near)
      tip = hue > 0.72 ? any(TIPS.russet) : hue > 0.43 ? any(TIPS.sun) : any(TIPS.cool)
      tip = bright ? mix3(tip, any(TIPS.straw), 0.15 + 0.4 * rnd()) : mix3(tip, ground, 0.05 + 0.4 * rnd())
      alpha = bright ? 0.72 + 0.26 * rnd() : 0.34 + 0.42 * rnd()
      if (rnd() < 0.022 && near > 0.1) {
        // An ear of seeds.
        kind = 1
        h *= 1.05
        w = 3 + 1.8 * d
        tip = mix3(any(TIPS.straw), hex('#c4a566'), rnd() * 0.5)
        alpha = 0.8
      }
    }
    found.push([x, y, h, w, lean, 0.02 + 0.34 * rnd() * rnd(), own, kind + Math.min(alpha, 0.98), foot, ...mix3(ground, tip, 0.12), ...tip])
  }
  found.sort((p, q) => p[1] - q[1])
  const data = new Float32Array(found.length * BLADE_FLOATS)
  found.forEach((f, i) => data.set(f, i * BLADE_FLOATS))
  // The flowers stand between the far grass and the near grass.
  let split = found.findIndex((f) => f[1] > FLOWERS_Y)
  if (split < 0) split = found.length
  return { data, count: found.length, split }
}

/* ------------------------------------------------------------------ clouds */

/** x, y, half width, half height, light (0 to 1), softness of the edge (0.05 crisp to 1 mist). Back ones first. */
const PUFFS = [
  // The mist in the top corner.
  [30, 40, 118, 118, 0.1, 0.75], [66, 10, 80, 90, 0.2, 0.7],
  // The long soft bank, top right.
  [1900, 350, 330, 112, 0.35, 0.7], [1620, 420, 200, 36, 0.42, 0.7], [1690, 350, 170, 84, 0.42, 0.5], [1890, 290, 150, 108, 0.52, 0.42],
  [2010, 230, 190, 130, 0.5, 0.5], [1760, 300, 110, 74, 0.52, 0.5], [1840, 350, 200, 56, 0.55, 0.65], [2300, 330, 260, 120, 0.45, 0.6],
  // The wisp between the two clouds.
  [920, 412, 74, 30, 0.38, 0.8], [938, 404, 40, 17, 0.6, 0.8],
  // Low haze behind the hill.
  [1330, 700, 420, 90, 0.2, 0.9], [800, 640, 210, 60, 0.25, 0.9], [2000, 640, 480, 150, 0.35, 0.8], [250, 560, 260, 60, 0.1, 1],
  // Left cloud.
  [716, 414, 40, 44, 0.36, 0.09], [752, 424, 50, 48, 0.33, 0.1], [782, 420, 28, 34, 0.32, 0.09], [800, 480, 72, 66, 0.36, 0.16], [862, 474, 40, 42, 0.42, 0.09],
  [852, 520, 48, 52, 0.4, 0.16], [702, 478, 44, 48, 0.62, 0.12], [754, 474, 54, 42, 0.68, 0.22], [700, 530, 50, 46, 0.5, 0.2],
  [774, 536, 74, 44, 0.42, 0.35], [690, 574, 52, 44, 0.72, 0.14], [748, 562, 52, 46, 0.86, 0.12], [812, 582, 60, 44, 0.82, 0.16],
  [876, 600, 52, 42, 0.74, 0.18], [780, 620, 130, 52, 0.72, 0.3],
  // Right cloud: its shoulders, then its body, then the lit heaps in front.
  [1600, 560, 130, 92, 0.36, 0.24], [1562, 512, 56, 54, 0.46, 0.14], [1648, 524, 56, 54, 0.44, 0.18], [1510, 570, 80, 80, 0.4, 0.22],
  [1290, 398, 48, 50, 0.74, 0.08], [1344, 408, 40, 42, 0.68, 0.08], [1390, 418, 36, 42, 0.62, 0.08], [1244, 440, 52, 50, 0.7, 0.09],
  [1192, 486, 48, 48, 0.56, 0.1], [1320, 500, 112, 110, 0.6, 0.16], [1250, 540, 104, 96, 0.5, 0.2], [1412, 510, 62, 80, 0.44, 0.14],
  [1450, 548, 46, 52, 0.46, 0.12], [1340, 600, 150, 100, 0.42, 0.3], [1134, 532, 38, 34, 0.78, 0.09], [1156, 566, 62, 48, 0.56, 0.18],
  [1452, 590, 66, 44, 0.62, 0.3], [1096, 600, 52, 44, 0.68, 0.11], [1056, 630, 46, 40, 0.8, 0.12], [1130, 632, 78, 40, 0.74, 0.22],
  [1210, 660, 110, 46, 0.4, 0.4], [1330, 670, 60, 60, 0.62, 0.45],
  // Past the picture's sides.
  [-330, 200, 220, 74, 0.35, 0.65], [-250, 170, 120, 60, 0.5, 0.55], [2180, 600, 90, 84, 0.5, 0.14], [2260, 560, 80, 80, 0.62, 0.12], [2360, 610, 130, 90, 0.5, 0.2],
]

/** Billows round the upper rim of every crisp puff. */
function heapClouds() {
  const rnd = random(77)
  const out = []
  for (const [x, y, rx, ry, light, soft] of PUFFS) {
    out.push([x, y, rx, ry, light, soft, rnd(), 1])
    if (soft > 0.25) continue
    const n = Math.round(4 + rx / 20)
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (0.02 + 0.96 * ((i + rnd() * 0.8) / n))
      const r = (0.2 + 0.2 * rnd()) * Math.min(rx, ry)
      const out1 = 0.86 + 0.1 * rnd()
      out.push([x + Math.cos(a) * (rx * out1 - r * 0.8), y + Math.sin(a) * (ry * out1 - r * 0.8), r * 1.15, r, clamp(light + 0.08 * (rnd() - 0.4) - 0.1 * Math.cos(a)), soft + 0.16, rnd(), 0.6])
    }
  }
  return new Float32Array(out.flat())
}
const CLOUD_BOX = [WORLD_X0 - 60, -80, WORLD_X1 + 60, 800]

/* ------------------------------------------------------------------ bushes */

/** x, y, half width, half height, how lit, how yellow, leaf size, haze. Back ones first. */
const CLUMPS = [
  // The shade they all stand in.
  [1580, 770, 110, 70, 0.04, 0.2, 14, 0], [1760, 830, 150, 80, 0.04, 0.2, 15, 0], [1960, 900, 170, 90, 0.04, 0.2, 16, 0], [2300, 930, 280, 90, 0.05, 0.2, 17, 0], [2460, 830, 170, 130, 0.05, 0.2, 17, 0],
  // Far trees, on the skyline.
  [1186, 690, 66, 30, 0.52, 0.5, 9, 0.62], [1150, 694, 34, 22, 0.42, 0.4, 8, 0.62], [1372, 690, 50, 42, 0.6, 0.55, 9, 0.55], [1316, 700, 36, 20, 0.3, 0.3, 9, 0.4], [1300, 698, 22, 14, 0.18, 0.2, 9, 0.25],
  // The dark trees behind.
  [1900, 520, 130, 100, 0.12, 0.3, 17, 0], [1735, 560, 72, 78, 0.05, 0.2, 16, 0], [1690, 560, 40, 42, 0.2, 0.2, 15, 0], [1890, 470, 60, 46, 0.24, 0.4, 16, 0],
  [2060, 480, 150, 120, 0.25, 0.4, 17, 0], [2300, 640, 240, 210, 0.2, 0.4, 18, 0], [1880, 720, 130, 150, 0.02, 0.2, 17, 0], [2060, 780, 170, 160, 0.05, 0.3, 17, 0],
  // Left bush: dark below, lit on top.
  [1492, 716, 88, 62, 0.02, 0.2, 14, 0], [1452, 684, 40, 30, 0.42, 0.45, 13, 0], [1500, 672, 44, 34, 0.5, 0.45, 13, 0], [1530, 700, 34, 44, 0.3, 0.35, 13, 0], [1570, 700, 34, 54, 0.05, 0.2, 14, 0],
  // The big lit one.
  [1600, 660, 66, 56, 0.5, 0.5, 15, 0], [1640, 720, 62, 74, 0.36, 0.4, 15, 0], [1702, 648, 86, 56, 0.66, 0.6, 15, 0], [1660, 780, 60, 46, 0.3, 0.4, 14, 0],
  // High right.
  [1800, 560, 56, 70, 0.42, 0.45, 16, 0], [1836, 494, 72, 72, 0.7, 0.62, 16, 0], [1890, 590, 60, 80, 0.36, 0.45, 16, 0], [1990, 560, 80, 80, 0.55, 0.55, 17, 0], [2110, 620, 100, 90, 0.5, 0.5, 17, 0],
  [1842, 664, 62, 50, 0.6, 0.8, 15, 0], [1950, 690, 70, 60, 0.5, 0.6, 16, 0], [1900, 742, 40, 30, 0.34, 0.4, 14, 0],
  // In front.
  [1714, 744, 96, 74, 0.74, 0.85, 15, 0], [1824, 812, 50, 40, 0.5, 0.8, 14, 0], [1930, 850, 60, 40, 0.3, 0.5, 14, 0], [2050, 830, 100, 70, 0.55, 0.6, 16, 0], [2240, 860, 120, 90, 0.5, 0.6, 17, 0], [2430, 850, 150, 110, 0.55, 0.6, 17, 0],
]
const BUSH_BOX = [1080, 340, WORLD_X1 + 60, 1010]

function growBushes() {
  const rnd = random(4242)
  const out = []
  for (const [cx, cy, rx, ry, lit, warm, leaf, haze] of CLUMPS) {
    // The dark inside, then leaves from the shade up into the light.
    out.push([cx, cy, rx * 0.84, ry * 0.84, 0, 0.06 + lit * 0.3, warm * 0.6, haze, 2])
    const leaves = []
    const n = Math.round(((rx * ry) / (leaf * leaf)) * 15)
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2
      // Boughs push out here and there, so no bush is a ball.
      const r = Math.pow(rnd(), 0.42) * (0.8 + 0.42 * noise(cx + Math.cos(a) * 1.7 + 9, cy + Math.sin(a) * 1.7 + 9))
      const px = Math.cos(a) * r, py = Math.sin(a) * r
      const up = -py * 0.72 - px * 0.3
      const wx = cx + px * rx, wy = cy + py * ry
      const patch = 0.55 * noise(wx / 42 + 3, wy / 30 + 8) + 0.45 * noise(wx / 15 + 50, wy / 12 + 4) - 0.5
      const tone = clamp(lit * 0.74 + up * 0.3 * (0.35 + lit) + patch * (0.12 + 0.66 * lit) + (rnd() - 0.5) * 0.13 + (rnd() < 0.07 * lit ? 0.28 : 0))
      const size = leaf * (0.3 + 0.52 * rnd()) * (r > 0.88 ? 0.75 : 1)
      leaves.push([cx + px * rx, cy + py * ry, size * (0.9 + 0.5 * rnd()), size * (0.6 + 0.3 * rnd()), rnd() * 6.283, tone, clamp(warm + (rnd() - 0.5) * 0.5), haze, 1, up + rnd() * 0.9])
    }
    leaves.sort((p, q) => p[9] - q[9])
    for (const l of leaves) out.push(l.slice(0, 9))
  }
  return new Float32Array(out.flat())
}

/* ------------------------------------------------------------------ flowers, seeds, petals */

const FLOWERS_Y = 742
const YELLOW = [
  [104, 608], [118, 624], [150, 606], [160, 612], [145, 632], [165, 630], [242, 607], [228, 654], [234, 664], [222, 670], [284, 640], [268, 684],
  [290, 690], [350, 643], [346, 664], [402, 662], [414, 664], [192, 684], [106, 630], [372, 655], [236, 625],
]
const PINK = [[180, 700], [190, 706], [172, 710], [204, 712], [222, 728]]
const PALE = [[351, 500], [344, 506], [440, 521], [1222, 828], [1240, 820], [1206, 838], [1166, 836], [1668, 1018]]

/** x, y, size x, size y, turn, spin, sway (its stem's height), kind, colour, alpha. */
const SPRITE_FLOATS = 12

function pickFlowers() {
  const rnd = random(909)
  const out = []
  const cluster = (list, n, spread, size, colors) => {
    for (const [x, y] of list) {
      for (let i = 0; i < n; i++) {
        const c = colors[Math.floor(rnd() * colors.length)]
        const s = size * (0.6 + 0.7 * rnd())
        out.push([x + (rnd() - 0.5) * spread * 2.2, y + (rnd() - 0.5) * spread, s * 1.35, s * 0.72, (rnd() - 0.5) * 0.9, 0, 46, 0, ...c, 0.75 + 0.25 * rnd()])
      }
    }
  }
  cluster(YELLOW, 5, 8, 5, ['#d8c14f', '#e2cf62', '#c9b04c', '#dcc65a'].map(hex))
  cluster(PINK, 7, 11, 6, ['#cf8f6a', '#d98c74', '#c79a68', '#d07a6b'].map(hex))
  cluster(PALE, 5, 6, 4, ['#d5dcae', '#e6e8c8', '#c3cf98'].map(hex))
  return new Float32Array(out.flat())
}

const SEEDS = 15
const PETALS = 2

/* ------------------------------------------------------------------ shaders */

const COMMON = `#version 300 es
precision highp float;
uniform vec4 uView;   // left, top, width, height, in units
uniform vec2 uSize;   // the canvas, in its own pixels
uniform float uTime, uNight, uWind, uPan;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return noise(p)*.52 + noise(p*2.03+7.1)*.28 + noise(p*4.1+3.7)*.14 + noise(p*8.3+1.3)*.06; }
vec4 place(vec2 p){ vec2 q = (p - uView.xy) / uView.zw; return vec4(q.x*2.-1., 1.-q.y*2., 0, 1); }
`

/** The wind: slow gusts crossing the hill left to right, a sway within them. Gives how far grass leans from its rest, in radians. */
const WIND = `
float gust(vec2 p){
  float roll = .5 + .5*sin(p.x*.0031 + p.y*.0012 - uTime*.62 + 1.6*sin(uTime*.13 + p.y*.0016));
  float puff = .5 + .5*sin(p.x*.0083 - p.y*.0052 - uTime*1.12 + 1.1*sin(p.y*.006 + uTime*.21));
  return roll*.62 + puff*.38;
}
float lean(vec2 p, float own){
  float g = gust(p);
  float sway = sin(p.x*.0044 + p.y*.0026 - uTime*1.95 + own*1.5);
  float ripple = sin(p.x*.021 - p.y*.013 - uTime*3.1 + own*2.6);
  float flutter = sin(uTime*(5.2 + own*3.4) + own*47.);
  return uWind * ((g - .45)*.6 + sway*(.13 + .19*g) + ripple*(.03 + .07*g) + flutter*(.014 + .034*g));
}
`

/** By night: the same paint under moonlight. */
const LIGHT = `
vec3 moonlit(vec3 c){
  float l = dot(c, vec3(.3, .59, .11));
  float k = smoothstep(.26, .74, l);
  vec3 m = mix(vec3(.028, .078, .094), vec3(.25, .43, .43), k*k*.75 + k*.25);
  return mix(m, m * c / max(l, .08), .42);
}
`

/** What the edge of the picture does to a pixel, and a grain too fine to see that keeps soft colours from banding. */
const LENS = `
float corners(){ vec2 q = abs(gl_FragCoord.xy / uSize - .5); return 1. - .21*smoothstep(.16, .56, q.x) - .08*smoothstep(.3, .56, q.y); }
vec3 finish(vec3 c){ return c + (hash(gl_FragCoord.xy) - .5) / 200.; }
`

const SHADERS = {
  /* The sky, its clouds, and the bushes: one pass over everything. */
  back: [`${COMMON}
in vec2 aAt; out vec2 vP;
void main(){ vP = aAt; gl_Position = place(aAt); }`,
  `${COMMON}${LENS}
in vec2 vP; out vec4 o;
uniform sampler2D uClouds, uBushes; uniform vec4 uCloudBox, uBushBox;
vec4 look(sampler2D s, vec4 box, vec2 p){ vec2 q = (p - box.xy) / (box.zw - box.xy); vec4 t = texture(s, q); return vec4(t.rgb / max(t.a, .004), t.a); }
vec3 ramp(float t, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e){
  t = clamp(t, 0., 1.)*4.; return t < 1. ? mix(a,b,t) : t < 2. ? mix(b,c,t-1.) : t < 3. ? mix(c,d,t-2.) : mix(d,e,t-3.); }
void main(){
  vec2 p = vP; float h = clamp(p.y / 700., 0., 1.);
  // Sky: broad level brush strokes over a gradient.
  float stroke = (fbm(vec2(p.x*.0032 + p.y*.0011, p.y*.034)) - .5)*.05 + (fbm(p*vec2(.0021,.006)) - .5)*.08;
  float s = clamp(h + stroke, 0., 1.);
  vec3 day = ramp(s, vec3(.225,.540,.585), vec3(.275,.585,.625), vec3(.365,.628,.655), vec3(.445,.650,.655), vec3(.520,.690,.670));
  vec3 night = ramp(s, vec3(.030,.082,.135), vec3(.042,.112,.172), vec3(.062,.155,.215), vec3(.092,.208,.258), vec3(.125,.255,.290));
  // Stars, few and faint, only where the sky is dark.
  vec2 cell = floor(p/34.); float pick = hash(cell + 3.);
  vec2 at = (cell + .2 + .6*vec2(hash(cell+9.), hash(cell+21.)))*34.;
  float star = step(.8, pick) * smoothstep(1.7, .2, length(p - at) / (.45 + .75*hash(cell+5.)));
  star *= .45 + .55*hash(cell+13.); star *= .72 + .28*sin(uTime*(.7 + pick) + pick*90.);
  night += vec3(.72,.84,.88) * star * .75 * smoothstep(.85, .1, h);
  vec3 c = mix(day, night, uNight) * mix(corners(), 1., .25);

  // Clouds drift a little slower than the hill, and very slowly change.
  vec2 cp = p + vec2(-uPan*.55, 0.);
  cp += (vec2(noise(cp*.012 + uTime*.018), noise(cp*.012 + 40. - uTime*.015)) - .5)*7.;
  vec4 cl = look(uClouds, uCloudBox, cp);
  vec3 cday = ramp(cl.r, vec3(.385,.598,.560), vec3(.560,.705,.640), vec3(.655,.745,.678), vec3(.735,.798,.738), vec3(.800,.842,.792));
  vec3 cnight = ramp(cl.r, vec3(.085,.185,.225), vec3(.125,.240,.285), vec3(.175,.300,.345), vec3(.250,.385,.425), vec3(.350,.490,.520));
  cday = mix(cday, vec3(.60,.735,.690), smoothstep(560., 720., p.y)*.55);
  cnight = mix(cnight, vec3(.135,.262,.300), smoothstep(540., 720., p.y)*.6);
  c = mix(c, mix(cday, cnight, uNight), cl.a);

  // Bushes: painted once, stirred by the wind here.
  vec2 bp = p - vec2(uPan*.12, 0.);
  float g = sin(bp.x*.011 - uTime*1.5 + bp.y*.006);
  bp += uWind * vec2(1.5*g + 1.1*sin(bp.x*.05 + bp.y*.07 - uTime*2.6), .8*sin(bp.x*.06 - bp.y*.04 - uTime*2.1)) * smoothstep(880., 640., bp.y);
  vec4 b = look(uBushes, uBushBox, bp);
  if (b.a > 0.) {
    vec3 cool = ramp(b.r, vec3(.105,.185,.158), vec3(.180,.290,.195), vec3(.300,.420,.225), vec3(.420,.535,.270), vec3(.560,.645,.355));
    vec3 warm = ramp(b.r, vec3(.120,.190,.150), vec3(.225,.300,.180), vec3(.375,.440,.235), vec3(.505,.555,.305), vec3(.700,.715,.430));
    vec3 bday = mix(cool, warm, b.g);
    vec3 bnight = ramp(b.r, vec3(.018,.046,.056), vec3(.036,.084,.090), vec3(.066,.140,.136), vec3(.110,.212,.198), vec3(.215,.345,.315));
    bday = mix(bday, vec3(.545,.665,.500), b.b); bnight = mix(bnight, vec3(.105,.205,.225), b.b);
    c = mix(c, mix(bday, bnight, uNight), b.a);
  }
  o = vec4(finish(c), 1);
}`],

  /* One soft heap of cloud, into the clouds' texture: how lit it is, and how thick. */
  puff: [`${COMMON}
in vec2 aAt; in vec4 aBox; in vec4 aLook; uniform vec4 uBox; out vec2 vQ, vP; out vec4 vLook; out vec2 vR;
void main(){ vQ = aAt*1.5; vP = aBox.xy + vQ*aBox.zw; vLook = aLook; vR = aBox.zw;
  gl_Position = vec4((vP - uBox.xy)/(uBox.zw - uBox.xy)*2. - 1., 0, 1); }`,
  `${COMMON}
in vec2 vQ, vP, vR; in vec4 vLook; out vec4 o;
void main(){
  float soft = vLook.y, crisp = 1. - smoothstep(.1, .6, soft);
  float f = mix(.0075, .022, crisp);
  vec2 wob = vec2(fbm(vP*f + vLook.z*17.), fbm(vP*f + 31. + vLook.z*9.)) - .5;
  vec2 q = vQ + wob*mix(.8, .36, crisp) + (vec2(noise(vP*.09), noise(vP*.09 + 50.)) - .5)*.13*crisp;
  q += (vec2(fbm(vP*.055 + 11.), fbm(vP*.055 + 77.)) - .5)*.3*crisp;
  float r = length(q);
  float a = 1. - smoothstep(1. - soft, 1. + soft*.45, r);
  a *= mix(1. - smoothstep(.0, 1.15, q.y)*.85, 1., smoothstep(.45, .8, soft)*.6);
  float paint = (fbm(vP*vec2(.034, .011) + vLook.z*5.) - .5)*.34 + (noise(vP*vec2(.016,.02) + 8.) - .5)*.16;
  float t = vLook.x - q.y*.2 - q.x*.1 + paint*mix(.55, 1., crisp);
  a *= vLook.w * mix(.88, 1., crisp);
  o = vec4(clamp(t, 0., 1.)*a, 0, 0, a);
}`],

  /* One leaf (or the dark inside of a bush), into the bushes' texture: light, yellowness, haze. */
  leaf: [`${COMMON}
in vec2 aAt; in vec4 aBox; in vec4 aLook; in float aKind; uniform vec4 uBox; out vec2 vQ, vP; out vec4 vLook; out float vKind;
void main(){ vQ = aAt*1.35; float s = sin(aLook.x), c = cos(aLook.x); vec2 q = vQ*aBox.zw; vP = aBox.xy + vec2(q.x*c - q.y*s, q.x*s + q.y*c); vLook = aLook; vKind = aKind;
  gl_Position = vec4((vP - uBox.xy)/(uBox.zw - uBox.xy)*2. - 1., 0, 1); }`,
  `${COMMON}
in vec2 vQ, vP; in vec4 vLook; in float vKind; out vec4 o;
void main(){
  float lobes = vKind > 1.5 ? (noise(vP*.05) - .5)*.35 : (noise(vP*.16 + vLook.x*9.) - .5)*.62;
  float r = length(vQ) + lobes, w = fwidth(r);
  float a = 1. - smoothstep(1. - w*1.2, 1. + w*.6, r);
  float t = vLook.y + (noise(vP*.05 + 4.) - .5)*.06 - vQ.y*.03;
  o = vec4(vec3(clamp(t,0.,1.), vLook.z, vLook.w)*a, a);
}`],

  /* The hill's brushwork, painted once: its patches of colour, dragged the way the grass lies. */
  brush: [`${COMMON}
in vec2 aAt; uniform vec4 uBox; out vec2 vP;
void main(){ vP = mix(uBox.xy, uBox.zw, aAt*.5 + .5); gl_Position = vec4(aAt, 0, 1); }`,
  `${COMMON}
in vec2 vP; out vec4 o; uniform sampler2D uPaint; uniform vec4 uBox;
void main(){
  vec2 q = vP + vec2(vP.y*.42, 0.);
  vec2 drag = vec2(fbm(q*vec2(.035,.007)) - .5, fbm(q*vec2(.03,.006) + 20.) - .5);
  vec3 c = texture(uPaint, (vP + drag*vec2(46., 80.) - uBox.xy)/(uBox.zw - uBox.xy)).rgb;
  c *= 1. + (fbm(q*vec2(.06,.009)) - .5)*.12;
  o = vec4(c, noise(q*vec2(.11, .02)));
}`],

  /* The hill under the grass; it dissolves into the grass along its crest. */
  ground: [`${COMMON}${WIND}
in vec2 aAt; in float aUnder; out vec2 vP; out float vUnder, vGust;
void main(){ vP = aAt; vUnder = aUnder; vGust = 1. + (gust(aAt) - .5)*.05*uWind; gl_Position = place(aAt); }`,
  `${COMMON}${LIGHT}${LENS}
in vec2 vP; in float vUnder, vGust; out vec4 o; uniform sampler2D uPaint; uniform vec4 uBox;
void main(){
  vec4 t = texture(uPaint, (vP - uBox.xy)/(uBox.zw - uBox.xy));
  vec3 c = t.rgb * vGust;
  c = mix(c, moonlit(c), uNight) * mix(corners(), 1., .6);
  float a = smoothstep(2., 24., vUnder + (t.a - .5)*22.);
  o = vec4(finish(c)*a, a);
}`],

  /* A blade of grass: a tapering stroke, bent along an arc so it never stretches. */
  blade: [`${COMMON}${WIND}${LIGHT}
in vec2 aAt; in vec4 aRoot, aHow; in float aIn; in vec3 aFoot, aTip;
out vec4 vC; out vec2 vS; flat out vec2 vEar;
void main(){
  float t = aAt.y, own = aHow.z, ear = floor(aHow.w), g = gust(aRoot.xy);
  float a0 = aHow.x*.55 + lean(aRoot.xy, own)*.45, k = aHow.x*.45 + aHow.y + lean(aRoot.xy + vec2(0., 30.), own)*1.15;
  k = abs(k) < .01 ? .01 : k;
  float a = a0 + k*t;
  vec2 bend = vec2(cos(a0) - cos(a), -(sin(a) - sin(a0)))/k * aRoot.z;
  vec2 side = vec2(cos(a), sin(a));
  float wide = ear > .5 ? .42*(1. - t*.4) + 1.35*smoothstep(.76,.84,t)*(1. - smoothstep(.9,1.,t)) : (1. - pow(t, 4.))*(.5 + .5*smoothstep(0.,.35,t));
  gl_Position = place(aRoot.xy + bend + side*aAt.x*aRoot.w*.5*(wide + .06));
  // A passing gust turns up the pale side of the grass.
  vec3 c = mix(aFoot, aTip, smoothstep(.05, .8, t)) * (1. + (g - .5)*.13*t*uWind);
  float moon = 1. + .22*t*uNight;
  vC = vec4(mix(c, moonlit(c*moon), uNight), fract(aHow.w) * smoothstep(0., aIn, t));
  vS = vec2(aAt.x, t); vEar = vec2(ear, own);
}`,
  `${COMMON}${LENS}
in vec4 vC; in vec2 vS; flat in vec2 vEar; out vec4 o;
void main(){
  // A dry brush: bristle marks along the stroke, breaking up towards its end.
  float dry = noise(vec2(vS.x*2.6 + vEar.y*61., vS.y*5. + vEar.y*37.));
  float a = vC.a * (1. - smoothstep(.5, 1., abs(vS.x))*.7) * (1. - smoothstep(.35, 1., vS.y)*smoothstep(.75, .2, dry)*.6);
  if (vEar.x > .5 && vS.y > .74) a *= .72 + .28*sin(vS.y*150. + vS.x*3.);
  vec3 c = vC.rgb * mix(corners(), 1., .6);
  o = vec4(c*a, a);
}`],

  /* Flowers, drifting seeds and petals. */
  sprite: [`${COMMON}${WIND}
in vec2 aAt; in vec4 aBox, aHow; in vec4 aColor; out vec2 vQ; out vec4 vC; flat out vec2 vKind;
void main(){
  float kind = aHow.w; vQ = aAt*(kind > .5 && kind < 1.5 ? mix(1.2, 5., uNight) : 1.2);
  vec2 q = vQ*aBox.zw; float flip = cos(aHow.y);
  if (kind > 1.5) q.y *= mix(.16, 1., abs(flip))*sign(flip + .001);
  float s = sin(aHow.x), c = cos(aHow.x);
  q = vec2(q.x*c - q.y*s, q.x*s + q.y*c);
  float l = aHow.z > 0. ? lean(aBox.xy + vec2(0., aHow.z), .5) : 0.;
  gl_Position = place(aBox.xy + q + vec2(l, l*.25)*aHow.z);
  vC = aColor; vKind = vec2(kind, flip);
}`,
  `${COMMON}${LIGHT}
in vec2 vQ; in vec4 vC; flat in vec2 vKind; out vec4 o;
void main(){
  vec3 c = vC.rgb; float a, r = length(vQ);
  if (vKind.x < .5) {
    a = 1. - smoothstep(.62, 1., r + (noise(vQ*2.2 + vC.rg*40.) - .5)*.7);
    c = mix(c, c*vec3(.50, .58, .60), uNight);
  } else if (vKind.x < 1.5) {
    // A seed on the wind; at night, a small light.
    float dot_ = 1. - smoothstep(.55, 1., r);
    float glow = exp(-r*r*.42)*.34*uNight*smoothstep(5., 3., r);
    c = mix(c, vec3(.93, .93, .62), uNight);
    a = max(dot_*mix(.92, 1., uNight), glow);
  } else {
    float w = .78*sqrt(max(0., 1. - vQ.x*vQ.x))*(.62 + .38*smoothstep(-1., .5, vQ.x));
    a = 1. - smoothstep(w - .1, w + .02, abs(vQ.y));
    a *= step(abs(vQ.x), 1.);
    float shade = vKind.y > 0. ? smoothstep(-.7, .8, vQ.y + vQ.x*.35) : .12 + .3*smoothstep(-.6, .8, vQ.y);
    c = mix(vec3(.745, .375, .370), vec3(.945, .665, .580), shade);
    c = mix(c, c*vec3(.50, .47, .62), uNight);
  }
  a *= vC.a; o = vec4(c*a, a);
}`],
}

/* ------------------------------------------------------------------ the scene */

function buildScene(gl) {
  const made = {}
  const program = (name) => {
    const p = gl.createProgram()
    const [vert, frag] = SHADERS[name]
    for (const [type, text] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
      const s = gl.createShader(type)
      gl.shaderSource(s, text)
      gl.compileShader(s)
      gl.attachShader(p, s)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const logs = gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n')
      throw new Error(`windy-grassland, ${name}: ${gl.getProgramInfoLog(p)}\n${logs}`)
    }
    const at = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const u = gl.getActiveUniform(p, i).name
      at[u] = gl.getUniformLocation(p, u)
    }
    return (made[name] = { p, at })
  }
  Object.keys(SHADERS).forEach(program)

  const buffer = (data, use = gl.STATIC_DRAW) => {
    const b = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, data, use)
    return b
  }
  /** parts: [buffer, floats in each, once per instance?, first instance, [name, size]...] */
  const layout = (name, parts) => {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    for (const [b, stride, each, first, ...fields] of parts) {
      gl.bindBuffer(gl.ARRAY_BUFFER, b)
      let offset = first * stride
      for (const [field, size] of fields) {
        const i = gl.getAttribLocation(made[name].p, field)
        if (i >= 0) {
          gl.enableVertexAttribArray(i)
          gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride * 4, offset * 4)
          gl.vertexAttribDivisor(i, each ? 1 : 0)
        }
        offset += size
      }
    }
    gl.bindVertexArray(null)
    return vao
  }

  const quad = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]))

  /* Paint clouds and bushes once, into textures. */
  const paint = (name, data, floats, fields, box, width, source = null) => {
    const w = Math.min(width, gl.getParameter(gl.MAX_TEXTURE_SIZE)), h = Math.round((w * (box[3] - box[1])) / (box[2] - box[0]))
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(w, h))), gl.RGBA8, w, h)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    const frame = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
    gl.viewport(0, 0, w, h)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.useProgram(made[name].p)
    gl.uniform4fv(made[name].at.uBox, box)
    if (source) {
      gl.disable(gl.BLEND)
      gl.bindTexture(gl.TEXTURE_2D, source)
      gl.uniform1i(made[name].at.uPaint, 0)
    } else {
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    }
    const b = buffer(data), vao = layout(name, [[quad, 2, false, 0, ['aAt', 2]], [b, floats, true, 0, ...fields]])
    gl.bindVertexArray(vao)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, data.length / floats)
    gl.bindVertexArray(null)
    gl.deleteVertexArray(vao)
    gl.deleteBuffer(b)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.deleteFramebuffer(frame)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.generateMipmap(gl.TEXTURE_2D)
    return texture
  }
  const clouds = paint('puff', heapClouds(), 8, [['aBox', 4], ['aLook', 4]], CLOUD_BOX, 2560)
  const bushes = paint('leaf', growBushes(), 9, [['aBox', 4], ['aLook', 4], ['aKind', 1]], BUSH_BOX, 2560)

  /* The hill's paint, and the hill. */
  const step = 10, pw = Math.round((WORLD_X1 - WORLD_X0) / step), ph = Math.round((GROUND_Y1 - GROUND_Y0) / step)
  const pixels = new Uint8Array(pw * ph * 4)
  for (let j = 0; j < ph; j++) {
    for (let i = 0; i < pw; i++) {
      const c = groundAt(WORLD_X0 + (i + 0.5) * step, GROUND_Y0 + (j + 0.5) * step)
      pixels.set([c[0] * 255, c[1] * 255, c[2] * 255, 255], (j * pw + i) * 4)
    }
  }
  const patches = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, patches)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, pw, ph, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const HILL_BOX = [WORLD_X0, GROUND_Y0, WORLD_X1, GROUND_Y1]
  const hillPaint = paint('brush', new Float32Array(1), 1, [], HILL_BOX, 2048, patches)
  gl.deleteTexture(patches)
  const hill = []
  for (let x = WORLD_X0 - 40; x <= WORLD_X1 + 40; x += 16) hill.push(x, ridgeAt(x) - 6, 0, x, GROUND_Y1 + 40, GROUND_Y1 + 46 - ridgeAt(x))
  // Nothing of the sky is drawn where the hill hides it.
  const sky = []
  for (let i = 0; i < hill.length; i += 6) sky.push(hill[i], -60, hill[i], hill[i + 1] + 46)
  const backVao = layout('back', [[buffer(new Float32Array(sky)), 2, false, 0, ['aAt', 2]]])
  const hillVao = layout('ground', [[buffer(new Float32Array(hill)), 3, false, 0, ['aAt', 2], ['aUnder', 1]]])

  /* Grass: a strip with these heights, once per blade. */
  const JOINTS = 6
  const strip = []
  for (let i = 0; i <= JOINTS; i++) strip.push(-1, i / JOINTS, 1, i / JOINTS)
  const stripBuffer = buffer(new Float32Array(strip))
  let grass = null
  const setGrass = (view, share) => {
    if (grass) {
      gl.deleteBuffer(grass.b)
      grass.vaos.forEach((v) => gl.deleteVertexArray(v))
    }
    const { data, count, split } = growGrass(view, share)
    const b = buffer(data)
    const from = (first) => layout('blade', [[stripBuffer, 2, false, 0, ['aAt', 2]], [b, BLADE_FLOATS, true, first, ['aRoot', 4], ['aHow', 4], ['aIn', 1], ['aFoot', 3], ['aTip', 3]]])
    grass = { b, vaos: [from(0), from(split)], counts: [split, count - split] }
  }

  const spriteFields = [['aBox', 4], ['aHow', 4], ['aColor', 4]]
  const flowerData = pickFlowers()
  const flowers = layout('sprite', [[quad, 2, false, 0, ['aAt', 2]], [buffer(flowerData), SPRITE_FLOATS, true, 0, ...spriteFields]])
  const air = new Float32Array((SEEDS + PETALS) * SPRITE_FLOATS)
  const airBuffer = buffer(air, gl.DYNAMIC_DRAW)
  const airVao = layout('sprite', [[quad, 2, false, 0, ['aAt', 2]], [airBuffer, SPRITE_FLOATS, true, 0, ...spriteFields]])

  const use = (name, s) => {
    const { p, at } = made[name]
    gl.useProgram(p)
    gl.uniform4f(at.uView, s.view.x0 + s.pan, s.view.y0, s.view.x1 - s.view.x0, s.view.y1 - s.view.y0)
    gl.uniform2f(at.uSize, s.width, s.height)
    gl.uniform1f(at.uTime, s.time)
    gl.uniform1f(at.uNight, s.night)
    gl.uniform1f(at.uWind, s.wind)
    gl.uniform1f(at.uPan, s.pan)
    return at
  }

  const draw = (s) => {
    gl.viewport(0, 0, s.width, s.height)
    gl.disable(gl.BLEND)
    let at = use('back', s)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, bushes)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, clouds)
    gl.uniform1i(at.uClouds, 0)
    gl.uniform1i(at.uBushes, 1)
    gl.uniform4fv(at.uCloudBox, CLOUD_BOX)
    gl.uniform4fv(at.uBushBox, BUSH_BOX)
    gl.bindVertexArray(backVao)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, sky.length / 2)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    at = use('ground', s)
    gl.bindTexture(gl.TEXTURE_2D, hillPaint)
    gl.uniform1i(at.uPaint, 0)
    gl.uniform4fv(at.uBox, HILL_BOX)
    gl.bindVertexArray(hillVao)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, hill.length / 3)

    const blades = (i) => {
      use('blade', s)
      gl.bindVertexArray(grass.vaos[i])
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (JOINTS + 1) * 2, grass.counts[i])
    }
    blades(0)
    use('sprite', s)
    gl.bindVertexArray(flowers)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, flowerData.length / SPRITE_FLOATS)
    blades(1)

    floatAir(air, s)
    gl.bindBuffer(gl.ARRAY_BUFFER, airBuffer)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, air)
    use('sprite', s)
    gl.bindVertexArray(airVao)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, SEEDS + PETALS)
    gl.bindVertexArray(null)
  }

  return { draw, setGrass }
}

/** Where the seeds and petals are at this moment (worked out from the time alone, so it never jumps). */
function floatAir(air, { view, time, pan, wind }) {
  const w = view.x1 - view.x0, left = view.x0 + pan
  for (let i = 0; i < SEEDS; i++) {
    const a = hash(i, 11), b = hash(i, 12), c = hash(i, 13), near = c * c
    const speed = (9 + 26 * a + 30 * near) * (0.35 + 0.65 * wind), span = w + 160
    const x = left - 80 + (((a * 7919 + b * span + time * speed) % span) + span) % span
    const top = ridgeAt(x)
    const y = top - 70 + b * (view.y1 - top + 60) + 16 * Math.sin(time * (0.5 + 0.5 * a) + c * 20) + 7 * Math.sin(time * 1.4 + a * 30)
    const size = 2.6 + 1.6 * a + 5.5 * near * near
    air.set([x, y, size * 1.15, size * 0.72, 0.15, 0, 0, 1, 0.91, 0.93, 0.8, 0.9], i * SPRITE_FLOATS)
  }
  const TRIP = 17
  for (let i = 0; i < PETALS; i++) {
    const clock = time / TRIP + i / PETALS + 0.02, trip = Math.floor(clock), t = clock - trip
    const a = hash(trip, 31 + i), b = hash(trip, 41 + i), c = hash(trip, 51 + i)
    // Up off the hill, over the crest, a turn or two in the open, and away.
    const go = t * 1.16 - 0.08 + 0.035 * Math.sin(t * 15 + a * 6)
    const x = left + go * w
    const lift = 60 + 230 * smooth(0.08, 0.42, t) * (0.45 + 0.75 * b) - 150 * smooth(0.5, 0.95, t)
    const y = Math.max(ridgeAt(x) + 150 * smooth(0.34, 0, t) - lift + 26 * Math.sin(t * 19 + b * 6) + 12 * Math.sin(t * 41 + c * 6), view.y0 + 24)
    const size = (10 + 7 * c) * (0.75 + 0.4 * smooth(0, 0.4, t))
    air.set([x, y, size, size * 0.86, 0.5 * Math.sin(t * 23 + a * 6) + 0.6 * b, t * (44 + 16 * c) + a * 6, 0, 2, 1, 1, 1, 1], (SEEDS + i) * SPRITE_FLOATS)
  }
}

/* ------------------------------------------------------------------ on the page */

export function mountWindyGrassland(host, { theme = 'auto', wind = 1 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', pointerEvents: 'none' })
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative'
  host.prepend(canvas)

  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const systemDark = matchMedia('(prefers-color-scheme: dark)')
  const root = document.documentElement
  const isDark = () => {
    if (theme !== 'auto') return theme === 'dark'
    const said = root.dataset.theme
    if (root.classList.contains('dark') || said === 'dark') return true
    if (root.classList.contains('light') || said === 'light') return false
    return systemDark.matches
  }

  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: false, stencil: false, powerPreference: 'low-power' })
  const plain = () => {
    canvas.style.background = isDark()
      ? 'linear-gradient(#0a1c2b, #1d3f4b 58%, #16302d 58%, #0e2220)'
      : 'linear-gradient(#3d8f99, #7aa7a6 58%, #7d8f4c 58%, #6c7d3f)'
  }

  let scene = null
  let view = null, grown = ''
  let share = 1, dpr = 1
  let night = isDark() ? 1 : 0
  let time = 6, last = 0, frame = 0, seen = true, gone = false
  let slow = 0, counted = 0

  const start = () => {
    try {
      scene = gl && !gl.isContextLost() ? buildScene(gl) : null
    } catch (error) {
      console.warn(error)
      scene = null
    }
    grown = ''
    if (!scene) plain()
  }

  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return false
    dpr = Math.min(devicePixelRatio || 1, MAX_DPR) * (share < 0.6 ? 0.7 : 1)
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr)
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw
      canvas.height = ph
    }
    let vw = PIC_W, vh = (PIC_W * h) / w
    if (vh > PIC_H) [vw, vh] = [(PIC_H * w) / h, PIC_H]
    else if (vh < LEAST_VIEW_H) {
      vw = Math.min((LEAST_VIEW_H * w) / h, WORLD_X1 - WORLD_X0 - 120)
      vh = (vw * h) / w
    }
    const x0 = clamp((PIC_W - vw) * (vw > PIC_W ? 0.5 : FOCUS_X), WORLD_X0 + 60, WORLD_X1 - 60 - vw), y0 = (PIC_H - vh) * FOCUS_Y
    view = { x0, y0, x1: x0 + vw, y1: y0 + vh }
    const key = [x0, y0, vw, vh, share].map((v) => v.toFixed(2)).join()
    if (scene && key !== grown) {
      scene.setGrass(view, share)
      grown = key
    }
    return true
  }

  const paintNow = () => {
    if (!scene || !view) return
    // The picture itself slides slowly to and fro, as in a long camera move.
    const pan = 26 * Math.sin(time * 0.105)
    scene.draw({ view, time, night, wind, pan, width: canvas.width, height: canvas.height })
  }

  const tick = (now) => {
    frame = 0
    if (gone) return
    const passed = last ? (now - last) / 1000 : 0
    last = now
    const goal = isDark() ? 1 : 0
    night = goal > night ? Math.min(goal, night + passed / THEME_FADE_S) : Math.max(goal, night - passed / THEME_FADE_S)
    if (!still.matches) time += Math.min(passed, 0.05)
    paintNow()
    // Too slow for a while: fewer blades, then fewer pixels.
    if (passed > 0 && passed < 0.2) {
      slow += passed
      if (++counted === 90) {
        if (slow / counted > 0.024 && share > 0.45) {
          share = share > 0.8 ? 0.7 : 0.45
          fit()
        }
        slow = counted = 0
      }
    }
    if (!still.matches || night !== goal) wake()
  }
  const wake = () => {
    if (!frame && !gone && scene && seen && !document.hidden) frame = requestAnimationFrame(tick)
  }
  const rest = () => {
    cancelAnimationFrame(frame)
    frame = last = slow = counted = 0
  }
  const themeChanged = () => (scene ? wake() : plain())

  const sizes = new ResizeObserver(() => {
    if (fit()) paintNow()
  })
  const sight = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    if (seen) wake()
    else rest()
  }, { rootMargin: '80px' })
  const page = new MutationObserver(themeChanged)
  const shown = () => (document.hidden ? rest() : wake())
  const lost = (event) => {
    event.preventDefault()
    rest()
    scene = null
    plain()
  }
  const back = () => {
    canvas.style.background = ''
    start()
    if (fit()) wake()
  }

  start()
  sizes.observe(host)
  sight.observe(host)
  page.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] })
  systemDark.addEventListener('change', themeChanged)
  still.addEventListener('change', wake)
  document.addEventListener('visibilitychange', shown)
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', back)

  return {
    setTheme(next) {
      theme = next
      themeChanged()
    },
    /** Draws one moment, in seconds: for stills and tests. */
    showAt(seconds) {
      time = seconds
      night = isDark() ? 1 : 0
      if (fit()) paintNow()
    },
    destroy() {
      gone = true
      rest()
      sizes.disconnect()
      sight.disconnect()
      page.disconnect()
      systemDark.removeEventListener('change', themeChanged)
      still.removeEventListener('change', wake)
      document.removeEventListener('visibilitychange', shown)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', back)
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    },
  }
}
