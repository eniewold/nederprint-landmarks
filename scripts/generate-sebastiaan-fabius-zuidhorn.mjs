// Hervormde kerk Zuidhorn (Kerkstraat 18, rijksmonument 41079), volgens
// Reliwiki oorspronkelijk gewijd aan Fabianus en Sebastianus (Wikipedia noemt
// Gregorius; OSM "Sebastiaan/Fabius"). Gepleisterde eenbeukige zaalkerk uit de
// twaalfde eeuw met een vijftiende-eeuws driezijdig koor, twee lagere
// zestiende-eeuwse uitbouwen (dwarspanden) halverwege de noord- en zuidgevel
// met een eigen zadeldak en een topgevel met pinakels, en een bakstenen
// westtoren uit de dertiende eeuw, later verhoogd, met een vierzijdige
// ingezwenkte naaldspits (zeventiende eeuw) en twee grote schuine steunberen
// die diagonaal uit de westhoeken lopen.
//
// Gebouwstelsel: x langs de nok van de toren (west) naar het koor (oost), 16,4
// graden linksom van RD-oost (richting van de lange gevels in de BAG en van de
// nok in het AHN), y naar het noorden, z = NAP - 4,10 m (maaiveld rondom
// NAP +3,9..4,2).
// Maten: BAG-contour (muren, koorzijden, uitbouwen, toren, steunberen), AHN-DSM
// 0,5 m (vlakfit schipdak 52,5 graden, nok NAP +17,1, goot +10,7, koordak met
// het eindpunt van de nok, uitbouwen: goot +10,8 / +9,8, nok +13,5 / +12,5,
// torengoot +21,5, spits +42,7, steunberen 70 graden), luchtfoto (vier graten
// van de spits, nokken van de uitbouwen) en foto's op Wikimedia Commons
// (vensters, deuren, galmgaten, uurwerken, topgevels).
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'sebastiaan-fabius-zuidhorn', B = -0.3, NAP0 = 4.1;
const ORIGIN = [223097, 584451], TH = 16.4 * Math.PI / 180, X_AXIS = [+Math.cos(TH).toFixed(5), +Math.sin(TH).toFixed(5)];
const z = (nap) => nap - NAP0;

// z <= a*x + b*y + c voor elk vlak [a, b, c]
const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
// Vlak dat op de lijn p→q de hoogte z0 heeft en naar binnen (links van p→q) stijgt tot zt op punt t.
const edgePlane = ([p, q], z0, t, zt) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), nin = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L];
  const d = nin[0] * (t[0] - p[0]) + nin[1] * (t[1] - p[1]), K = (zt - z0) / d;
  return [K * nin[0], K * nin[1], z0 - K * (nin[0] * p[0] + nin[1] * p[1])];
};

// ---------- schip en driezijdig koor (BAG) ----------
const XW = -14.95; // westgevel van het schip
const SW_ = [XW, -4.98], SE_ = [13.5, -4.98], C1 = [16.54, -2.3], C2 = [16.55, 2.57], NE_ = [13.61, 4.84], NW_ = [XW, 4.84];
const WALL = [SW_, SE_, C1, C2, NE_, NW_];
const EAVE = z(10.73), RIDGE = z(17.14), RV = -0.1, APEX = [13.4, RV]; // nok tot boven de koorsluiting
const SOUTH = [SW_, SE_], F1 = [SE_, C1], F2 = [C1, C2], F3 = [C2, NE_], NORTH = [NE_, NW_];
const PLANES = [
  edgePlane(SOUTH, EAVE, [0, RV], RIDGE), edgePlane(NORTH, EAVE, [0, RV], RIDGE),
  edgePlane(F1, EAVE, APEX, RIDGE), edgePlane(F2, EAVE, APEX, RIDGE), edgePlane(F3, EAVE, APEX, RIDGE),
];
const nave = roofed(WALL, PLANES);
// Kroonlijst: 0,3 m uitkraging onder 45 graden langs schip en koor (niet langs de westgevel).
const off = (pts, d) => { // convexe veelhoek tegen de klok in, d naar buiten
  const lines = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), o = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]; return [[p[0] + d * o[0], p[1] + d * o[1]], [q[0] + d * o[0], q[1] + d * o[1]]]; });
  return lines.map((l, i) => meet(lines[(i + pts.length - 1) % pts.length], l));
};
const meet = ([p1, p2], [q1, q2]) => {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / den;
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
};
const KR = 0.3, OUT = off(WALL, KR);
const cornice = roofed([[XW, -6], [18, -6], [18, 6], [XW, 6]], PLANES, EAVE - 1.2).intersect(
  hull([...WALL.map(([x, y]) => [x, y, EAVE - 1.05]), ...OUT.map(([x, y]) => [x, y, EAVE - 1.05 + KR]), ...OUT.map(([x, y]) => [x, y, EAVE + 3])]));

// Pilasters op de koorhoeken, bovenkant afgeschuind onder de kroonlijst.
const pilaster = (c, dirDeg) => {
  const a = dirDeg * Math.PI / 180, o = [Math.cos(a), Math.sin(a)], t = [-o[1], o[0]], w = 0.45, d = 0.3, top = EAVE - 1.3;
  const pt = (s, r) => [c[0] + o[0] * r + t[0] * s, c[1] + o[1] * r + t[1] * s];
  const base = [pt(-w, -0.3), pt(w, -0.3), pt(w, d), pt(-w, d)];
  return hull([...base.map(([x, y]) => [x, y, B]), ...base.map(([x, y]) => [x, y, top - d]), pt(-w, -0.3).concat(top), pt(w, -0.3).concat(top)]);
};
const pilasters = [pilaster(SE_, -69), pilaster(C1, -24), pilaster(C2, 26), pilaster(NE_, 71)];

// ---------- uitbouwen (dwarspanden) ----------
// Muren tot de goot met een plat stuk langs de zijmuren, middenin een zadeldak
// van 51 graden met de nok haaks op het schip, en aan de buitenkant een
// topgevel die 0,4 m boven het dak uitsteekt, met pinakels op de hoekpilasters
// en de top.
const annex = ({ u0, u1, vWall, vFront, eave, ridge, ru }) => {
  const k = 1.25, sgn = Math.sign(vFront - vWall), vIn = vWall - sgn * 2.5;
  const vs = [vIn, vFront].sort((a, b) => a - b), vfIn = vFront - sgn * 0.4;
  const roofPl = (dz) => [[k, 0, ridge + dz - k * ru], [-k, 0, ridge + dz + k * ru]];
  const body = prism(rect(u0, vs[0], u1, vs[1]), B, eave);
  const roof = roofed(rect(u0, vs[0], u1, vs[1]), roofPl(0), eave - 0.5);
  const gv = [vfIn, vFront].sort((a, b) => a - b);
  const gable = union([prism(rect(u0, gv[0], u1, gv[1]), B, eave + 0.4), roofed(rect(u0, gv[0], u1, gv[1]), roofPl(0.4), eave)]);
  const pin = (u, h) => {
    const p = [[u - 0.45, vFront - sgn * 0.6], [u + 0.45, vFront - sgn * 0.6], [u + 0.45, vFront + sgn * 0.3], [u - 0.45, vFront + sgn * 0.3]];
    const c = [u, vFront - sgn * 0.15];
    return union([prism(p, B, h), hull([...p.map(([x, y]) => [x, y, h - 0.01]), [c[0], c[1], h + 1.0]])]);
  };
  const top = ridge + 0.4;
  const fv = [vFront - sgn * 0.9, vFront].sort((a, b) => a - b);
  const finial = hull([[ru - 0.45, fv[0], top - 0.6], [ru + 0.45, fv[0], top - 0.6], [ru + 0.45, fv[1], top - 0.6], [ru - 0.45, fv[1], top - 0.6], [ru, vFront - sgn * 0.45, top + 0.9]]);
  return union([body, roof, gable, pin(u0 + 0.45, eave + 0.8), pin(u1 - 0.45, eave + 0.8), finial]);
};
const AN = { u0: -3.27, u1: 3.67, vWall: 4.84, vFront: 8.15, eave: z(10.8), ridge: z(13.5), ru: 0.2 };
const AS = { u0: -3.12, u1: 3.84, vWall: -4.98, vFront: -8.1, eave: z(9.8), ridge: z(12.5), ru: 0.36 };
const annexes = [annex(AN), annex(AS)];

// Dakkapel op het zuidelijke schipdak (foto van de zuidgevel).
const dormer = (() => {
  const u = 7.0, w = 0.65, vf = -3.4, zf = RIDGE - (RV - vf) * (RIDGE - EAVE) / (RV - SW_[1]);
  return union([prism(rect(u - w, vf, u + w, -1.0), zf - 1, zf + 1.0), hull([[u - w, vf, zf + 0.99], [u + w, vf, zf + 0.99], [u + w, -1.0, zf + 0.99], [u - w, -1.0, zf + 0.99], [u, vf, zf + 1.6], [u, -1.0, zf + 1.6]])]);
})();

// ---------- westtoren ----------
// 4,8 x 5,2 m (BAG; de oostgevel staat in het schip, AHN), muren tot NAP
// +21,25, goot met kraag tot +21,5, daarboven een ingezwenkte voet en een
// vierzijdige naaldspits met de graten op de hoeken (luchtfoto, foto's) tot
// NAP +42,7.
const TU0 = -18.8, TU1 = -14.0, TV0 = -2.67, TV1 = 2.53, TC = [(TU0 + TU1) / 2, (TV0 + TV1) / 2];
const TTOP = z(21.25), TK = 0.25, TEAVE = TTOP + TK;
const sq = (inset, zz) => [[TU0 - TK + inset, TV0 - TK + inset, zz], [TU1 + TK - inset, TV0 - TK + inset, zz], [TU1 + TK - inset, TV1 + TK - inset, zz], [TU0 - TK + inset, TV1 + TK - inset, zz]];
const tower = union([
  prism(rect(TU0, TV0, TU1, TV1), B, TTOP),
  hull([...sq(TK, TTOP - TK), ...sq(0, TTOP)]),
  hull([...sq(0, TTOP - 0.01), ...sq(0, TEAVE)]),
  hull([...sq(0, TEAVE - 0.01), ...sq(0.75, z(22.6))]),
  hull([...sq(0.75, z(22.6) - 0.01), ...sq(1.2, z(24.3))]),
  hull([...sq(1.2, z(24.3) - 0.01), [TC[0], TC[1], z(42.7)]]),
]);
// Schuine steunberen diagonaal uit de westhoeken (BAG), bovenvlak onder 70
// graden van 0,3 m boven het maaiveld aan het eind tot circa NAP +15 aan de
// toren (AHN).
const buttress = (e1, e2, corner) => {
  const m = [(e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2], d0 = [corner[0] - m[0], corner[1] - m[1]], L = Math.hypot(...d0), d = [d0[0] / L, d0[1] / L];
  const n = [-d[1], d[0]], w = Math.hypot(e2[0] - e1[0], e2[1] - e1[1]) / 2, len = L + 1.6;
  const poly = [[m[0] - n[0] * w, m[1] - n[1] * w], [m[0] + n[0] * w, m[1] + n[1] * w], [m[0] + n[0] * w + d[0] * len, m[1] + n[1] * w + d[1] * len], [m[0] - n[0] * w + d[0] * len, m[1] - n[1] * w + d[1] * len]];
  const K = 2.75, z0 = 0.3; // z <= z0 + K * s
  return roofed(poly, [[K * d[0], K * d[1], z0 - K * (d[0] * m[0] + d[1] * m[1])]]);
};
const buttresses = [buttress([-21.33, 4.40], [-22.25, 3.71], [TU0, TV1]), buttress([-22.17, -4.06], [-21.47, -5.09], [TU0, TV0])];

let solid = union([nave, cornice, ...pilasters, ...annexes, dormer, tower, ...buttresses]);

// ---------- vensters, deuren, galmgaten als blinde nissen ----------
// Nis in de muur p→q (tegen de klok in, buiten rechts) op afstand t van p,
// breedte w, van z0 tot de top z1 (rondboog als 45-gradenpunt).
const niche = ([p, q], t, w, z0, z1, depth = 0.35) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], o = [e[1], -e[0]];
  const r = w / 2, pts = [];
  for (const [a, h] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const dd of [-depth, 0.6]) pts.push([p[0] + e[0] * (t + a) + o[0] * dd, p[1] + e[1] * (t + a) + o[1] * dd, h]);
  return hull(pts);
};
const len = ([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const cuts = [];
// Zuidgevel: twee vensters west van de uitbouw, twee grote vensters en een deur oost ervan.
for (const u of [-11.0, -6.6]) cuts.push(niche(SOUTH, u - XW, 1.4, 1.8, 5.3));
for (const u of [5.6, 8.8]) cuts.push(niche(SOUTH, u - XW, 1.6, 1.4, 5.4));
cuts.push(niche(SOUTH, 11.6 - XW, 1.2, 0, 3.0));
// Noordgevel (NORTH loopt van oost naar west): groot dubbel venster en kleiner venster west van de uitbouw, twee oost ervan.
for (const [u, w] of [[-6.4, 2.0], [-10.6, 1.4], [6.4, 1.3], [10.0, 1.6]]) cuts.push(niche(NORTH, NE_[0] - u, w, 1.6, 5.3));
// Koor: groot venster in de oostzijde, deur in de zuidoostzijde, noordoostzijde dicht.
cuts.push(niche(F2, len(F2) / 2, 1.6, 1.4, 5.4), niche(F1, len(F1) / 2, 1.1, 0, 2.8));
// Uitbouwen: deur midden in de topgevel, een venster aan weerszijden.
const AFS = [[AS.u0, AS.vFront], [AS.u1, AS.vFront]], AFN = [[AN.u1, AN.vFront], [AN.u0, AN.vFront]];
cuts.push(niche(AFS, AS.ru - AS.u0, 1.1, 0, 3.2), niche(AFS, AS.ru - AS.u0 - 1.9, 1.0, 2.0, 4.4), niche(AFS, AS.ru - AS.u0 + 1.9, 1.0, 2.0, 4.4));
cuts.push(niche(AFN, AN.u1 - AN.ru, 1.1, 0, 3.2), niche(AFN, AN.u1 - AN.ru - 1.9, 1.0, 2.0, 4.6), niche(AFN, AN.u1 - AN.ru + 1.9, 1.0, 2.0, 4.6));
// Toren: deur, twee kleine vensters en een galmgat in de westgevel; twee
// galmgaten in de noord-, zuid- en oostgevel (oost boven de nok).
const TW = [[TU0, TV1], [TU0, TV0]], TS = [[TU0, TV0], [TU1, TV0]], TE = [[TU1, TV0], [TU1, TV1]], TN = [[TU1, TV1], [TU0, TV1]];
cuts.push(niche(TW, len(TW) / 2, 1.3, 0, 3.4), niche(TW, len(TW) / 2, 0.9, 5.6, 7.0), niche(TW, len(TW) / 2, 0.9, 10.6, 11.6), niche(TW, len(TW) / 2, 1.0, 13.4, 15.6));
for (const f of [TS, TE, TN]) for (const s of [-0.75, 0.75]) cuts.push(niche(f, len(f) / 2 + s, 0.9, 13.9, 15.4));
solid = solid.subtract(union(cuts));
// Uurwerken op noord, zuid en oost: platte schijf van 1,2 m met een rand van 45 graden.
const clock = ([p, q]) => {
  const L = len([p, q]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], o = [e[1], -e[0]], c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], zc = 16.35;
  const ring = (r, d) => Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return [c[0] + e[0] * r * Math.cos(a) + o[0] * d, c[1] + e[1] * r * Math.cos(a) + o[1] * d, zc + r * Math.sin(a)]; });
  return hull([...ring(0.6, -0.1), ...ring(0.6, 0), ...ring(0.48, 0.12)]);
};
solid = union([solid, clock(TS), clock(TE), clock(TN)]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,6..0,8 m buiten de muren (AHN-DTM NAP +4,0..4,2).
const groundSamplePoints = [
  [-12, -5.7], [-7, -5.7], [6, -5.7], [10, -5.7],
  [-12, 5.6], [-7, 5.6], [6, 5.6], [10, 5.6],
  [0.4, -8.8], [0.2, 8.9], [17.3, 0], [-19.5, 0],
];

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Hervormde kerk Zuidhorn', origin: ORIGIN, xAxis: X_AXIS, groundOffsetMetres: -0.3, groundSamplePoints,
    replacesBuildings: ['NL.IMBAG.Pand.0056100000000635'],
    description: 'Gepleisterde zaalkerk met zadeldak van 52 graden dat over het driezijdige koor in graten doorloopt, kroonlijst, koorpilasters, twee lagere uitbouwen met zadeldak en topgevel met pinakels, vensters en deuren als nissen, en een bakstenen westtoren met twee schuine diagonale steunberen, galmgaten, uurwerken en een vierzijdige ingezwenkte naaldspits; oorsprong midden in het schip op maaiveld, X-as oost langs de nok.',
    realWorld: {
      groundNapM: NAP0, eaveNapM: 10.73, ridgeNapM: 17.14, roofPitchDeg: 52.5, annexEaveNapM: [10.8, 9.8], annexRidgeNapM: [13.5, 12.5],
      towerEaveNapM: 21.5, spireTopNapM: 42.7, towerM: [+(TU1 - TU0).toFixed(2), +(TV1 - TV0).toFixed(2)], naveM: [28.5, 9.8],
      built: '12e eeuw (schip, toren), 15e eeuw (koor), 16e eeuw (uitbouwen), 17e eeuw (spits)', rijksmonument: 41079,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Kerk_van_Zuidhorn',
      'https://reliwiki.nl/index.php/Zuidhorn,_Kerkstraat_18_-_Hervormde_Kerk',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41079',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Zuidhorn)',
      'https://www.openstreetmap.org/way/278924542',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000635',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
