// Kerk van Uitwierde (Delfzijl, Torenpad 3, rijksmonument 12324): neoclassicistische zaalkerk
// uit 1839 (BAG: 1830) op de wierde, rechthoekig onder een schilddak met gelijke hellingen
// rondom en een gootlijst op een kraag. De ingangsgevel staat op het zuiden: twee hoge
// rondboogvensters, een rondboogdeur in een gepleisterde omlijsting en hoeklisenen. Elke
// langsgevel heeft zes rondboognissen, waarvan de middelste vier een venster hebben.
// Ongeveer 3,4 m ten westen staat de vrijstaande laatmiddeleeuwse toren, in 1840-'44 een
// geleding verlaagd en voorzien van een tentdak met opgewipte voet, een dakkapel op elke
// zijde en een bol met windvaan. Elke zijde heeft één rondboogalmgat; de noord- en zuidzijde
// hebben onderin drie blinde rondbogen, met in de middelste van de zuidzijde een deur.
//
// Gebouwstelsel = modelstelsel: +X (u) dwars op de kerk naar het oosten, 3,05 graden ten
// zuiden van oost (uit de BAG-langsgevels en de vlakfit van de 3D BAG-dakvlakken), +Y (v)
// langs de nok naar het noorden; de ingang ligt op -Y. z = 0 op het maaiveld van de wierde,
// NAP +3,65 m (AHN dtm_05m rond kerk en toren 3,46 tot 3,80). Contouren uit de BAG, dakvlakken
// en hoogtes uit AHN dsm_05m (vlakfit), gevelindeling, nissen, dakkapellen, kraag en naald
// geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-van-uitwierde-delfzijl";
const B = -0.3;
const GROUND_NAP = 3.65;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Midden van de BAG-contour van de kerk.
const ORIGIN = [255464.7, 596081.05];
const AXIS_DEG = -3.05;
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

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- kerk: 8,94 x 17,80 m (BAG) ----------
// AHN-vlakfit: alle vier dakvlakken 1,135 m per m (48,6 graden), nok NAP +14,44 m, nokeinden
// op v = ±4,43 (gelijke hellingen rondom). Gootlijst 0,35 m overstek; het dakvlak komt daar
// op NAP +8,97 m uit.
const C = { u: 4.47, v: 8.9 };
const RIDGE = nap(14.44);
const K = 1.135;
const L = C.v - C.u;
const OVER = 0.35;
const roofPlanes = [[K, 0, RIDGE], [-K, 0, RIDGE], [0, K, RIDGE + K * L], [0, -K, RIDGE + K * L]];
const wallRect = rect(-C.u, -C.v, C.u, C.v);
const extRect = rect(-C.u - OVER, -C.v - OVER, C.u + OVER, C.v + OVER);
const FASCIA = RIDGE - K * (C.u + OVER) - 0.25; // onderkant van de gootlijst
const walls = prism(wallRect, B, FASCIA + 0.5);
const roof = roofed(extRect, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...wallRect.map(([u, v]) => [u, v, FASCIA - OVER]), ...extRect.map(([u, v]) => [u, v, FASCIA + 0.01])]);
// Hoeklisenen aan de ingangsgevel: 0,85 m in het vierkant, 0,25 m vóór beide gevels.
const LISENE_TOP = FASCIA - OVER + 0.02;
const lisenen = [-1, 1].map((s) => prism(rect(Math.min(s * (C.u - 0.6), s * (C.u + 0.25)), -C.v - 0.25, Math.max(s * (C.u - 0.6), s * (C.u + 0.25)), -C.v + 0.6), B, LISENE_TOP));
// Gepleisterde deuromlijsting van 2,3 m breed, 0,25 m vóór de gevel, tot 3,3 m.
const doorFrame = prism(rect(-1.15, -C.v - 0.25, 1.15, -C.v + 0.1), B, 3.3);
let church = union([walls, roof, kraag, ...lisenen, doorFrame]);
const churchCuts = [];
// Ingangsgevel: twee hoge rondboogvensters en de rondboogdeur.
for (const u of [-2.45, 2.45]) churchCuts.push(niche([u, -C.v], [0, -1], 1.3, 1.95, 4.55, 0.35));
churchCuts.push(niche([0, -C.v - 0.25], [0, -1], 1.25, 0, 2.75, 0.45));
// Langsgevels: zes rondboognissen op 2,96 m (middelste vier met venster, buitenste blind).
for (const s of [-1, 1]) for (let k = 0; k < 6; k++) churchCuts.push(niche([s * C.u, -7.4 + 2.96 * k], [s, 0], 1.2, 1.6, 4.45));
church = church.subtract(union(churchCuts));

// ---------- toren: 7,71 x 8,00 m (BAG) ----------
// Muren tot NAP +20,8 m (fotoverhouding op de frontale westgevel), kraag en goot van 0,3 m,
// opgewipte voet tot 3,3 m uit het midden, daarboven tentdakvlakken van 2,18 m per m
// (65 graden, AHN-vlakfit) tot de top op NAP +29,27 m; naald met bol en windvaan tot
// NAP +30,85 m (AHN-maximum 30,6 op de bol).
const TC = [-11.755, 0.105];
const T = { u: 3.855, v: 4.0 };
const TWALL = nap(20.8);
const TAPEX = nap(29.27);
const TOVER = 0.3;
const FLARE_IN = 0.555; // inzet van de pyramide t.o.v. de muur
const FLARE_TOP = TAPEX - 2.18 * (T.u - FLARE_IN);
const trect = (du, dv) => rect(TC[0] - du, TC[1] - dv, TC[0] + du, TC[1] + dv);
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
const tWalls = prism(trect(T.u, T.v), B, TWALL + 0.3);
const tKraag = hull([...ring(trect(T.u, T.v), TWALL - 0.2), ...ring(trect(T.u + TOVER, T.v + TOVER), TWALL + 0.1)]);
const tFascia = prism(trect(T.u + TOVER, T.v + TOVER), TWALL + 0.05, TWALL + 0.3);
const tFlare = hull([...ring(trect(T.u + TOVER, T.v + TOVER), TWALL + 0.3), ...ring(trect(T.u - FLARE_IN, T.v - FLARE_IN), FLARE_TOP)]);
const tPyramid = hull([...ring(trect(T.u - FLARE_IN, T.v - FLARE_IN), FLARE_TOP - 0.01), [TC[0], TC[1], TAPEX]]);
const needle = hull([...ring(circle(TC, 0.5, 8, Math.PI / 8), TAPEX - 1.3), [TC[0], TC[1], nap(30.85)]]);
// Dakkapel op elke zijde, net boven de opgewipte voet (AHN: vlak op NAP +23,2 tot 23,6 aan
// de oostzijde): 1,5 m breed op de opgewipte voet, goot 1,1 m boven de knik, zadeldakje van
// 47 graden.
const dormer = (dir) => {
  const [du, dv] = dir;
  const half = du !== 0 ? T.u : T.v;
  const front = half - FLARE_IN + 0.35;
  const z0 = FLARE_TOP - 0.7, z1 = FLARE_TOP + 1.1, z2 = z1 + 0.8;
  const pts = [];
  for (const d of [front - 1.9, front]) for (const [t, z] of [[-0.75, z0], [0.75, z0], [0.75, z1], [0, z2], [-0.75, z1]]) {
    // t loopt langs de gevel, d naar buiten
    pts.push([TC[0] + du * d - dv * t, TC[1] + dv * d + du * t, z]);
  }
  return hull(pts);
};
const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
let tower = union([tWalls, tKraag, tFascia, tFlare, tPyramid, needle, ...dirs.map(dormer)]);
const towerCuts = [];
for (const [du, dv] of dirs) {
  const half = du !== 0 ? T.u : T.v;
  const face = [TC[0] + du * half, TC[1] + dv * half];
  // Rondboogalmgat (galmgat met galmborden), als nis.
  towerCuts.push(niche(face, [du, dv], 1.5, nap(15.25), nap(18.45), 0.35));
}
// Drie blinde rondbogen onderin de noord- en zuidzijde, met een deur in de middelste zuidboog.
for (const dv of [-1, 1]) for (const k of [-1, 0, 1]) towerCuts.push(niche([TC[0] + 2.5 * k, TC[1] + dv * T.v], [0, dv], 2.1, 0.3, 5.6, 0.3));
towerCuts.push(niche([TC[0], TC[1] - T.v], [0, -1], 1.0, 0, 2.3, 0.6));
// Klein rondboogvenster onderin de westzijde.
towerCuts.push(niche([TC[0] - T.u, TC[1]], [-1, 0], 0.7, 3.9, 5.1, 0.3));
tower = tower.subtract(union(towerCuts));

for (const [name, s] of [["kerk", church], ["toren", tower]]) {
  const parts = s.decompose();
  if (parts.length !== 1) throw new Error(`${name}: ${parts.length} delen`);
  if (s.genus() !== 0) throw new Error(`${name}: genus ${s.genus()}`);
}

// Maaiveldpunten 0,7 tot 0,9 m buiten de gevels van kerk en toren (wierdetop, AHN 3,55-3,8).
const groundSamplePoints = [
  [-5.2, -6], [-5.2, 6], [5.2, -6], [5.2, 6], [0, -9.7], [0, 9.7],
  [TC[0] - T.u - 0.8, TC[1]], [TC[0], TC[1] - T.v - 0.8], [TC[0], TC[1] + T.v + 0.8], [TC[0] - 2.5, TC[1] - T.v - 0.8],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church], ["building:toren", tower]],
  catalog: {
    name: "Kerk van Uitwierde",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0010100000011724", "NL.IMBAG.Pand.0010100000016654"],
    description:
      "Oorsprong in het midden van de kerk op het maaiveld van de wierde (NAP +3,65 m), +Y langs de nok naar het noorden, ingang op -Y; zaalkerk uit 1839 onder een schilddak en de vrijstaande middeleeuwse toren met tentdak ten westen; dakvlakken en hoogtes uit het AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      churchBaseM: [8.94, 17.8],
      churchRidgeNapM: 14.44,
      churchRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      churchEaveNapM: +(RIDGE - K * (C.u + OVER) + GROUND_NAP).toFixed(2),
      towerBaseM: [7.71, 8.0],
      towerWallTopNapM: 20.8,
      towerRoofPitchDeg: +((Math.atan(2.18) * 180) / Math.PI).toFixed(1),
      towerApexNapM: 29.27,
      towerNeedleTopNapM: 30.85,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000011724",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000016654",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/12324",
      "https://nl.wikipedia.org/wiki/Kerk_van_Uitwierde",
      "https://reliwiki.nl/index.php/Uitwierde,_Torenpad_3_-_Dorpskerk",
      "https://commons.wikimedia.org/wiki/File:Kerk_Uitwierde.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_van_Uitwierde_3.jpg",
      "https://commons.wikimedia.org/wiki/File:Kerk_van_Uitwierde_4.jpg",
      "https://commons.wikimedia.org/wiki/File:(2)_Hervormde_kerk,_Torenpad_3,_Uitwierde.JPG",
      "https://commons.wikimedia.org/wiki/File:Voor,_exterieur_-_Uitwierde_-_20211395_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_TOREN,_NOORDGEVEL_-_Uitwierde_-_20269552_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_TOREN,_WESTGEVEL_-_Uitwierde_-_20269554_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_TOREN,_ZUIDGEVEL_-_Uitwierde_-_20269555_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_-_Uitwierde_-_20211397_-_RCE.jpg",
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
