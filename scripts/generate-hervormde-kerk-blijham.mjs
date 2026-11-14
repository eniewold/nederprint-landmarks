// Hervormde kerk (Blijham, Oosteinde 29): zaalkerk van baksteen uit 1783 naar plannen van
// J. Timmer, aan beide einden recht gesloten onder een zadeldak dat boven de kopgevels
// afgewolfd is: de kopgevels lopen langs het dak op tot een horizontale kroonlijst, met
// daarboven een steil schild. De gevels zijn geleed door dorische pilasters op postamenten:
// vier traveeën op elke langsgevel, elk met een hoog rondboogvenster, en onder het derde
// venster van de zuidgevel een deur. De oostgevel heeft hoekpilasters, twee rondboogvensters,
// een dichtgemetselde rondboogdeur en een oculus onder de kroonlijst. Tegen de westgevel staat
// de slanke toren van 1872 (neoclassicistisch, drie geledingen) met deur, rondboogvensters en
// uurwerken; de achtkante lantaarn met naaldspits is van na de brand van 1941, op een kroonlijst
// met balustrade.
//
// Gebouwstelsel: +X (u) langs de nok naar het oosten, 19,225 graden ten zuiden van oost (uit de
// langsgevels van BAG-pand 0007100000002827), +Y (v) naar het noorden; z = 0 op het maaiveld
// NAP +1,35 m (AHN dtm_05m rond de kerk 1,24 tot 1,46). De oorsprong ligt 0,25 m ten zuiden van
// het midden van de BAG-contour van het schip, op de nok in het AHN. Dakvlakken, nok, goot,
// schilden en torenhoogtes uit AHN dsm_05m; vensters, deuren, pilasters, uurwerken, lantaarn en
// spitsvoet geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "hervormde-kerk-blijham";
const B = -0.3;
const GROUND_NAP = 1.35;
const nap = (h) => h - GROUND_NAP;
const AXIS_DEG = -19.225;
const ex = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)];
const ey = [-ex[1], ex[0]];
// Midden van de BAG-contour van het schip, 0,25 m naar het zuiden geschoven (nok en dakranden in het AHN).
const BAG_CENTRE = [268808.0175, 570692.3275];
const ORIGIN = [+(BAG_CENTRE[0] - 0.25 * ey[0]).toFixed(2), +(BAG_CENTRE[1] - 0.25 * ey[1]).toFixed(2)];
const X_AXIS = [+ex[0].toFixed(6), +ex[1].toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const yaw = ([ox, oy]) => (Math.atan2(-ox, oy) * 180) / Math.PI;
// Blinde nis met een spitse top van 50 graden (printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], o, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, yaw(o)]).translate([x, y, 0]);
};
// Ronde nis (oculus, uurwerk): twaalfhoek met een punt erboven zodat het plafond 50 graden helt.
const roundNiche = ([x, y], o, r, zc, depth = 0.3) => {
  const pts = [];
  for (const [a, z] of [...circle([0, zc], r, 12), [0, zc + 1.56 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, yaw(o)]).translate([x, y, 0]);
};

// ---------- schip: 26,65 x 11,84 m (BAG) ----------
// AHN-planfit: langsvlakken 1,243 m per m (51,2 graden), nok NAP +16,49 m. Onderkant van de
// bakgoot NAP +8,95 m, 0,33 m overstek (dakrand in het AHN op ±6,25 m). Kopgevels tot een
// kroonlijst op NAP +12,15 m, schilden erboven 1,93 m per m (62,6 graden).
const W = { u0: -13.35, u1: 13.3, v: 5.92 };
const RIDGE = nap(16.49);
const K = 1.243;
const FASCIA = nap(8.95);
const OVER = 0.33;
const CORNICE = nap(12.15);
const KH = 1.93;
const roofN = [0, -K, RIDGE], roofS = [0, K, RIDGE];
const hipE = [-KH, 0, CORNICE + KH * W.u1], hipW = [KH, 0, CORNICE - KH * W.u0];
const nave = roofed(rect(W.u0, -W.v, W.u1, W.v), [roofN, roofS, hipE, hipW]);
// Dakoverstek langs de langsgevels met een kraag van 45 graden onder de bakgoot.
const eaves = [];
for (const s of [-1, 1]) {
  const v0 = s * W.v, v1 = s * (W.v + OVER);
  const vi = s * (W.v - 0.5);
  const strip = rect(W.u0, Math.min(vi, v1), W.u1, Math.max(vi, v1));
  eaves.push(roofed(strip, [roofN, roofS, hipE, hipW]).trimByPlane([0, 0, 1], FASCIA));
  eaves.push(hull([[W.u0, v0, FASCIA - OVER], [W.u1, v0, FASCIA - OVER], [W.u0, v1, FASCIA + 0.01], [W.u1, v1, FASCIA + 0.01], [W.u0, v0, FASCIA + 0.01], [W.u1, v0, FASCIA + 0.01]]));
}
// Kroonlijst boven op de kopgevels: 0,3 m uitstekend, 0,35 m hoog, kraag van 45 graden eronder.
const vC = (RIDGE - CORNICE) / K + 0.3;
const cornice = (u, s) => {
  const uo = u + s * 0.3, ui = u - s * 0.1;
  return hull([
    ...[-vC, vC].flatMap((v) => [[ui, v, CORNICE - 0.75], [ui, v, CORNICE], [uo, v, CORNICE - 0.35], [uo, v, CORNICE]]),
  ]);
};
// Dorische pilasters op postamenten: hoekpilasters op beide gevels, tussenpilasters op de langsgevels.
const PIL_TOP = FASCIA - OVER + 0.05;
const pilaster = (u, v, o, w = 0.9) => {
  const along = [-o[1], o[0]];
  const block = (half, proj, z0, z1) => {
    const p = [[-half, -0.1], [half, -0.1], [half, proj], [-half, proj]].map(([a, d]) => [u + along[0] * a + o[0] * d, v + along[1] * a + o[1] * d]);
    return prism(p, z0, z1);
  };
  return union([block(w / 2, 0.25, B, PIL_TOP), block(w / 2 + 0.12, 0.42, B, 1.1)]);
};
const L = W.u1 - W.u0;
const parts = [];
for (const s of [-1, 1]) {
  for (let k = 1; k < 4; k++) parts.push(pilaster(W.u0 + (k * L) / 4, s * W.v, [0, s]));
  parts.push(pilaster(W.u0 + 0.45, s * W.v, [0, s]), pilaster(W.u1 - 0.45, s * W.v, [0, s]));
  parts.push(pilaster(W.u1, s * (W.v - 0.45), [1, 0]), pilaster(W.u0, s * (W.v - 0.45), [-1, 0]));
}
let church = union([nave, ...eaves, cornice(W.u1, 1), cornice(W.u0, -1), ...parts]);

const cuts = [];
// Langsgevels: vier hoge rondboogvensters, de deur onder het derde venster van de zuidgevel.
for (const s of [-1, 1]) {
  for (let k = 0; k < 4; k++) {
    const u = W.u0 + ((2 * k + 1) * L) / 8;
    cuts.push(niche([u, s * W.v], [0, s], 1.6, 2.9, 6.6));
    if (s === -1 && k === 2) cuts.push(niche([u, s * W.v], [0, s], 1.3, 0, 2.5));
  }
}
// Oostgevel: twee vensters, de dichtgemetselde rondboogdeur en de oculus.
for (const v of [-2.7, 2.7]) cuts.push(niche([W.u1, v], [1, 0], 1.5, 2.6, 6.6));
cuts.push(niche([W.u1, 0], [1, 0], 1.6, 0, 3.4));
cuts.push(roundNiche([W.u1, 0], [1, 0], 0.75, 8.9));
church = church.subtract(union(cuts));

// ---------- toren ----------
// BAG: 5,2 x 5,53 m; midden uit de AHN-spits op (-16,0; 0,15). Drie geledingen die 0,08 m per
// kant versnijden; muren tot NAP +19,3 m, kroonlijst tot NAP +19,9 m en een dichte balustrade tot
// NAP +20,8 m. Achtkante lantaarn (2,0 m tot de hoeken) tot NAP +23,65 m met een kroonlijst, en
// een achtkante naaldspits met een uitlopende voet tot NAP +35,8 m (AHN-top).
const TC = [-16.0, 0.15];
const T = { x: 2.6, y: 2.765 };
const STAGES = [[0, B, 4.4], [0.08, B, 10.2], [0.16, B, nap(19.3)]];
const stage = (inset, z0, z1) => prism(rect(TC[0] - T.x + inset, TC[1] - T.y + inset, TC[0] + T.x - inset, TC[1] + T.y - inset), z0, z1);
const shaft = union(STAGES.map(([i, z0, z1]) => stage(i, z0, z1)));
const tTop = { x: T.x - 0.16, y: T.y - 0.16 };
const T_SHAFT = nap(19.3), T_CORN = nap(19.9), T_BAL = nap(20.8);
const tRect = (d) => rect(TC[0] - tTop.x - d, TC[1] - tTop.y - d, TC[0] + tTop.x + d, TC[1] + tTop.y + d);
const tCornice = union([
  hull([...tRect(0).map(([x, y]) => [x, y, T_SHAFT - 0.3]), ...tRect(0.3).map(([x, y]) => [x, y, T_SHAFT]), ...tRect(0).map(([x, y]) => [x, y, T_SHAFT])]),
  prism(tRect(0.3), T_SHAFT, T_CORN),
]);
const balustrade = prism(tRect(0.15), T_CORN - 0.01, T_BAL);
const oct = (r, z) => circle(TC, r, 8, Math.PI / 8).map(([x, y]) => [x, y, z]);
const L_TOP = nap(23.3), L_CORN = nap(23.65);
const lantern = hull([...oct(2.0, T_BAL - 0.01), ...oct(2.0, L_TOP)]);
const lCornice = hull([...oct(2.0, L_TOP - 0.25), ...oct(2.25, L_TOP), ...oct(2.25, L_CORN)]);
const SPIRE_TOP = nap(35.8);
const spire = hull([...oct(2.15, L_CORN - 0.01), ...oct(1.55, L_CORN + 0.6), [TC[0], TC[1], SPIRE_TOP]]);
let tower = union([shaft, tCornice, balustrade, lantern, lCornice, spire]);

const tCuts = [];
const faceAt = (side, z) => {
  const inset = z < 4.4 ? 0 : z < 10.2 ? 0.08 : 0.16;
  return side === "n" || side === "s" ? T.y - inset : T.x - inset;
};
const sides = { n: [[0, 1]], s: [[0, -1]], e: [[1, 0]], w: [[-1, 0]] };
const tAt = (side, at, z) => {
  const d = faceAt(side, z);
  return { n: [TC[0] + at, TC[1] + d], s: [TC[0] + at, TC[1] - d], e: [TC[0] + d, TC[1] + at], w: [TC[0] - d, TC[1] + at] }[side];
};
const tn = (side, at, w, z0, z1, depth = 0.35) => niche(tAt(side, at, (z0 + z1) / 2), sides[side][0], w, z0, z1, depth);
// West: deur, hoog venster en het gekoppelde venster in de bovenste geleding.
tCuts.push(tn("w", 0, 1.3, 0, 3.3), tn("w", 0, 1.3, 5.0, 9.9), tn("w", 0, 1.4, 12.2, 16.3));
// Noord en zuid: hoog venster, klein venster en uurwerk in de bovenste geleding.
for (const s of ["n", "s"]) {
  tCuts.push(tn(s, 0, 1.2, 5.0, 9.9), tn(s, 0, 1.0, 11.3, 13.9));
  tCuts.push(roundNiche(tAt(s, 0, 15.6), sides[s][0], 0.7, 15.6, 0.25));
}
// Lantaarn: een open boog op elke zijde als nis.
for (let k = 0; k < 8; k++) {
  const a = (k * Math.PI) / 4, o = [Math.cos(a), Math.sin(a)], rf = 2.0 * Math.cos(Math.PI / 8);
  tCuts.push(niche([TC[0] + rf * o[0], TC[1] + rf * o[1]], o, 0.9, T_BAL + 0.3, L_TOP - 0.45, 0.35));
}
tower = tower.subtract(union(tCuts));

const solid = union([church, tower]);
const pieces = solid.decompose();
if (process.argv.includes("--components")) for (const c of pieces) console.log("component", c.volume(), c.boundingBox());
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,8 m buiten de langsgevels (tussen de pilasters), voor de oostgevel, voor de
// toren en naast de toren voor de westgevel.
const groundSamplePoints = [
  [-10, -6.7], [-3.3, -6.7], [3.3, -6.7], [10, -6.7],
  [-10, 6.7], [-3.3, 6.7], [3.3, 6.7], [10, 6.7],
  [14.1, -3], [14.1, 3], [-19.4, 0.15], [-14.1, -4.4], [-14.1, 4.4],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Hervormde Kerk Blijham",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0007100000002827"],
    description:
      "Zaalkerk van 1783 met pilasters, rondboogvensters en afgewolfde kopgevels, met de westtoren van 1872 met kroonlijst, achtkante lantaarn en naaldspits; oorsprong in het midden van het schip, +X langs de nok naar het oosten (19,2 graden ten zuiden van oost).",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveLengthM: L,
      naveWidthM: 2 * W.v,
      naveFasciaNapM: 8.95,
      naveRidgeNapM: 16.49,
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      gableCorniceNapM: 12.15,
      hipPitchDeg: +((Math.atan(KH) * 180) / Math.PI).toFixed(1),
      towerBaseM: [2 * T.x, 2 * T.y],
      towerCorniceNapM: 19.9,
      lanternTopNapM: 23.65,
      spireTopNapM: 35.8,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0007100000002827",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0015.php",
      "https://www.openstreetmap.org/way/53775707",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Blijham",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk_en_toren_Blijham_2.jpg",
      "https://commons.wikimedia.org/wiki/File:Hervormde_kerk_en_toren_Blijham_6.jpg",
      "https://commons.wikimedia.org/wiki/File:20150917_Kerk2_van_Blijham.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_oost_gevel_-_Blijham_-_20035752_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_zuid-gevel_-_Blijham_-_20035750_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_noord-zijde_-_Blijham_-_20035749_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_TOREN,_WESTZIJDE_-_Blijham_-_20276553_-_RCE.jpg",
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
