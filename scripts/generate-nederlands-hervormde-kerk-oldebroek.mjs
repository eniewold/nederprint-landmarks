// Nederlands Hervormde kerk (Lambertuskerk) Oldebroek: laatgotische kerk op
// een lage terp met een 14e-eeuwse toren, een eenbeukig, driezijdig gesloten
// koor uit de 15e eeuw en een schip dat in 1866 naar noord en zuid is
// uitgebouwd tot een kruiskerk met halve schilden boven afgeknotte topgevels.
// Naast de toren twee gotische zijbeuktraveeën met lessenaarsdaken, ten
// noorden van het koor een lage aanbouw met lessenaarsdak en tegen de
// noordwesthoek een L-vormige aanbouw met schilddaken. Alles is één BAG-pand
// (0269100000002161), behalve de aanbouw tegen het koor, die geen eigen pand heeft.
//
// Gebouwstelsel: u loopt langs de as van toren naar koor (12,6 graden linksom
// van RD-oost, uit de BAG-gevels en de nok van het koor in het AHN), v naar het
// noorden. Hoogtes in meters boven NAP +2,9 (AHN dtm_05m rond de west- en
// zuidzijde; aan de noordoostkant ligt het maaiveld op circa +2,7).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "nederlands-hervormde-kerk-oldebroek";
const B = -0.3;
const GROUND_NAP = 2.9;
const O = [189722, 495665];
const DEG = 12.6;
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
// Dakvlak dat vanaf de goot op hoogte `eave` langs de muurlijn door p0 met
// buitennormaal n oploopt met helling `slope`.
const facePlane = ([pu, pv], [nu, nv], eave, slope) => [-slope * nu, -slope * nv, eave + slope * (nu * pu + nv * pv)];
const oct = (c, apothem, z) => {
  const r = apothem / Math.cos(Math.PI / 8);
  return Array.from({ length: 8 }, (_, k) => [c[0] + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), c[1] + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
};

// ---------- kruisarmen van 1866 (noord-zuid) ----------
// Muren BAG: west u = -5,2, oost u = 8,2, zuid v = -15,45, noord v = 15,35.
// Nok u = 1,5 op 15,15 (3D BAG NAP +18,1, AHN 18,0), helling 1,0 (45 graden),
// goten op 8,45. Halve schilden (helling 1,29) vanaf 10,3 op de topgevels,
// zodat de gevel in het midden recht doorloopt tot 10,3 (3D BAG, foto's).
const RIDGE = 15.15;
const TW = -5.2, TE = 8.2, TS = -15.45, TN = 15.35, TU = 1.5, T_SLOPE = 1.0, HIP_BASE = 10.3, HIP_SLOPE = 1.29;
const T_EAVE = RIDGE - T_SLOPE * (TE - TU); // 8,45
const transept = roofed(rect(TW, TS, TE, TN), [
  [T_SLOPE, 0, RIDGE - T_SLOPE * TU],
  [-T_SLOPE, 0, RIDGE + T_SLOPE * TU],
  [0, HIP_SLOPE, HIP_BASE - HIP_SLOPE * TS],
  [0, -HIP_SLOPE, HIP_BASE + HIP_SLOPE * TN],
]);

// ---------- westelijk schipdeel tussen toren en kruisarmen ----------
// v = -7,22 tot 7,32 (BAG), nok v = 0 op dezelfde hoogte, helling 0,94
// (3D BAG 0,93-0,94), goten op 8,3.
const W_SLOPE = 0.94, WS = -7.22, WN = 7.32, W_WEST = -9.9;
const westNave = roofed(rect(W_WEST, WS, TU, WN), [[0, W_SLOPE, RIDGE], [0, -W_SLOPE, RIDGE]]);

// ---------- koor met driezijdige sluiting ----------
// 9,0 m breed (BAG v = -4,53 tot 4,46), sluiting vanaf u = 17,6 tot de oostmuur
// op 20,2. Helling 1,28 (52 graden, 3D BAG 1,26-1,31), goten op 9,4; de drie
// vlakken van de sluiting hellen 1,65 (3D BAG 1,56-1,70).
const C_SLOPE = 1.28, CH = 4.5, C_APSE = 17.6, C_EAST = 20.2, C_APSE_HALF = 1.85, APSE_SLOPE = 1.65;
const C_EAVE = RIDGE - C_SLOPE * CH; // 9,39
const apseSE = [C_EAST - C_APSE, CH - C_APSE_HALF]; // richting van de zuidoostmuur (2,6, 2,65)
const apseLen = Math.hypot(...apseSE);
const nSE = [apseSE[1] / apseLen, -apseSE[0] / apseLen], nNE = [nSE[0], -nSE[1]];
const choirPoly = [[TU, -CH], [C_APSE, -CH], [C_EAST, -C_APSE_HALF], [C_EAST, C_APSE_HALF], [C_APSE, CH], [TU, CH]];
const choir = roofed(choirPoly, [
  [0, C_SLOPE, RIDGE],
  [0, -C_SLOPE, RIDGE],
  facePlane([C_EAST, 0], [1, 0], C_EAVE, APSE_SLOPE),
  facePlane([C_APSE, -CH], nSE, C_EAVE, APSE_SLOPE),
  facePlane([C_APSE, CH], nNE, C_EAVE, APSE_SLOPE),
]);
// Dakkapelletje op de sluiting (foto's van het zuidoosten en oosten, luchtfoto).
const apseDormer = union([
  box(18.2, -1.55, 9.0, 19.35, -0.6, 12.0),
  hull([[18.2, -1.55, 12.0], [19.35, -1.55, 12.0], [18.2, -0.6, 12.0], [19.35, -0.6, 12.0], [18.2, -1.075, 12.45], [19.35, -1.075, 12.45]]),
]);

// Steunberen van het koor in twee geledingen met een schuin afgedekte top.
// Lokaal stelsel: a langs de muur, d naar buiten; daarna gedraaid naar de
// buitennormaal (graden) en verschoven naar het hart op de muur.
const buttress = ([cu, cv], normalDeg, { w = 0.9, p1 = 1.15, p2 = 0.75, zStep = 3.4, zTop = 8.3 } = {}) => {
  const h = w / 2, back = 0.4;
  const pts = (d0, d1, z0, z1) => [[-h, -d1, z0], [h, -d1, z0], [-h, back, z0], [h, back, z0], [-h, -d1, z1], [h, -d1, z1], [-h, back, z1], [h, back, z1]];
  const lower = hull(pts(0, p1, B, zStep));
  const shoulder = hull([[-h, -p1, zStep], [h, -p1, zStep], [-h, back, zStep], [h, back, zStep], [-h, -p2, zStep + (p1 - p2)], [h, -p2, zStep + (p1 - p2)], [-h, back, zStep + (p1 - p2)], [h, back, zStep + (p1 - p2)]]);
  const capLow = zTop - 1.3 * p2;
  const upper = hull([[-h, -p2, zStep], [h, -p2, zStep], [-h, back, zStep], [h, back, zStep], [-h, -p2, capLow], [h, -p2, capLow], [-h, back, zTop], [h, back, zTop], [-h, 0, zTop], [h, 0, zTop]]);
  return union([lower, shoulder, upper]).rotate([0, 0, normalDeg + 90]).translate([cu, cv, 0]);
};
const deg = ([x, y]) => (Math.atan2(y, x) * 180) / Math.PI;
const bis = (a, b) => [a[0] + b[0], a[1] + b[1]];
const buttresses = [
  // Zuidmuur van het koor: naast de kruisarm en tussen de twee vensters (AHN u = 13,7).
  buttress([9.0, -CH], -90),
  buttress([13.7, -CH], -90),
  // Noordmuur: drie steunberen die door het lessenaarsdak van de aanbouw
  // steken (AHN-pieken tot 9,2 op v = 5).
  ...[9.3, 11.8, 14.5].map((u) => buttress([u, CH], 90, { zTop: 9.0 })),
  // Hoeken van de sluiting, schuin op de bissectrice.
  buttress([C_APSE, -CH], deg(bis([0, -1], nSE))),
  buttress([C_EAST, -C_APSE_HALF], deg(bis([1, 0], nSE))),
  buttress([C_EAST, C_APSE_HALF], deg(bis([1, 0], nNE))),
  buttress([C_APSE, CH], deg(bis([0, 1], nNE))),
  // Tussen de zijbeuktraveeën en het westelijke schipdeel (foto zuidzijde).
  buttress([-9.75, -7.3], -90, { w: 0.8, p1: 0.7, p2: 0.5, zStep: 2.2, zTop: 5.2 }),
  buttress([-9.75, 7.3], 90, { w: 0.8, p1: 0.7, p2: 0.5, zStep: 2.2, zTop: 5.2 }),
];

// Hoekpilasters van de kruisarmen (BAG-uitsprongen van 0,3 m), tot net boven de goot.
const pilasters = [[TW, TS, -1, -1], [TE, TS, 1, -1], [TW, TN, -1, 1], [TE, TN, 1, 1]].map(([u, v, su, sv]) =>
  box(Math.min(u + su * 0.32, u - su * 0.6), Math.min(v + sv * 0.32, v - sv * 0.6), B, Math.max(u + su * 0.32, u - su * 0.6), Math.max(v + sv * 0.32, v - sv * 0.6), T_EAVE + 0.35),
);

// Portalen voor de noord- en zuidingang (BAG 2,6 bij 2,0 m) met een
// schilddakje tegen de gevel (3D BAG tot NAP +7,3).
const porch = (u0, u1, vWall, vFront) => {
  const s = Math.sign(vFront - vWall), vIn = vWall - s * 0.3;
  const body = box(u0, Math.min(vWall, vFront), B, u1, Math.max(vWall, vFront), 2.9);
  const roof = roofed(rect(u0, Math.min(vIn, vFront), u1, Math.max(vIn, vFront)), [
    [1.2, 0, 2.9 - 1.2 * u0],
    [-1.2, 0, 2.9 + 1.2 * u1],
    [0, -s * 1.4, 2.9 + s * 1.4 * vFront],
  ]).trimByPlane([0, 0, 1], 2.6);
  return union([body, roof]);
};
const porches = [porch(0.14, 2.75, TS, -17.41), porch(0.23, 2.75, TN, 17.37)];

// ---------- toren ----------
// 6,6 bij 7,0 m (BAG-westgevel u = -16,35; oostgevel u = -9,75 en zijgevels
// v = -3,35 en 3,64 uit het AHN), hart op u = -13,05, v = 0,15. Iets bredere
// onderbouw tot 13,0 m, romp tot de goot op 17,7 (AHN 17,6-17,9). Ingezwenkte
// spits: overstekende voet, een knik op 18,65 en een achtkant op 21,7 (foto's),
// houten open lantaarn tot 24,0 en een achtkante naald tot 30,0 (AHN 33,3 met
// de windwijzer; de bol staat op circa 31,5).
const TC = [-13.05, 0.15], THU = 3.3, THV = 3.5;
const sq = (hu, hv, z) => [[TC[0] - hu, TC[1] - hv, z], [TC[0] + hu, TC[1] - hv, z], [TC[0] + hu, TC[1] + hv, z], [TC[0] - hu, TC[1] + hv, z]];
const TOWER_EAVE = 17.7, KNICK = 18.65, LANTERN_BASE = 21.7, LANTERN_TOP = 24.0, SPIRE_TIP = 30.0;
const tower = union([
  hull([...sq(THU + 0.15, THV + 0.15, B), ...sq(THU + 0.15, THV + 0.15, 13.0)]),
  hull([...sq(THU + 0.15, THV + 0.15, 12.95), ...sq(THU, THV, 13.1)]),
  hull([...sq(THU, THV, 13.0), ...sq(THU, THV, 17.4)]),
  // Gootlijst: 0,2 m overstek onder 45 graden.
  hull([...sq(THU, THV, 17.4), ...sq(THU + 0.2, THV + 0.2, 17.6), ...sq(THU + 0.2, THV + 0.2, TOWER_EAVE)]),
  hull([...sq(THU + 0.2, THV + 0.2, TOWER_EAVE - 0.05), ...sq(2.5, 2.7, KNICK)]),
  hull([...sq(2.5, 2.7, KNICK - 0.05), ...oct(TC, 1.1, LANTERN_BASE)]),
  hull([...oct(TC, 1.05, LANTERN_BASE - 0.1), ...oct(TC, 1.05, LANTERN_TOP - 0.2)]),
  hull([...oct(TC, 1.05, LANTERN_TOP - 0.25), ...oct(TC, 1.25, LANTERN_TOP - 0.05), ...oct(TC, 1.25, LANTERN_TOP + 0.15)]),
  hull([...oct(TC, 1.2, LANTERN_TOP + 0.1), [TC[0], TC[1], SPIRE_TIP]]),
]);

// ---------- zijbeuktraveeën naast de toren ----------
// Lessenaarsdaken van de torenwand (10,25) naar de goten op 5,6 (3D BAG helling 1,20-1,25).
const LEAN = 1.24, LEAN_TOP = 10.25;
const southBay = roofed(rect(-16.3, -7.34, -9.75, -3.3), [[0, LEAN, LEAN_TOP + LEAN * 3.35]]);
const northBay = roofed(rect(-16.25, 3.6, -9.75, 7.32), [[0, -LEAN, LEAN_TOP + LEAN * 3.65]]);

// ---------- aanbouwen ----------
// Tegen de noordmuur van het koor: lessenaarsdak van 8,4 tegen het koor naar
// de goot op 5,1 (AHN, helling 1,04), tot u = 14,4; niet als BAG-pand
// geregistreerd (luchtfoto, oude foto van de noordzijde).
const choirAnnex = roofed(rect(TE - 0.1, CH - 0.1, 14.4, 7.7), [[0, -1.04, 8.4 + 1.04 * CH]]);
// L-vormige aanbouw in de noordwesthoek (consistorie): schilddaken met nok op
// 5,05 en goten op 2,75 (3D BAG).
const nwA = roofed(rect(-12.8, 9.9, TW + 0.1, 14.85), [[0, 0.93, 2.75 - 0.93 * 9.9], [0, -0.93, 2.75 + 0.93 * 14.85], [1.23, 0, 2.75 + 1.23 * 12.8]]);
const nwB = roofed(rect(-9.6, WN - 0.05, TW + 0.1, 9.95), [[1.07, 0, 2.75 + 1.07 * 9.6], [-1.07, 0, 2.75 - 1.07 * 5.3], [0, 1.3, 2.75 - 1.3 * 7.35]]);

let solid = union([transept, westNave, choir, apseDormer, ...buttresses, ...pilasters, ...porches, tower, southBay, northBay, choirAnnex, nwA, nwB]);

// ---------- vensters en deuren als blinde nissen (0,35 m) ----------
// Nis met een spitse bovenkant zodat het plafond printbaar is. `out` is de
// richting van de buitennormaal in graden (zuid -90, oost 0, noord 90, west 180).
const niche = ([cu, cv], w, z0, z1, out, depth = 0.35) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.2, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
const S = -90, N = 90, E = 0, W = 180;
const cuts = [];
// Kopgevels van de kruisarmen: twee lage vensters en een hoog venster boven het portaal.
for (const [v, dir] of [[TS, S], [TN, N]]) {
  for (const u of [-2.0, 5.0]) cuts.push(niche([u, v], 1.9, 3.0, 7.0, dir));
  cuts.push(niche([1.45, v], 1.9, 4.8, 8.9, dir));
}
// Zijgevels van de kruisarmen.
for (const v of [-13.0, -9.8, -6.6, 9.8, 13.0]) cuts.push(niche([TE, v], 1.7, 2.9, 7.1, E));
for (const v of [-13.0, -9.8]) cuts.push(niche([TW, v], 1.7, 2.9, 7.1, W));
// Deuren in de portalen.
cuts.push(niche([1.445, -17.41], 1.5, B, 2.55, S), niche([1.49, 17.37], 1.5, B, 2.55, N));
// Westelijk schipdeel: hoog rondboogvenster in de zuidmuur.
cuts.push(niche([-7.4, WS], 1.3, 2.6, 7.0, S));
// Zijbeuktraveeën: spitsboogvenster in de zij- en westgevels.
cuts.push(niche([-13.05, -7.34], 1.4, 1.4, 4.4, S), niche([-13.05, 7.32], 1.4, 1.4, 4.4, N));
cuts.push(niche([-16.3, -5.4], 1.2, 1.4, 4.0, W), niche([-16.25, 5.5], 1.2, 1.4, 4.0, W));
// Toren: westdeur, tweelingen galmgaten in zuid, west en noord.
cuts.push(niche([-16.5, TC[1]], 1.2, B, 2.6, W));
for (const o of [-0.7, 0.7]) {
  cuts.push(niche([TC[0] + o, TC[1] - THV], 0.95, 13.6, 16.7, S));
  cuts.push(niche([TC[0] + o, TC[1] + THV], 0.95, 13.6, 16.7, N));
  cuts.push(niche([TC[0] - THU, TC[1] + o], 0.95, 13.6, 16.7, W));
}
// Koor: spitsboogvensters tussen de steunberen en in de drie vlakken van de sluiting.
for (const u of [11.35, 15.6]) cuts.push(niche([u, -CH], 1.6, 3.6, 8.4, S));
cuts.push(niche([16.05, CH], 1.6, 3.6, 8.4, N));
cuts.push(niche([C_EAST, 0], 1.4, 3.6, 8.4, E));
cuts.push(niche([(C_APSE + C_EAST) / 2, -(CH + C_APSE_HALF) / 2], 1.4, 3.6, 8.4, deg(nSE)));
cuts.push(niche([(C_APSE + C_EAST) / 2, (CH + C_APSE_HALF) / 2], 1.4, 3.6, 8.4, deg(nNE)));
// Lantaarn: acht open bogen als nissen.
for (let k = 0; k < 8; k++) {
  const a = (k * Math.PI) / 4;
  cuts.push(niche([TC[0] + 1.05 * Math.cos(a), TC[1] + 1.05 * Math.sin(a)], 0.55, 22.0, 23.4, k * 45, 0.22));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nederlands Hervormde kerk Oldebroek",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-3, -16.3], [5.5, -16.2], [-3, 16.1], [5.5, 16.1], [-17.1, -5], [-17.1, 4.5], [-13, -8.1], [-13.6, 12], [9, -12], [21, 0], [-7.5, -8], [9, 12]],
    replacesBuildings: ["NL.IMBAG.Pand.0269100000002161"],
    description: "Lambertuskerk: 14e-eeuwse toren met ingezwenkte spits, open lantaarn en naald, zijbeuktraveeën met lessenaarsdaken, kruisarmen van 1866 met halve schilden, 15e-eeuws koor met driezijdige sluiting en steunberen, en twee aanbouwen; X langs de as van toren naar koor (12,6 graden linksom van RD-oost), oorsprong bij de kruising.",
    realWorld: {
      groundNapM: GROUND_NAP,
      ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      transeptEaveNapM: +(GROUND_NAP + T_EAVE).toFixed(2),
      choirEaveNapM: +(GROUND_NAP + C_EAVE).toFixed(2),
      towerEaveNapM: +(GROUND_NAP + TOWER_EAVE).toFixed(2),
      lanternTopNapM: +(GROUND_NAP + LANTERN_TOP).toFixed(2),
      spireTipNapM: +(GROUND_NAP + SPIRE_TIP).toFixed(2),
      transeptLengthM: +(TN - TS).toFixed(2),
      transeptWidthM: +(TE - TW).toFixed(2),
      choirWidthM: 2 * CH,
      towerM: [2 * THU, 2 * THV],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Lambertuskerk_(Oldebroek)",
      "https://www.openstreetmap.org/way/282441385",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31377",
      "https://commons.wikimedia.org/wiki/File:Oldebroek,_de_Nederlands_Hervormde_kerk_RM31377_IMG_1200_2021-10-18_14.37.jpg",
      "https://commons.wikimedia.org/wiki/File:Oldebroek_NH_Kerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDGEVEL_-_Oldebroek_-_20339689_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Exterieur_TOREN_EN_KERK,_GEDEELTE_VAN_DE_ZUIDGEVEL_-_Oldebroek_-_20339690_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Toren_-_Oldebroek_-_20172279_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zuid-oost_zijde_-_Oldebroek_-_20172278_-_RCE.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000002161",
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
