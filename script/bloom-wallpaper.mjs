/**
 * Draws the default desktop wallpapers: an original abstract "bloom" of layered
 * blue sheets, in dark and light. Pure SVG maths, no source artwork.
 * Usage: node script/bloom-wallpaper.mjs [outDir]   (default client/public/wallpapers)
 */
import { chromium } from "playwright";
const W = 2560, H = 1440;
function svg(mode) {
  const dark = mode === "dark";
  const cx = W * 0.57, cy = H * 1.02;
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pal = dark
    ? { bg0: "#0d1a3a", bg1: "#03060f", base: [6, 22, 110], mid: [20, 80, 240], tip: [90, 170, 255], shadow: "rgba(0,4,30,0.55)", edge: "rgba(150,205,255,0.7)", glow: "rgba(30,90,255,0.30)" }
    : { bg0: "#f6f9ff", bg1: "#cfdcf5", base: [24, 70, 200], mid: [70, 140, 255], tip: [205, 230, 255], shadow: "rgba(20,50,140,0.28)", edge: "rgba(255,255,255,0.95)", glow: "rgba(120,170,255,0.35)" };
  const rgb = (c, f = 1) => `rgb(${c.map((v) => Math.round(Math.min(255, v * f))).join(",")})`;
  let defs = "", body = "", k = 0;
  const petals = [];
  const N = 15;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const ang = (-168 + t * 156 + (rnd() - 0.5) * 10) * Math.PI / 180;
    const r = (820 + rnd() * 420) * (0.8 + 0.4 * Math.sin(t * Math.PI));
    petals.push({ ang, r, spread: 0.32 + rnd() * 0.18, twist: (rnd() - 0.5) * 0.8, depth: rnd() });
  }
  petals.sort((a, b) => b.r - a.r); // large ones at the back
  for (const pt of petals) {
    const nest = 7;
    for (let j = 0; j < nest; j++) {
      const f = 1 - j * 0.1; // nested sheets shrink toward the stem
      const r = pt.r * f;
      const tw = pt.twist * (1 + j * 0.12);
      const P = (a, rr) => [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9];
      const sp = pt.spread * (1 - j * 0.04);
      const [x1, y1] = P(pt.ang - sp * 1.3, r * 0.5);
      const [x2, y2] = P(pt.ang - sp + tw * 0.25, r * 1.08);
      const [tx, ty] = P(pt.ang + tw * 0.15, r);
      const [x3, y3] = P(pt.ang + sp + tw * 0.3, r * 1.12);
      const [x4, y4] = P(pt.ang + sp * 1.3, r * 0.45);
      const d = `M${cx},${cy} C${x1},${y1} ${x2},${y2} ${tx},${ty} C${x3},${y3} ${x4},${y4} ${cx},${cy}Z`;
      const id = `g${k++}`;
      const [ex, ey] = P(pt.ang + tw * 0.15, r);
      const light = 0.75 + 0.35 * j / nest + 0.15 * pt.depth;
      defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}"><stop offset="0.25" stop-color="${rgb(pal.base, light)}"/><stop offset="0.75" stop-color="${rgb(pal.mid, light)}"/><stop offset="1" stop-color="${rgb(pal.tip, light)}"/></linearGradient>`;
      body += `<path d="${d}" fill="${pal.shadow}" transform="translate(0,10)" filter="url(#blur)"/>`;
      body += `<path d="${d}" fill="url(#${id})"/>`;
      body += `<path d="${d}" fill="none" stroke="${pal.edge}" stroke-width="2.5" opacity="${0.25 + 0.5 * (j / nest)}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><radialGradient id="bg" cx="0.58" cy="0.5" r="0.85"><stop offset="0" stop-color="${pal.bg0}"/><stop offset="1" stop-color="${pal.bg1}"/></radialGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${pal.glow}"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>${defs}</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<ellipse cx="${cx}" cy="${cy - 520}" rx="1300" ry="900" fill="url(#glow)"/>
${body}</svg>`;
}
const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const out = process.argv[2] || "client/public/wallpapers";
for (const m of ["dark", "light"]) {
  const s = svg(m);
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(`<html><body style="margin:0">${s}</body></html>`);
  await p.screenshot({ path: `${out}/bloom-${m}.jpg`, type: "jpeg", quality: 82 });
  await p.close();
}
await b.close();
