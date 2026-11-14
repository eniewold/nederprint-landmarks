// Kerk van Eenrum (Fabianus en Sebastianuskerk, gemeente Het Hogeland): laatromaanse bakstenen
// zaalkerk uit de 13e eeuw met een zadeldak van leien dat aan de oostkant in een schild afloopt.
// De langsgevels hebben zes traveeën tussen lisenen, elk met een hoog rondboogvenster; de
// oostgevel heeft drie rondboogvensters, het middelste het hoogst. De dakvoet is opgewipt: vlak
// boven de goot loopt het dak flauwer dan de 53 graden van de hoofdvlakken. Tegen de westgevel
// staat de toren van Adam van Collen (1652): een vierkante schacht in vier geledingen met een
// rondboogdeur op het westen, hoge vensters, kleine vensters en per zijde twee galmgaten, een
// steile afgeknotte tentkap van leien, een achtkante bakstenen lantaarn met rondboognissen, een
// koperen koepel, een open ijzeren kroon en een naald met haan.
//
// Gebouwstelsel: +X (u) langs de nok naar het oosten (4,7 graden ten noorden van oost, uit de nok in
// het AHN en de langsgevels van BAG-pand 1663100000005850), +Y (v) naar het noorden; z = 0 op het
// maaiveld rond de kerk, NAP +5,30 m (AHN dtm_05m 5,2 tot 5,4 langs zuid- en oostgevel, 4,8 voor de
// torendeur). Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (planfits) en de 3D BAG;
// geledingen, vensters, galmgaten, lantaarn, koepel en kroon geschat uit foto's op Wikimedia
// Commons (RCE-reeks 20067500-20067515 en 20364495-20364499).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "fabianus-en-sebastianuskerk-eenrum";
const B = -0.3;
const GROUND_NAP = 5.3;
const nap = (h) => h - GROUND_NAP;
const ORIGIN = [226458.5, 598140.6];
const AXIS_DEG = 4.7;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c (z in modelhoogte).
const roofed = (poly, planes, z0 = B, top = 60) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Vlak in NAP door (u0, v0) met hellingen a, b, omgezet naar modelhoogte.
const planeNap = (a, b, u0, v0, h) => [a, b, nap(h) - a * u0 - b * v0];

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- schip: 38,1 x 11,3 m (BAG), de langsgevels lopen 0,2 m uit elkaar naar het westen ----------
const U_W = -19.3, U_E = 18.85;
const nave = [[U_W, -5.42], [18.82, -5.13], [18.87, 5.99], [U_W, 6.09]];
const OVER = 0.3;
const extPoly = [[U_W, -5.42 - OVER], [18.82 + OVER, -5.13 - OVER], [18.87 + OVER, 5.99 + OVER], [U_W, 6.09 + OVER]];
// AHN-planfits over u -12..12: zuid z = 20,958 + 1,375 v, noord z = 20,996 - 1,317 v (53,5 en 52,8
// graden, rms 0,33 en 0,14 m); nok NAP +20,98 m op v = 0,03. Schild oost 1,25 m per m (51,3 graden)
// vanaf het nokeinde op u = 13,1. Opgewipte dakvoet 0,6 m per m (31 graden): noord vanaf v = 5,1
// (AHN 14,13 m op v = 5,5 en 13,68 m op de goot), zuid vanaf v = -4,6, oost vanaf u = 18,4.
const mainPlanes = [
  planeNap(0, 1.375, 0, 0, 20.958),
  planeNap(0, -1.317, 0, 0, 20.996),
  planeNap(-1.25, 0, 13.1, 0, 20.98),
];
const flarePlanes = [
  planeNap(0, 0.6, 0, -4.6, 14.63),
  planeNap(0, -0.6, 0, 5.5, 14.13),
  planeNap(-0.6, 0, 18.5, 0, 14.3),
];
// Laagste goot (noord, v = 6,39) op NAP +13,59 m; onderkant van de goot 0,25 m lager.
const FASCIA = nap(14.13 - 0.6 * (6.09 + OVER - 5.5) - 0.25);
const walls = prism(nave, B, FASCIA + 0.05);
const roof = union([roofed(extPoly, mainPlanes), roofed(extPoly, flarePlanes)]).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...nave.map(([u, v]) => [u, v, FASCIA - OVER]), ...extPoly.map(([u, v]) => [u, v, FASCIA + 0.01])]);

// Lisenen (0,8 m breed, 0,2 m voor de gevel) tussen de zes traveeën en op de oosthoeken.
const PIL_W = 0.8, PIL_D = 0.2, PIL_TOP = FASCIA - 0.05;
const BAY = (U_E - U_W) / 6;
const wallV = (side, u) => (side < 0 ? -5.42 + ((u - U_W) / (18.82 - U_W)) * (5.42 - 5.13) : 6.09 - ((u - U_W) / (18.87 - U_W)) * (6.09 - 5.99));
const pilasters = [];
for (const s of [-1, 1]) {
  for (let k = 1; k < 6; k++) {
    const u = U_W + k * BAY, v = wallV(s, u);
    pilasters.push(prism(rect(u - PIL_W / 2, s < 0 ? v - PIL_D : v - 0.1, u + PIL_W / 2, s < 0 ? v + 0.1 : v + PIL_D), B, PIL_TOP));
  }
  // oosthoek: lisene om de hoek
  const v = wallV(s, U_E);
  pilasters.push(prism(rect(U_E - PIL_W, s < 0 ? v - PIL_D : v - 0.1, U_E + PIL_D, s < 0 ? v + 0.1 : v + PIL_D), B, PIL_TOP));
  pilasters.push(prism(rect(U_E - 0.1, s < 0 ? v - PIL_D : v + 0.1 - PIL_W - PIL_D, U_E + PIL_D, s < 0 ? v + PIL_W : v + PIL_D), B, PIL_TOP));
}

// ---------- toren (1652): 7,05 x 7,35 m (BAG) tegen de westgevel ----------
// Vier geledingen met een terugsprong van 0,12 m op elke waterlijst; kroonlijst op NAP +30,8 m
// (3D BAG 30,85-30,94, foto); afgeknotte tentkap van 66 graden tot de achtkant op NAP +34,3 m;
// achtkant 4,7 m over de vlakken tot NAP +39,9 m (AHN-plateau en 3D BAG 39,8); koepel tot
// NAP +42,8 m (AHN-ring 41,5-42,9); kroon tot NAP +46,0 m (AHN 45-46,8); naald tot NAP +50,5 m
// (AHN-maximum 50,0 in een cel van 0,5 m).
const T = { u: -22.525, v: 0.45, hu: 3.525, hv: 3.67 };
const SET = 0.12;
const STAGES = [B, 9.0, 15.5, 19.5, nap(30.8)];
const shaftParts = [];
for (let k = 0; k < 4; k++) {
  const d = k * SET;
  shaftParts.push(prism(rect(-T.hu + d, -T.hv + d, T.hu - d, T.hv - d), STAGES[k], STAGES[k + 1] + 0.01));
}
const T_TOP = STAGES[4];
const tw = { hu: T.hu - 3 * SET, hv: T.hv - 3 * SET };
const T_OVER = 0.3;
const tExt = rect(-tw.hu - T_OVER, -tw.hv - T_OVER, tw.hu + T_OVER, tw.hv + T_OVER);
const tKraag = hull([...rect(-tw.hu, -tw.hv, tw.hu, tw.hv).map(([x, y]) => [x, y, T_TOP - T_OVER]), ...tExt.map(([x, y]) => [x, y, T_TOP + 0.01])]);
const KP = 2.3, P_EDGE = T_TOP + 0.1;
const tentkap = roofed(
  tExt,
  [
    [KP, 0, P_EDGE + KP * (tw.hu + T_OVER)],
    [-KP, 0, P_EDGE + KP * (tw.hu + T_OVER)],
    [0, KP, P_EDGE + KP * (tw.hv + T_OVER)],
    [0, -KP, P_EDGE + KP * (tw.hv + T_OVER)],
  ],
  T_TOP - 0.5,
).trimByPlane([0, 0, 1], T_TOP);

// Achthoek met vlakken langs de assen.
const oct = (apo, z) => Array.from({ length: 8 }, (_, k) => {
  const a = ((k * 45 + 22.5) * Math.PI) / 180, r = apo / Math.cos(Math.PI / 8);
  return [r * Math.cos(a), r * Math.sin(a), z];
});
const O_APO = 2.35, O_BASE = nap(34.3) - 0.8, O_TOP = nap(39.9);
const octagon = prism(oct(O_APO, 0).map(([x, y]) => [x, y]), O_BASE, O_TOP - 0.24);
const oKraag = hull([...oct(O_APO, O_TOP - 0.25), ...oct(O_APO + 0.25, O_TOP)]);
// Koepel: bol, achtkant, van de kroonlijst tot de voet van de kroon.
const D_TOP = nap(42.8);
const dome = hull([
  ...oct(O_APO + 0.25, O_TOP - 0.01),
  ...oct(2.55, O_TOP + 0.7),
  ...oct(2.3, O_TOP + 1.4),
  ...oct(1.85, O_TOP + 2.1),
  ...oct(1.35, D_TOP - 0.3),
  ...oct(0.95, D_TOP),
]);
// Open ijzeren kroon als dicht achtkant van 1,5 m, met een uitkragende rand (45 graden) en een
// naald met bol en haan.
const C_TOP = nap(45.6);
const crown = prism(oct(0.75, 0).map(([x, y]) => [x, y]), D_TOP - 0.2, C_TOP);
const crownRim = hull([...oct(0.75, C_TOP - 0.2), ...oct(0.95, C_TOP), ...oct(0.95, C_TOP + 0.2), ...oct(0.45, C_TOP + 0.8)]);
const needle = hull([...oct(0.45, C_TOP + 0.79), [0, 0, nap(50.5)]]);

let tower = union([...shaftParts, tKraag, tentkap, octagon, oKraag, dome, crown, crownRim, needle]);
const tCuts = [];
const faces = [
  { p: (a) => [-T.hu, a], o: [-1, 0], name: "west" },
  { p: (a) => [a, -T.hv], o: [0, -1], name: "zuid" },
  { p: (a) => [a, T.hv], o: [0, 1], name: "noord" },
  { p: (a) => [T.hu, a], o: [1, 0], name: "oost" },
];
const at = (f, a, inset) => {
  const [x, y] = f.p(a);
  return [x - f.o[0] * inset, y - f.o[1] * inset];
};
for (const f of faces) {
  if (f.name === "west") tCuts.push(niche(at(f, 0, 0), f.o, 1.6, B, 3.4)); // rondboogdeur
  if (f.name === "zuid" || f.name === "noord") tCuts.push(niche(at(f, 0, 0), f.o, 0.9, 4.5, 7.5));
  if (f.name !== "oost") tCuts.push(niche(at(f, 0, SET), f.o, 1.0, 10.5, 14.5));
  for (const a of [-1.6, 1.6]) tCuts.push(niche(at(f, a, 2 * SET), f.o, 0.9, 16.3, 18.6));
  for (const a of [-1.05, 1.05]) tCuts.push(niche(at(f, a, 3 * SET), f.o, 1.1, 20.3, 24.0));
}
// Rondboognissen in de vier hoofdvlakken van de achtkant.
for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) tCuts.push(niche([ox * O_APO, oy * O_APO], [ox, oy], 0.9, nap(35.3), nap(38.3)));
tower = tower.subtract(union(tCuts)).translate([T.u, T.v, 0]);

let church = union([walls, roof, kraag, ...pilasters, tower]);

const cuts = [];
// Langsgevels: per travee een hoog rondboogvenster.
for (const s of [-1, 1]) for (let k = 0; k < 6; k++) {
  const u = U_W + (k + 0.5) * BAY;
  if (s < 0 && k === 0) continue; // westtravee zuid: deur, zie hieronder
  cuts.push(niche([u, wallV(s, u)], [0, s], 1.0, 3.0, 7.0));
}
// Zuidgevel westtravee: dichtgezette deur en een venster erboven.
cuts.push(niche([U_W + 0.5 * BAY, wallV(-1, U_W + 0.5 * BAY)], [0, -1], 1.5, B, 3.0));
cuts.push(niche([U_W + 0.5 * BAY, wallV(-1, U_W + 0.5 * BAY)], [0, -1], 1.0, 4.2, 7.0));
// Oostgevel: drie rondboogvensters, het middelste hoger.
const vMid = (5.99 - 5.13) / 2;
for (const [dv, z1] of [[-1.7, 6.6], [0, 7.3], [1.7, 6.6]]) cuts.push(niche([U_E, vMid + dv], [1, 0], 1.0, 3.0, z1));
church = church.subtract(union(cuts));

const pieces = church.decompose();
if (process.argv.includes("--components")) for (const c of pieces) console.log("component", c.volume(), c.boundingBox());
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,8 m buiten de langsgevels en de oostgevel, en ten zuiden en noorden van de
// toren. De lage straat voor de torendeur (NAP +4,8 m) blijft erbuiten.
const groundSamplePoints = [
  [-13, -6.2], [-1, -6.1], [11, -6.0],
  [-13, 6.9], [-1, 6.85], [11, 6.8],
  [19.65, -3], [19.65, 0.4], [19.65, 3.5],
  [-22.5, -4.05], [-22.5, 4.95],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Fabianus en Sebastianuskerk Eenrum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.1663100000005850"],
    description:
      "Laatromaanse zaalkerk (13e eeuw) met zes traveeën tussen lisenen, zadeldak met oostschild en opgewipte dakvoet, en de toren van Adam van Collen (1652) met tentkap, achtkante lantaarn, koepel, kroon en naald; oorsprong RD (226458,50, 598140,60) midden in het schip, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: 20.98,
      naveEaveNapM: [13.59, 14.0],
      naveRoofPitchDeg: [53.5, 52.8],
      eastHipPitchDeg: 51.3,
      naveLengthM: +(U_E - U_W).toFixed(2),
      naveWidthM: [11.12, 11.51],
      towerBaseM: [2 * T.hu, 2 * T.hv],
      towerCorniceNapM: 30.8,
      octagonNapM: [34.3, 39.9],
      domeTopNapM: 42.8,
      crownTopNapM: 46.0,
      needleTopNapM: 50.5,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000005850",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://nl.wikipedia.org/wiki/Kerk_van_Eenrum",
      "https://www.openstreetmap.org/way/51861780",
      "https://commons.wikimedia.org/wiki/File:Eenrum_-_kerk_-_zijaanzicht.jpg",
      "https://commons.wikimedia.org/wiki/File:Eenrum_-_kerk_-_vooraanzicht.jpg",
      "https://commons.wikimedia.org/wiki/File:Eenrum_-_kerk_-_bovenbouw_toren.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_west-zijde_-_Eenrum_-_20067512_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuid-gevel_naar_het_oosten_-_Eenrum_-_20067515_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noord-oost_zijde_-_Eenrum_-_20067514_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_kerktoren_-_Eenrum_-_20364495_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_noordoostgevel_met_kerktoren_-_Eenrum_-_20364499_-_RCE.jpg",
    ],
  },
});

// STL op 1:1000 en 1:100 uit dezelfde mesh.
const i = process.argv.indexOf("--out"),
  root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"),
  dir = path.join(root, slug),
  input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)),
  n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE((input.readFloatLE(off) * scale) / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
