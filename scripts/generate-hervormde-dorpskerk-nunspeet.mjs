// Hervormde Dorpskerk Nunspeet: zaalkerk van W. de Waal (1858) met een latere
// noordvleugel onder dezelfde nokhoogte, de middeleeuwse toren met bakstenen
// achtkant, houten lantaarn en naaldspits (C.C. Jurling, 1857-1858), en lage
// aanbouwen aan de noordzijde. Alles is één BAG-pand.
//
// Gebouwstelsel: u loopt langs de zuidgevel naar het oosten (9 graden linksom
// van RD-oost, uit de BAG-gevels en de nokken in het AHN), v naar het noorden
// langs de nok van de noordvleugel. Hoogtes in meters boven NAP +7,9.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-dorpskerk-nunspeet";
const B = -0.3;
const GROUND_NAP = 7.9;
const O = [182146, 487680];
const DEG = 9;
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 40) => {
  let s = prism(poly, B, z);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const box = (u0, v0, z0, u1, v1, z1) => prism(rect(u0, v0, u1, v1), z0, z1);
const oct = (c, apothem, z) => {
  const r = apothem / Math.cos(Math.PI / 8);
  return Array.from({ length: 8 }, (_, k) => [c[0] + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), c[1] + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
};

// ---------- zaalkerk van 1858 (oost-west) ----------
// Muren BAG: zuid v = -8,0, noord v = 3,6, west u = -11,9, oost u = 15,85.
// Nok v = -2,2 op 16,35 (3D BAG NAP +24,29, AHN 24,25), helling 0,88 (41 graden).
const RIDGE = 16.35, HALL_S = -8.0, HALL_N = 3.6, HALL_W = -11.9, HALL_E = 15.85, HALL_RIDGE_V = -2.2, HALL_SLOPE = 0.88;
const hallPlanes = [[0, HALL_SLOPE, RIDGE - HALL_SLOPE * HALL_RIDGE_V], [0, -HALL_SLOPE, RIDGE + HALL_SLOPE * HALL_RIDGE_V]];
const hall = roofed(rect(HALL_W, HALL_S, HALL_E, HALL_N), hallPlanes);
const HALL_EAVE = RIDGE - HALL_SLOPE * (HALL_RIDGE_V - HALL_S); // 11,25

// ---------- noordvleugel (noord-zuid), zelfde nokhoogte ----------
// Westmuur u = -4,1 (BAG), nok u = 1,9 (AHN), helling 0,86, noordgevel v = 23,2.
const NAVE_W = -4.1, NAVE_E = 7.9, NAVE_RIDGE_U = 1.9, NAVE_SLOPE = 0.86, NAVE_N = 23.2;
const navePlanes = [[NAVE_SLOPE, 0, RIDGE - NAVE_SLOPE * NAVE_RIDGE_U], [-NAVE_SLOPE, 0, RIDGE + NAVE_SLOPE * NAVE_RIDGE_U]];
const nave = roofed(rect(NAVE_W, HALL_RIDGE_V, NAVE_E, NAVE_N), navePlanes);
const NAVE_EAVE = RIDGE - NAVE_SLOPE * (NAVE_RIDGE_U - NAVE_W); // 11,19

// Kroonlijsten onder 45 graden (0,35 m uitkraging) langs de goten.
const cornice = (u0, v0, u1, v1, z, dir) => {
  const d = 0.35;
  const [du, dv] = { s: [0, -d], n: [0, d], w: [-d, 0], e: [d, 0] }[dir];
  const inner = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  return hull([...inner.map(([u, v]) => [u, v, z - d - 0.3]), ...inner.map(([u, v]) => [u + du, v + dv, z])]);
};
const cornices = [
  cornice(HALL_W, HALL_S, HALL_E, HALL_S + 0.4, HALL_EAVE, "s"),
  cornice(HALL_W, HALL_N - 0.4, NAVE_W, HALL_N, HALL_EAVE, "n"),
  cornice(NAVE_E, HALL_N - 0.4, HALL_E, HALL_N, HALL_EAVE, "n"),
  cornice(NAVE_W, HALL_N, NAVE_W + 0.4, NAVE_N, NAVE_EAVE, "w"),
  cornice(NAVE_E - 0.4, HALL_N, NAVE_E, NAVE_N, NAVE_EAVE, "e"),
];

// Pilasters in de witte plint (0,8 m breed, 0,85 m diep tot 4,2 m, BAG) met
// daarboven lisenen van 0,35 m tot de goot.
const pilaster = (u, wall, dir, top) => {
  const w = 0.4;
  if (dir === "s") return union([
    hull([[u - w, wall - 0.85, B], [u + w, wall - 0.85, B], [u - w, wall, B], [u + w, wall, B], [u - w, wall - 0.85, 4.2], [u + w, wall - 0.85, 4.2], [u - w, wall, 4.7], [u + w, wall, 4.7]]),
    box(u - w, wall - 0.35, B, u + w, wall, top),
  ]);
  if (dir === "n") return union([
    hull([[u - w, wall + 0.85, B], [u + w, wall + 0.85, B], [u - w, wall, B], [u + w, wall, B], [u - w, wall + 0.85, 4.2], [u + w, wall + 0.85, 4.2], [u - w, wall, 4.7], [u + w, wall, 4.7]]),
    box(u - w, wall, B, u + w, wall + 0.35, top),
  ]);
  if (dir === "w") return box(wall - 0.35, u - w, B, wall, u + w, top);
  return box(wall, u - w, B, wall + 0.35, u + w, top);
};
const pilasters = [
  ...[-11.2, -4.6, 2.0, 8.6, 15.2].map((u) => pilaster(u, HALL_S, "s", HALL_EAVE)),
  pilaster(-10.6, HALL_N, "n", HALL_EAVE),
  // Hoekpilasters van de oostgevel (BAG 16,4).
  box(HALL_E - 0.25, HALL_S - 0.95, B, HALL_E + 0.57, HALL_S + 0.7, 4.2),
  box(HALL_E - 0.25, HALL_N - 0.55, B, HALL_E + 0.57, HALL_N + 0.3, 4.2),
  box(HALL_E - 0.25, HALL_S - 0.35, B, HALL_E + 0.35, HALL_S + 0.5, HALL_EAVE),
  box(HALL_E - 0.25, HALL_N - 0.5, B, HALL_E + 0.35, HALL_N + 0.3, HALL_EAVE),
  // Lisenen tussen de vensters van de westmuur van de noordvleugel.
  ...[8.4, 12.8, 17.2, 21.6].map((v) => pilaster(v, NAVE_W, "w", NAVE_EAVE)),
  ...[17.2, 21.6].map((v) => pilaster(v, NAVE_E, "e", NAVE_EAVE)),
];

// Schoorstenen: in de binnenhoek west (AHN 15,0), op de top van de
// noordgevel en op de top van de oostgevel (foto's).
const chimneys = [
  box(-5.0, HALL_N, B, -4.0, HALL_N + 1.0, 15.0),
  box(NAVE_RIDGE_U - 0.5, NAVE_N - 0.9, 12, NAVE_RIDGE_U + 0.5, NAVE_N, 17.4),
  box(HALL_E - 0.9, HALL_RIDGE_V - 0.5, 12, HALL_E, HALL_RIDGE_V + 0.5, 17.5),
];

// Dakkapellen met zadeldakje (luchtfoto: twee op het noordschild, één op het zuidschild).
const dormer = (u, side) => {
  const w = 0.6;
  const [front, back] = side === "n" ? [1.8, -1.0] : [-6.2, -3.4];
  const v0 = Math.min(front, back), v1 = Math.max(front, back);
  return union([
    box(u - w, v0, 11.5, u + w, v1, 13.7),
    hull([[u - w, v0, 13.7], [u + w, v0, 13.7], [u - w, v1, 13.7], [u + w, v1, 13.7], [u, v0, 14.3], [u, v1, 14.3]]),
  ]);
};
const dormers = [dormer(-7.2, "n"), dormer(11.6, "n"), dormer(-6.9, "s")];

// ---------- toren ----------
// Romp 6,1 m in het vierkant (BAG-westgevel u = -16,85, noordgevel v = 0,95,
// AHN-top in het midden op u = -13,8, v = -2,1), versprong op 11,2 m naar 5,7 m,
// loodgedekte afschuiningen naar de bakstenen achtkant vanaf 16,2 m, achtkant
// met lijst tot 19,3 m (3D BAG NAP +27,2). Houten lantaarn (3,5 m over de vlakken)
// tot 22,6 m, overstekende kap tot 23,5 m (AHN 24,0-24,8 op de rand), klokvormige
// voet en naald tot 33,2 m (bron: 34 m tot de windvaan; AHN 31,9 vlak naast de as).
const TC = [-13.8, -2.1];
const sq = (h, z) => [[TC[0] - h, TC[1] - h, z], [TC[0] + h, TC[1] - h, z], [TC[0] + h, TC[1] + h, z], [TC[0] - h, TC[1] + h, z]];
const tower = union([
  box(TC[0] - 3.05, TC[1] - 3.05, B, TC[0] + 3.05, TC[1] + 3.05, 11.2),
  hull([...sq(3.05, 11.0), ...sq(2.85, 11.4)]),
  box(TC[0] - 2.85, TC[1] - 2.85, 11.2, TC[0] + 2.85, TC[1] + 2.85, 16.2),
  hull([...sq(2.85, 16.2), ...oct(TC, 2.85, 17.4)]),
  hull([...oct(TC, 2.85, 17.3), ...oct(TC, 2.85, 19.3)]),
  hull([...oct(TC, 1.75, 19.2), ...oct(TC, 1.75, 22.6)]),
  hull([...oct(TC, 1.75, 22.6), ...oct(TC, 2.25, 23.1), ...oct(TC, 2.25, 23.5)]),
  hull([...oct(TC, 2.25, 23.4), ...oct(TC, 1.35, 25.0)]),
  hull([...oct(TC, 1.35, 24.9), [TC[0], TC[1], 33.2]]),
]);

// ---------- aanbouwen aan de noordzijde (BAG en AHN) ----------
// Oostelijke aanbouw met zadeldak (nok u = 11,55 op 7,3, goten 4,4) en topgevel op v = 13,7.
const eastWing = roofed(rect(NAVE_E - 0.3, HALL_N - 0.3, 15.2, 13.7), [[0.795, 0, 7.3 - 0.795 * 11.55], [-0.795, 0, 7.3 + 0.795 * 11.55]]);
// Platte aanbouwen langs oost- en westzijde en tussen noordgevel en noordblok.
const flats = [
  box(NAVE_E - 0.3, 13.7, B, 15.2, 35.0, 4.4),
  box(-11.4, 12.75, B, NAVE_W + 0.3, 35.0, 4.35),
  box(NAVE_W, NAVE_N - 0.3, B, NAVE_E, 24.6, 5.0),
  // Laag portaal in de binnenhoek bij de westdeur (AHN 2,8).
  box(-5.9, HALL_N - 0.3, B, NAVE_W + 0.3, 8.3, 2.8),
];
// Noordblok: schilddak met nok oost-west op v = 30 (7,45), lange vlakken 0,55
// en schilden 0,9; een dwarse kap met topgevel naar het noorden op u = 2,0.
const northBlock = union([
  roofed(rect(-7.2, 24.4, 11.2, 35.1), [[0, 0.55, 7.45 - 0.55 * 30], [0, -0.55, 7.45 + 0.55 * 30], [0.9, 0, 4.4 + 0.9 * 7.2], [-0.9, 0, 4.4 + 0.9 * 11.2]]),
  roofed(rect(-1.4, 28, 5.4, 35.1), [[0.9, 0, 7.45 - 0.9 * 2], [-0.9, 0, 7.45 + 0.9 * 2], [0, 0, 7.45]]),
]);

let solid = union([hall, nave, ...cornices, ...pilasters, ...chimneys, ...dormers, tower, eastWing, ...flats, northBlock]);

// ---------- vensters en deuren als blinde nissen (0,35 m) ----------
// Nis met een spitse bovenkant (60 graden) zodat het plafond printbaar is.
const niche = (c, w, z0, z1, dir, depth = 0.35) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  // Bouw in een lokaal stelsel: a langs de gevel, d de muur in.
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.2, depth]) local.push([a, d, z]);
  const m = hull(local);
  const rot = { s: 0, n: 180, w: -90, e: 90 }[dir];
  return m.rotate([0, 0, rot]).translate([c[0], c[1], 0]);
};
const cuts = [];
// Zuidgevel: vier hoge rondboogvensters en twee deuren in de plint.
for (const u of [-7.9, -1.3, 5.3, 11.9]) cuts.push(niche([u, HALL_S], 2.0, 4.8, 10.0, "s"));
for (const u of [-7.9, 5.3]) cuts.push(niche([u, HALL_S], 1.4, 0, 3.0, "s"));
// Noordgevel van de zaalkerk: west venster met deur eronder, oost venster boven de aanbouw.
cuts.push(niche([-8.0, HALL_N], 2.0, 4.8, 10.0, "n"), niche([-8.0, HALL_N], 1.4, 0, 3.0, "n"), niche([11.9, HALL_N], 2.0, 5.2, 10.0, "n"));
// Oostgevel: twee hoge vensters en een klein venster in de top.
for (const v of [-4.2, -0.2]) cuts.push(niche([HALL_E, v], 1.6, 4.8, 10.8, "e"));
cuts.push(niche([HALL_E, HALL_RIDGE_V], 0.9, 12.4, 14.0, "e"));
// Noordvleugel: vier vensters in het westen, twee in het oosten, één in de noordgevel.
for (const v of [6.2, 10.6, 15.0, 19.4]) cuts.push(niche([NAVE_W, v], 1.8, 5.0, 9.9, "w"));
for (const v of [15.0, 19.4]) cuts.push(niche([NAVE_E, v], 1.8, 5.4, 9.9, "e"));
cuts.push(niche([NAVE_RIDGE_U, NAVE_N], 1.6, 6.0, 11.2, "n"));
// Toren: galmgaten in drie zijden, kleine vensters laag, nissen in de lantaarn.
cuts.push(niche([TC[0], TC[1] + 2.85], 1.1, 12.6, 14.9, "n"), niche([TC[0], TC[1] - 2.85], 1.1, 12.6, 14.9, "s"), niche([TC[0] - 2.85, TC[1]], 1.1, 12.6, 14.9, "w"));
cuts.push(niche([TC[0], TC[1] + 3.05], 0.9, 4.6, 6.2, "n"), niche([TC[0] - 3.05, TC[1]], 0.9, 4.6, 6.2, "w"), niche([TC[0], TC[1] - 3.05], 1.2, 0, 2.6, "s"));
for (let k = 0; k < 8; k++) {
  const a = (k * Math.PI) / 4;
  cuts.push(niche([0, 0], 0.75, 20.0, 21.9, "s", 0.3).translate([0, -1.75, 0]).rotate([0, 0, (a * 180) / Math.PI + 90]).translate([TC[0], TC[1], 0]));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Dorpskerk Nunspeet",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-8, -9.6], [2, -9.6], [12, -9.6], [-17.6, -3], [17, -5], [17, 2], [16, 16], [16, 30], [-12.1, 16], [-12.1, 30], [-5, 36], [7, 36]],
    replacesBuildings: ["NL.IMBAG.Pand.0302100000108589"],
    description: "Zaalkerk van 1858 met noordvleugel onder dezelfde nok, middeleeuwse toren met bakstenen achtkant, houten lantaarn en naaldspits, en lage aanbouwen aan de noordzijde; X langs de zuidgevel (9 graden linksom van RD-oost), oorsprong op de nok van de noordvleugel.",
    realWorld: { groundNapM: GROUND_NAP, ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2), eaveNapM: +(GROUND_NAP + HALL_EAVE).toFixed(2), towerBrickTopNapM: +(GROUND_NAP + 19.3).toFixed(2), spireTipNapM: +(GROUND_NAP + 33.2).toFixed(2), hallLengthM: +(HALL_E - HALL_W).toFixed(2), hallWidthM: HALL_N - HALL_S, towerSquareM: 6.1 },
    sources: [
      "https://www.openstreetmap.org/way/284032543",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30837",
      "https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Nunspeet_-_20170358_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel_-_Nunspeet_-_20170356_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren,_exterieur_-_Nunspeet_-_20170351_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk_(Nunspeet)_P1370995.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0302100000108589",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

// STL's op 1:1000 en 1:100 uit dezelfde geometrie.
const i = process.argv.indexOf("--out"), root = i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : path.join(import.meta.dirname, "../models"), dir = path.join(root, slug), input = await readFile(path.join(dir, `${slug}-1-${scale}.stl`)), n = input.readUInt32LE(80);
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
