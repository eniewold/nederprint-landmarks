// Kerkje van Oostum (Garnwerd, Oostum, rijksmonument 15575): romanogotische zaalkerk uit het
// midden van de 13e eeuw op de wierde van Oostum, twee en een halve travee onder een zadeldak
// met een schild boven de rechte oostgevel. Tegen de westgevel staat een gedrongen toren met
// een dwars zadeldak (nok noord-zuid, topgevels op het noorden en zuiden, de brede kant tegen
// de kerk), met in elke topgevelzijde een rondboogalmgat. Tegen de westkant van de toren staan
// twee schuine steunberen (1821); tegen de noordkant een houten portaaltje bij de torendeur.
// De zuidgevel heeft siermetselwerk: smalle hoge blinde rondbogen rond de vensters; de
// noordgevel drie vensters en een dichtgezette doorgang, de oostgevel twee vensters.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 12,47 graden ten noorden
// van oost (BAG-langsgevels en 3D BAG-dakvlakken), +Y (v) naar het noorden. z = 0 op NAP +4,60 m,
// het maaiveld van de wierde (AHN dtm_05m rond de kerk 4,24 aan de oostkant tot 4,98 bij de
// toren). Contouren uit de BAG, dakhellingen en hoogtes uit de 3D BAG (LoD2.2) en AHN dsm_05m;
// gevelindeling, steunberen en portaal geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerkje-van-oostum-garnwerd";
const B = -0.3;
const GROUND_NAP = 4.6;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
const ORIGIN = [229085.0, 588779.1];
const AXIS_DEG = 12.4737;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);

// Blinde nis met een spitse top (50 graden, printbaar) als vereenvoudigde rondboog, `depth`
// diep de muur in. [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- schip: 15,95 x 7,65 m (BAG) ----------
// 3D BAG-dakvlakken: zuid 1,477 en noord 1,537 per m, nok NAP +15,06 (AHN dsm 14,95); hier
// symmetrisch 1,5 per m (56,3 graden) met de nok op NAP +15,0 boven het midden. Schild boven
// de oostgevel 1,707 per m (59,6 graden), even hoge goot rondom; de nok eindigt op u = 4,79
// (3D BAG 4,87). Westgevel als topgevel tegen de toren, met een opstaande gevelrand.
const N = { u0: -7.8, u1: 8.15, v0: -3.6, v1: 4.05 };
const VC = (N.v0 + N.v1) / 2;
const HALF = (N.v1 - N.v0) / 2;
const RIDGE = nap(15.0);
const K = 1.5;
const KH = 1.707;
const U_RIDGE_END = N.u1 - (K * HALF) / KH;
const OVER = 0.25;
const roofPlanes = [
  [0, K, RIDGE - K * VC],
  [0, -K, RIDGE + K * VC],
  [-KH, 0, RIDGE + KH * U_RIDGE_END],
];
const wallRect = rect(N.u0, N.v0, N.u1, N.v1);
const extRect = rect(N.u0, N.v0 - OVER, N.u1 + OVER, N.v1 + OVER);
const FASCIA = RIDGE - K * (HALF + OVER) - 0.2; // onderkant van de goot
const walls = roofed(wallRect, roofPlanes);
const roof = roofed(extRect, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([
  ...ring(rect(N.u0, N.v0, N.u1, N.v1), FASCIA - OVER),
  ...ring(extRect, FASCIA + 0.01),
]);
// Opstaande gevelrand van de westgevel: 0,7 m breed, 0,3 m boven het dakvlak.
const verge = roofed(rect(N.u0, N.v0 - OVER, N.u0 + 0.7, N.v1 + OVER), roofPlanes.slice(0, 2).map(([a, b, c]) => [a, b, c + 0.3])).trimByPlane([0, 0, 1], FASCIA);
let nave = union([walls, roof, kraag, verge]);
const naveCuts = [];
// Zuidgevel: rondboogdeur bij de toren, twee vensters in een reeks smalle blinde rondbogen.
naveCuts.push(niche([-6.85, N.v0], [0, -1], 1.1, 0, 2.5, 0.45));
for (const u of [-5.4, -2.9, -1.2, 0.6, 2.2, 4.6]) naveCuts.push(niche([u, N.v0], [0, -1], 0.8, 0.9, 3.6));
for (const u of [-4.15, 3.4]) naveCuts.push(niche([u, N.v0], [0, -1], 1.05, 1.2, 3.85, 0.4));
// Noordgevel: dichtgezette doorgang en drie vensters.
naveCuts.push(niche([-5.6, N.v1], [0, 1], 1.6, 0, 2.7));
for (const u of [-3.2, 0.6, 4.6]) naveCuts.push(niche([u, N.v1], [0, 1], 1.0, 1.2, 3.8, 0.4));
// Oostgevel: twee vensters.
for (const v of [VC - 1.6, VC + 1.6]) naveCuts.push(niche([N.u1, v], [1, 0], 1.0, 1.2, 3.9, 0.4));
nave = nave.subtract(union(naveCuts));

// ---------- toren: 4,31 x 5,31 m (BAG) ----------
// Dwars zadeldak: 3D BAG-dakvlakken 1,65 (west) en 1,51 (oost) per m, goot NAP +15,48, nok
// NAP +18,9 (AHN 18,7 tot 19,1); hier symmetrisch 1,58 per m (57,7 graden). Goot 0,2 m
// overstek op een kraag aan de oost- en westzijde; topgevels op het noorden en zuiden.
const T = { u0: -12.04, u1: -7.73, v0: -2.71, v1: 2.6 };
const TUC = (T.u0 + T.u1) / 2;
const THALF = (T.u1 - T.u0) / 2;
const TEAVE = nap(15.48);
const KT = 1.58;
const TRIDGE = TEAVE + KT * THALF;
const TOVER = 0.2;
const towerPlanes = [
  [KT, 0, TRIDGE - KT * TUC],
  [-KT, 0, TRIDGE + KT * TUC],
];
const TFASCIA = TRIDGE - KT * (THALF + TOVER) - 0.15;
const tWalls = roofed(rect(T.u0, T.v0, T.u1 + 0.15, T.v1), towerPlanes);
const tRoof = roofed(rect(T.u0 - TOVER, T.v0, T.u1 + TOVER, T.v1), towerPlanes).trimByPlane([0, 0, 1], TFASCIA);
const tKraag = hull([...ring(rect(T.u0, T.v0, T.u1, T.v1), TFASCIA - TOVER), ...ring(rect(T.u0 - TOVER, T.v0, T.u1 + TOVER, T.v1), TFASCIA + 0.01)]);
// Twee schuine steunberen tegen de westzijde, 0,9 m breed, 2 m uit de muur, tot 4 m hoog.
const buttress = (v0, v1) => hull([
  ...[v0, v1].flatMap((v) => [[T.u0 + 0.1, v, B], [T.u0 + 0.1, v, 4.0], [T.u0 - 2.0, v, B], [T.u0 - 2.0, v, 0.6]]),
]);
// Houten portaaltje tegen de noordzijde, met lessenaarsdak naar het noorden.
const porch = hull([
  ...[[T.u1 - 1.55, T.v1 - 0.1], [T.u1 + 0.05, T.v1 - 0.1]].flatMap(([u, v]) => [[u, v, B], [u, v, 2.7]]),
  ...[[T.u1 - 1.55, T.v1 + 1.3], [T.u1 + 0.05, T.v1 + 1.3]].flatMap(([u, v]) => [[u, v, B], [u, v, 2.2]]),
]);
let tower = union([tWalls, tRoof, tKraag, buttress(T.v1 - 0.95, T.v1), buttress(T.v0, T.v0 + 0.95), porch]);
const towerCuts = [];
// Rondboogalmgaten in beide topgevelzijden.
for (const [v, s] of [[T.v1, 1], [T.v0, -1]]) towerCuts.push(niche([TUC, v], [0, s], 1.2, 7.4, 9.7, 0.45));
// Torendeur naast het portaal, klein venster in de zuidzijde.
towerCuts.push(niche([TUC - 0.1, T.v1], [0, 1], 0.95, 0, 2.3, 0.45));
towerCuts.push(niche([TUC + 0.3, T.v0], [0, -1], 0.6, 4.3, 5.6, 0.3));
tower = tower.subtract(union(towerCuts));

const church = union([nave, tower]);
const parts = church.decompose();
if (parts.length !== 1) throw new Error(`kerk: ${parts.length} delen`);
if (church.genus() !== 0) throw new Error(`kerk: genus ${church.genus()}`);

// Maaiveldpunten 0,7 m buiten de gevels (wierde: AHN 4,24 voor de oostgevel tot 4,98 bij de toren).
const groundSamplePoints = [
  [-7, -4.3], [-5, -4.3], [5, -4.3],
  [-7, 4.75], [-5, 4.75], [0, 4.75], [5, 4.75],
  [8.9, 0.2],
  [-12.8, 0], [-11, 3.3], [-10.5, -3.4],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Kerkje van Oostum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0053100000007620"],
    description:
      "Oorsprong in het schip op het maaiveld van de wierde (NAP +4,60 m), +X langs de nok naar het oosten; romanogotische zaalkerk met schild boven de oostgevel en een westtoren met dwars zadeldak, steunberen en portaaltje; dakvlakken en hoogtes uit de 3D BAG en het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveBaseM: [15.95, 7.65],
      naveRidgeNapM: 15.0,
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      naveEaveNapM: +(RIDGE - K * HALF + GROUND_NAP).toFixed(2),
      towerBaseM: [4.31, 5.31],
      towerEaveNapM: 15.48,
      towerRidgeNapM: +(TRIDGE + GROUND_NAP).toFixed(2),
      towerRoofPitchDeg: +((Math.atan(KT) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000007620",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/15575",
      "https://nl.wikipedia.org/wiki/Kerkje_van_Oostum",
      "https://commons.wikimedia.org/wiki/File:Oostum_kerk_van_NW.JPG",
      "https://commons.wikimedia.org/wiki/File:Oostum_Kerk_Wierde.JPG",
      "https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_zuid-oosten_-_Oostum_-_20175816_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_zuid-westen_-_Oostum_-_20175813_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_noord-zijde_-_Oostum_-_20175831_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_zuid-west_zijde_-_Oostum_-_20175827_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDOOSTGEVEL_-_Oostum_-_20280907_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_NOORDGEVEL_-_Oostum_-_20280906_-_RCE.jpg",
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
