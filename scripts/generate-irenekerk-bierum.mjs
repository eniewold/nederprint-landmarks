// Irenekerk (Bierum, Hereweg 27): gebouwd in 1890 als Gereformeerde Kerk door aannemer
// Scheltens, nu kerk van de Protestantse Gemeente Bierum, Holwierde en Krewerd; geen monument.
// Een door lisenen gelede, rechtgesloten zaalkerk met rondboogvensters onder een zadeldak van
// 39 graden, achter (west) met een steil schild, voor (oost, naar de Hereweg) een topgevel met
// hoekpilasters die boven de goot uitsteken en pinakels dragen, een middenrisaliet met een
// roosvenster en op de top een gemetselde voet met een open dakruiter (in 1971 vernieuwd) en een
// achtkante naaldspits. Voor de gevel een ingangsportaal met zadeldak; op de nok een
// ventilatiekap. Tegen de zuidkant staat het zalencentrum "Irene" (zelfde BAG-pand): een lage
// zaal met een scheef zadeldak (de nok ligt 2 m uit het midden) en een wolfseind aan de
// zuidkant, met aan de noordkant een steile dwarsvleugel waarvan de topgevel met deur en de
// naam IRENE naar het oosten kijkt. Tussen kerk en zaal een plat tussenlid.
//
// Gebouwstelsel: +X (u) langs de nok van de kerk naar de voorgevel in het oosten, 17,2 graden
// ten noorden van oost (langsgevels van BAG-pand 0010100000018048 en de dakvlakken in de 3D
// BAG), +Y (v) naar het noorden. Het stelsel begint in RD (253230, 600405); het model wordt aan
// het eind verschoven zodat de oorsprong in het midden van het kerkschip ligt. z = 0 op het
// maaiveld NAP +1,55 m (AHN dtm_05m rond de kerk 1,53 tot 1,93); hoogtes hieronder in NAP.
// Contour uit de BAG, dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m; dakruiter, pilasters,
// lisenen, vensters en portaal geschat uit foto's (Reliwiki, Wikimedia Commons).
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "irenekerk-bierum";
const B = -0.3;
const GROUND_NAP = 1.55;
const Z = (nap) => nap - GROUND_NAP;
const AXIS_DEG = 17.2;
const ca = Math.cos((AXIS_DEG * Math.PI) / 180), sa = Math.sin((AXIS_DEG * Math.PI) / 180);
const FRAME0 = [253230, 600405];

// Dak = prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 40) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
// Schuine kraag onder een overstek: binnenrechthoek op `low`, buitenrechthoek op `top`.
const corbel = (inner, outer, low, top) =>
  hull([...inner.map(([u, v]) => [u, v, low]), ...outer.map(([u, v]) => [u, v, top]), ...outer.map(([u, v]) => [u, v, top + 0.01])]);

// ---------- kerkschip: 21,9 x 11,7 m, goot NAP +9,12, nok NAP +13,8 (39 graden) ----------
const NAVE = { u0: -2.6, u1: 19.28, v0: 0.95, v1: 12.64 };
const VC = (NAVE.v0 + NAVE.v1) / 2; // nok op v = 6,795
const RIDGE = Z(13.8), K = 0.8, KH = 1.3; // zijvlakken 38,7 graden, westschild 52 graden
const EAVE = RIDGE - K * (VC - NAVE.v0); // NAP +9,12 op de muur
const OVER = 0.4, FASCIA = EAVE - K * OVER - 0.25;
const navePlanes = (lift = 0) => [
  [0, K, RIDGE + lift - K * VC], // zuidvlak
  [0, -K, RIDGE + lift + K * VC], // noordvlak
  [KH, 0, EAVE + lift + KH * -NAVE.u0], // westschild
];
const naveInner = rect(NAVE.u0, NAVE.v0, NAVE.u1, NAVE.v1);
const naveOuter = rect(NAVE.u0 - OVER, NAVE.v0 - OVER, NAVE.u1, NAVE.v1 + OVER);
const nave = [
  prism(naveInner, B, FASCIA + 0.05),
  roofed(naveOuter, navePlanes()).trimByPlane([0, 0, 1], FASCIA),
  corbel(naveInner, naveOuter, FASCIA - 1.4 * OVER, FASCIA),
];
// Voorgevel steekt 0,3 m boven de dakvlakken uit (gevelrand).
nave.push(roofed(rect(18.68, NAVE.v0, NAVE.u1, NAVE.v1), navePlanes(0.3)));
// Lisenen langs beide zijgevels (0,7 m breed, 0,25 m uit de gevel) tussen de vijf traveeën.
const LISENE_U = [-1.35, 2.4, 6.15, 9.9, 13.65, 17.4];
const WINDOW_U = LISENE_U.slice(0, 5).map((u, i) => (u + LISENE_U[i + 1]) / 2);
for (const u of LISENE_U) {
  nave.push(prism(rect(u - 0.35, NAVE.v0 - 0.25, u + 0.35, NAVE.v0 + 0.1), B, FASCIA - 0.1));
  nave.push(prism(rect(u - 0.35, NAVE.v1 - 0.1, u + 0.35, NAVE.v1 + 0.25), B, FASCIA - 0.1));
}
// Hoekpilasters aan de voorgevel: 1,3 m, 0,3 m uit beide gevels, tot NAP +10,2, met pinakel.
const PIL_TOP = Z(10.2), PIN_TOP = Z(11.1);
for (const [v0, v1] of [[NAVE.v0 - 0.3, NAVE.v0 + 1.0], [NAVE.v1 - 1.0, NAVE.v1 + 0.3]]) {
  const u0 = NAVE.u1 - 1.0, u1 = NAVE.u1 + 0.3;
  nave.push(prism(rect(u0, v0, u1, v1), B, PIL_TOP));
  nave.push(hull([[u0, v0, PIL_TOP], [u1, v0, PIL_TOP], [u1, v1, PIL_TOP], [u0, v1, PIL_TOP], [(u0 + u1) / 2, (v0 + v1) / 2, PIN_TOP]]));
}
// Middenrisaliet van 3,4 m, 0,3 m voor de gevel, tot net boven de dakvlakken.
nave.push(roofed(rect(18.68, VC - 1.7, NAVE.u1 + 0.3, VC + 1.7), navePlanes(0.3)));
// Ventilatiekap op de nok (luchtfoto, AHN-piek NAP +14,3).
nave.push(prism(rect(7.9, VC - 0.9, 10.1, VC + 0.9), Z(12.4), Z(14.35)));

// ---------- dakruiter op de gevelspits ----------
// Gemetselde voet 2,6 x 2,4 m tot NAP +14,85 (3D BAG: plat vlak op 14,84), open lantaarn van
// 1,8 m tot NAP +16,85 (3D BAG: 16,8) en een achtkante naald tot NAP +19,0 (AHN-piek 18,9).
const DC = [18.3, VC];
const P = { u0: 17.0, u1: NAVE.u1 + 0.3, v0: VC - 1.2, v1: VC + 1.2 };
const P_TOP = Z(14.55), P_CORNICE = Z(14.85), L_TOP = Z(16.55), L_CORNICE = Z(16.85), TIP = Z(19.0);
const turret = [];
turret.push(prism(rect(P.u0, P.v0, P.u1, P.v1), Z(12.0), P_TOP));
{
  const o = 0.2, inner = rect(P.u0, P.v0, P.u1, P.v1), outer = rect(P.u0 - o, P.v0 - o, P.u1 + o, P.v1 + o);
  turret.push(corbel(inner, outer, P_TOP - 1.4 * o, P_TOP));
  turret.push(prism(outer, P_TOP, P_CORNICE));
}
const LH = 0.9;
const lantern = rect(DC[0] - LH, DC[1] - LH, DC[0] + LH, DC[1] + LH);
turret.push(prism(lantern, P_CORNICE - 0.05, L_TOP));
{
  const o = 0.2, outer = rect(DC[0] - LH - o, DC[1] - LH - o, DC[0] + LH + o, DC[1] + LH + o);
  turret.push(corbel(lantern, outer, L_TOP - 1.4 * o, L_TOP));
  turret.push(prism(outer, L_TOP, L_CORNICE));
}
turret.push(hull([...circle(DC, 1.0, 8, Math.PI / 8).map(([u, v]) => [u, v, L_CORNICE - 0.05]), [DC[0], DC[1], TIP]]));

// ---------- vensters, roosvenster en lisenen als blinde nissen ----------
// Spitse bovenkant (51 graden) voor rondbogen; `flat` voor rechte vensters en deuren.
// Lokale +y is naar buiten.
const ang = ([ox, oy]) => (Math.atan2(-ox, oy) * 180) / Math.PI;
const niche = ([x, y], out, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.25 * r], [0, z1], [-r, z1 - 1.25 * r]]) for (const d of [-depth, 0.1]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
const flatNiche = ([x, y], out, w, z0, z1, depth = 0.35) => {
  const r = w / 2, pts = [];
  for (const d of [-depth, 0.1]) for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.3 * (0.1 - d)], [-r, z1 - 1.3 * (0.1 - d)]]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, ang(out)]).translate([x, y, 0]);
};
// Roosvenster als ronde nis met een spitse bovenkant (46 graden: printbaar), as langs +u.
const roundNiche = ([u, v], d, zc, depth = 0.35) => {
  const r = d / 2, ring = [[-0.38 * r, -r], [0.38 * r, -r], [r, -0.38 * r], [r, 0.2 * r], [0, 1.25 * r], [-r, 0.2 * r], [-r, -0.38 * r]];
  return hull(ring.flatMap(([a, b]) => [[u - depth, v + a, zc + b], [u + 0.1, v + a, zc + b]]));
};
const naveCuts = [];
for (const u of WINDOW_U) {
  naveCuts.push(niche([u, NAVE.v0], [0, -1], 1.4, Z(3.75), Z(7.75)));
  naveCuts.push(niche([u, NAVE.v1], [0, 1], 1.4, Z(3.75), Z(7.75)));
}
const FRONT = NAVE.u1 + 0.3; // gevelvlak van het risaliet
naveCuts.push(roundNiche([FRONT, VC], 2.2, Z(8.45)));
naveCuts.push(niche([FRONT, VC], [1, 0], 0.9, Z(11.0), Z(12.4), 0.3)); // nisje in de top
for (const v of [3.5, 10.1]) naveCuts.push(niche([NAVE.u1, v], [1, 0], 1.4, Z(3.9), Z(8.0)));
for (const v of [VC - 2.2, VC + 2.2]) naveCuts.push(flatNiche([NAVE.u1, v], [1, 0], 0.5, Z(5.2), Z(10.4), 0.3));
// Galmgaten in de lantaarn (de stijlen blijven 0,45 m breed).
for (const [o, p] of [[[1, 0], [DC[0] + LH, DC[1]]], [[-1, 0], [DC[0] - LH, DC[1]]], [[0, 1], [DC[0], DC[1] + LH]], [[0, -1], [DC[0], DC[1] - LH]]])
  naveCuts.push(niche(p, o, 0.9, P_CORNICE + 0.2, L_TOP - 0.15, 0.3));
const church = union([...nave, ...turret]).subtract(union(naveCuts));

// ---------- ingangsportaal voor de gevel: 4,4 x 5,3 m, goot NAP +4,27, nok NAP +6,35 ----------
const POR = { u0: NAVE.u1 - 0.3, u1: 23.67, v0: 4.14, v1: 9.45 };
const PVC = (POR.v0 + POR.v1) / 2, PK = 0.8, P_RIDGE = Z(6.35), P_EAVE = P_RIDGE - PK * (PVC - POR.v0);
const PO = 0.3, P_FASCIA = P_EAVE - PK * PO - 0.15;
const porInner = rect(POR.u0, POR.v0, POR.u1, POR.v1), porOuter = rect(POR.u0, POR.v0 - PO, POR.u1, POR.v1 + PO);
let porch = union([
  prism(porInner, B, P_FASCIA + 0.05),
  roofed(porOuter, [[0, PK, P_RIDGE - PK * PVC], [0, -PK, P_RIDGE + PK * PVC]]).trimByPlane([0, 0, 1], P_FASCIA),
  corbel(porInner, porOuter, P_FASCIA - 1.4 * PO, P_FASCIA),
]);
porch = porch.subtract(union([
  flatNiche([POR.u1, PVC + 0.5], [1, 0], 1.6, Z(2.0), Z(4.2), 0.3), // dubbele deur boven de stoep
  flatNiche([20.7, POR.v0], [0, -1], 0.7, Z(2.6), Z(3.7), 0.3),
  flatNiche([21.7, POR.v0], [0, -1], 0.7, Z(2.6), Z(3.7), 0.3),
]));

// ---------- zalencentrum Irene tegen de zuidkant ----------
// Zaal 12,3 x 20,3 m met een scheef zadeldak: nok NAP +9,1 op u = -1,0, westvlak 33 graden
// (goot NAP +6,2), oostvlak 33 graden (goot NAP +3,9), wolfseind aan de zuidkant (43 graden,
// tot NAP +6,4). Dwarsvleugel aan de noordkant (v -6,22 tot 0,95), nok NAP +9,0 op v = -3,35,
// vlakken van 54 graden; plat tussenlid op NAP +4,2 tegen de kerk, platte aanbouw op NAP +4,0
// ten westen van de kerk.
const HALL = { u0: -5.1, u1: 7.17, v0: -20.6, v1: -0.33 };
const H_RIDGE = Z(9.1), H_RU = -1.0, HKW = 0.66, HKE = 0.64, HKS = 0.95, H_HIP = -17.8;
const westPlane = [HKW, 0, H_RIDGE - HKW * H_RU];
const hall = roofed(rect(HALL.u0, HALL.v0, HALL.u1, HALL.v1), [
  westPlane,
  [-HKE, 0, H_RIDGE + HKE * H_RU],
  [0, HKS, H_RIDGE - HKS * H_HIP],
]);
const W_RIDGE = Z(9.0), WV = -3.35, WK = 1.4;
const wing = roofed(rect(HALL.u0, -6.22, 7.19, 0.0), [[0, -WK, W_RIDGE + WK * WV], [0, WK, W_RIDGE - WK * WV], westPlane]);
const link = prism(rect(HALL.u0, -0.4, 7.19, NAVE.v0 + 0.05), B, Z(4.2));
const westAnnex = prism([[NAVE.u0 + 0.05, 4.67], [-5.41, 4.69], [-6.1, -0.31], [HALL.u0, -0.33], [NAVE.u0 + 0.05, -0.33]], B, Z(4.0));
let irene = union([hall, wing, link, westAnnex]);
irene = irene.subtract(union([
  // Ingangsnis in de oostgevel (BAG: 1,5 m terug), met het dak erboven weggesneden.
  prism(rect(5.65, -12.58, HALL.u1 + 0.2, -10.6), Z(0.0), 40),
  // Topgevel IRENE: rondboogdeur, vier vensters en twee smalle vensters in de top.
  niche([7.19, WV], [1, 0], 1.1, Z(1.6), Z(4.0), 0.3),
  ...[-5.6, -4.6, -2.1, -1.1].map((v) => flatNiche([7.19, v], [1, 0], 0.6, Z(2.6), Z(3.2), 0.3)),
  ...[WV - 0.35, WV + 0.35].map((v) => flatNiche([7.19, v], [1, 0], 0.4, Z(6.3), Z(7.4), 0.3)),
]));

let solid = union([church, porch, irene]);

// Naar het modelstelsel: oorsprong in het midden van het kerkschip.
const CENTER = [(NAVE.u0 + NAVE.u1) / 2, VC];
const ORIGIN = [+(FRAME0[0] + CENTER[0] * ca - CENTER[1] * sa).toFixed(2), +(FRAME0[1] + CENTER[0] * sa + CENTER[1] * ca).toFixed(2)];
const X_AXIS = [+ca.toFixed(6), +sa.toFixed(6)];
solid = solid.translate([-CENTER[0], -CENTER[1], 0]);
if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const pieces = solid.decompose();
if (pieces.length !== 1) throw new Error(`verwacht één gesloten deel, kreeg ${pieces.length}`);

// Maaiveldpunten 0,5-1 m buiten de gevels: voor de voorgevel naast het portaal, achter de kerk,
// het pleintje voor de topgevel van Irene, de zuidkant en de westkant van de zaal.
const groundSamplePoints = [
  [20.1, 2.0], [20.1, 11.5], [16.0, 0.2], // voorgevel, zuidhoek kerk
  [-3.4, 9.0], [-6.9, 2.0], // achterkant kerk, platte aanbouw
  [8.0, -2.0], [8.0, -9.0], [8.0, -17.0], // oostkant Irene
  [2.0, -21.4], // zuidkant
  [-5.9, -8.0], [-5.9, -16.0], // westkant
].map(([u, v]) => [+(u - CENTER[0]).toFixed(2), +(v - CENTER[1]).toFixed(2)]);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Irenekerk Bierum",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.45,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0010100000018048"],
    description:
      "Gelede zaalkerk uit 1890 (aannemer Scheltens) met topgevel, roosvenster en dakruiter met achtkante naald naar de Hereweg, ingangsportaal en het aangebouwde zalencentrum Irene; oorsprong in het midden van het kerkschip, +X langs de nok naar de voorgevel (17,2 graden ten noorden van oost).",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveEaveNapM: +(EAVE + GROUND_NAP).toFixed(2),
      naveRidgeNapM: 13.8,
      turretBaseTopNapM: 14.85,
      lanternTopNapM: 16.85,
      spireTipNapM: 19.0,
      hallRidgeNapM: 9.1,
      hallWingRidgeNapM: 9.0,
      porchRidgeNapM: 6.35,
      naveWidthM: +(NAVE.v1 - NAVE.v0).toFixed(2),
      naveLengthM: +(NAVE.u1 - NAVE.u0).toFixed(2),
      roofPitchDeg: 38.7,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000018048",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://reliwiki.nl/index.php/Bierum,_Hereweg_27_-_Irenekerk",
      "https://commons.wikimedia.org/wiki/File:Gereformeerde_kerk_van_Bierum.jpg",
      "https://www.openstreetmap.org/way/278809559",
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
