// Broederenkerk Zutphen (Broederenkerkplein 2, rijksmonument 41172): de kerk van het
// voormalige dominicanenklooster, rond 1310 voltooid, sinds 1983 de openbare
// bibliotheek. Driebeukig basilicaal schip met schoorbogen, een eenbeukig diep koor
// met driezijdige sluiting onder één doorgaand zadeldak met schild, een houten met lood
// en lei beklede dakruiter van 1772 (Teunis Wittenberg), een classicistisch zuidportaal
// van circa 1826 met fronton en attiek, en tegen de noordbeuk de resten van de
// kloostergang onder het doorgetrokken lessenaarsdak.
//
// Gebouwstelsel: +X (u) langs de nok van het schip naar het koor (10,0 graden ten zuiden
// van oost, gemeten langs de nok in het AHN en de langsgevels in de BAG), +Y (v) naar
// het noorden; z = 0 op NAP +10,00 m. Contour uit BAG-pand 0301100000005195, dakvlakken
// uit vlakfits op AHN dsm_05m; vensters, steunberen, schoorbogen, portaal en dakruiter
// uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "broederenkerk-zutphen";
const B = -0.3;
const GROUND_NAP = 10.0;
const ORIGIN = [210295.0, 461901.64];
const AXIS_DEG = -10.0;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, top = 40) => {
  let s = prism(poly, B, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const lift = ([a, b, c], dz) => [a, b, c + dz];
// Vlak dat vanaf de gootlijn p0→p1 (veelhoek linksom, binnenkant links) oploopt tot `apex`.
const hipPlane = ([x0, y0], [x1, y1], zEave, apex) => {
  const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  const s = (apex[2] - zEave) / ((apex[0] - x0) * nx + (apex[1] - y0) * ny);
  return [s * nx, s * ny, zEave - s * (x0 * nx + y0 * ny)];
};

// ---------- schip en koor: één zadeldak, koor met driezijdige sluiting en schild ----------
// AHN: nok op v = 0,05 op NAP +32,95 m, beide dakvlakken 1,36 (53,7 graden), goot zuid
// NAP +25,8, noord NAP +25,5 m. De schildvlakken van de sluiting hellen 1,43 (55 graden)
// tot een goot op NAP +25,5 m. Westgevel u = -25,4, oostgevel van de sluiting u = 28,7.
const RIDGE_V = 0.05;
const RIDGE = 22.95;
const SLOPE = 1.36;
const naveS = [0, SLOPE, RIDGE - SLOPE * RIDGE_V];
const naveN = [0, -SLOPE, RIDGE + SLOPE * RIDGE_V];
const MAIN = [[-25.4, -5.2], [25.3, -5.2], [28.7, -1.75], [28.7, 1.95], [25.6, 5.5], [-25.4, 5.5]];
const APEX = [23.5, RIDGE_V, RIDGE];
const APSE_EAVE = 15.5;
const apsePlanes = [[1, 2], [2, 3], [3, 4]].map(([a, b]) => hipPlane(MAIN[a], MAIN[b], APSE_EAVE, APEX));
const main = roofed(MAIN, [naveS, naveN, ...apsePlanes]);
// Westelijke topgevel 0,4 m boven het dak, met een pinakel op de top.
const westGable = roofed(rect(-25.4, -5.2, -24.5, 5.5), [lift(naveS, 0.4), lift(naveN, 0.4)]);
const pinnacle = union([prism(rect(-25.4, -0.4, -24.5, 0.5), 21, 24.3), hull([[-25.4, -0.4, 24.2], [-24.5, -0.4, 24.2], [-24.5, 0.5, 24.2], [-25.4, 0.5, 24.2], [-24.95, 0.05, 25.2]])]);

// ---------- zijbeuken onder lessenaarsdaken ----------
// Zuidbeuk: helling 0,81 (39 graden), goot NAP +18,0 m, aansluiting op het schip NAP +21,4 m.
const southAisle = roofed(rect(-25.4, -9.25, 10.8, -5.0), [[0, 0.81, 10.62 + 0.81 * 6]]);
// Noordbeuk met de kloostergang onder één doorgetrokken dakvlak: helling 0,86 (41 graden)
// van NAP +21,2 m bij het schip tot de goot op NAP +13,5 m aan de tuinkant.
const NORTH = [[-25.4, 5.3], [11.9, 5.3], [11.9, 10.35], [8.4, 14.29], [-22.9, 14.03], [-22.9, 10.06], [-25.4, 10.06]];
const northAisle = roofed(NORTH, [[0, -0.86, 10.58 + 0.86 * 6]]);
// Strook tussen koor en het kloostergebouw (BAG-pand 0301100000005171) onder een lessenaarsdak.
const choirStrip = roofed(rect(11.9, 5.3, 21.5, 7.0), [[0, -0.53, 16.3]]);

// ---------- schoorbogen: muurschijven van 1 m over de zijbeukdaken ----------
// In het AHN als ruggen van NAP +23,6 m bij het schip tot NAP +21 m op de beukmuur;
// de open bogen eronder zijn op 1:1000 dicht gelaten.
const BAYS = [-24.9, -18.7, -13.0, -7.3, -1.6, 4.0];
const spur = (uc, profile, w = 1.0) => hull(profile.flatMap(([v, z]) => [[uc - w / 2, v, z], [uc + w / 2, v, z]]));
const southSpur = (uc) => spur(uc, [[-10.3, B], [-10.3, 10.3], [-9.8, 10.8], [-5.0, 13.6], [-5.0, B]]);
const northSpur = (uc) => spur(uc, [[5.0, B], [5.0, 13.6], [10.2, 10.9], [10.7, 10.4], [10.7, B]]);
const spurs = [
  ...[...BAYS, 10.3].map((u) => southSpur(Math.max(u, -24.9))),
  ...BAYS.map(northSpur),
];

// ---------- steunberen met afdekkingen van 45 graden ----------
// Voet op de gevel in c, naar buiten in richting d, breedte w, diepte D, bovenkant zTop aan de gevel.
const buttress = ([cx, cy], [dx, dy], w, D, zTop) => {
  const t = [-dy, dx], pts = [];
  for (const s of [-w / 2, w / 2]) {
    const p = [cx + t[0] * s, cy + t[1] * s];
    const q = [p[0] - dx * 0.4, p[1] - dy * 0.4];
    const o = [p[0] + dx * D, p[1] + dy * D];
    pts.push([q[0], q[1], B], [q[0], q[1], zTop], [p[0], p[1], zTop], [o[0], o[1], B], [o[0], o[1], zTop - D]);
  }
  return hull(pts);
};
const twoStage = (c, d, w, D1, z1, D2, z2) => union([buttress(c, d, w, D1, z1), buttress(c, d, w, D2, z2)]);
const unit = ([a, b]) => { const l = Math.hypot(a, b); return [a / l, b / l]; };
const buttresses = [
  // Westgevel van het schip: twee zware steunberen naast het grote venster.
  twoStage([-25.4, -4.21], [-1, 0], 1.06, 1.0, 8.0, 0.65, 15.2),
  twoStage([-25.4, 4.9], [-1, 0], 1.05, 1.0, 8.0, 0.65, 15.2),
  // Koor: twee steunberen aan de zuidkant, vier overhoekse op de hoeken van de sluiting.
  twoStage([15.5, -5.2], [0, -1], 0.9, 1.17, 7.0, 0.8, 13.0),
  twoStage([20.7, -5.2], [0, -1], 0.9, 1.0, 7.0, 0.7, 13.0),
  twoStage([25.3, -5.2], unit([0.385, -0.923]), 0.95, 1.75, 7.0, 1.1, 13.0),
  twoStage([28.7, -1.75], unit([0.925, -0.379]), 0.95, 1.5, 7.0, 1.0, 13.0),
  twoStage([28.7, 1.95], unit([0.936, 0.351]), 0.95, 1.5, 7.0, 1.0, 13.0),
  twoStage([25.6, 5.5], unit([0.414, 0.91]), 0.95, 1.7, 7.0, 1.1, 13.0),
];

// ---------- zuidportaal (circa 1826): rustica met hoofdgestel en fronton voor een attiek ----------
// AHN: vlakke attiek op NAP +20,9 m over de hele breedte van het portaal (BAG 7,2 bij 1,6 m).
const portal = union([
  prism(rect(-8.15, -10.6, -0.95, -9.0), B, 10.9),
  prism(rect(-8.15, -10.9, -0.95, -10.55), B, 8.2),
  hull([-10.9, -10.55].flatMap((v) => [[-8.15, v, 8.15], [-0.95, v, 8.15], [-4.55, v, 9.6]])),
]);

// ---------- dakruiter (1772): leien voet, open klokkenverdieping, kroonlijst, koepel en naald ----------
const DC = [12.45, 0.1];
const sq = (h, z) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => [DC[0] + a, DC[1] + b, z]);
const oct = (r, z) => Array.from({ length: 8 }, (_, k) => [DC[0] + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), DC[1] + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
const DR = { base: 26.2, belfry0: 26.5, belfry1: 30.0, cornice: 30.8, dome: 32.9, tip: 37.2 };
const ridgeTurret = union([
  prism(sq(1.8, 0).map(([u, v]) => [u, v]), 19, DR.base),
  hull([...sq(1.8, DR.base - 0.1), ...sq(1.95, DR.base + 0.1), ...sq(1.95, DR.belfry0)]),
  prism(sq(1.65, 0).map(([u, v]) => [u, v]), DR.belfry0 - 0.05, DR.belfry1),
  hull([...sq(1.65, DR.belfry1 - 0.05), ...sq(2.0, DR.belfry1 + 0.4), ...sq(2.0, DR.cornice)]),
  hull([...oct(1.9, DR.cornice - 0.05), ...oct(1.5, 31.6), ...oct(0.8, 32.4), ...oct(0.5, DR.dome)]),
  hull([...oct(0.5, DR.dome - 0.05), [DC[0], DC[1], DR.tip]]),
]);

// ---------- dakkapelletjes: twee aan elke kant van het grote dak ----------
const dormer = (uc, side) => {
  const v0 = side < 0 ? -5.0 : 5.3, v1 = RIDGE_V + side * 2.0;
  const [va, vb] = side < 0 ? [v0, v1] : [v1, v0];
  return union([
    prism(rect(uc - 0.55, va, uc + 0.55, vb), 15.5, 17.2),
    hull([va, vb].flatMap((v) => [[uc - 0.55, v, 17.15], [uc + 0.55, v, 17.15], [uc, v, 17.75]])),
  ]);
};
const dormers = [dormer(-5.0, -1), dormer(12.7, -1), dormer(-4.3, 1), dormer(10.3, 1)];

let solid = union([main, westGable, pinnacle, southAisle, northAisle, choirStrip, ...spurs, ...buttresses, portal, ridgeTurret, ...dormers]);

// ---------- vensters en deuren als blinde nissen ----------
// Spitsboog met een top van 50 graden of steiler; p ligt op de gevel, n wijst naar buiten.
const niche = ([px, py], [nx, ny], w, z0, z1, depth = 0.4) => {
  const r = w / 2, t = [-ny, nx], pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - r * 1.2], [0, z1], [-r, z1 - r * 1.2]])
    for (const d of [-depth, 0.4]) pts.push([px + t[0] * a + nx * d, py + t[1] * a + ny * d, z]);
  return hull(pts);
};
const cuts = [];
const NAVE_BAYS = [-21.8, -15.85, -10.15, -4.45, 1.2, 7.1];
// Westgevel: groot venster boven de spitsboogdeur, twee lancetnissen in de topgevel,
// een venster in de kopgevel van elke zijbeuk.
cuts.push(niche([-25.4, 0.35], [-1, 0], 3.4, 4.5, 14.3), niche([-25.4, 0.35], [-1, 0], 2.0, 0, 3.8));
cuts.push(niche([-25.4, -1.7], [-1, 0], 0.9, 15.6, 19.6, 0.35), niche([-25.4, 1.8], [-1, 0], 0.9, 15.6, 19.6, 0.35));
cuts.push(niche([-25.4, -7.25], [-1, 0], 1.5, 2.2, 6.8), niche([-25.4, 7.7], [-1, 0], 1.5, 2.2, 6.5));
// Zuidbeuk: één venster per travee behalve achter het portaal; deur in het portaal.
for (const u of NAVE_BAYS) if (u !== -4.45) cuts.push(niche([u, -9.25], [0, -1], 1.8, 1.8, 6.4));
cuts.push(niche([-4.55, -10.9], [0, -1], 2.2, 0, 4.2));
// Lichtbeuk: één venster per travee aan beide kanten boven de zijbeukdaken.
for (const u of NAVE_BAYS) cuts.push(niche([u, -5.2], [0, -1], 1.6, 11.9, 14.9, 0.35), niche([u, 5.5], [0, 1], 1.6, 11.9, 14.9, 0.35));
// Koor: hoge spitsboogvensters in de zuidgevel, de vrije noordtravee en de drie sluitingsvlakken.
for (const u of [13.15, 18.1, 23.0]) cuts.push(niche([u, -5.2], [0, -1], 1.9, 3.0, 13.6));
cuts.push(niche([23.4, 5.5], [0, 1], 1.6, 3.0, 13.6));
cuts.push(niche([27.0, -3.475], unit([0.71, -0.7]), 1.6, 3.0, 13.4), niche([28.7, 0.1], [1, 0], 1.6, 3.0, 13.4), niche([27.15, 3.725], unit([0.754, 0.658]), 1.6, 3.0, 13.4));
// Kloostergang: spitsbogen in de lage tuinmuur.
for (let u = -21.5; u <= 7.2; u += 2.6) cuts.push(niche([u, 14.03 + (0.26 * (u + 22.9)) / 31.3], [0, 1], 1.5, 0, 2.7, 0.45));
// Dakruiter: één galmopening per zijde.
for (const [n, p] of [[[1, 0], [DC[0] + 1.65, DC[1]]], [[-1, 0], [DC[0] - 1.65, DC[1]]], [[0, 1], [DC[0], DC[1] + 1.65]], [[0, -1], [DC[0], DC[1] - 1.65]]])
  cuts.push(niche(p, n, 1.3, 26.9, 29.7, 0.35));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,6-0,8 m buiten de gevels: zuidstraat, portaal, koor, oost, kloostertuin, west.
const groundSamplePoints = [[-21.8, -10.0], [-10.15, -10.0], [7.1, -10.0], [-4.55, -11.6], [13.2, -5.9], [23.0, -5.9], [29.4, 0.1], [27.5, 5.6], [-15.0, 14.9], [0.0, 15.0], [-26.1, 0.35], [-26.1, 7.7], [-26.1, -7.2]];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Broederenkerk Zutphen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0301100000005195"],
    description:
      "Gotische dominicanenkerk: driebeukig basilicaal schip met schoorbogen over de lessenaarsdaken, diep koor met driezijdige sluiting onder één zadeldak met schild, dakruiter van 1772, zuidportaal met fronton en attiek, kloostergang tegen de noordbeuk; oorsprong RD (210295, 461901.64), +X langs de nok naar het koor.",
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      naveEaveSouthNapM: +(GROUND_NAP + naveS[2] + naveS[1] * -5.2).toFixed(2),
      naveEaveNorthNapM: +(GROUND_NAP + naveN[2] + naveN[1] * 5.5).toFixed(2),
      southAisleEaveNapM: +(GROUND_NAP + 10.62 + 0.81 * (6 - 9.25)).toFixed(2),
      cloisterEaveNapM: +(GROUND_NAP + 10.58 - 0.86 * (14.29 - 6)).toFixed(2),
      ridgeTurretCorniceNapM: +(GROUND_NAP + DR.cornice).toFixed(2),
      ridgeTurretTipNapM: +(GROUND_NAP + DR.tip).toFixed(2),
      lengthM: 56.7,
      widthM: 25.2,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000005195",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/41172",
      "https://nl.wikipedia.org/wiki/Broederenkerk_(Zutphen)",
      "https://commons.wikimedia.org/wiki/File:Zutphen_Broederenkerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Broederenkerk_Zutphen.jpg",
      "https://commons.wikimedia.org/wiki/File:Zutphen_Bruderkirche.jpg",
      "https://commons.wikimedia.org/wiki/File:Zutphen,_toren_van_de_Broederenkerk_RM41172_IMG_5619_2018-07-15_09.47.jpg",
      "https://commons.wikimedia.org/wiki/File:Achtergevel_van_de_Broederenkerk_te_Zutphen_-_Zutphen_-_20226846_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zijgevel_van_de_Broederenkerk_te_Zutphen_-_Zutphen_-_20226847_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:De_voorgevel_van_de_Broederenkerk_te_Zutphen_-_Zutphen_-_20226845_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noordzijde_van_de_kerk_van_het_vm._Dominicanenklooster_te_Zutphen,_de_Broederenkerk_-_Zutphen_-_20163758_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuidportaal_van_de_voormalige_Domicanenkerk_te_Zutphen_-_Zutphen_-_20226903_-_RCE.jpg",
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
