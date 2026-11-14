// Hervormde kerk (Kerk van Borgsweer, gemeente Eemsdelta) op de wierde van Borgsweer: eenvoudige
// bakstenen zaalkerk uit 1881 met een driezijdige oostsluiting onder een zadeldak dat aan de
// oostkant in drie schilden afloopt. De langsgevels hebben drie traveeën tussen lisenen, elk met
// een hoog rondboogvenster; de twee schuine vlakken van de sluiting hebben een breder venster, de
// oostzijde een gedenksteen. Tegen de westgevel staat, op de as, de oudere toren uit 1859: vier
// zijden baksteen met een witte houten band onder een geknikte tentspits (steil met een opgewipte
// voet), een rondboogdeur op het zuiden en rondbooggalmgaten met luiken op zuid, west en noord.
// In de hoek tussen toren en noordgevel staat een lage aanbouw met een lessenaarsdak naar het
// noorden.
//
// Gebouwstelsel: +X (u) langs de nok naar het oosten (3,85 graden ten zuiden van oost, uit beide
// langsgevels van BAG-pand 0010100000008277), +Y (v) naar het noorden; z = 0 op het maaiveld van
// de wierde rond de kerk, NAP +2,40 m (AHN dtm_05m 2,3 tot 2,5). Contouren uit de BAG, dakvlakken
// en hoogtes uit AHN dsm_05m (plan-fit) en de 3D BAG (LoD2.2); vensters, lisenen, deur, galmgaten
// en de knik in de torenspits geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-kerk-borgsweer";
const B = -0.3;
const GROUND_NAP = 2.4;
const nap = (h) => h - GROUND_NAP;
// Midden tussen de langsgevels, halverwege de westgevel en het oostelijke nokeinde.
const ORIGIN = [263392.796, 591478.695];
const AXIS_DEG = -3.85;
const X_AXIS = [+Math.cos((AXIS_DEG * Math.PI) / 180).toFixed(6), +Math.sin((AXIS_DEG * Math.PI) / 180).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 30) => {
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

// Lijnen van een convexe veelhoek (linksom) elk met een eigen afstand naar buiten verschuiven.
const offsetPoly = (poly, dists) => {
  const n = poly.length, lines = [];
  for (let i = 0; i < n; i++) {
    const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % n];
    const L = Math.hypot(bx - ax, by - ay), nx = (by - ay) / L, ny = -(bx - ax) / L, d = dists[i];
    lines.push([[ax + nx * d, ay + ny * d], [bx - ax, by - ay]]);
  }
  return lines.map((l, i) => {
    const [[px, py], [dx, dy]] = lines[(i + n - 1) % n], [[qx, qy], [ex, ey]] = l;
    const t = ((qx - px) * ey - (qy - py) * ex) / (dx * ey - dy * ex);
    return [px + dx * t, py + dy * t];
  });
};

// ---------- schip met driezijdige sluiting: 11,86 + 2,07 m x 7,00 m (BAG) ----------
// AHN-planfit: dakvlakken 0,834 (zuid) en 0,887 (noord) m per m, gemiddeld 0,86 (40,7 graden),
// nok NAP +10,47 m op de as. Het oostelijke nokeinde ligt boven de hoeken van de sluiting
// (u = 6,0, 3D BAG); de drie schilden hebben dezelfde gootlijn.
const W = 3.5, U_WEST = -5.86, U_APSE = 6.0, U_EAST = 8.07, V_EAST = 1.45;
const RIDGE = nap(10.47);
const K = 0.86;
const DROP = K * W; // van nok tot muurlijn
const KE = DROP / (U_EAST - U_APSE); // oostschild
const DIAG_N = [Math.SQRT1_2, Math.SQRT1_2];
// Schuine schilden: afstand van het nokeinde (U_APSE, 0) tot de schuine muur door (U_APSE, W).
const diagDist = W * DIAG_N[1];
const KDIAG = DROP / diagDist;
const nave = [[U_WEST, -W], [U_APSE, -W], [U_EAST, -V_EAST], [U_EAST, V_EAST], [U_APSE, W], [U_WEST, W]];
const roofPlanes = [
  [0, K, RIDGE],
  [0, -K, RIDGE],
  [-KE, 0, RIDGE + KE * U_APSE],
  [-KDIAG * DIAG_N[0], -KDIAG * DIAG_N[1], RIDGE + KDIAG * U_APSE * DIAG_N[0]],
  [-KDIAG * DIAG_N[0], KDIAG * DIAG_N[1], RIDGE + KDIAG * U_APSE * DIAG_N[0]],
];
// Overstek 0,35 m op de langsgevels; op de schilden korter zodat de gootlijn rondom gelijk ligt.
const OVER = 0.35;
const overE = (K * OVER) / KE, overD = (K * OVER) / KDIAG;
const extPoly = offsetPoly(nave, [OVER, overD, overE, overD, OVER, 0]);
const EAVE = RIDGE - DROP;
const FASCIA = RIDGE - K * (W + OVER) - 0.25; // onderkant van de witte bakgoot
const walls = prism(nave, B, EAVE);
const roof = roofed(extPoly, roofPlanes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...nave.map(([u, v]) => [u, v, FASCIA - OVER]), ...extPoly.map(([u, v]) => [u, v, FASCIA + 0.01])]);

// Lisenen (0,7 m breed, 0,2 m voor de gevel) op de traveegrenzen en om de hoeken van de sluiting.
const PIL_W = 0.7, PIL_D = 0.2, PIL_TOP = FASCIA;
const pilaster = ([x, y], [dx, dy], [ox, oy], a0 = -PIL_W / 2, a1 = PIL_W / 2) => {
  const p = (a, d) => [x + dx * a + ox * d, y + dy * a + oy * d];
  return prism([p(a0, -0.1), p(a1, -0.1), p(a1, PIL_D), p(a0, PIL_D)], B, PIL_TOP);
};
const BAY = (U_APSE - U_WEST) / 3;
const pilasters = [];
for (const s of [-1, 1]) {
  for (const k of [1, 2]) pilasters.push(pilaster([U_WEST + k * BAY, s * W], [1, 0], [0, s]));
  pilasters.push(pilaster([U_WEST, s * W], [1, 0], [0, s], 0, PIL_W)); // westhoek
  // hoek schip-sluiting: lisene op beide vlakken
  const dg = [(U_EAST - U_APSE) / Math.hypot(U_EAST - U_APSE, V_EAST - W), (s * (V_EAST - W)) / Math.hypot(U_EAST - U_APSE, V_EAST - W)];
  const og = [DIAG_N[0], s * DIAG_N[1]];
  pilasters.push(pilaster([U_APSE, s * W], [1, 0], [0, s], -PIL_W, 0));
  pilasters.push(pilaster([U_APSE, s * W], dg, og, 0, PIL_W));
  // hoek sluiting-oostvlak
  pilasters.push(pilaster([U_EAST, s * V_EAST], dg, og, -PIL_W, 0));
  pilasters.push(pilaster([U_EAST, s * V_EAST], [0, -s], [1, 0], 0, PIL_W));
}

// ---------- toren (1859): 3,53 x 3,51 m (BAG) op de as tegen de westgevel ----------
// Muren met de witte band tot NAP +12,6 m; gootlijn van het overstek NAP +12,85 m (AHN-plateau
// rond de toren); opgewipte voet van 45 graden tot 0,5 m binnen de muur, daarboven tentvlakken
// van 3,0 m per m (71,6 graden; 3D BAG 70,6) tot de top op NAP +18,2 m (AHN 18,23, 3D BAG 18,62);
// naald met bol en windvaan tot circa NAP +19,6 m.
const T = { u: -7.625, x: 1.765, y: 1.755 };
const T_TOP = nap(12.6);
const T_OVER = 0.35;
const shaft = prism(rect(-T.x, -T.y, T.x, T.y), B, T_TOP);
const tExt = rect(-T.x - T_OVER, -T.y - T_OVER, T.x + T_OVER, T.y + T_OVER);
const pyramid = (k, c) => roofed(tExt, [[k, 0, c], [-k, 0, c], [0, k, c], [0, -k, c]], nap(11.5));
const T_EDGE = nap(12.85);
const KNICK = 1.25; // afstand van de knik tot het midden (0,5 m binnen de muur)
const flare = pyramid(1.0, T_EDGE + (T.x + T_OVER));
const K_SPIRE = 3.0;
const kinkZ = T_EDGE + (T.x + T_OVER - KNICK);
const mainSpire = pyramid(K_SPIRE, kinkZ + K_SPIRE * KNICK);
const T_FASCIA = T_EDGE - 0.2;
const tRoof = union([flare, mainSpire]).trimByPlane([0, 0, 1], T_FASCIA);
const tKraag = hull([...rect(-T.x, -T.y, T.x, T.y).map(([x, y]) => [x, y, T_FASCIA - T_OVER]), ...tExt.map(([x, y]) => [x, y, T_FASCIA + 0.01])]);
const SPIRE_TOP = kinkZ + K_SPIRE * KNICK;
const needle = hull([
  ...Array.from({ length: 8 }, (_, k) => [0.3 * Math.cos((k * Math.PI) / 4 + Math.PI / 8), 0.3 * Math.sin((k * Math.PI) / 4 + Math.PI / 8), SPIRE_TOP - 0.6]),
  [0, 0, nap(19.6)],
]);
let tower = union([shaft, tRoof, tKraag, needle]);
const tCuts = [];
// Rondboogdeur op het zuiden in een omlijsting; galmgaten op zuid, west en noord (de oostzijde
// ligt op die hoogte achter het kerkdak).
tCuts.push(niche([0, -T.y], [0, -1], 1.4, B, 3.0));
for (const [p, o] of [[[0, -T.y], [0, -1]], [[-T.x, 0], [-1, 0]], [[0, T.y], [0, 1]]]) tCuts.push(niche(p, o, 0.95, 5.4, 7.5));
tower = tower.subtract(union(tCuts)).translate([T.u, 0, 0]);

// ---------- aanbouw in de hoek van toren en noordgevel ----------
// BAG: u -9,15 .. -5,86, v 1,76 .. 3,5. Lessenaarsdak naar het noorden, 36 graden (3D BAG):
// goot NAP +4,25 m, tegen de toren NAP +5,5 m. Overstek 0,25 m op het noorden met een kraag.
const A = { u0: -9.15, u1: U_WEST + 0.1, v0: T.y - 0.1, v1: W };
const KA = 0.73, A_EAVE = nap(4.25);
const A_OVER = 0.25;
const aWalls = prism(rect(A.u0, A.v0, A.u1, A.v1), B, A_EAVE);
const aFascia = A_EAVE - KA * A_OVER - 0.15;
const aRoof = roofed(rect(A.u0, A.v0, A.u1, A.v1 + A_OVER), [[0, -KA, A_EAVE + KA * A.v1]]).trimByPlane([0, 0, 1], aFascia);
const aKraag = hull([...rect(A.u0, A.v1 - 0.01, A.u1, A.v1).flatMap(([u, v]) => [[u, v, aFascia - A_OVER]]), ...rect(A.u0, A.v1 - 0.01, A.u1, A.v1 + A_OVER).map(([u, v]) => [u, v, aFascia + 0.01])]);
const annex = union([aWalls, aRoof, aKraag]);

let church = union([walls, roof, kraag, ...pilasters, tower, annex]);

const cuts = [];
// Langsgevels: drie hoge rondboogvensters, midden in elke travee.
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) cuts.push(niche([U_WEST + (k + 0.5) * BAY, s * W], [0, s], 1.15, 1.65, 4.15));
// Schuine vlakken van de sluiting: breder venster.
for (const s of [-1, 1]) cuts.push(niche([(U_APSE + U_EAST) / 2, (s * (W + V_EAST)) / 2], [DIAG_N[0], s * DIAG_N[1]], 1.45, 1.5, 4.25));
church = church.subtract(union(cuts));

const pieces = church.decompose();
if (process.argv.includes("--components")) for (const c of pieces) console.log("component", c.volume(), c.boundingBox());
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,8 m buiten de langsgevels, voor de oostgevel, ten zuiden van de toren en
// ten westen van toren en aanbouw.
const groundSamplePoints = [
  [-3.9, -4.3], [0.1, -4.3], [4.0, -4.3],
  [-3.9, 4.3], [0.1, 4.3], [4.0, 4.3],
  [8.9, -0.8], [8.9, 0.8],
  [-7.6, -2.6], [-10.2, -0.5], [-10.0, 2.6],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Hervormde Kerk Borgsweer",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0010100000008277"],
    description:
      "Zaalkerk uit 1881 met driezijdige oostsluiting, lisenen en rondboogvensters, met tegen de westgevel de toren uit 1859 met geknikte tentspits en een lage aanbouw op het noorden; oorsprong RD (263392,80, 591478,70) tussen de langsgevels, +X langs de nok naar het oosten.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: 10.47,
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      apseHipPitchDeg: [+((Math.atan(KE) * 180) / Math.PI).toFixed(1), +((Math.atan(KDIAG) * 180) / Math.PI).toFixed(1)],
      naveLengthM: +(U_EAST - U_WEST).toFixed(2),
      naveWidthM: 2 * W,
      towerBaseM: [2 * T.x, 2 * T.y],
      towerEaveNapM: 12.85,
      towerSpirePitchDeg: +((Math.atan(K_SPIRE) * 180) / Math.PI).toFixed(1),
      towerSpireTopNapM: +(GROUND_NAP + SPIRE_TOP).toFixed(2),
      towerNeedleTopNapM: 19.6,
      annexEaveNapM: 4.25,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000008277",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://nl.wikipedia.org/wiki/Kerk_van_Borgsweer",
      "https://www.openstreetmap.org/way/48355556",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Borgsweer",
      "https://commons.wikimedia.org/wiki/File:Kerk_van_Borgsweer.jpg",
      "https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk,_Borgsweer-2015-008.JPG",
      "https://commons.wikimedia.org/wiki/File:Overzicht_-_Borgsweer_-_20038233_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Overzicht_toren_-_Borgsweer_-_20038232_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Borgsweer_-_20038234_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Noord-oost_gevel_-_Borgsweer_-_20038236_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Oostzijde_toren_-_Borgsweer_-_20038237_-_RCE.jpg",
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
