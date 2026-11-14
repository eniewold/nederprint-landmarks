// Sint-Willibrorduskerk Sappemeer (P.J.H. Cuypers, 1872-1873): driebeukige
// neogotische hallenkerk zonder transept. Eén breed zadeldak over schip en
// zijbeuken, boven elke travee van de zijbeuken een dwarse puntgevel met
// zadeldak, een vijfzijdige (halve tienhoek) koorsluiting, een westtoren met
// vier puntgevels en een achtzijdige spits, een traptoren in de zuidoosthoek
// van de toren, een sacristie aan de zuidkant en de pastorie die via een plat
// verbindingsgebouw aan het koor vastzit (zelfde BAG-pand).
//
// Gebouwstelsel: x langs de as van west (toren) naar oost (koor), y naar
// het noorden, z = NAP - 1,95 m (maaiveld bij de oostkant van het schip).
// Maten: 3D BAG LoD2.2 (dakvlakken), AHN-DSM 0,5 m (nokken, toren, spits),
// BAG-contour (muren, steunberen, koorveelhoek), foto's RCE op Commons.
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'sint-willibrordus-sappemeer', B = -0.3, NAP0 = 1.95;
const ORIGIN = [248350, 576117.5], TH = 2.55 * Math.PI / 180, X_AXIS = [+Math.cos(TH).toFixed(5), +Math.sin(TH).toFixed(5)];

// z <= a*x + b*y + c voor elk vlak [a, b, c]
const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const ridgeX = (y0, h, k) => [[0, -k, h + k * y0], [0, k, h - k * y0]]; // nok evenwijdig aan x op y = y0
const ridgeY = (x0, h, k) => [[-k, 0, h + k * x0], [k, 0, h - k * x0]]; // nok evenwijdig aan y op x = x0
const ngon = (cx, cy, apothem, n, phase = Math.PI / n) => {
  const r = apothem / Math.cos(Math.PI / n);
  return Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)]);
};

// ---------- schip met zijbeuken (hallenkerk) ----------
const RIDGE = 16.45, AXIS_Y = 0.45, K_MAIN = 1.07;          // nok NAP 18,40; 47 graden
const N_WALL = 9.3, S_WALL = -8.4, W_WALL = -16.0, E_WALL = 19.2;
const mainRoof = ridgeX(AXIS_Y, RIDGE, K_MAIN);
const hall = roofed([[W_WALL, S_WALL], [E_WALL, S_WALL], [E_WALL, -4.4], [18.6, -4.4], [18.6, 5.3], [E_WALL, 5.3], [E_WALL, N_WALL], [W_WALL, N_WALL]], mainRoof);

// Dwarse puntgevels boven de zes traveeën van elke zijbeuk: nok NAP 14,0, 60 graden.
const BAY = [-12.6, -6.75, -1.1, 4.5, 10.05, 15.95], EDGE = [W_WALL, -9.675, -3.925, 1.7, 7.275, 13.0, E_WALL];
const GABLE_RIDGE = 12.05, K_GABLE = 1.7;
const gables = [], pinnacles = [];
BAY.forEach((c, i) => {
  for (const [y0, y1, face] of [[3.4, N_WALL, N_WALL], [S_WALL, -2.5, S_WALL]]) {
    gables.push(roofed(rect(EDGE[i], y0, EDGE[i + 1], y1), ridgeY(c, GABLE_RIDGE, K_GABLE)));
    const inner = face > 0 ? face - 1.0 : face + 1.0;
    pinnacles.push(prism(rect(c - 0.45, Math.min(face, inner), c + 0.45, Math.max(face, inner)), GABLE_RIDGE - 1.2, GABLE_RIDGE + 1.1));
  }
});

// Steunberen tussen de traveeën en op de westhoeken, schuine bovenkant.
const buttress = (x, side, top = 5.6) => {
  const w = side > 0 ? N_WALL : S_WALL, out = w + side * 0.6;
  return roofed(rect(x - 0.35, Math.min(w - side * 0.1, out), x + 0.35, Math.max(w - side * 0.1, out)), [[0, -side * 1.8, top + side * 1.8 * w]]);
};
const buttresses = [...EDGE.slice(1, 6).map((x) => buttress(x, 1)), buttress(-9.675, -1), buttress(-3.925, -1), buttress(-15.65, 1), buttress(-15.65, -1)];

// Dakkapellen op het hoofddak bij het koor (foto's ZO en O).
const dormer = (y0, y1) => roofed(rect(17.0, y0, 18.2, y1), ridgeY(17.6, 13.4, 1.2), 9.5);
const dormers = [dormer(-4.2, -1.5), dormer(2.4, 5.1)];

// ---------- koor: halve tienhoek om (18,6; 0,45), goot NAP 13,2 ----------
const AC = [18.6, AXIS_Y], AR = 4.85, AAPO = AR * Math.cos(Math.PI / 10), K_APSE = (RIDGE - 11.25) / AAPO;
const apseVerts = [-90, -54, -18, 18, 54, 90].map((d) => [AC[0] + AR * Math.cos(d * Math.PI / 180), AC[1] + AR * Math.sin(d * Math.PI / 180)]);
const apsePlanes = [-72, -36, 0, 36, 72].map((d) => {
  const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180);
  return [-K_APSE * c, -K_APSE * s, RIDGE + K_APSE * (AC[0] * c + AC[1] * s)];
});
const apse = roofed([[18.0, apseVerts[0][1]], ...apseVerts, [18.0, apseVerts[5][1]]], [...apsePlanes, ...mainRoof]);
const apseButtresses = [-54, -18, 18, 54].map((d) =>
  roofed(rect(AR - 0.5, -0.4, AR + 0.85, 0.4), [[-1.6, 0, 8.6 + 1.6 * AR]]).rotate([0, 0, d]).translate([AC[0], AC[1], 0]));

// ---------- westtoren met vier puntgevels en achtzijdige spits ----------
const T = [-18.25, 0.6], TH2 = 3.1, CORNICE = 22.35, GABLE_TOP = 28.35, SPIRE_TOP = 40.35;
const towerSq = rect(T[0] - TH2, T[1] - TH2, T[0] + TH2, T[1] + TH2);
const kT = (GABLE_TOP - CORNICE) / TH2;
const tower = union([
  prism(towerSq, B, CORNICE),
  roofed(towerSq, ridgeX(T[1], GABLE_TOP, kT), CORNICE - 0.5),
  roofed(towerSq, ridgeY(T[0], GABLE_TOP, kT), CORNICE - 0.5),
  hull([...ngon(T[0], T[1], 3.05, 8).map(([x, y]) => [x, y, CORNICE - 0.2]), [T[0], T[1], SPIRE_TOP]]),
]);
const tw = T[0] - TH2, ts = T[1] - TH2, tn = T[1] + TH2;
const towerButtresses = [
  roofed(rect(tw - 0.55, ts, tw + 0.1, ts + 0.9), [[1.8, 0, 15.8 - 1.8 * tw]]),
  roofed(rect(tw - 0.55, tn - 0.9, tw + 0.1, tn), [[1.8, 0, 15.8 - 1.8 * tw]]),
  roofed(rect(tw, ts - 0.55, tw + 0.95, ts + 0.1), [[0, 1.8, 15.8 - 1.8 * ts]]),
  roofed(rect(tw, tn - 0.1, tw + 0.95, tn + 0.55), [[0, -1.8, 15.8 + 1.8 * tn]]),
];
// Achtzijdige traptoren met spits in de hoek van toren en zuidbeuk.
const ST = [-16.75, -3.3];
const turret = union([
  prism(ngon(ST[0], ST[1], 1.15, 8, Math.PI / 8), B, 14.55),
  hull([...ngon(ST[0], ST[1], 1.15, 8, Math.PI / 8).map(([x, y]) => [x, y, 14.45]), [ST[0], ST[1], 21.15]]),
]);
// Lage aanbouwen met lessenaarsdak tegen de toren.
const southAnnex = roofed(rect(-20.4, -4.6, -15.8, ts + 0.1), [[0, 1.16, 8.55 - 1.16 * ts]]);
const northAnnex = roofed(rect(-20.4, tn - 0.1, -15.8, 5.5), [[0, -1.2, 7.05 + 1.2 * tn]]);

// ---------- sacristie, verbindingsgebouw en pastorie ----------
const sacristyFlat = prism(rect(1.5, -12.5, 12.8, S_WALL + 0.2), B, 3.35);
const sacristyGable = roofed(rect(12.6, -12.5, 18.7, -7.5), ridgeY(15.65, 9.25, 1.38));
const sacristyChimney = prism(rect(15.2, -12.5, 16.1, -11.5), 8.0, 10.2);
const northAnnexLow = prism(rect(12.6, N_WALL - 0.3, E_WALL, 11.0), B, 3.55);
const link = prism([[18.8, 4.9], [21.2, 4.0], [22.2, 4.9], [24.6, 4.95], [24.5, 10.95], [24.0, 10.95], [24.0, 12.15], [26.9, 12.2], [26.9, 19.95], [20.5, 19.85], [20.6, 11.0], [E_WALL - 0.2, 11.0]], B, 4.15);
const P = [26.8, 12.2, 40.6, 26.0], P_EAVE = 8.05, K_P = 1.06;
const pastorie = roofed(rect(...P), [[K_P, 0, P_EAVE - K_P * P[0]], [-K_P, 0, P_EAVE + K_P * P[2]], [0, K_P, P_EAVE - K_P * P[1]], [0, -K_P, P_EAVE + K_P * P[3]]], B, 11.65);
const pDormers = [prism(rect(31.1, 12.6, 36.5, 15.0), 6, 9.95), prism(rect(35.5, 23.4, 37.7, 25.6), 6, 9.95)];

let solid = union([hall, ...gables, ...pinnacles, ...buttresses, ...dormers, apse, ...apseButtresses, tower, ...towerButtresses, turret, southAnnex, northAnnex,
  sacristyFlat, sacristyGable, sacristyChimney, northAnnexLow, link, pastorie, ...pDormers]);

// ---------- vensters en deuren als blinde nissen ----------
// Spitsboognis op een gevel: punt (x, y) op de gevel, buitennormaal in graden.
const niche = (x, y, deg, w, z0, z1, depth = 0.35, pointed = true) => {
  const n = [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)], t = [-n[1], n[0]], r = w / 2, pts = [];
  for (const d of [-0.2, depth]) {
    const lift = pointed ? 0 : Math.max(d, 0); // vlakke latei: plafond loopt 45 graden op naar binnen
    const prof = pointed ? [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]] : [[-r, z0], [r, z0], [r, z1 + lift], [-r, z1 + lift]];
    for (const [a, z] of prof) pts.push([x + a * t[0] - d * n[0], y + a * t[1] - d * n[1], z]);
  }
  return hull(pts);
};
const roundNiche = (x, y, deg, r, zc, depth = 0.3) => {
  const n = [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)], t = [-n[1], n[0]], pts = [];
  for (const d of [-0.2, depth]) for (let i = 0; i < 16; i++) {
    const a = r * Math.cos(2 * Math.PI * i / 16), z = zc + r * Math.sin(2 * Math.PI * i / 16) * (i > 8 && i < 16 ? 1 : 1);
    pts.push([x + a * t[0] - d * n[0], y + a * t[1] - d * n[1], z]);
  }
  return hull(pts);
};
const cuts = [];
BAY.forEach((c) => { cuts.push(niche(c, N_WALL, 90, 1.3, 2.9, 8.2)); if (c < 12) cuts.push(niche(c, S_WALL, -90, 1.3, c > 1.5 ? 3.8 : 2.9, 8.2)); });
cuts.push(roundNiche(W_WALL, 7.3, 180, 0.75, 5.3), roundNiche(W_WALL, -6.5, 180, 0.75, 5.3), niche(W_WALL, 7.3, 180, 1.1, 1.0, 3.9), niche(W_WALL, -6.6, 180, 1.1, 1.0, 3.9));
// koorvensters: lancet in de vier oostelijke vlakken, oculus in het zuidelijkste
[-36, 0, 36, 72].forEach((d) => { const a = d * Math.PI / 180; cuts.push(niche(AC[0] + AAPO * Math.cos(a), AC[1] + AAPO * Math.sin(a), d, 1.35, 5.2, 9.9)); });
{ const a = -72 * Math.PI / 180; cuts.push(roundNiche(AC[0] + AAPO * Math.cos(a), AC[1] + AAPO * Math.sin(a), -72, 0.7, 7.4)); }
// toren: portaal, venster en roos in het westen, galmgaten en wijzerplaten rondom
cuts.push(niche(tw, T[1], 180, 2.2, 0, 5.2, 0.5), niche(tw, T[1], 180, 1.9, 7.2, 11.4), roundNiche(tw, T[1], 180, 0.75, 12.6));
for (const [x, y, deg] of [[tw, T[1], 180], [T[0] + TH2, T[1], 0], [T[0], tn, 90], [T[0], ts, -90]]) {
  const t = [-Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180)];
  for (const s of [-0.9, 0.9]) cuts.push(niche(x + s * t[0], y + s * t[1], deg, 1.0, 17.0, 21.3, 0.4));
  cuts.push(roundNiche(x, y, deg, 0.8, 24.6, 0.25));
  if (deg !== 0) cuts.push(niche(x, y, deg, 1.9, 13.6, 16.2, 0.3));
}
// sacristie (zuidgevel) en pastorie
cuts.push(niche(14.5, -12.5, -90, 0.9, 1.2, 4.2), niche(16.8, -12.5, -90, 0.9, 1.2, 4.2), niche(15.65, -12.5, -90, 0.9, 5.0, 7.6));
for (const x of [4, 6.6, 9.2]) cuts.push(niche(x, -12.5, -90, 0.9, 0.9, 2.8));
for (const off of [2.3, 4.6, 6.9, 9.2, 11.5]) for (const [z0, z1] of [[0.9, 2.5], [4.2, 5.9]]) {
  cuts.push(niche(P[0] + off, P[1], -90, 0.95, z0, z1, 0.3, false), niche(P[0] + off, P[3], 90, 0.95, z0, z1, 0.3, false), niche(P[2], P[1] + off, 0, 0.95, z0, z1, 0.3, false));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
const pts = [[-12.6, 10.6], [-1.1, 10.6], [6, 10.6], [-12.6, -9.3], [-6.75, -9.3], [-1.1, -9.3], [6, -13.2], [15.6, -13.2], [-22.1, 0.6], [-22.1, -3.5], [19.9, -6.5]];
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Willibrorduskerk Sappemeer', origin: ORIGIN, xAxis: X_AXIS, groundOffsetMetres: -0.5, groundSamplePoints: pts,
    replacesBuildings: ['NL.IMBAG.Pand.0018100000124263'],
    description: 'Hallenkerk van Cuypers (1872-1873) met dwarse puntgevels boven de zijbeuktraveeën, vijfzijdig koor, westtoren met vier puntgevels en achtzijdige spits, traptoren, sacristie en de aangebouwde pastorie (zelfde BAG-pand); x van toren naar koor, z = NAP - 1,95 m.',
    realWorld: { groundNapM: NAP0, naveRidgeNapM: 18.4, aisleGableRidgeNapM: 14.0, apseEaveNapM: 13.2, towerCorniceNapM: 24.3, towerGableNapM: 30.3, spireTopNapM: 42.3, stairTurretTopNapM: 23.1, pastorieTopNapM: 13.6 },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0018100000124263',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Sappemeer)',
      'https://archimon.nl/groningen/sappemeerwillibrord.html',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80); for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); } const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
