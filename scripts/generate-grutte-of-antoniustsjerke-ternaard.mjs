// Grutte of Antoniustsjerke (Grote Kerk, Hervormde kerk) in Ternaard: laatgotische eenbeukige
// kerk uit het begin van de zestiende eeuw (rijksmonument 38731) met negen traveeën, steunberen
// (vernieuwd 1792) en een vijfzijdige koorsluiting (halve tienhoek) onder een schilddak met vijf
// koorvlakken. Het schip heeft één zadeldak van 53 graden met een witte kroonlijst; de westgevel is
// een topgevel met witte deklijst en schoorsteenkoppen op de hoekpilasters. Voor de westgevel staat
// de neoclassicistische toren uit 1871 ("HERBOUWD 1871"): drie geledingen met banden, galmgaten,
// uurwerk en kroonlijst, en een leien achtkante naaldspits op een vierkante, ingezwenkte voet.
// Gebouwstelsel: u langs de nok naar het oosten (3,48 graden linksom van RD-oost, uit de noord- en
// zuidgevel in BAG/3D BAG), v 90 graden linksom (noord), z = 0 op het maaiveld (NAP +2,20, AHN
// dtm_05m). De oorsprong ligt in het midden van het schip op RD 193490, 599745,6.
import { union, hull, prism, rect, writeLandmark, scale } from './efteling-kit.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const slug = 'grutte-of-antoniustsjerke-ternaard';
// Vlakke onderkant 1,0 m onder het maaiveld: aan de oostkant zakt het maaiveld naar NAP +1,6.
const B = -1.0;
const GROUND = 2.2;                               // NAP-maaiveld langs de lange gevels (AHN dtm_05m)
const DEG = 3.48, axis = [+Math.cos(DEG * Math.PI / 180).toFixed(5), +Math.sin(DEG * Math.PI / 180).toFixed(5)];
const O = [193490, 599745.6];

// ---------- maten (BAG/3D BAG-contour, AHN dsm_05m; hoogtes boven NAP +2,20) ----------
const VC = -0.1, HALF = 6.3;                      // as van het schip (nok op v = -0,1), halve breedte
const NAVE = { u0: -11.74, u1: 13.6 };            // schip tussen westpartij en koor
const FRONT = { u0: -14.4, v0: -5.78, v1: 6.2 };  // westpartij met topgevel (zuidmuur 0,6 m terug)
const CHOIR = { c: [13.6, VC], R: 6.3 };          // halve tienhoek, oostzijde op u = 19,6
const RIDGE = 17.15 - GROUND;                     // nok NAP +17,15
const EAVE = 9.65 - GROUND;                       // bovenkant kroonlijst/bakgoot NAP +9,65
const PITCH = 1.34;                               // 53,3 graden (AHN, 3D BAG 54 graden)
const OUT = 0.35;                                 // uitsprong van de kroonlijst
const CORNICE = EAVE - 0.75;                      // onderkant kroonlijst (kraag van 45 graden)
const TOWER = { c: [-14.02, 0.01], half: 2.75, band1: 5.3, band2: 15.0, cornice: 19.5, top: 22.3 - GROUND };
const SPIRE = { broach: 24.0 - GROUND, apothem: 1.9, apex: 34.5 - GROUND };

const roofed = (poly, planes, z0 = B, z1 = 60) => {
  let s = prism(poly, z0, z1);
  for (const [a, b, c] of planes) { const n = Math.hypot(a, b, 1); s = s.trimByPlane([a / n, b / n, -1 / n], -c / n); }
  return s;
};
const raise = ([a, b, c], d) => [a, b, c + d];
// Dakvlakken als z = a u + b v + c: noord- en zuidvlak van het schip en vijf koorvlakken die op
// het middelpunt van de tienhoek samenkomen (de nok eindigt daar in vijf graten).
const north = [0, -PITCH, RIDGE + PITCH * VC];
const south = [0, PITCH, RIDGE - PITCH * VC];
const facetAngles = [-72, -36, 0, 36, 72].map((d) => d * Math.PI / 180);
const facetPlanes = facetAngles.map((t) => {
  const [cu, cv] = CHOIR.c, nu = Math.cos(t), nv = Math.sin(t);
  return [-PITCH * nu, -PITCH * nv, RIDGE + PITCH * (nu * cu + nv * cv)];
});
const roofPlanes = [north, south, ...facetPlanes];

// Grondvlak van schip plus koor (convex) en van de westpartij.
const choirPts = [90, 54, 18, -18, -54, -90].map((d) => {
  const t = d * Math.PI / 180;
  return [CHOIR.c[0] + CHOIR.R * Math.cos(t), CHOIR.c[1] + CHOIR.R * Math.sin(t)];
});
const naveRing = [[NAVE.u0, VC - HALF], ...choirPts.slice().reverse(), [NAVE.u0, VC + HALF]];
const frontRing = rect(FRONT.u0, FRONT.v0, NAVE.u0 + 0.01, FRONT.v1);
// Ring met een uitsprong d naar buiten (alleen voor convexe ringen).
const offsetRing = (ring, d) => {
  const n = ring.length, out = [];
  for (let i = 0; i < n; i++) {
    const p = ring[(i + n - 1) % n], q = ring[i], r = ring[(i + 1) % n];
    const e1 = [q[0] - p[0], q[1] - p[1]], e2 = [r[0] - q[0], r[1] - q[1]];
    const l1 = Math.hypot(...e1), l2 = Math.hypot(...e2);
    const n1 = [e1[1] / l1, -e1[0] / l1], n2 = [e2[1] / l2, -e2[0] / l2];
    const m = [n1[0] + n2[0], n1[1] + n2[1]], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    out.push([q[0] + m[0] * k, q[1] + m[1] * k]);
  }
  return out;
};
const ccwRing = (pts) => { let a = 0; pts.forEach(([x0, y0], i) => { const [x1, y1] = pts[(i + 1) % pts.length]; a += x0 * y1 - x1 * y0; }); return a > 0 ? pts : [...pts].reverse(); };

// ---------- schip, koor en westpartij ----------
const naveWalls = prism(naveRing, B, CORNICE + 0.5);
// Westpartij: muren tot onder de dakvlakken, zodat de westgevel een topgevel is.
const frontWalls = roofed(frontRing, [north, south]);
// Kroonlijst: kraag van 45 graden vanaf de muur, dan de lijst tot net boven de bakgoot.
const naveOut = offsetRing(ccwRing(naveRing), OUT);
const naveCornice = union([
  hull([...ccwRing(naveRing).map(([u, v]) => [u, v, CORNICE]), ...naveOut.map(([u, v]) => [u, v, CORNICE + OUT])]),
  prism(naveOut, CORNICE + OUT, EAVE),
]).subtract(prism(rect(NAVE.u0 - 2, -20, NAVE.u0, 20), B, 60));
const frontCornice = (v, s) => union([
  hull([[FRONT.u0, v, CORNICE], [NAVE.u0 + 0.3, v, CORNICE], [FRONT.u0, v + s * OUT, CORNICE + OUT], [NAVE.u0 + 0.3, v + s * OUT, CORNICE + OUT],
    [FRONT.u0, v - s * 0.3, CORNICE], [NAVE.u0 + 0.3, v - s * 0.3, CORNICE], [FRONT.u0, v - s * 0.3, EAVE], [NAVE.u0 + 0.3, v - s * 0.3, EAVE],
    [FRONT.u0, v + s * OUT, EAVE], [NAVE.u0 + 0.3, v + s * OUT, EAVE]]),
]);
const frontCornices = [frontCornice(FRONT.v0, -1), frontCornice(FRONT.v1, 1)];
// Dak over schip, koor en westpartij, met het overstek van de kroonlijst.
const roofRing = [[FRONT.u0, FRONT.v0 - OUT], [NAVE.u0, FRONT.v0 - OUT], [NAVE.u0, VC - HALF - OUT],
  ...naveOut.filter(([u]) => u > NAVE.u0 + 0.1), [FRONT.u0, VC + HALF + OUT]];
const roof = roofed(roofRing, roofPlanes, EAVE - 0.6);
// Deklijst op de westgevel, 0,3 m boven het dakvlak.
const coping = roofed(rect(FRONT.u0 - 0.15, FRONT.v0 - 0.15, FRONT.u0 + 0.5, FRONT.v1 + 0.15), [raise(north, 0.3), raise(south, 0.3)], EAVE - 0.6);
// Hoekpilasters van de westpartij met een schoorsteenkop boven de kroonlijst.
const P = 0.25, PW = 0.9;
const pilasters = [
  prism(rect(FRONT.u0 - P, FRONT.v0 - P, FRONT.u0 + PW - P, FRONT.v0 + PW - P), B, CORNICE + 0.05),
  prism(rect(FRONT.u0 - P, FRONT.v1 - PW + P, FRONT.u0 + PW - P, FRONT.v1 + P), B, CORNICE + 0.05),
];
const chimneys = [
  prism(rect(FRONT.u0 - 0.1, FRONT.v0 + 0.1, FRONT.u0 + 0.9, FRONT.v0 + 1.1), CORNICE, EAVE + 2.1),
  prism(rect(FRONT.u0 - 0.1, FRONT.v1 - 1.1, FRONT.u0 + 0.9, FRONT.v1 - 0.1), CORNICE, EAVE + 2.1),
];

// ---------- steunberen ----------
// Steunbeer van 0,9 m breed in punt p op de muur met buitennormaal n: onderste deel 0,9 m diep tot
// 2,4 m, een versnijding naar 0,6 m, het bovenste deel tot 4,8 m en een schuine afdekking tot 6,0 m.
const buttress = ([pu, pv], [nu, nv]) => {
  const t = [-nv, nu], w = 0.45;
  const P3 = (a, d, z) => [pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, z];
  const block = (d0, z0, d1, z1, d1top = d0) => hull([-w, w].flatMap((a) => [P3(a, -0.3, z0), P3(a, d0, z0), P3(a, -0.3, z1), P3(a, d1top, z1)]));
  return union([
    block(0.9, B, 0.9, 2.4),
    hull([-w, w].flatMap((a) => [P3(a, -0.3, 2.39), P3(a, 0.9, 2.39), P3(a, -0.3, 2.8), P3(a, 0.6, 2.8)])),
    block(0.6, 2.79, 0.6, 4.8),
    hull([-w, w].flatMap((a) => [P3(a, -0.3, 4.79), P3(a, 0.6, 4.79), P3(a, -0.3, 6.0), P3(a, 0, 6.0)])),
  ]);
};
const BAY = (NAVE.u1 - NAVE.u0) / 8;
const buttressU = Array.from({ length: 8 }, (_, k) => NAVE.u0 + BAY * (k + 1));
const buttresses = [];
for (const u of buttressU) {
  const uu = Math.min(u, NAVE.u1 - 0.46);
  buttresses.push(buttress([uu, VC - HALF], [0, -1]), buttress([uu, VC + HALF], [0, 1]));
}
for (const d of [54, 18, -18, -54]) {
  const t = d * Math.PI / 180;
  buttresses.push(buttress([CHOIR.c[0] + CHOIR.R * Math.cos(t), CHOIR.c[1] + CHOIR.R * Math.sin(t)], [Math.cos(t), Math.sin(t)]));
}

// ---------- vensters en deuren als blinde nissen ----------
// p = punt op de gevel, n = buitennormaal, breedte w, van z0 tot een spitse top op z1.
const niche = ([pu, pv], [nu, nv], w, z0, z1, depth = 0.35) => {
  const r = w / 2, t = [-nv, nu], pts = [];
  for (const [a, b] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [0.4, -depth]) pts.push([pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, b]);
  return hull(pts);
};
// Ruitvormige nis voor een oculus of uurwerk (overal 45 graden).
const diamond = ([pu, pv], [nu, nv], s, zc, depth = 0.3) => {
  const t = [-nv, nu], pts = [];
  for (const [a, b] of [[0, -s / 2], [s / 2, 0], [0, s / 2], [-s / 2, 0]])
    for (const d of [0.4, -depth]) pts.push([pu + t[0] * a + nu * d, pv + t[1] * a + nv * d, zc + b]);
  return hull(pts);
};
const cuts = [];
const bayC = Array.from({ length: 8 }, (_, k) => NAVE.u0 + BAY * (k + 0.5));
// Zuidgevel: rondboogdeur in de westelijke travee, spitsboogvensters in de andere, het oostelijkste
// venster breder en lager.
cuts.push(niche([bayC[0], VC - HALF], [0, -1], 1.4, 0, 3.4, 0.4));
for (let k = 1; k < 7; k++) cuts.push(niche([bayC[k], VC - HALF], [0, -1], 1.3, 2.6, 6.0));
cuts.push(niche([bayC[7], VC - HALF], [0, -1], 1.9, 1.8, 6.2));
// Noordgevel: dichtgezette vensters in alle traveeën, twee open vensters in het oosten.
for (let k = 0; k < 8; k++) cuts.push(niche([bayC[k], VC + HALF], [0, 1], 1.3, k >= 6 ? 2.4 : 2.8, 6.0, k >= 6 ? 0.4 : 0.3));
// Koor: spitsboogvensters in de schuine vlakken naast het schip, kleine nissen in de volgende.
const apo = CHOIR.R * Math.cos(Math.PI / 10);
for (const d of [72, -72, 36, -36]) {
  const t = d * Math.PI / 180, p = [CHOIR.c[0] + apo * Math.cos(t), CHOIR.c[1] + apo * Math.sin(t)];
  cuts.push(Math.abs(d) === 72 ? niche(p, [Math.cos(t), Math.sin(t)], 1.5, 2.4, 6.0) : niche(p, [Math.cos(t), Math.sin(t)], 1.0, 1.4, 3.8, 0.3));
}
// Westpartij: hoge spitsboognis met een oculus op de zuid- en noordgevel.
for (const [v, s] of [[FRONT.v0, -1], [FRONT.v1, 1]]) {
  const p = [(FRONT.u0 + NAVE.u0) / 2 - 0.1, v];
  cuts.push(niche(p, [0, s], 1.4, 1.0, 6.3, 0.35), diamond(p, [0, s], 1.0, 2.6, 0.6));
}

// ---------- toren (1871) ----------
const T = TOWER.half;
const sq = (h, z) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]];
const band = (z0, out, h) => union([hull([...sq(T, z0), ...sq(T + out, z0 + out)]), prism(rect(-T - out, -T - out, T + out, T + out), z0 + out, z0 + out + h)]);
const tParts = [
  prism(rect(-T - 0.12, -T - 0.12, T + 0.12, T + 0.12), B, 0.6),          // plint
  prism(rect(-T, -T, T, T), B, TOWER.cornice + 0.01),
  band(TOWER.band1 - 0.15, 0.15, 0.2),                                      // band boven de ingangsgeleding
  band(TOWER.band2 - 0.25, 0.25, 0.3),                                      // tandlijst onder de klokgeleding
  band(TOWER.cornice, 0.4, TOWER.top - TOWER.cornice - 0.4),               // kroonlijst
];
// Spits: vierkante, ingezwenkte voet binnen de kroonlijst naar een achtkant, dan de achtkante naald.
const oct = (a, z) => { const R = a / Math.cos(Math.PI / 8); return Array.from({ length: 8 }, (_, k) => [R * Math.cos(Math.PI / 8 + k * Math.PI / 4), R * Math.sin(Math.PI / 8 + k * Math.PI / 4), z]); };
tParts.push(hull([...sq(T + 0.1, TOWER.top - 0.01), ...sq(T - 0.35, TOWER.top + 0.5), ...oct(SPIRE.apothem, SPIRE.broach)]));
tParts.push(hull([...oct(SPIRE.apothem, SPIRE.broach - 0.01), [0, 0, SPIRE.apex]]));
let tower = union(tParts);
const tCuts = [];
const faces = [[[-T, 0], [-1, 0]], [[0, -T], [0, -1]], [[0, T], [0, 1]], [[T, 0], [1, 0]]];
for (const [p, n] of faces) {
  const t = [-n[1], n[0]];
  // Twee galmgaten per zijde en het uurwerk (niet op de oostzijde onder de nok).
  for (const s of [-0.95, 0.95]) tCuts.push(niche([p[0] + t[0] * s, p[1] + t[1] * s], n, 0.9, 15.9, 18.7, 0.4));
  if (n[0] !== 1) tCuts.push(diamond(p, n, 1.2, 13.0, 0.3));
}
// Westzijde: rondboogdeur, venster boven de band en een oculus.
tCuts.push(niche([-T, 0], [-1, 0], 1.4, 0, 3.5, 0.4));
tCuts.push(niche([-T, 0], [-1, 0], 1.1, 6.0, 8.0, 0.35));
tCuts.push(diamond([-T, 0], [-1, 0], 1.0, 10.4, 0.3));
tower = tower.subtract(union(tCuts)).translate([TOWER.c[0], TOWER.c[1], 0]);

let solid = union([naveWalls, frontWalls, naveCornice, ...frontCornices, roof, coping, ...pilasters, ...chimneys, ...buttresses]);
solid = union([solid.subtract(union(cuts)), tower]);

if (process.argv.includes('--components')) for (const c of solid.decompose()) console.log('component', c.volume(), c.boundingBox());

// Maaiveldpunten 0,6–1 m buiten de lange gevels (tussen de steunberen), voor de toren en bij het koor
// (AHN NAP +2,1..2,3; het maaiveld ten oosten van het koor zakt naar NAP +1,6 en blijft erbuiten).
const groundSamplePoints = [
  [-12, 7.0], [-5, 7.0], [2, 7.0], [9, 7.0],
  [bayC[0], -7.3], [bayC[2], -7.3], [bayC[4], -7.3], [bayC[6], -7.3],
  [-17.6, 0], [-15.5, 3.6], [-15.5, -3.6],
].map(([u, v]) => [+u.toFixed(2), +v.toFixed(2)]);

await writeLandmark({
  slug, base: B, nodes: [['building:kerk', solid]],
  catalog: {
    name: 'Grutte of Antoniustsjerke Ternaard', origin: O, xAxis: axis, groundOffsetMetres: -0.45,
    groundSamplePoints, groundHeight: +(GROUND + 43.7).toFixed(2),
    replacesBuildings: ['NL.IMBAG.Pand.0058100000217723'],
    description: 'Grote of Sint-Antoniuskerk Ternaard (begin 16e eeuw, toren 1871): eenbeukige kerk met steunberen, vijfzijdige koorsluiting onder schilddak, westpartij met topgevel en neoclassicistische toren met achtkante naaldspits; oorsprong in het midden van het schip, x langs de nok naar het oosten.',
    realWorld: { groundNapM: GROUND, eaveNapM: 9.65, ridgeNapM: 17.15, roofPitchDeg: 53.3, towerCorniceNapM: 22.3, spireApexNapM: 34.5, naveWidthM: 12.6, lengthM: 36.4, towerM: 5.5, built: 'begin 16e eeuw', towerBuilt: 1871 },
    sources: [
      'https://nl.wikipedia.org/wiki/Grote_Kerk_(Ternaard)',
      'https://reliwiki.nl/index.php/Ternaard,_Tsjerkestrjitte_1_-_Grutte_Tsjerke',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38731',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_en_kerkhof_-_Ternaard_-_20345966_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Zuid-oostgevel_-_Ternaard_-_20207680_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Exterieur_noord-oostgevel_-_Ternaard_-_20207681_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Kerk_Ternaard.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000217723',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
const i = process.argv.indexOf('--out'), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, '../models'), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) { if (target === scale) continue; const result = Buffer.from(input); result.fill(0, 0, 80); result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, 'ascii'); for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); } await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result); }
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, 'utf8'));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
