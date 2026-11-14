// Remonstrantse Kerk, Coehoornsingel 14 in Groningen, gemeentelijk monument, BAG-pand 0014100010920625
// (BAG-bouwjaar 1887). Zaalkerk met fronttoren in eclectische trant, ontworpen door H. Raammaker en
// gebouwd in 1882-1883. In 2005 verbouwd en uitgebreid onder leiding van Moriko Kira met een rond
// toegangsgebouw van glas met koperen lamellen aan de westkant; de kosterswoning (1906, G. Nijhuis) is
// een eigen BAG-pand en blijft PDOK.
//
// Opbouw: een brede zaal onder één zadeldak met een topgevel naar de Coehoornsingel (noord), vier
// hoge pilasters in die gevel (de binnenste tot nokhoogte, de hoekpilasters tot net boven de goot),
// drie portalen met een puntgevel, een groot rondboogvenster in het midden en twee kleinere in de
// zijtraveeën. Middenin rijst de toren uit de gevel: een rechthoekige schacht met kroonlijst, een
// klokkenverdieping met een puntgeveltje op elke zijde en een achtkante naaldspits. Op elk dakvlak een
// dakkapel, in de langsgevels zes rondboogvensters per kant; achter de zaal een lagere aanbouw onder
// een schilddak met een plat deel aan weerszijden, waar de achtergevel met een oculus bovenuit komt.
// Aan de westkant de rotonde van 2005 met een schuin dak en een lage entree.
//
// Gebouwstelsel: +u langs de nok naar de voorgevel (108,96 graden in RD, NNW; gevels in de BAG),
// +v 90 graden linksom (WZW, naar de rotonde). Het modelstelsel is hetzelfde, verschoven zodat de
// oorsprong op de nok ligt (v = 1,12): x = u, y = v - 1,12. z = 0 op het maaiveld rond de kerk,
// NAP +4,95 m (AHN dtm_05m 4,85 tot 5,07).
//
// Contour uit de BAG; dakvlakken en nok uit de 3D BAG (LoD2.2) en het AHN-DSM; pilaster-, toren-,
// spits- en rotondehoogtes uit AHN dsm_05m; gevelindeling, vensters, portalen en de klokkenverdieping
// geschat uit foto's (Wikimedia Commons, Reliwiki).
import { union, hull, prism, rect, circle, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "remonstrantse-kerk-groningen";
const B = -0.4;
const GROUND_NAP = 4.95;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
const AXIS_DEG = 108.96;
const rad = (d) => (d * Math.PI) / 180;
const AX = [Math.cos(rad(AXIS_DEG)), Math.sin(rad(AXIS_DEG))];
const NX = [-AX[1], AX[0]];
// Hulppunt van het gebouwstelsel (u = 0 midden in de zaal) en de nok op v = RV.
const O_UV = [233859.3, 581416.5];
const RV = 1.12;
const ORIGIN = [+(O_UV[0] + RV * NX[0]).toFixed(2), +(O_UV[1] + RV * NX[1]).toFixed(2)];
const X_AXIS = [+AX[0].toFixed(6), +AX[1].toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 45) => {
  let s = prism(poly, z0, top);
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = s.trimByPlane([a / n, b / n, -1 / n], -c / n);
  }
  return s;
};
const ring = (pts, z) => pts.map(([u, v]) => [u, v, z]);
const grow = ([x0, y0, x1, y1], d) => rect(x0 - d, y0 - d, x1 + d, y1 + d);
// Pilaster of lisene met een bredere voet (afgeschuinde bovenkant) en een kap met een kraag van
// 45 graden en een afgeschuinde top.
const pilaster = (box, top, plinth = 3.2) => {
  const shaft = prism(rect(...box), B, top - 0.75);
  const foot = union([
    prism(grow(box, 0.15), B, plinth - 0.15),
    hull([...ring(grow(box, 0.15), plinth - 0.16), ...ring(rect(...box), plinth)]),
  ]);
  const cap = union([
    hull([...ring(rect(...box), top - 0.9), ...ring(grow(box, 0.15), top - 0.75)]),
    prism(grow(box, 0.15), top - 0.76, top - 0.35),
    hull([...ring(grow(box, 0.15), top - 0.36), ...ring(grow(box, -0.1), top)]),
  ]);
  return union([shaft, foot, cap]);
};

// Blinde nis met een spitse top (50 graden, printbaar), `depth` diep de muur in.
// [x, y] ligt op het geveloppervlak, [ox, oy] is de buitennormaal van de gevel.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.35, out = 0.6) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, out]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
// Ronde nis (oculus) als achthoek.
const oculus = ([x, y], [ox, oy], d, zc, depth = 0.35) => {
  const pts = [];
  for (const [a, z] of circle([0, zc], d / 2 / Math.cos(Math.PI / 8), 8, Math.PI / 8)) for (const dd of [-depth, 0.6]) pts.push([a, dd, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};

// ---------- zaal ----------
// BAG: langsgevels op v = -7,03 en 9,27 (16,3 m), achtergevel van de zaal op u = -8,6 (einde van de
// dakvlakken in 3D BAG en AHN), voorgevel op u = 13,9. 3D BAG LoD2.2: dakvlakken z = 25,027 - 0,731 v en
// z = 23,39 + 0,729 v (NAP), nok op v = 1,12 en NAP +24,21 m, helling 36,1 graden; AHN-DSM 24,1-24,2.
const RIDGE = nap(24.21);
const K = 0.73;
const V0 = -7.03, V1 = 9.27;
const HALF = (V1 - V0) / 2;
const REAR = -8.6, FRONT = 13.9;
const OVER = 0.35;
const planes = [[0, K, RIDGE - K * RV], [0, -K, RIDGE + K * RV]];
const FASCIA = RIDGE - K * (HALF + OVER) - 0.25;
const walls = prism(rect(REAR, V0, FRONT, V1), B, FASCIA + 0.3);
const roof = roofed(rect(REAR, V0 - OVER, FRONT, V1 + OVER), planes).trimByPlane([0, 0, 1], FASCIA);
const kraag = hull([...ring(rect(REAR, V0, FRONT - 0.9, V1), FASCIA - OVER), ...ring(rect(REAR, V0 - OVER, FRONT - 0.9, V1 + OVER), FASCIA + 0.01)]);
// Topgevels voor en achter, 0,9 m dik, afdekking 0,4 m boven het dakvlak.
const COPING = 0.4;
const gablePlanes = planes.map(([a, b, c]) => [a, b, c + COPING]);
const frontGable = roofed(rect(FRONT - 0.9, V0, FRONT, V1), gablePlanes);
const rearGable = roofed(rect(REAR, V0, REAR + 0.9, V1), gablePlanes);

// Lisenen van 1,0 m op de hoeken van de zaal (BAG-uitsprongen van 0,3 tot 0,4 m), tot onder de kraag.
const LIS_TOP = FASCIA - OVER + 0.02;
const lisenes = [
  rect(-7.93, V0 - 0.37, -6.93, V0 + 0.2), rect(10.63, V0 - 0.35, 11.63, V0 + 0.2),
  rect(-7.93, V1 - 0.2, -6.93, V1 + 0.37), rect(10.38, V1 - 0.2, 11.4, V1 + 0.37),
].map((r) => prism(r, B, LIS_TOP));

// Dakkapellen: één per dakvlak (AHN-DSM: verhoging tot NAP +20,9 m op u 2..3,5, 1,7 m boven het
// dakvlak), puntdakje van 45 graden met de nok dwars op de zaal.
const DORMER_TOP = nap(20.9);
const dormers = [[RV + 2.2, RV + 7.0], [RV - 7.0, RV - 2.2]].map(([a, b]) =>
  roofed(rect(1.5, a, 3.9, b), [[1, 0, DORMER_TOP - 2.7], [-1, 0, DORMER_TOP + 2.7]], FASCIA),
);

// ---------- voorgevel ----------
// BAG: hoekpilasters v -7,05..-6,02 en 8,7..9,7 (0,8 en 0,6 m voor de gevel), binnenste pilasters
// v -2,26..-1,13 en 3,82..4,92 (1,1 en 1,0 m voor de gevel). Bovenkanten AHN-DSM: hoeken NAP +19,7,
// binnenste NAP +24,4 m. Op de foto's hebben ze een bredere stenen voet en een kap met kroonlijst.
const pilasters = [
  pilaster([FRONT - 0.9, -7.05, 14.68, -6.02], nap(19.7)),
  pilaster([FRONT - 0.9, 8.7, 14.46, 9.7], nap(19.7)),
  pilaster([FRONT - 0.9, -2.26, 15.0, -1.13], nap(24.4)),
  pilaster([FRONT - 0.9, 3.82, 14.91, 4.92], nap(24.4)),
];
// Portalen met een puntgevel (45 graden) om de drie deuren: in het midden breder en hoger.
const portal = (vc, w, zEave, d) => roofed(rect(FRONT - 0.2, vc - w / 2, FRONT + d, vc + w / 2), [[0, 1, zEave + w / 2 - vc], [0, -1, zEave + w / 2 + vc]]);
const TV = 1.345; // midden tussen de binnenste pilasters
const SIDE_L = (-6.02 + -2.26) / 2, SIDE_R = (4.92 + 8.7) / 2;
const portals = [portal(TV, 2.6, 4.3, 0.4), portal(SIDE_L, 2.1, 3.6, 0.35), portal(SIDE_R, 2.1, 3.6, 0.35)];

// ---------- toren ----------
// De schacht vult de ruimte tussen de binnenste pilasters (AHN boven NAP +25: v -1,3..3,8, u 10,8..13,5)
// en staat in het vlak van de voorgevel. Kroonlijst NAP +27,0 m; klokkenverdieping 3,4 bij 2,6 m tot
// NAP +30,2 m met een puntgeveltje op elke zijde (top NAP +31,7 m); achtkante naaldspits tot NAP +38,4 m
// (hoogste DSM-punt 38,06; breedte 1,7 m op NAP +33,5 en 0,6 tot 1,1 m op NAP +35,5).
const towerBox = [10.9, -1.13, FRONT, 3.82];
const CORNICE = nap(27.0);
const shaft = prism(rect(...towerBox), B, CORNICE - 0.6);
const cornice = union([
  hull([...ring(rect(...towerBox), CORNICE - 0.85), ...ring(grow(towerBox, 0.25), CORNICE - 0.6)]),
  prism(grow(towerBox, 0.25), CORNICE - 0.61, CORNICE),
]);
const BU0 = 11.05, BU1 = 13.65, BV0 = -0.45, BV1 = 2.95;
const BUC = (BU0 + BU1) / 2, BVC = (BV0 + BV1) / 2;
const BELFRY_TOP = nap(30.2), GABLET = nap(31.7);
const belfry = prism(rect(BU0, BV0, BU1, BV1), CORNICE - 0.01, BELFRY_TOP);
const k1 = (GABLET - BELFRY_TOP) / ((BV1 - BV0) / 2), k2 = (GABLET - BELFRY_TOP) / ((BU1 - BU0) / 2);
const gablets = union([
  roofed(rect(BU0, BV0, BU1, BV1), [[0, k1, GABLET - k1 * BVC], [0, -k1, GABLET + k1 * BVC]], BELFRY_TOP - 0.01),
  roofed(rect(BU0, BV0, BU1, BV1), [[k2, 0, GABLET - k2 * BUC], [-k2, 0, GABLET + k2 * BUC]], BELFRY_TOP - 0.01),
]);
const SPIRE_TOP = nap(38.4);
const oct = (w, z) => ring(circle([BUC, BVC], w / 2 / Math.cos(Math.PI / 8), 8, Math.PI / 8), z);
const spire = hull([...oct(2.6, BELFRY_TOP - 0.01), [BUC, BVC, SPIRE_TOP]]);

// ---------- aanbouw achter de zaal ----------
// BAG: u -13,5..-8,6 over de volle breedte. 3D BAG en AHN: schilddak met de nok dwars op de zaal op
// u = -11,05 en NAP +17,85 m, hellingen 1,1 (u) en 1,25 (schilden), goot NAP +14,8 m; aan de oostkant
// een plat deel op NAP +14,8, aan de westkant een plat deel op NAP +17,1 m. (Bomen staan er deels voor.)
const AU0 = -13.5, AU1 = REAR + 0.5;
const A_RIDGE = nap(17.85), A_EAVE = nap(14.8);
const annexHip = roofed(rect(AU0, -4.4, AU1, 5.7), [
  [1.1, 0, A_RIDGE + 1.1 * 11.05], [-1.1, 0, A_RIDGE - 1.1 * 11.05],
  [0, 1.25, A_EAVE + 1.25 * 4.4],
  [0, -1.25, A_EAVE + 1.25 * 5.7],
]);
const annexEast = prism(rect(AU0, V0, AU1, -4.39), B, A_EAVE);
const annexWest = prism(rect(AU0, 5.69, AU1, V1), B, nap(17.1));

// ---------- rotonde (2005) ----------
// BAG: cirkel om (9,75; 14,2) met straal 4,05 en een hals naar de zaal op u 7,2..9,7. 3D BAG en AHN:
// schuin dak z = 15,766 - 0,095 u + 0,272 v (NAP), van NAP +17,6 aan de kerkkant tot +19,8 m aan de
// westkant. Lage entree met een witte omlijsting aan de noordwestkant (foto, 3,4 m hoog).
const rotPlane = [[-0.095, 0.272, 15.766 - GROUND_NAP]];
const rotunda = union([
  roofed(circle([9.75, 14.2], 4.05, 40), rotPlane),
  roofed(rect(7.2, V1 - 0.3, 9.72, 11.0), rotPlane),
  prism([[12.4, 15.0], [13.51, 15.33], [14.1, 15.54], [11.66, 18.05], [11.6, 17.81], [11.0, 16.6]], B, 3.4),
]);

let church = union([
  walls, roof, kraag, frontGable, rearGable, ...lisenes, ...dormers,
  ...pilasters, ...portals,
  shaft, cornice, belfry, gablets, spire,
  annexHip, annexEast, annexWest,
  rotunda,
]);

// ---------- gevelopeningen ----------
const N = [1, 0], Wv = [0, 1], Ev = [0, -1], S = [-1, 0];
const cuts = [];
// Langsgevels: zes rondboogvensters per kant (foto uit de jaren vijftig van de westgevel), traveemaat
// 3,07 m tussen de hoeklisenen; aan de westkant vallen er twee achter de kosterswoning en de rotonde.
const WIN_U = Array.from({ length: 6 }, (_, k) => -7.43 + 1.535 + 3.07 * k);
for (const u of WIN_U) cuts.push(niche([u, V0], Ev, 1.5, 4.8, 11.2));
for (const u of WIN_U.slice(1, 5)) cuts.push(niche([u, V1], Wv, 1.5, 4.8, 11.2));
// Voorgevel: deuren in de portalen, groot middenvenster, twee zijvensters, oculus in de toren.
cuts.push(niche([FRONT + 0.4, TV], N, 1.6, 0, 3.8, 0.6));
for (const v of [SIDE_L, SIDE_R]) cuts.push(niche([FRONT + 0.35, v], N, 1.2, 0, 3.2, 0.6));
cuts.push(niche([FRONT, TV], N, 2.2, 5.4, 12.0));
for (const v of [SIDE_L, SIDE_R]) cuts.push(niche([FRONT, v], N, 1.5, 5.0, 9.8));
cuts.push(oculus([FRONT, TV], N, 1.3, 15.3));
// Toren boven het dak: een hoge nis op de voorkant, op de zijkanten een smalle nis.
cuts.push(niche([FRONT, TV], N, 1.0, 17.2, 20.8, 0.3));
for (const [p, nrm] of [[[12.4, towerBox[1]], Ev], [[12.4, towerBox[3]], Wv]]) cuts.push(niche(p, nrm, 0.9, 18.6, 20.9, 0.3));
// Klokkenverdieping: een hoog galmgat per zijde.
for (const [p, nrm] of [[[BU1, BVC], N], [[BU0, BVC], S], [[BUC, BV0], Ev], [[BUC, BV1], Wv]]) cuts.push(niche(p, nrm, 1.0, CORNICE + 0.45, BELFRY_TOP - 0.35, 0.3));
// Achtergevel: oculus boven het dak van de aanbouw.
cuts.push(oculus([REAR, RV], S, 1.6, 15.4));
church = church.subtract(union(cuts));

{
  const parts = church.decompose();
  if (parts.length !== 1) throw new Error(`kerk: ${parts.length} delen`);
  if (church.genus() !== 0) console.warn(`kerk: genus ${church.genus()}`);
}

// Naar het modelstelsel: oorsprong op de nok.
church = church.translate([0, -RV, 0]);
const toModel = ([u, v]) => [u, +(v - RV).toFixed(2)];

// Maaiveldpunten 0,8 tot 1 m buiten de gevels: langs de oostgevel, langs de vrije westgevel en de
// rotonde, voor de voorgevel en achter de aanbouw. AHN-maaiveld NAP +4,85 tot 5,07.
const groundSamplePoints = [
  [-12, -8], [-6, -8], [0, -8], [6, -8], [12, -8],
  [-4, 10.2], [0, 10.2], [4, 10.2], [6, 18.8], [10, 19.1],
  [15.9, -6.5], [16.0, -1.7], [16.0, 4.4], [15.5, 9.2],
  [-14.4, -5], [-14.4, 1],
].map(toModel);

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Remonstrantse Kerk Groningen",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    groundSamplePoints,
    replacesBuildings: ["NL.IMBAG.Pand.0014100010920625"],
    description:
      "Oorsprong op de nok van de zaal op het maaiveld (NAP +4,95 m), +X langs de nok naar de voorgevel aan de Coehoornsingel (NNW); zaalkerk van 1883 onder één zadeldak met topgevel, vier pilasters, drie portalen met puntgevel, rondboogvensters en dakkapellen, fronttoren met kroonlijst, klokkenverdieping met puntgeveltjes en achtkante naaldspits, een lagere aanbouw met schilddak achter de zaal en de rotonde van 2005 aan de westkant; dakvlakken en hoogtes uit 3D BAG en AHN, gevelindeling uit foto's.",
    realWorld: {
      groundNapM: GROUND_NAP,
      hallWidthM: +(V1 - V0).toFixed(2),
      hallLengthM: +(FRONT - REAR).toFixed(2),
      lengthM: +(15.0 - AU0).toFixed(2),
      ridgeNapM: 24.21,
      roofPitchDeg: +((Math.atan(K) * 180) / Math.PI).toFixed(1),
      eaveNapM: +(RIDGE - K * HALF + GROUND_NAP).toFixed(2),
      innerPilasterTopNapM: 24.4,
      cornerPilasterTopNapM: 19.7,
      towerShaftM: [+(FRONT - towerBox[0]).toFixed(2), +(towerBox[3] - towerBox[1]).toFixed(2)],
      towerCorniceNapM: 27.0,
      belfryTopNapM: 30.2,
      spireTopNapM: 38.4,
      annexRidgeNapM: 17.85,
      rotundaRadiusM: 4.05,
      rotundaRoofNapM: [17.6, 19.8],
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010920625",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://nl.wikipedia.org/wiki/Remonstrantse_kerk_(Groningen)",
      "https://reliwiki.nl/index.php/Groningen,_Coehoornsingel_14_-_Remonstrantse_Kerk",
      "https://commons.wikimedia.org/wiki/File:20100423_Coehoornsingel_14_(Remonstrantse_kerk)_Groningen_NL.jpg",
      "https://commons.wikimedia.org/wiki/File:Reformist_Protestant_Church_in_Groningen,_Groningen.jpg",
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
