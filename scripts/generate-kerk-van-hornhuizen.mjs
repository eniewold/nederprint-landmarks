// Kerk van Hornhuizen (Breweelsterweg 1, rijksmonument 23670). Neogotische zaalkerk uit 1850 op de
// fundamenten van een iets grotere voorganger, gebouwd tegen het onderste deel van een zware
// laatgotische toren uit de vijftiende eeuw. Het schip heeft vier traveeën met lisenen en spitsboog-
// vensters, en een driezijdige koorsluiting met vensters in de schuine zijden en een (niet meer
// gebruikte) deur in het oostvlak; één leien zadeldak dat over de sluiting in drie dakvlakken
// doorloopt. De toren werd in 1818 verlaagd en kreeg een tentdak met dakkapellen aan de west- en
// oostzijde, een gele houten klokkenkast en een achtkante open lantaarn met een rode koepel. Op de
// westelijke hoeken staan schuin aflopende steunberen; in de hoek tussen de toren en de noordgevel
// van het schip staat een bakstenen traptoren.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 0,23 graden ten noorden van
// oost (BAG-langsgevels en de nok in AHN dsm_05m), +Y (v) naar het noorden; de toren staat op -X.
// z = 0 op NAP +2,65 m, het maaiveld voor de westkant van de toren (AHN dtm_05m 2,6 tot 2,7); de
// kerk staat op de wierde, langs het schip ligt het maaiveld op NAP +3,05 tot +3,2.
//
// Contouren uit de BAG, dakvlakken en hoogtes uit AHN dsm_05m (vlakfit per dakvlak), de hoogte
// van klokkenkast, lantaarn en koepel uit het DSM en foto's; gevelindeling, nissen, lisenen,
// dakkapellen en de vorm van de steunberen geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-hornhuizen";
const B = -0.3;
const GROUND_NAP = 2.65;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden tussen de langsgevels van het schip, halverwege de lengte van het schip (BAG).
const ORIGIN = [219694.6, 600609.0];
const AXIS_DEG = 0.23;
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
// Dakvlak dat vanaf de rand p0 -> p1 (veelhoek tegen de klok in) met helling s naar binnen
// oploopt, met de goot op hoogte eave.
const inward = ([x0, y0], [x1, y1]) => {
  const l = Math.hypot(x1 - x0, y1 - y0);
  return [-(y1 - y0) / l, (x1 - x0) / l];
};
const eavePlane = (p0, p1, eave, s) => {
  const m = inward(p0, p1);
  return [s * m[0], s * m[1], eave - s * (m[0] * p0[0] + m[1] * p0[1])];
};
// Dakvlak vanaf de rand p0 -> p1 op gootoogte eave dat door het punt apex [u, v, z] gaat.
const apexPlane = (p0, p1, eave, [au, av, az]) => {
  const m = inward(p0, p1);
  return eavePlane(p0, p1, eave, (az - eave) / (m[0] * (au - p0[0]) + m[1] * (av - p0[1])));
};

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const octagon = ([x, y], r, z) => Array.from({ length: 8 }, (_, k) => [x + r * Math.cos(rad(22.5 + 45 * k)), y + r * Math.sin(rad(22.5 + 45 * k)), z]);
const square = ([x, y], h, z) => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]];

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
const HALF = 5.05, NAVE_W = -10.1, NAVE_E = 10.1; // schip (BAG)
const EAVE = nap(8.69), SLOPE = 1.15, RIDGE = nap(14.5); // goot, helling 49 graden, nok
const APSE = [[NAVE_E, -HALF], [13.58, -2.24], [13.58, 2.24], [NAVE_E, HALF]]; // driezijdige sluiting
const APEX = [9.85, 0, RIDGE]; // eind van de nok boven de sluiting (vlakfit oostvlak)
const NAVE = [[NAVE_W, -HALF], ...APSE, [NAVE_W, HALF]];
const TOWER = { u0: -16.67, u1: -9.8, v0: -3.68, v1: 3.58, eave: nap(17.2), slope: 1.1 };
const TC = [-13.25, -0.05]; // midden van tentdak en klokkenkast (DSM)

// ---------- schip met koorsluiting ----------
const navePlanes = [
  eavePlane(NAVE[0], NAVE[1], EAVE, SLOPE),
  apexPlane(NAVE[1], NAVE[2], EAVE, APEX),
  apexPlane(NAVE[2], NAVE[3], EAVE, APEX),
  apexPlane(NAVE[3], NAVE[4], EAVE, APEX),
  eavePlane(NAVE[4], NAVE[5], EAVE, SLOPE),
];
const parts = [roofed(NAVE, navePlanes).trimByPlane([0, 0, -1], -RIDGE)];

// Lisenen tussen de vier traveeën en op de hoeken, 0,7 m breed en 0,3 m voor de gevel, tot net
// onder de goot; op de hoeken van de sluiting ook.
const LIS = 0.3, LW = 0.35, lisTop = EAVE - 0.25;
for (const u of [-5.05, 0, 5.05, NAVE_E - LW]) for (const s of [-1, 1]) parts.push(prism(rect(u - LW, s < 0 ? -HALF - LIS : HALF - 0.2, u + LW, s < 0 ? -HALF + 0.2 : HALF + LIS), B, lisTop));
// Op de oostelijke hoeken van de sluiting een lisene in de bissectrice van de hoek.
for (const [p, o] of [[APSE[1], [0.85, -0.53]], [APSE[2], [0.85, 0.53]]]) {
  const t = [-o[1], o[0]], pts = [];
  for (const a of [-LW, LW]) for (const d of [-0.4, LIS]) for (const z of [B, lisTop]) pts.push([p[0] + t[0] * a + o[0] * d, p[1] + t[1] * a + o[1] * d, z]);
  parts.push(hull(pts));
}

// ---------- toren ----------
const tp = [[TOWER.u0, TOWER.v0], [TOWER.u1, TOWER.v0], [TOWER.u1, TOWER.v1], [TOWER.u0, TOWER.v1]];
parts.push(roofed(tp, tp.map((p, i) => eavePlane(p, tp[(i + 1) % 4], TOWER.eave, TOWER.slope))));

// Schuin aflopende steunberen op de westelijke hoeken (BAG-blokken): voet 1,35 m hoog aan de
// buitenkant, bovenvlak loopt op tot NAP +10,0 m tegen de west- en zijgevel van de toren.
const footTop = nap(4.0), btTop = nap(10.0);
for (const [s, vo, vi] of [[-1, -5.26, -2.52], [1, 5.15, 2.52]]) {
  const uo = -18.17, ui = -15.85, vf = s < 0 ? TOWER.v0 : TOWER.v1;
  parts.push(hull([
    [uo, vo, B], [ui, vo, B], [ui, vi, B], [uo, vi, B],
    [uo, vo, footTop], [ui, vo, footTop], [uo, vi, footTop],
    [TOWER.u0, vi, btTop], [TOWER.u0, vf, btTop], [ui, vf, btTop], [ui, vi, btTop],
  ]));
}

// Traptoren in de hoek tussen toren en noordgevel, met een lessenaarsdakje van de toren af.
{
  const t = prism(rect(-11.92, TOWER.v1 - 0.3, -9.9, 4.67), B, nap(16.7));
  const a = (nap(16.7) - nap(16.1)) / (4.67 - TOWER.v1);
  const n = Math.hypot(a, 1);
  parts.push(t.trimByPlane([0, -a / n, -1 / n], -(nap(16.7) + a * TOWER.v1) / n));
}

// Dakkapellen op het west- en oostvlak van het tentdak: voorgevel 1,3 m breed tot NAP +18,9 m
// met een zadeldakje tot +19,5 m, ingezet 0,45 m achter de gevel.
for (const [uf, dir] of [[TOWER.u0 + 0.45, 1], [TOWER.u1 - 0.45, -1]]) {
  const w = 0.65, z1 = nap(18.9), z2 = nap(19.5), back = uf + dir * 2.6;
  parts.push(hull([
    [uf, TC[1] - w, TOWER.eave - 0.3], [uf, TC[1] + w, TOWER.eave - 0.3], [back, TC[1] - w, TOWER.eave - 0.3], [back, TC[1] + w, TOWER.eave - 0.3],
    [uf, TC[1] - w, z1], [uf, TC[1] + w, z1], [back, TC[1] - w, z1], [back, TC[1] + w, z1],
    [uf, TC[1], z2], [back, TC[1], z2],
  ]));
}

// Houten klokkenkast (3,0 m in het vierkant), afgeschuinde kap, achtkante lantaarn en koepel.
const K0 = nap(18.6), K1 = nap(22.7), K2 = nap(23.4), L1 = nap(25.0), L2 = nap(25.25);
parts.push(hull([...square(TC, 1.5, K0), ...square(TC, 1.5, K1)]));
parts.push(hull([...square(TC, 1.5, K1), ...octagon(TC, 1.15, K2)]));
parts.push(hull([...octagon(TC, 1.08, K2 - 0.1), ...octagon(TC, 1.08, L1)]));
parts.push(hull([...octagon(TC, 1.08, L1), ...octagon(TC, 1.28, L2)]));
parts.push(hull([
  ...octagon(TC, 1.28, L2 - 0.05), ...octagon(TC, 1.28, L2 + 0.1), ...octagon(TC, 1.15, nap(25.8)), ...octagon(TC, 0.85, nap(26.3)),
  ...octagon(TC, 0.4, nap(26.7)), [TC[0], TC[1], nap(26.95)],
]));

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
const win = nap(4.7), winTop = nap(8.0);
// Vier spitsboogvensters per zijgevel, midden in elke travee.
for (const u of [-7.575, -2.525, 2.525, 7.575]) cuts.push(niche([u, -HALF], [0, -1], 1.4, win, winTop), niche([u, HALF], [0, 1], 1.4, win, winTop));
// Schuine zijden van de sluiting: venster; oostvlak: deur.
for (const s of [-1, 1]) {
  const p = [(NAVE_E + 13.58) / 2 - 0.15, s * (HALF + 2.24) / 2], o = [0.63, s * 0.78];
  cuts.push(niche([p[0] + 0.15 * o[0], p[1] + 0.15 * o[1]], o, 1.3, win, winTop));
}
cuts.push(niche([13.58, 0], [1, 0], 1.3, B + 0.3, nap(6.0)));
// Toren: deur in de westgevel, kleine rondboogvensters hoog in de west-, zuid- en noordgevel en
// een smal venster in de traptoren.
cuts.push(niche([TOWER.u0, TC[1]], [-1, 0], 1.4, B + 0.3, nap(5.7)));
cuts.push(niche([TOWER.u0, TC[1]], [-1, 0], 0.9, nap(12.6), nap(14.6)));
cuts.push(niche([TC[0], TOWER.v0], [0, -1], 0.9, nap(12.6), nap(14.6)));
cuts.push(niche([TC[0] - 0.3, TOWER.v1], [0, 1], 0.9, nap(12.6), nap(14.6)));
cuts.push(niche([-10.9, 4.67], [0, 1], 0.6, nap(10.5), nap(12.3), 0.3));
// Dakkapellen: galmgat in de voorgevel.
cuts.push(niche([TOWER.u0 + 0.45, TC[1]], [-1, 0], 0.8, nap(17.4), nap(18.85), 0.3));
cuts.push(niche([TOWER.u1 - 0.45, TC[1]], [1, 0], 0.8, nap(17.4), nap(18.85), 0.3));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk van Hornhuizen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.2,
    groundSamplePoints: [
      [-7.5, -5.8], [0, -5.8], [7.5, -5.8], [-7.5, 5.8], [0, 5.8], [7.5, 5.8],
      [14.3, 0], [12.5, -3.6], [12.5, 3.6], [-17.4, 0], [-13, -4.4], [-17, 6],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.1663100000000914"],
    description: "Oorsprong midden in het schip op de nok, X langs de nok naar het oosten (0,23 graden ten noorden van oost); neogotische zaalkerk uit 1850 met lisenen, spitsboogvensters en driezijdige koorsluiting onder één leien dak, tegen de zware middeleeuwse westtoren met schuine steunberen, traptoren, tentdak met dakkapellen, houten klokkenkast en achtkante lantaarn met koepel.",
    realWorld: {
      groundNapM: GROUND_NAP, naveGroundNapM: 3.1, naveEaveNapM: 8.69, naveRidgeNapM: 14.5, roofPitchDeg: 49,
      towerEaveNapM: 17.2, towerRoofPitchDeg: 48, clockCaseTopNapM: 22.7, domeTopNapM: 26.95,
      naveLengthM: 23.7, naveWidthM: 10.1, towerPlanM: [6.9, 7.26],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Hornhuizen",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23670",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Hornhuizen",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000000914",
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
