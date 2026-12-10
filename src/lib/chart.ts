// Builds the hero's aeronautical chart as SVG markup at build time.
// Everything is drawn in a 1200 x 720 coordinate space.

type Pt = [number, number];
type Waypoint = { code: string; name: string; detail: string };

export const W = 1200;
export const H = 720;

// Seeded random so the terrain is identical on every build.
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const f = (n: number) => n.toFixed(1);

// Smooth closed curve through points (Catmull-Rom as cubic Béziers).
function closed(pts: Pt[]) {
  const n = pts.length;
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + "Z";
}

function terrain() {
  const r = rng(20240701);
  const peaks = [
    { x: 250, y: 170, rad: 300 },
    { x: 700, y: 640, rad: 250 },
    { x: 610, y: 110, rad: 170 },
    { x: 1090, y: 650, rad: 190 },
    { x: 120, y: 640, rad: 170 },
  ];
  const fills = ["var(--land)", "var(--land)", "var(--land-2)", "var(--land-2)", "var(--land-3)", "var(--land-3)"];
  let out = "";
  for (const p of peaks) {
    const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
    const amp = [0.1 + r() * 0.08, 0.05 + r() * 0.05, 0.03 + r() * 0.03];
    for (let k = 0; k < 6; k++) {
      const rk = p.rad * (1 - k * 0.155);
      const wob = 1 + k * 0.12;
      const pts: Pt[] = [];
      for (let i = 0; i < 48; i++) {
        const t = (i / 48) * Math.PI * 2;
        const m = 1 + wob * (amp[0] * Math.sin(2 * t + ph[0]) + amp[1] * Math.sin(3 * t + ph[1] + k * 0.25) + amp[2] * Math.sin(5 * t + ph[2]));
        pts.push([p.x + Math.cos(t) * rk * m, p.y + Math.sin(t) * rk * m * 0.82]);
      }
      const index = k === 2 || k === 5;
      out += `<path d="${closed(pts)}" fill="${fills[k]}" stroke="var(--contour)" stroke-opacity="${index ? 0.7 : 0.4}" stroke-width="${index ? 1.6 : 1}"/>`;
    }
  }
  return out;
}

function water() {
  // Atlantic coastline down the east edge, near the East Coast waypoints.
  const atlantic: Pt[] = [
    [1270, 280], [1210, 300], [1192, 380], [1208, 460], [1188, 540],
    [1170, 610], [1140, 680], [1150, 760], [1270, 760],
  ];
  // Puget Sound, west of the Seattle waypoint.
  const sound: Pt[] = [[505, 300], [548, 272], [596, 296], [604, 350], [566, 386], [516, 368]];
  const style = `fill="var(--sea)" stroke="var(--sea-ink)" stroke-width="1.4"`;
  // a second, inset shoreline line gives the chart's "vignette" water edge
  return `<path d="${closed(atlantic)}" ${style}/>` +
    `<path d="${closed(atlantic.map(([x, y]) => [x + 14, y + 4] as Pt))}" fill="none" stroke="var(--sea-ink)" stroke-opacity=".35"/>` +
    `<path d="${closed(sound)}" ${style}/>`;
}

function grid() {
  let out = `<g stroke="var(--ink)" fill="none">`;
  for (let x = 120; x < W; x += 240) out += `<path d="M${x},0V${H}" stroke-opacity=".1"/>`;
  for (let y = 120; y < H; y += 240) out += `<path d="M0,${y}H${W}" stroke-opacity=".1"/>`;
  for (let x = 0; x <= W; x += 12) {
    const l = x % 120 === 0 ? 16 : x % 60 === 0 ? 10 : 5;
    out += `<path d="M${x},0v${l}M${x},${H}v-${l}" stroke-opacity=".5"/>`;
  }
  for (let y = 0; y <= H; y += 12) {
    const l = y % 120 === 0 ? 16 : y % 60 === 0 ? 10 : 5;
    out += `<path d="M0,${y}h${l}M${W},${y}h-${l}" stroke-opacity=".5"/>`;
  }
  return out + `</g>`;
}

function rose(cx: number, cy: number, rad: number) {
  let out = `<g stroke="var(--sea-ink)" fill="none" stroke-width="1.3"><circle cx="${cx}" cy="${cy}" r="${rad}"/>`;
  for (let deg = 0; deg < 360; deg += 5) {
    const l = deg % 30 === 0 ? 14 : deg % 10 === 0 ? 9 : 5;
    const a = ((deg - 90) * Math.PI) / 180;
    const x1 = cx + Math.cos(a) * rad, y1 = cy + Math.sin(a) * rad;
    const x2 = cx + Math.cos(a) * (rad - l), y2 = cy + Math.sin(a) * (rad - l);
    out += `<path d="M${f(x1)},${f(y1)}L${f(x2)},${f(y2)}"/>`;
  }
  out += `</g><g fill="var(--sea-ink)" font-family="Overpass Mono, monospace" font-size="12" text-anchor="middle">`;
  for (let deg = 30; deg < 360; deg += 30) {
    out += `<text transform="translate(${cx},${cy}) rotate(${deg}) translate(0,${-(rad - 26)})" dominant-baseline="middle">${deg / 10}</text>`;
  }
  out += `<path d="M${cx},${cy - rad - 18}l7,14h-14z"/></g>`;
  return out;
}

// Laid out by real direction, not to scale: Vassar (Poughkeepsie, NY), then
// a short leg south-west to the DC area, then the long leg west-north-west
// to Seattle. Everything stays right of the hero's legend panel.
export const routePts: Pt[] = [
  [1060, 300],
  [964, 415],
  [700, 263],
];

const bearing = (a: Pt, b: Pt) =>
  Math.round(((Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI + 360) % 360);

const plane = `<path d="M14,0 L4,-3 L2,-12 L-2,-12 L-1,-3 L-9,-2.5 L-12,-7 L-14,-7 L-12,0 L-14,7 L-12,7 L-9,2.5 L-1,3 L-2,12 L2,12 L4,3 Z" fill="var(--ink)" stroke="var(--halo)" stroke-width="1.5" paint-order="stroke"/>`;

// mode "full": data blocks and course labels; "compact": waypoint codes only
export function chartMarkup(route: Waypoint[], mode: "full" | "compact") {
  const pts = routePts;
  const d = `M${pts.map((p) => p.join(",")).join("L")}`;
  let out = terrain() + water() + grid() + rose(pts[2][0], pts[2][1], 100);

  out += `<path d="${d}" fill="none" stroke="var(--halo)" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`;
  out += `<path d="${d}" fill="none" stroke="var(--magenta)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;

  if (mode === "full") {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]];
      let ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      // keep the label upright when the leg runs right to left
      if (ang > 90) ang -= 180;
      else if (ang < -90) ang += 180;
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      out += `<text class="course" transform="translate(${f(mx)},${f(my)}) rotate(${f(ang)}) translate(0,-14)" text-anchor="middle">${String(bearing(a, b)).padStart(3, "0")}°</text>`;
    }
  }

  pts.forEach(([x, y], i) => {
    out += `<g stroke="var(--magenta)" stroke-width="3"><circle cx="${x}" cy="${y}" r="11" fill="var(--paper)"/>` +
      `<path d="M${x},${y - 11}v-7M${x},${y + 11}v7M${x - 11},${y}h-7M${x + 11},${y}h7"/></g>`;
    const raw = route[i];
    if (!raw) return;
    const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    const wp = { code: esc(raw.code), name: esc(raw.name), detail: esc(raw.detail) };
    if (mode === "full") {
      // VSR: up and left; AWS: below and right; MSFT: under the compass rose.
      const offsets: Pt[] = [[-220, -86], [24, 18], [-98, 118]];
      const [ox, oy] = offsets[i] ?? [24, 16];
      const bx = x + ox, by = y + oy;
      out += `<g class="block" transform="translate(${bx},${by})">` +
        `<rect width="196" height="70" rx="3" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>` +
        `<text x="12" y="24" class="b-code">${wp.code}</text>` +
        `<text x="12" y="44" class="b-name">${wp.name}</text>` +
        `<text x="12" y="61" class="b-detail">${wp.detail}</text></g>`;
    } else {
      // MSFT's label goes under the compass rose, clear of the course line
      const [lx, ly] = i === 2 ? [x - 28, y + 132] : [x + 22, y + 36];
      out += `<text x="${lx}" y="${ly}" class="c-code">${wp.code}</text>`;
    }
  });

  const last = bearing(pts[1], pts[2]) - 90;
  // Flies on load, then again every 60 s (3.6 s flight + 56.4 s parked at the last waypoint).
  const fly = `fly-${mode}`;
  out += `<g class="plane-anim">${plane}<animateMotion id="${fly}" dur="3.6s" begin="0s;${fly}.end+56.4s" fill="freeze" rotate="auto" path="${d}" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .25 1"/></g>`;
  out += `<g class="plane-static" transform="translate(${pts[2][0]},${pts[2][1]}) rotate(${last})">${plane}</g>`;
  return out;
}
