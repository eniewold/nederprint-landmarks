// Sint-Vituskerk Winschoten (Alfred Tepe, 1880): kleine neogotische
// driebeukige pseudobasiliek aan de Langestraat. Steil zadeldak (57 graden)
// over het middenschip dat aan de oostkant doorloopt over een driezijdige
// koorsluiting (3/8 achthoek) met schilddakvlakken, lessenaarsdaken (32
// graden) over de zijbeuken die 0,6 m onder de goot van het middenschip
// aansluiten, een westtoren met versnijding, overstekende kroonlijst en een
// achtzijdige leien spits op een uitlopende voet, een achtzijdige traptoren in
// de noordwesthoek, een sacristie met schilddak tegen de zuidoosthoek en een
// lage platte aanbouw aan de noordzijde (zelfde BAG-pand).
//
// Gebouwstelsel: x langs de nok van de toren (zuidwest) naar het koor
// (noordoost), y naar het noordwesten, z = NAP - 2,70 m (maaiveld langs de
// zuidgevel; het plein voor de toren ligt op NAP +2,85, de oostkant op +2,5).
// Maten: BAG-contour (muren, koor, traptoren, aanbouw), 3D BAG LoD2.2
// (dakhellingen), AHN-DSM 0,5 m (nok, goten, toren, spits), foto's op
// Wikimedia Commons (gevelindeling toren, traptoren, zijbeukgevel).
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'sint-vituskerk-winschoten', B = -0.3, NAP0 = 2.7;
const ORIGIN = [265287, 574449], TH = 55.1 * Math.PI / 180, X_AXIS = [+Math.cos(TH).toFixed(5), +Math.sin(TH).toFixed(5)];

// z <= a*x + b*y + c voor elk vlak [a, b, c]
const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const ridgeY = (x0, h, k) => [[-k, 0, h + k * x0], [k, 0, h - k * x0]]; // nok evenwijdig aan y op x = x0
const ngon = (cx, cy, apothem, n, phase = Math.PI / n) => {
  const r = apothem / Math.cos(Math.PI / n);
  return Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)]);
};

// ---------- middenschip met koorsluiting ----------
// Nok NAP +16,75 op y = 1,6; helling 57 graden; goot NAP +12,05.
const AXIS_Y = 1.6, RIDGE = 16.75 - NAP0, K = 1.56, S_NAVE = -1.45, N_NAVE = 4.65, HALF = (N_NAVE - S_NAVE) / 2;
const EAVE = RIDGE - K * HALF;
// Koor: 3/8 achthoek om (12,9; 1,6), apothema = halve schipbreedte.
const AC = [12.9, AXIS_Y], AR = HALF / Math.cos(Math.PI / 8), CHORD = HALF * Math.tan(Math.PI / 8);
const naveFoot = [[-11.0, S_NAVE], [AC[0] + CHORD, S_NAVE], [AC[0] + HALF, AC[1] - CHORD], [AC[0] + HALF, AC[1] + CHORD], [AC[0] + CHORD, N_NAVE], [-11.0, N_NAVE]];
// Dakvlak boven de gevel met buitennormaal theta (graden): goot op het apothema.
const facePlane = (deg) => {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  return [-K * c, -K * s, EAVE + K * (HALF + AC[0] * c + AC[1] * s)];
};
const nave = roofed(naveFoot, [-90, -45, 0, 45, 90].map(facePlane));

// Dakkapellen op beide schipdakvlakken (AHN-DSM-pieken bij x = 2,4).
const dormer = (side) => {
  const y0 = AXIS_Y + side * 1.0, y1 = AXIS_Y + side * 2.5;
  return roofed(rect(1.8, Math.min(y0, y1), 3.0, Math.max(y0, y1)), ridgeY(2.4, 14.6 - NAP0, 1.0), EAVE - 2);
};

// ---------- zijbeuken: lessenaarsdak, goot NAP +9,55, aansluiting +11,5 ----------
const AISLE_EAVE = 9.55 - NAP0, KA = 0.62;
const southAisle = roofed(rect(-15.5, -4.6, 10.3, S_NAVE + 0.05), [[0, KA, AISLE_EAVE + KA * 4.6]]);
const northAisle = roofed(rect(-10.1, N_NAVE - 0.05, 10.3, 7.85), [[0, -KA, AISLE_EAVE + KA * 7.85]]);
// Zuidelijke zijbeukgevel naast de toren met horizontale borstwering (NAP +11,1).
const southFront = prism(rect(-15.5, -4.6, -14.7, S_NAVE), B, 11.1 - NAP0);
// Steunbeer aan de noordgevel en op de noordoosthoek van de noordbeuk.
const buttress = (x0, x1, y0, y1, top, slope, along = 'y', sign = 1) => {
  const edge = along === 'y' ? (sign > 0 ? y1 : y0) : (sign > 0 ? x1 : x0);
  const plane = along === 'y' ? [0, -sign * slope, top + sign * slope * edge] : [-sign * slope, 0, top + sign * slope * edge];
  return roofed(rect(x0, y0, x1, y1), [plane]);
};
const aisleButtresses = [
  buttress(-6.3, -5.2, 7.5, 8.7, 4.6, 1.6, 'y', 1),
  buttress(10.0, 10.95, 7.2, 8.45, 4.6, 1.6, 'y', 1),
];

// ---------- westtoren ----------
// Onderbouw 5,36 m (BAG), versnijding op 11,5 m naar 4,9 m, kroonlijst NAP
// +21,0 met 0,3 m overstek, achtzijdige spits tot NAP +37,5 (AHN-DSM).
const T = [-13.52, 1.33], TL = 2.68, TU = 2.45, SET = 11.5, CORN0 = 17.65, CORN = 21.0 - NAP0, TC = 2.75;
const SPIRE_BASE = 22.4 - NAP0, SPIRE_TOP = 37.5 - NAP0, SPIRE_APO = 1.95;
const sq = (h, z) => [[T[0] - h, T[1] - h, z], [T[0] + h, T[1] - h, z], [T[0] + h, T[1] + h, z], [T[0] - h, T[1] + h, z]];
const tower = union([
  prism(rect(T[0] - TL, T[1] - TL, T[0] + TL, T[1] + TL), B, SET),
  hull([...sq(TL, SET - 0.01), ...sq(TU, SET + TL - TU)]),
  prism(rect(T[0] - TU, T[1] - TU, T[0] + TU, T[1] + TU), SET, CORN0 + 0.1),
  hull([...sq(TU, CORN0), ...sq(TC, CORN0 + TC - TU), ...sq(TC, CORN)]),
  // uitlopende voet van de spits over de kroonlijst en de achtzijdige naald
  hull([...sq(TC, CORN - 0.05), ...ngon(T[0], T[1], SPIRE_APO, 8, Math.PI / 8).map(([x, y]) => [x, y, SPIRE_BASE]), [T[0], T[1], SPIRE_TOP]]),
]);
// Achtzijdige traptoren in de hoek van toren en noordbeuk, leien dakje.
const ST = [-11.8, 4.55], STA = 1.3, ST_TOP = 14.75 - NAP0, ST_PEAK = 16.95 - NAP0;
const turret = union([
  prism(ngon(ST[0], ST[1], STA, 8), B, ST_TOP),
  hull([...ngon(ST[0], ST[1], STA, 8).map(([x, y]) => [x, y, ST_TOP - 0.05]), [ST[0], ST[1], ST_PEAK]]),
]);

// ---------- sacristie (schilddak) en noordelijke aanbouw (plat) ----------
const SAC = [10.25, -4.6, 14.85, S_NAVE + 0.05], SAC_EAVE = 7.0 - NAP0, KS = 1.6;
const sacristy = roofed(rect(...SAC), [
  [KS, 0, SAC_EAVE - KS * SAC[0]], [-KS, 0, SAC_EAVE + KS * SAC[2]],
  [0, KS, SAC_EAVE - KS * SAC[1]], [0, -KS, SAC_EAVE + KS * SAC[3]],
]);
const annex = union([
  prism(rect(-1.1, 7.6, 5.0, 11.9), B, 5.55 - NAP0),
  prism(rect(4.9, 7.6, 8.45, 8.95), B, 5.55 - NAP0),
  prism(rect(8.4, 7.6, 10.03, 10.4), B, 6.0 - NAP0),
]);

// Steunberen op de hoeken van de koorsluiting, radiaal, met schuine kop.
const apseButtresses = [-67.5, -22.5, 22.5, 67.5].map((d) =>
  roofed(rect(AR - 0.4, -0.3, AR + 0.75, 0.3), [[-1.6, 0, 5.4 + 1.6 * (AR + 0.75)]]).rotate([0, 0, d]).translate([AC[0], AC[1], 0]));

let solid = union([nave, dormer(1), dormer(-1), southAisle, northAisle, southFront, ...aisleButtresses, tower, turret, sacristy, annex, ...apseButtresses]);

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
    const a = r * Math.cos(2 * Math.PI * i / 16), z = zc + r * Math.sin(2 * Math.PI * i / 16);
    pts.push([x + a * t[0] - d * n[0], y + a * t[1] - d * n[1], z]);
  }
  return hull(pts);
};
const cuts = [];
// toren: portaal en groot spitsboogvenster in de westgevel
const tw = T[0] - TL, uw = T[0] - TU;
cuts.push(niche(tw, T[1], 180, 1.8, 0, 3.9, 0.5), niche(tw, T[1], 180, 2.2, 5.3, 10.2, 0.4));
// klokgeleding: wijzerplaat op west, noord en zuid; galmgeleding met vier spitsbogen per zijde
for (const [x, y, deg] of [[uw, T[1], 180], [T[0] + TU, T[1], 0], [T[0], T[1] + TU, 90], [T[0], T[1] - TU, -90]]) {
  const t = [-Math.sin(deg * Math.PI / 180), Math.cos(deg * Math.PI / 180)];
  for (const s of [-1.65, -0.55, 0.55, 1.65]) cuts.push(niche(x + s * t[0], y + s * t[1], deg, 0.75, 14.5, 17.2, 0.3));
  if (deg !== 0) cuts.push(roundNiche(x, y, deg, 0.7, 13.1, 0.25));
}
// zijbeuken
for (const x of [-13.1, -8.9, -4.6, -0.3, 4.0, 8.2]) cuts.push(niche(x, -4.6, -90, 1.3, 2.8, 6.0));
for (const x of [-8.2, -3.3]) cuts.push(niche(x, 7.85, 90, 1.3, 2.8, 6.0));
for (const x of [1.0, 3.6]) cuts.push(niche(x, 7.85, 90, 1.2, 3.6, 6.1));
cuts.push(niche(-15.5, -3.0, 180, 1.4, 3.0, 6.4), niche(-10.1, 6.6, 180, 1.1, 3.0, 6.0));
// koor: drie vensters in de sluiting, één in de noordwand
for (const d of [-45, 0, 45]) {
  const a = d * Math.PI / 180;
  cuts.push(niche(AC[0] + HALF * Math.cos(a), AC[1] + HALF * Math.sin(a), d, 1.2, d < 0 ? 5.0 : 3.6, 8.3));
}
cuts.push(niche(12.0, N_NAVE, 90, 1.2, 4.0, 8.3));
// sacristie en aanbouw
cuts.push(niche(12.5, -4.6, -90, 1.0, 1.0, 3.4), niche(SAC[2], -3.0, 0, 0.9, 1.0, 3.4));
for (const x of [0.6, 3.4]) cuts.push(niche(x, 11.9, 90, 1.1, 0.8, 2.0, 0.3, false));
solid = solid.subtract(union(cuts));

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());
// Maaiveldpunten 0,6-1 m buiten de muren: zuidgevel, noordgevel, plein voor de toren en oostkant.
const pts = [[-14, -5.4], [-6, -5.4], [2, -5.4], [8, -5.4], [12.5, -5.4], [-8, 8.6], [-3, 8.6], [7, 9.6], [-17.1, 0], [-17.1, 3], [16.9, 1.6], [12, 5.5]];
await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Sint-Vituskerk Winschoten', origin: ORIGIN, xAxis: X_AXIS, groundOffsetMetres: -0.3, groundSamplePoints: pts,
    replacesBuildings: ['NL.IMBAG.Pand.1895100000008458'],
    description: 'Neogotische pseudobasiliek van Alfred Tepe (1880): steil zadeldak met driezijdige koorsluiting, lessenaarsdaken over de zijbeuken, westtoren met achtzijdige leien spits, achtzijdige traptoren, sacristie met schilddak en platte aanbouw; x van toren naar koor, z = NAP - 2,70 m.',
    realWorld: { groundNapM: NAP0, naveRidgeNapM: 16.75, naveEaveNapM: +(EAVE + NAP0).toFixed(2), aisleEaveNapM: 9.55, aisleTopNapM: 11.5, towerCorniceNapM: 21.0, spireTopNapM: 37.5, stairTurretTopNapM: 16.95, sacristyTopNapM: +(SAC_EAVE + NAP0 + KS * (SAC[3] - SAC[1]) / 2).toFixed(2) },
    sources: [
      'https://nl.wikipedia.org/wiki/Sint-Vituskerk_(Winschoten)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000008458',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Winschoten)',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80); for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); } const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8')); j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])]; await writeFile(mf, JSON.stringify(j, null, 2));
