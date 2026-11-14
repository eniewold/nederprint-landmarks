// Mariakerk Krewerd (Kerkpad 8, rijksmonument 9479), op het verhoogde kerkhof. Romano-gotische zaalkerk uit het eind van de
// dertiende eeuw: een schip van drie traveeën met lichte steunberen (lisenen) ertussen, een recht
// gesloten koor in dezelfde breedte en een schilddak over de oostgevel (de oostelijke topgevel is
// in de negentiende eeuw vervangen door een schild). In de bovenzone van elke travee staan
// spitsboogvensters en spitsboognissen met siermetselwerk, in de onderzone een rij spitse
// blindnissen; de oostgevel heeft drie hoge vensters boven vijf blindnissen. Tegen de westgevel
// staat de gotische toren van circa 1400 met een grote spitsboognis in de tweede geleding, twee
// galmgaten, een witte kroonlijst en sinds 1782 een steil tentdak; aan de noordzijde een
// veelhoekige traptoren met een kegeldakje en op de zuidwesthoek van het schip een diagonale
// steunbeer.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 4,9 graden ten noorden van
// oost (BAG-langsgevels en de vlakfit van beide dakvlakken in AHN dsm_05m), +Y (v) naar het
// noorden; de toren staat op -X en is 1,25 graden ten opzichte van het schip gedraaid (BAG).
// z = 0 op NAP +2,85 m, het maaiveld rond de kerk (AHN dtm_05m 2,8 tot 2,9).
//
// Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit per dakvlak, 3D BAG
// LoD2.2 ter controle); gevelindeling, nissen, kroonlijst en de hoogte van de steunbeer en de
// traptoren geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "mariakerk-krewerd";
const B = -0.3;
const GROUND_NAP = 2.85;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok, 0,2 m ten oosten van het midden van het schip (BAG).
const ORIGIN = [252290.2, 597494.36];
const AXIS_DEG = 4.9;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const square = (h, z) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]];

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const NAVE = { u0: -10.03, u1: 9.66, v0: -4.18, v1: 4.17 }; // schip en koor (BAG)
const RIDGE = nap(15.27), SLOPE = 0.962; // nok en helling 43,9 graden (vlakfit beide dakvlakken)
const EAVE = nap(11.25), HIP = 1.466; // goot en schild boven de oostgevel, 55,7 graden
const TOWER = { c: [-12.91, 0.03], h: 2.975, deg: 1.25 }; // 5,95 m in het vierkant (BAG)
const T_WALL = nap(18.75), T_CORNICE = nap(18.9), T_ROOF_H = 2.6, T_APEX = nap(24.9);

// ---------- schip met koor ----------
const parts = [];
parts.push(roofed(rect(NAVE.u0, NAVE.v0, NAVE.u1, NAVE.v1), [
  [0, SLOPE, RIDGE], // zuidvlak
  [0, -SLOPE, RIDGE], // noordvlak
  [-HIP, 0, EAVE + HIP * NAVE.u1], // schild boven de oostgevel
]));

// Lisenen tussen de traveeën en op de hoeken (BAG: 0,47 m breed, 0,33 m voor de gevel), tot net
// onder de goot; ze lopen 0,25 m de muur in.
const LIS_TOP = EAVE - 0.3;
for (const [u0, u1] of [[-9.72, -9.25], [-3.36, -2.87], [2.85, 3.34], [9.2, 9.68]]) parts.push(prism(rect(u0, NAVE.v1 - 0.25, u1, 4.5), B, LIS_TOP));
for (const [u0, u1] of [[-3.08, -2.61], [2.57, 3.06], [9.17, 9.65]]) parts.push(prism(rect(u0, -4.52, u1, NAVE.v0 + 0.25), B, LIS_TOP));
for (const [v0, v1] of [[-4.18, -3.71], [3.67, 4.15]]) parts.push(prism(rect(NAVE.u1 - 0.25, v0, 9.99, v1), B, LIS_TOP));

// Diagonale steunbeer op de zuidwesthoek van het schip (BAG), met een schuin aflopende kap.
{
  const d = [[-9.86, -3.45], [-10.72, -4.18], [-10.14, -4.83], [-9.42, -4.12]];
  const top = nap(8.4), cap = nap(9.3);
  parts.push(hull([...d.map(([x, y]) => [x, y, B]), ...d.map(([x, y]) => [x, y, top]), [-9.86, -3.45, cap], [-9.42, -4.12, cap]]));
}

// ---------- toren (eigen stelsel, daarna 1,25 graden gedraaid) ----------
const placeTower = (m) => m.rotate([0, 0, TOWER.deg]).translate([TOWER.c[0], TOWER.c[1], 0]);
{
  const h = TOWER.h, tp = [];
  tp.push(prism(rect(-h, -h, h, h), B, T_WALL));
  // Witte kroonlijst op een kraag van 45 graden, daarboven een rand van 0,5 m rond het tentdak.
  tp.push(hull([...square(h, T_WALL - 0.15), ...square(h + 0.15, T_WALL)]));
  tp.push(prism(rect(-h - 0.15, -h - 0.15, h + 0.15, h + 0.15), T_WALL - 0.01, T_CORNICE));
  // Tentdak van 66 graden (vlakfit 2,3 tot 2,5 m per m) tot NAP +24,9 m (3D BAG 24,88).
  tp.push(hull([...square(T_ROOF_H, T_CORNICE - 0.01), [0, 0, T_APEX]]));
  parts.push(placeTower(union(tp)));
}

// Veelhoekige traptoren tegen de noordgevel van de toren (BAG), muren tot NAP +11,6 m en een
// half kegeldak tegen de toren tot +14,6 m (DSM 13,6 op 0,6 m van de torengevel).
{
  const p = [[-10.91, 2.5], [-10.91, 3.83], [-11.58, 4.41], [-12.49, 4.47], [-13.17, 3.93], [-13.37, 2.9], [-13.37, 2.5]];
  const top = nap(11.6);
  parts.push(prism(p, B, top));
  parts.push(hull([...p.map(([x, y]) => [x, y, top - 0.01]), [-12.15, 2.75, nap(14.6)]]));
}

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
const LOW0 = B + 0.6, LOW1 = nap(6.0); // spitse blindnissen in de onderzone
const UP0 = nap(6.5), UP1 = nap(10.4); // vensters en nissen in de bovenzone
// Traveeën: [midden, breedte tussen de lisenen, aantal bovennissen].
const bays = [[-6.4, 6.0, 3], [-0.02, 5.2, 1], [6.25, 5.6, 3]];
for (const [uc, span, nUp] of bays) {
  for (const s of [-1, 1]) {
    const v = s < 0 ? NAVE.v0 : NAVE.v1, o = [0, s];
    const step = span / 4;
    for (let k = 0; k < 4; k++) cuts.push(niche([uc - span / 2 + step * (k + 0.5), v], o, step - 0.25, LOW0, LOW1, 0.3));
    const ups = nUp === 3 ? [-1.75, 0, 1.75] : [0];
    for (const du of ups) cuts.push(niche([uc + du, v], o, 1.15, UP0, UP1));
  }
}
// Oostgevel: drie hoge vensters boven vijf blindnissen.
for (const v of [-1.6, 0, 1.6]) cuts.push(niche([NAVE.u1, v], [1, 0], 1.15, UP0, v === 0 ? nap(10.7) : UP1));
for (const v of [-2.8, -1.4, 0, 1.4, 2.8]) cuts.push(niche([NAVE.u1, v], [1, 0], 1.15, LOW0, LOW1, 0.3));

// Toren: grote spitsboognis in de tweede geleding van de zuid-, west- en noordgevel met daarin
// twee galmgaten (middenstijl 0,85 m, printbaar op 1:1000); op de oostgevel boven het schipdak
// alleen de galmgaten; westingang van 1782.
const tc = [];
const h = TOWER.h;
// Op de noordgevel begint de nis boven het dakje van de traptoren.
for (const [x, y, ox, oy, z0] of [[0, -h, 0, -1, nap(9.2)], [-h, 0, -1, 0, nap(9.2)], [0, h, 0, 1, nap(14.8)]]) {
  tc.push(niche([x, y], [ox, oy], 2.8, z0, nap(17.9), 0.3));
  const t = [-oy, ox];
  for (const s of [-0.8, 0.8]) tc.push(niche([x + t[0] * s, y + t[1] * s], [ox, oy], 0.75, nap(14.9), nap(17.4), 0.6));
}
for (const s of [-0.8, 0.8]) tc.push(niche([h, s], [1, 0], 0.75, nap(15.7), nap(17.6), 0.4));
tc.push(niche([-h, 0], [-1, 0], 1.4, B + 0.3, nap(5.8), 0.4));
cuts.push(placeTower(union(tc)));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Mariakerk Krewerd",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.5,
    groundSamplePoints: [
      [-6, -5.0], [0, -5.0], [6, -5.0], [-6, 5.0], [0, 5.0], [6, 5.0],
      [10.7, -2], [10.7, 2], [-16.7, -1.5], [-16.7, 1.5], [-13, -3.8], [-12, 5.2],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0010100000015250"],
    description: "Oorsprong op de nok, 0,2 m ten oosten van het midden van het schip, X langs de nok naar het oosten (4,9 graden ten noorden van oost); romano-gotische zaalkerk van drie traveeën met lisenen, spitsboogvensters, blindnissen en een schild boven de rechte oostgevel, tegen de gotische westtoren met grote spitsboognis, galmgaten, kroonlijst en steil tentdak, een veelhoekige traptoren en een diagonale steunbeer.",
    realWorld: {
      groundNapM: GROUND_NAP, naveEaveNapM: 11.25, naveRidgeNapM: 15.27, roofPitchDeg: 43.9, hipPitchDeg: 55.7,
      towerCorniceNapM: 18.9, towerApexNapM: 24.9, towerRoofPitchDeg: 66.6,
      naveLengthM: 19.7, naveWidthM: 8.35, towerPlanM: [5.95, 5.95],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Mariakerk_(Krewerd)",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9479",
      "https://commons.wikimedia.org/wiki/Category:Mariakerk_(Krewerd)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000015250",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit de geschreven STL.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
for (const target of [1000, 100]) {
  if (target === scale) continue;
  const result = Buffer.from(input);
  result.fill(0, 0, 80);
  result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0, 79), 0, 80, "ascii");
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) { const off = 84 + t * 50 + 12 + k * 4; result.writeFloatLE(input.readFloatLE(off) * scale / target, off); }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`), j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
