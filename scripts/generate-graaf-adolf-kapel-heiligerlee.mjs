// Graaf Adolf Kapel (Heiligerlee, Provincialeweg 72): gepleisterde zaalkerk uit 1873 van de
// Graaf Adolf Stichting, met een klokvormige voorgevel naar de Provincialeweg (zuid) en daarachter
// een dakruiter met uurwerk, open klokkenstoel en achtkante spits. De voorgevel heeft hoekpilasters
// tot de schouders, twee lisenen langs het middendeel tot een kroonlijst, een rondboogbekroning
// met het opschrift "Graaf Adolf Stichting A.D. 1873", twee hoge rondboogvensters, een oculus en
// een deur met bovenlicht. Het schip (rondboogvensters in de langsgevels) heeft een zadeldak met
// een schild aan de noordkant; tegen de westgevel staat een lage aanbouw onder een lessenaarsdak,
// achter het schip een plat verbindingsdeel, de consistorie onder een schilddak dwars op het schip
// en een platte aanbouw in de noordwesthoek.
//
// Gebouwstelsel: +X (u) langs de nok naar het noorden (7,26 graden west van noord, uit de gevels
// van BAG-pand 1895100000015374), +Y (v) naar het westen; z = 0 op het maaiveld voor de kerk,
// NAP +3,45 m (AHN dtm_05m: 3,41 op het plein, 3,54 tot 3,72 langs de gevels, 3,95 achter). De
// oorsprong ligt midden op de voorgevel, 0,15 m ten westen van de BAG-contour, op de nok in het AHN.
// Nok, goten, schild, aanbouwen en de top van de klokkenstoel uit AHN dsm_05m en de 3D BAG (LoD2.2);
// gevelopbouw, vensters, deuren en dakruitermaten geschat uit foto's op Wikimedia Commons.
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "graaf-adolf-kapel-heiligerlee";
const B = -0.3;
const GROUND_NAP = 3.45;
const nap = (h) => h - GROUND_NAP;
const AXIS_DEG = 90 + 7.26;
const ex = [Math.cos((AXIS_DEG * Math.PI) / 180), Math.sin((AXIS_DEG * Math.PI) / 180)];
const ey = [-ex[1], ex[0]];
// Midden van de zuidgevel in de BAG-contour, 0,15 m naar het westen geschoven (nok in het AHN).
const BAG_FRONT = [263654.815, 575491.225];
const ORIGIN = [+(BAG_FRONT[0] + 0.15 * ey[0]).toFixed(2), +(BAG_FRONT[1] + 0.15 * ey[1]).toFixed(2)];
const X_AXIS = [+ex[0].toFixed(6), +ex[1].toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 30) => {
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
// Rechthoekige nis (deur van de aanbouw).
const rectNiche = ([x, y], o, w, z0, z1, depth = 0.3) => {
  const pts = [];
  for (const [a, z] of [[-w / 2, z0], [w / 2, z0], [w / 2, z1], [-w / 2, z1]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, yaw(o)]).translate([x, y, 0]);
};
// Ronde nis (oculus, uurwerk): twaalfhoek met een punt erboven zodat het plafond 50 graden helt.
const roundNiche = ([x, y], o, r, zc, depth = 0.3) => {
  const pts = [];
  for (const [a, z] of [...circle([0, zc], r, 12), [0, zc + 1.56 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, yaw(o)]).translate([x, y, 0]);
};

// ---------- schip: 24,25 x 7,98 m (BAG) ----------
// AHN-planfit: langsvlakken 1,05 m per m (46,4 graden), nok NAP +12,18 m, goot aan de muur
// NAP +7,99 m (3D BAG 7,8 tot 8,1), 0,35 m overstek. Noordschild 1,2 m per m (50 graden), voet
// van het schild op de nok bij u = 20,76 m (3D BAG 20,5).
const N = { u0: 0, u1: 24.25, v: 3.99 };
const RIDGE = nap(12.18);
const K = 1.05;
const EAVE = RIDGE - K * N.v;
const OVER = 0.35;
const KH = 1.2;
const roofE = [0, K, RIDGE], roofW = [0, -K, RIDGE], hipN = [-KH, 0, EAVE + KH * N.u1];
const nave = roofed(rect(N.u0, -N.v, N.u1, N.v), [roofE, roofW, hipN]);
// Dakoverstek langs beide langsgevels en het noordschild, met een kraag van 45 graden eronder.
const FASCIA = EAVE - OVER * K;
const eaves = [];
for (const s of [-1, 1]) {
  const v0 = s * N.v, v1 = s * (N.v + OVER), vi = s * (N.v - 0.5);
  eaves.push(roofed(rect(0.3, Math.min(vi, v1), N.u1 + OVER, Math.max(vi, v1)), [roofE, roofW, hipN]).trimByPlane([0, 0, 1], FASCIA));
  eaves.push(hull([[0.3, v0, FASCIA - OVER], [N.u1, v0, FASCIA - OVER], [0.3, v1, FASCIA], [N.u1 + OVER, v1, FASCIA], [0.3, v0, FASCIA + 0.01], [N.u1, v0, FASCIA + 0.01]]));
}
eaves.push(roofed(rect(N.u1 - 0.5, -N.v - OVER, N.u1 + OVER, N.v + OVER), [roofE, roofW, hipN]).trimByPlane([0, 0, 1], FASCIA));
eaves.push(hull([[N.u1, -N.v, FASCIA - OVER], [N.u1, N.v, FASCIA - OVER], [N.u1 + OVER, -N.v - OVER, FASCIA], [N.u1 + OVER, N.v + OVER, FASCIA], [N.u1, -N.v, FASCIA + 0.01], [N.u1, N.v, FASCIA + 0.01]]));

// ---------- klokvormige voorgevel ----------
// Uit frontale foto's (gevel 7,98 m breed als maat): hoekpilasters 0,72 m breed tot de schouders op
// +5,7 m, holle klokwangen naar de kroonlijst van het middendeel op +7,3 m (±1,78 m), lisenen van
// 0,65 m langs het middendeel (buitenkanten ±1,43 m) en een rondboogbekroning van ±1,37 m tot +9,0 m.
// De gevelschijf is 0,9 m diep, zodat het deel boven het dak op 1:1000 printbaar blijft.
const SH = 5.7, CORN = 7.3, ARCH_R = 1.37, ARCH_TOP = 9.0;
const profile = [[-N.v, B], [N.v, B], [N.v, SH], [N.v - 0.72, SH]];
for (let k = 1; k <= 8; k++) {
  const t = (k / 8) * (Math.PI / 2);
  profile.push([N.v - 0.72 - 1.49 * Math.sin(t), SH + (CORN - SH) * (1 - Math.cos(t))]);
}
const ac = ARCH_TOP - ARCH_R;
for (let k = 0; k <= 12; k++) {
  const t = (k / 12) * Math.PI;
  profile.push([ARCH_R * Math.cos(t), ac + ARCH_R * Math.sin(t)]);
}
for (let k = 8; k >= 1; k--) {
  const t = (k / 8) * (Math.PI / 2);
  profile.push([-(N.v - 0.72 - 1.49 * Math.sin(t)), SH + (CORN - SH) * (1 - Math.cos(t))]);
}
profile.push([-(N.v - 0.72), SH], [-N.v, SH]);
// Profiel (v, z) als prisma langs u van 0 tot 0,9 m: (v, z) -> (u, v, z).
const gableSlab = prism(profile, 0, 0.9).rotate([90, 0, 90]);
// Pilasters (0,25 m voor de gevel, met een kapiteelblok van 0,3 m), lisenen (0,15 m), kroonlijst
// van het middendeel (0,2 m uitstekend, kraag van 45 graden) en een plint van de bekroning.
const front = [gableSlab];
for (const s of [-1, 1]) {
  const vo = s * N.v, vi = s * (N.v - 0.72);
  front.push(prism(rect(-0.25, Math.min(vo, vi), 0.1, Math.max(vo, vi)), B, SH - 0.3));
  front.push(hull([[-0.25, vo, SH - 0.3], [-0.25, vi, SH - 0.3], [-0.35, vo, SH - 0.2], [-0.35, vi, SH - 0.2], [-0.35, vo, SH], [-0.35, vi, SH], [0.1, vo, SH], [0.1, vi, SH]]));
  const l0 = s * 0.78, l1 = s * 1.43;
  front.push(prism(rect(-0.15, Math.min(l0, l1), 0.1, Math.max(l0, l1)), B, CORN - 0.25));
}
front.push(hull([...[-1.78, 1.78].flatMap((v) => [[-0.15, v, CORN - 0.45], [0.1, v, CORN - 0.45], [-0.35, v, CORN - 0.25], [-0.35, v, CORN], [0.1, v, CORN]])]));
// Gevel en schip: schuif de gevelschijf iets het schip in zodat ze één geheel vormen.
let church = union([nave, ...eaves, ...front]);

const cuts = [];
// Voorgevel: deur met rondboogbovenlicht in het middendeel, twee hoge rondboogvensters en de oculus.
const fo = [-1, 0];
cuts.push(niche([-0.15, 0], fo, 1.5, 0, 3.8, 0.4));
for (const s of [-1, 1]) cuts.push(niche([0, s * 2.3], fo, 1.2, 2.0, 5.0));
cuts.push(roundNiche([-0.15, 0], fo, 0.63, 5.8));
// Langsgevels: vier rondboogvensters in het voorste deel van het schip (foto's van de westkant;
// de oostkant gespiegeld aangenomen).
for (const s of [-1, 1]) for (const u of [2.6, 5.5, 8.4, 11.3]) cuts.push(niche([u, s * N.v], [0, s], 1.0, 1.6, 4.0));
church = church.subtract(union(cuts));

// ---------- dakruiter ----------
// Midden op de nok bij u = 1,05 m (AHN: vlakke top van de klokkenstoel u = 0 tot 1,9 m). Vierkante
// uurwerkkast van 1,6 m tot +10,3 m met een lijst, open klokkenstoel (hier dicht met een spitse nis
// per zijde) tot +12,25 m, lijst tot +12,5 m (AHN 12,5), uitlopende voet en achtkante spits tot
// +14,6 m (3D BAG-top NAP +17,92; de windwijzer is weggelaten).
const DC = [1.05, 0];
const sq = (h, z) => rect(DC[0] - h, DC[1] - h, DC[0] + h, DC[1] + h).map(([x, y]) => [x, y, z]);
const CLOCK_TOP = 10.3, BELL_BASE = 10.5, BELL_TOP = 12.25, LANT_TOP = 12.5, SPIRE_TOP = 14.6;
const ledge = (z0, z1, h0, h1) => hull([...sq(h0, z0), ...sq(h1, z0 + (h1 - h0)), ...sq(h1, z1)]);
let ruiter = union([
  prism(rect(DC[0] - 0.8, DC[1] - 0.8, DC[0] + 0.8, DC[1] + 0.8), RIDGE - 1.5, CLOCK_TOP),
  ledge(CLOCK_TOP - 0.1, BELL_BASE, 0.8, 0.9),
  prism(rect(DC[0] - 0.8, DC[1] - 0.8, DC[0] + 0.8, DC[1] + 0.8), BELL_BASE - 0.01, BELL_TOP),
  ledge(BELL_TOP - 0.15, LANT_TOP, 0.8, 0.95),
  hull([...circle(DC, 0.88, 8).map(([x, y]) => [x, y, LANT_TOP - 0.01]), ...circle(DC, 0.62, 8).map(([x, y]) => [x, y, LANT_TOP + 0.3])]),
  hull([...circle(DC, 0.62, 8).map(([x, y]) => [x, y, LANT_TOP + 0.29]), [DC[0], DC[1], SPIRE_TOP]]),
]);
const rCuts = [];
const faces = [[[-1, 0], [DC[0] - 0.8, DC[1]]], [[0, -1], [DC[0], DC[1] - 0.8]], [[0, 1], [DC[0], DC[1] + 0.8]], [[1, 0], [DC[0] + 0.8, DC[1]]]];
for (const [o, p] of faces) {
  rCuts.push(niche(p, o, 1.0, BELL_BASE + 0.3, BELL_TOP - 0.25, 0.3));
  // Uurwerken op zuid, oost en west.
  if (o[0] <= 0) rCuts.push(roundNiche(p, o, 0.45, 9.55, 0.15));
}
ruiter = ruiter.subtract(union(rCuts));

// ---------- aanbouwen ----------
// Westaanbouw (BAG u 13,27 tot 24,02; tot v = 6,77): lessenaarsdak 0,36 m per m (20 graden) vanaf
// de goot van het schip tot NAP +6,99 aan de buitenmuur, 0,3 m overstek; deur in de zuidgevel.
const LT = { u0: 13.27, u1: 24.02, v1: 6.77 };
const leanPlane = [0, -0.36, EAVE + 0.36 * N.v];
const lean = union([
  roofed(rect(LT.u0, N.v - 0.5, LT.u1, LT.v1), [leanPlane]),
  roofed(rect(LT.u0, LT.v1 - 0.5, LT.u1, LT.v1 + 0.3), [leanPlane]).trimByPlane([0, 0, 1], nap(6.99) - 0.11),
  hull([[LT.u0, LT.v1, nap(6.99) - 0.11 - 0.3], [LT.u1, LT.v1, nap(6.99) - 0.11 - 0.3], [LT.u0, LT.v1 + 0.3, nap(6.99) - 0.11], [LT.u1, LT.v1 + 0.3, nap(6.99) - 0.11], [LT.u0, LT.v1, nap(6.99) - 0.1], [LT.u1, LT.v1, nap(6.99) - 0.1]]),
]).subtract(rectNiche([LT.u0, 4.65], [-1, 0], 1.0, 0, 2.2));
// Plat verbindingsdeel achter het schip (NAP +6,60) en platte aanbouw in de noordwesthoek (NAP +6,52).
const link = prism(rect(N.u1 - 0.3, -1.75, 26.8, 6.34), B, nap(6.6));
const nwBlock = prism(rect(31.3, 4.33, 34.99, 8.82), B, nap(6.52));
// Consistorie dwars op het schip (BAG u 26,53 tot 32,04, v -2,24 tot 7,54): schilddak met de nok
// langs v op u = 29,28 en NAP +9,55 (3D BAG), langsvlakken 1,1 m per m, schilden 1,5 m per m
// (oost tot op de goot, west met een stukje topgevel tot NAP +7,3, zoals in de 3D BAG).
const C = { u0: 26.53, u1: 32.04, v0: -2.24, v1: 7.54, uc: 29.28, r0: -0.25, r1: 6.02 };
const CR = nap(9.55);
const consistory = roofed(rect(C.u0, C.v0, C.u1, C.v1), [
  [1.1, 0, CR - 1.1 * C.uc], [-1.1, 0, CR + 1.1 * C.uc],
  [0, 1.5, CR - 1.5 * C.r0], [0, -1.5, CR + 1.5 * C.r1],
]);
// Rechthoekige vensters van de consistorie (oost en noord; aantal en plaats aangenomen).
const back = union([consistory]).subtract(union([
  rectNiche([29.28, C.v0], [0, -1], 1.2, 0.9, 2.3),
  rectNiche([C.u1, 0.8], [1, 0], 1.2, 0.9, 2.3),
  rectNiche([C.u1, 3.0], [1, 0], 1.2, 0.9, 2.3),
]));

const solid = union([church, ruiter, lean, link, nwBlock, back]);
const pieces = solid.decompose();
if (process.argv.includes("--components")) for (const c of pieces) console.log("component", c.volume(), c.boundingBox());
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,8 m buiten de gevels: langs de oostgevel, langs de westgevel en de aanbouw,
// voor de voorgevel en rond de consistorie.
const groundSamplePoints = [
  [-1.0, -2.5], [-1.0, 2.5],
  [3, -4.8], [9, -4.8], [15, -4.8], [21, -4.8],
  [3, 4.8], [9, 4.8], [16, 7.6], [21, 7.6],
  [29.3, -3.0], [33.5, 3.5],
];

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Graaf Adolf Kapel Heiligerlee",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.1895100000015374"],
    description:
      "Gepleisterde zaalkerk van 1873 met klokvormige voorgevel, rondboogvensters en een dakruiter met uurwerk, klokkenstoel en achtkante spits, plus westaanbouw, consistorie en platte achterbouw; oorsprong midden op de voorgevel, +X langs de nok naar het noorden (7,26 graden west van noord).",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveLengthM: N.u1 - N.u0,
      naveWidthM: 2 * N.v,
      naveEaveNapM: +(EAVE + GROUND_NAP).toFixed(2),
      naveRidgeNapM: 12.18,
      naveRoofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      gableTopM: ARCH_TOP,
      ruiterLedgeM: LANT_TOP,
      spireTopM: SPIRE_TOP,
      consistoryRidgeNapM: 9.55,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000015374",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0042.php",
      "https://www.openstreetmap.org/way/188809510",
      "https://commons.wikimedia.org/wiki/Category:Graaf_Adolf_Kapel_(Heiligerlee)",
      "https://commons.wikimedia.org/wiki/File:Heiligerlee_-_kerk_-_rechtsvoor.jpg",
      "https://commons.wikimedia.org/wiki/File:Heiligerlee,_kerk_2007-05-20_12.59.JPG",
      "https://commons.wikimedia.org/wiki/File:Heiligerlee,_Provincialeweg_72_-_Graaf_Adolf_kapel_-pa3ems-2015-001.jpg",
      "https://commons.wikimedia.org/wiki/File:Heiligerlee,_Provincialeweg_72_-_Graaf_Adolf_kapel_-pa3ems-2015-005.jpg",
      "https://commons.wikimedia.org/wiki/File:Stichting_Graaf_Adolf_Church_(2017)_01.jpg",
      "https://commons.wikimedia.org/wiki/File:Stichting_Graaf_Adolf_Church_(2017)_02.jpg",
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
