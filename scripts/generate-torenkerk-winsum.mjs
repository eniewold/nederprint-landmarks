// Torenkerk Winsum (Kerkstraat, rijksmonument 39030): middeleeuwse zaalkerk
// met een schip uit de twaalfde eeuw (tufsteenresten in de zuidmuur, grote
// spitsboogvensters uit de zestiende eeuw), een romanogotisch vijfzijdig koor
// uit de dertiende eeuw met lisenen op de hoeken, en een inpandige westtoren
// uit 1693 met een achtzijdige leien spits op een uitlopende voet. Het
// zadeldak van het schip loopt door tot de westgevel; de toren steekt er
// middenin doorheen, zodat de westgevel naast de toren twee schouders met de
// dakhelling heeft (het gereduceerde westwerk). De houten buitentrap met
// balkon tegen de westgevel is weggelaten (leuningen).
//
// Gebouwstelsel: x langs de nok van de toren (west) naar het koor (oost), 1,0
// graad linksom van RD-oost (richting van de nok en de zuidgevel in het AHN),
// y naar het noorden, z = NAP - 2,70 m (maaiveld; zuidkant +3,15, noord- en
// oostkant +2,6..2,85).
// Maten: BAG-contour (muren, koorzijden, lisenen), AHN-DSM 0,5 m (nok NAP
// +17,6, goot +9,6, dakhelling 57 graden, torenkroonlijst +21,0, spitsvoet
// +22,6, spits +39,2, torenmaten), foto's op Wikimedia Commons (vensters,
// galmgaten, deuren, schouders van de westgevel, achtzijdige spits).
import { union, hull, prism, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'torenkerk-winsum', B = -0.3, NAP0 = 2.7;
const ORIGIN = [230286, 594375], TH = 1.0 * Math.PI / 180, X_AXIS = [+Math.cos(TH).toFixed(5), +Math.sin(TH).toFixed(5)];
const z = (nap) => nap - NAP0;

// z <= a*x + b*y + c voor elk vlak [a, b, c]
const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const meet = ([p1, p2], [q1, q2]) => { // snijpunt van de lijnen p1p2 en q1q2
  const d1 = sub(p2, p1), d2 = sub(q2, q1), den = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((q1[0] - p1[0]) * d2[1] - (q1[1] - p1[1]) * d2[0]) / den;
  return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
};

// ---------- muren en koor (BAG, lisenen eruit) ----------
// Koorzijden als lijnen door de BAG-hoekpunten tussen de lisenen; het koor is
// vijfzijdig (buitennormalen circa -67, -38, 0, +30 en +67 graden).
const SOUTH = [[-12.85, -5.37], [10.23, -5.37]];
const F1 = [[10.23, -5.37], [12.69, -4.29]];
const F2 = [[13.34, -3.95], [14.74, -2.15]];
const F3 = [[15.06, -1.35], [15.15, 0.90]];
const F4 = [[14.90, 1.67], [13.78, 3.70]];
const F5 = [[13.29, 4.28], [11.14, 5.19]];
const NORTH = [[11.14, 5.19], [-12.77, 4.76]];
const C12 = meet(F1, F2), C23 = meet(F2, F3), C34 = meet(F3, F4), C45 = meet(F4, F5);
const WALL = [SOUTH[0], SOUTH[1], C12, C23, C34, C45, NORTH[0], NORTH[1]];

// Dakvlakken: elk vlak rijst vanaf zijn muur met dezelfde helling, zodat de
// nok, de graten van het koordak en het eindpunt van de nok vanzelf volgen.
// De westgevel krijgt geen vlak (gevel, schouders naast de toren).
const EAVE = z(9.6), K = 1.55; // 57,2 graden; nok midden in het schip NAP +17,6
const edgePlane = ([p, q]) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), nin = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L];
  return [K * nin[0], K * nin[1], EAVE - K * (nin[0] * p[0] + nin[1] * p[1])];
};
const EDGES = [SOUTH, [SOUTH[1], C12], [C12, C23], [C23, C34], [C34, C45], [C45, NORTH[0]], NORTH];
const church = roofed(WALL, EDGES.map(edgePlane));

// Lisenen op de vier koorhoeken (BAG), bovenkant afgeschuind onder de goot.
const lisene = (pts, corner) => {
  const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
  const d = sub(c, corner), L = Math.hypot(...d), o = [d[0] / L, d[1] / L];
  const top = EAVE - 0.5, k = 1.4;
  return roofed([[corner[0] - 0.4 * o[0], corner[1] - 0.4 * o[1]], ...pts], [[-k * o[0], -k * o[1], top + k * (o[0] * corner[0] + o[1] * corner[1])]]);
};
const lisenen = [
  lisene([[12.69, -4.29], [12.91, -4.75], [13.55, -4.40], [13.34, -3.95]], C12),
  lisene([[14.74, -2.15], [15.29, -2.20], [15.51, -1.49], [15.06, -1.35]], C23),
  lisene([[15.15, 0.90], [15.66, 1.12], [15.41, 1.86], [14.90, 1.67]], C34),
  lisene([[13.78, 3.70], [14.17, 4.21], [13.64, 4.64], [13.29, 4.28]], C45),
];

// ---------- inpandige westtoren ----------
// 6,7 x 6,6 m, westgevel gelijk met de westmuur van het schip; spits midden
// boven de toren (AHN-top op y = 0). Kroonlijst als kraag van 45 graden, dan
// een uitlopende voet (vierkant naar achthoek) en een achtzijdige spits met
// een graat naar elke windrichting (graat recht naar voren op de foto's).
const TX0 = -12.83, TX1 = -6.13, TY = 3.3, TC = [(TX0 + TX1) / 2, 0];
const CORNICE = z(21.0), KR = 0.2, SPIRE_BASE = z(22.6), SPIRE_TOP = z(39.2), SPIRE_R = 2.55;
const sq = (x0, x1, h, zz) => [[x0, -h, zz], [x1, -h, zz], [x1, h, zz], [x0, h, zz]];
const oct = (r, zz) => Array.from({ length: 8 }, (_, i) => [TC[0] + r * Math.cos(i * Math.PI / 4), TC[1] + r * Math.sin(i * Math.PI / 4), zz]);
const tower = union([
  prism([[TX0, -TY], [TX1, -TY], [TX1, TY], [TX0, TY]], B, CORNICE - KR),
  hull([...sq(TX0, TX1, TY, CORNICE - KR - 0.01), ...sq(TX0 - KR, TX1 + KR, TY + KR, CORNICE)]),
  hull([...sq(TX0 - KR, TX1 + KR, TY + KR, CORNICE - 0.01), ...oct(SPIRE_R, SPIRE_BASE)]),
  hull([...oct(SPIRE_R, SPIRE_BASE - 0.01), [TC[0], TC[1], SPIRE_TOP]]),
]);

let solid = union([church, ...lisenen, tower]);

// ---------- vensters, galmgaten en deuren als blinde nissen ----------
// Nis in de muur p→q (tegen de klok in, dus buiten rechts) op afstand t van p,
// breedte w, van z0 tot de top z1 (spitse of afgeronde top als 45-gradenpunt).
const niche = ([p, q], t, w, z0, z1, depth = 0.35) => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], o = [e[1], -e[0]];
  const r = w / 2, pts = [];
  for (const [a, h] of [[-r, z0], [r, z0], [r, z1 - r], [0, z1], [-r, z1 - r]])
    for (const d of [-depth, 0.4]) pts.push([p[0] + e[0] * (t + a) + o[0] * d, p[1] + e[1] * (t + a) + o[1] * d, h]);
  return hull(pts);
};
const along = ([p, q], x) => (x - p[0]) / (q[0] - p[0]) * Math.hypot(q[0] - p[0], q[1] - p[1]); // afstand vanaf p bij x
const mid = ([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]) / 2;
const TW = [[TX0, TY], [TX0, -TY]], TS = [[TX0, -TY], [TX1, -TY]], TE = [[TX1, -TY], [TX1, TY]], TN = [[TX1, TY], [TX0, TY]];
const WEST = [NORTH[1], SOUTH[0]];
const cuts = [];
// Zuidgevel: drie grote spitsboogvensters (16e eeuw), twee kleine rondboogvensters westelijk.
for (const x of [-2.4, 2.3, 7.0]) cuts.push(niche(SOUTH, along(SOUTH, x), 1.5, z(5.2), z(9.0)));
cuts.push(niche(SOUTH, along(SOUTH, -10.3), 0.9, z(7.0), z(8.6)), niche(SOUTH, along(SOUTH, -7.6), 0.9, z(4.6), z(6.2)));
// Noordgevel: één groot spitsboogvenster, twee kleine boven elkaar bij de toren.
cuts.push(niche(NORTH, along(NORTH, 4.5), 1.5, z(5.2), z(9.0)));
cuts.push(niche(NORTH, along(NORTH, -5.3), 0.9, z(6.9), z(8.5)), niche(NORTH, along(NORTH, -5.3), 0.9, z(4.0), z(5.4)));
// Koor: spitsboogvensters in de vier schuine zijden, oostzijde dicht.
const F1c = [SOUTH[1], C12], F2c = [C12, C23], F4c = [C34, C45], F5c = [C45, NORTH[0]];
for (const f of [F1c, F2c, F4c, F5c]) cuts.push(niche(f, mid(f), 1.2, z(5.0), z(8.9)));
// Westgevel: deur onder de trap en de hoge deur naar het balkon; toren: oculus,
// twee galmgaten per zijde.
cuts.push(niche(WEST, WEST[0][1] / (WEST[0][1] - WEST[1][1]) * 2 * mid(WEST), 1.4, B, z(5.4)));
cuts.push(niche(TW, mid(TW), 1.0, z(10.0), z(12.0)));
for (const f of [TW, TS, TE, TN]) {
  if (f !== TE) cuts.push(niche(f, mid(f), 1.0, z(16.0), z(17.3))); // oostzijde: daar ligt de nok
  for (const s of [-0.75, 0.75]) cuts.push(niche(f, mid(f) + s, 0.95, z(18.45), z(20.2)));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,6..0,8 m buiten de muren (AHN-DTM: zuid +3,15, noord +2,7..2,85, west +3,0, oost +2,6).
const groundSamplePoints = [
  [-11, -6.1], [-5, -6.1], [1, -6.1], [7, -6.1],
  [-11, 5.5], [-5, 5.6], [1, 5.7], [7, 5.8],
  [-13.6, -3], [-13.6, 2.5], [16.2, 0],
];

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Torenkerk Winsum', origin: ORIGIN, xAxis: X_AXIS, groundOffsetMetres: -0.3, groundSamplePoints,
    replacesBuildings: ['NL.IMBAG.Pand.0053100000004638'],
    description: 'Middeleeuwse zaalkerk met zadeldak van 57 graden dat over het vijfzijdige koor in graten doorloopt, lisenen op de koorhoeken, spitsboog- en rondboogvensters als nissen, en een inpandige westtoren uit 1693 die door het dak steekt (schouders in de westgevel) met kraaglijst, uitlopende voet en achtzijdige spits; oorsprong midden in het schip op maaiveld, X-as oost langs de nok.',
    realWorld: {
      groundNapM: NAP0, eaveNapM: 9.6, ridgeNapM: 17.6, roofPitchDeg: 57.2, towerCorniceNapM: 21.0, spireBaseNapM: 22.6, spireTopNapM: 39.2,
      towerM: [+(TX1 - TX0).toFixed(2), 2 * TY], naveM: [23.1, 10.4], built: '12e eeuw (schip), 13e eeuw (koor), 1693 (toren)', rijksmonument: 39030,
    },
    sources: [
      'https://nl.wikipedia.org/wiki/Torenkerk',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/39030',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Winsum,_Groningen)',
      'https://www.openstreetmap.org/way/51882177',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000004638',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
