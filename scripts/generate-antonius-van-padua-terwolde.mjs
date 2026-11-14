// Antonius van Padua, Terwolde (De Vecht), Kerkstraat 32: rooms-katholieke
// kerk van 1920-1921 naar ontwerp van H. Kroes, een driebeukige kruisvormige
// pseudobasiliek in late neogotiek (Archimon, Reliwiki), sinds 2015 buiten
// gebruik, gemeentelijk monument. Schip onder één steil zadeldak, de lage
// zijbeuken met per travee een dwars zadeldakje (drie aan elke kant), een
// dwarsschip met lagere nok, een versmald koor met driezijdige sluiting, een
// vierkante toren met tentdak rechts naast de voorgevel, een sacristie met
// tentdak in de noordoosthoek en lage aanbouwen. Eén BAG-pand
// (0285100000107400, bouwjaar 1923 in de BAG); de pastorie ernaast
// (0285100000107399) is een eigen pand en blijft PDOK.
//
// Gebouwstelsel: u loopt langs de as van de voorgevel (zuid) naar het koor
// (noord), 2 graden rechtsom van RD-noord (BAG-gevels en de nok in het AHN);
// v staat daar 90 graden linksom op, dus naar het westen. Hoogtes in meters
// boven NAP +4,80 (AHN dtm_05m rondom de kerk 4,78-5,12).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "antonius-van-padua-terwolde";
const B = -0.3;
const GROUND_NAP = 4.8;
const O = [199317.5, 474644.0];
const DEG = 88; // RD-richting van u (azimut 2 graden)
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
const at = (poly, z) => poly.map(([u, v]) => [u, v, z]);
// Zadeldak met de nok langs u (op v = vc) of langs v (op u = uc).
const ridgeU = (vc, ridge, slope) => [[0, slope, ridge - slope * vc], [0, -slope, ridge + slope * vc]];
const ridgeV = (uc, ridge, slope) => [[slope, 0, ridge - slope * uc], [-slope, 0, ridge + slope * uc]];

// ---------- schip ----------
// Nok op v = 0,1 op 13,35 (AHN NAP +18,1, 3D BAG 18,18), dakvlakken 1,42
// (54,8 graden, 3D BAG 53,8-54,8, AHN 1,4 per m). Schipmuren op v = -4,3 en
// 4,5 (AHN: het dakvlak stopt daar op 7,1 boven maaiveld), voorgevel op
// u = -14,45 (BAG), oostgevel van het schip op u = 12,3 (AHN).
const NU0 = -14.45, NU1 = 12.3, NV0 = -4.3, NV1 = 4.5, NVC = 0.1, RIDGE = 13.35, SL = 1.42;
const EAVE = RIDGE - SL * (NV1 - NVC);
const nave = roofed(rect(NU0, NV0, NU1, NV1), ridgeU(NVC, RIDGE, SL));

// ---------- zijbeuken ----------
// Per travee een dwars zadeldakje met de nok haaks op het schip: noks op
// u = -9, -5 en -1 op 6,75 (AHN 6,65-6,75, 3D BAG NAP +11,6), dalen op
// u = -11, -7 en -3 (AHN 4,25), dakvlakken 1,42 (3D BAG 1,40-1,52). De
// buitenmuren staan op v = -5,85 (oost, AHN) en 6,0 (west, BAG); de travee
// naast het dwarsschip springt aan beide kanten verder uit, tot |v| = 7,3.
const AISLE_RIDGE = 6.75;
const aisleBays = [-9, -5, -1];
const bayOut = (c, side) => (c === -1 ? 7.3 : side < 0 ? 5.85 : 6.0);
const aisles = aisleBays.flatMap((c) => [
  roofed(rect(c - 2, -bayOut(c, -1), c + 2, NV0 + 0.1), ridgeV(c, AISLE_RIDGE, SL)),
  roofed(rect(c - 2, NV1 - 0.1, c + 2, bayOut(c, 1)), ridgeV(c, AISLE_RIDGE, SL)),
]);

// ---------- dwarsschip ----------
// Nok langs v op u = 4,85 op 10,85 (AHN 10,85-10,9, 3D BAG NAP +15,7),
// dakvlakken 1,37 (3D BAG 1,33-1,38), van u = 0,5 tot 9,2 (3D BAG en BAG);
// de kopgevels staan op v = -8,3 en 8,45 (BAG).
const TU0 = 0.5, TU1 = 9.2, TUC = 4.85, TR = 10.85, TS = 1.37, TV0 = -8.3, TV1 = 8.45;
const transept = roofed(rect(TU0, TV0, TU1, TV1), ridgeV(TUC, TR, TS));

// ---------- koor ----------
// Versmald tot v = -3,5..3,5 (BAG westmuur 3,5) vanaf u = 12, met een
// driezijdige sluiting tot u = 16,45 (BAG). Nok 12,1 (AHN NAP +16,9) tot
// u = 13, de sluiting met schilden van 1,45 (AHN 1,48 per m) naar de goot op 7,1.
const CV = 3.5, CR = 12.1, CE = 7.1;
const choirPoly = [[11.9, -CV], [14.5, -CV], [16.45, -1.35], [16.45, 1.35], [14.5, CV], [11.9, CV]];
const choir = union([
  prism(choirPoly, B, CE),
  hull([...at(choirPoly, CE - 0.01), [11.9, 0, CR], [13.0, 0, CR]]),
]);
// Steunberen op de vier hoeken van de sluiting (nokjes in de BAG), 0,6 m breed,
// 0,6 m diagonaal naar buiten, met een schuine bovenkant van 45 graden tot 4,6.
const apseButtress = (p, dir, top = 4.6, w = 0.3, d = 0.6) => {
  const [du, dv] = dir.map((c) => c / Math.hypot(...dir));
  const [nu, nv] = [-dv, du];
  const pt = (s, t) => [p[0] + du * s + nu * t, p[1] + dv * s + nv * t];
  return hull([
    ...at([pt(-0.3, -w), pt(-0.3, w), pt(d, w), pt(d, -w)], B),
    ...at([pt(d, w), pt(d, -w)], top),
    ...at([pt(-0.3, -w), pt(-0.3, w)], top + d + 0.3),
  ]);
};
const apseButtresses = [
  apseButtress([14.5, -CV], [0.4, -1]),
  apseButtress([14.5, CV], [0.4, 1]),
  apseButtress([16.45, -1.35], [1, -0.6]),
  apseButtress([16.45, 1.35], [1, 0.6]),
];

// ---------- toren ----------
// Vierkant, 3,6 m, rechts naast de voorgevel en in de voorgevel opgenomen:
// u = -14,45 tot -10,85, v = -5,8 tot -2,2 (AHN). Kroonlijst op 17,3 met een
// overstek van 0,2 m op een kraag; daarboven een vierzijdig tentdak tot 23,9
// (AHN-maximum 23,1 op 0,25 m van de top, helling ~3,7 per m doorgetrokken;
// de foto's tonen een spits van ongeveer 1,8 keer de torenbreedte).
const WU0 = -14.45, WU1 = -10.85, WV0 = -5.8, WV1 = -2.2, WC = 17.3, APEX = 23.9, OV = 0.2;
const WUC = (WU0 + WU1) / 2, WVC = (WV0 + WV1) / 2;
const tower = union([
  box(WU0, WV0, B, WU1, WV1, WC),
  hull([...at(rect(WU0, WV0, WU1, WV1), WC - OV - 0.05), ...at(rect(WU0 - OV, WV0 - OV, WU1 + OV, WV1 + OV), WC)]),
  hull([...at(rect(WU0 - OV, WV0 - OV, WU1 + OV, WV1 + OV), WC), [WUC, WVC, APEX]]),
]);

// ---------- sacristie en aanbouwen ----------
// Sacristie in de noordoosthoek: vierkant u = 8,8..14,5, v = -10,2..-4,4
// (BAG en 3D BAG), goot 4,45, tentdak tot 8,55 (3D BAG NAP +13,33-13,35).
const SU0 = 8.8, SU1 = 14.5, SV0 = -10.2, SV1 = -4.4, SE = 4.45, ST = 8.55;
const sacristy = union([
  box(SU0, SV0, B, SU1, NV0 + 0.1, SE),
  hull([...at(rect(SU0, SV0, SU1, SV1), SE - 0.01), [(SU0 + SU1) / 2, (SV0 + SV1) / 2, ST]]),
  box(11.9, SV1 - 0.1, B, SU1, -CV + 0.1, SE),
]);
// Platte verbinding tussen dwarsschip en sacristie op 6,55 (3D BAG NAP +11,35).
const link = box(8.1, -6.7, B, 10.5, NV0 + 0.1, 6.55);
// Lage platte aanbouw tegen de oostbeuk tussen toren en dwarsschip, 2,85 hoog
// (3D BAG NAP +7,67, AHN 2,85-2,95), u = -10..-3,3, v = -8,5..-5,6 (BAG).
const eastWing = box(-10.0, -8.48, B, -3.28, -5.6, 2.85);
// Lage platte aanbouw (portaal) in de zuidwesthoek van het dwarsschip, 2,45
// (3D BAG NAP +7,26, AHN 2,4-2,75), u = -1,4..0,7, v = 7,2..8,46.
const westPorch = box(-1.4, 7.2, B, 0.7, 8.46, 2.45);
// Lessenaarsdak tegen de westkant van het koor, u = 9,2..12,1, v = 4,3..7,47,
// van 6,55 tegen het schip naar 4,95 op de goot (3D BAG 29,7 graden).
const nwWing = roofed(rect(TU1 - 0.1, NV1 - 0.2, 12.1, 7.47), [[0, -0.52, 6.55 + 0.52 * NV1]]);

let solid = union([nave, ...aisles, transept, choir, ...apseButtresses, tower, sacristy, link, eastWing, westPorch, nwWing]);

// ---------- gevelreliëf: blinde nissen ----------
// Spitsboognis in het vlak u-z (gevel haaks op u) of v-z (gevel haaks op v),
// met een top van minstens 50 graden; diepte 0,35 m de muur in.
const archProfile = (w, z0, z1) => {
  const r = w / 2;
  return [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]];
};
// Nis in een gevel met normaal +-u op u = face (out = -1: gevel kijkt naar -u).
const nicheU = (face, out, vc, w, z0, z1, depth = 0.35) =>
  hull(archProfile(w, z0, z1).flatMap(([s, z]) => [[face + out * 0.2, vc + s, z], [face - out * depth, vc + s, z]]));
// Nis in een gevel met normaal +-v op v = face.
const nicheV = (face, out, uc, w, z0, z1, depth = 0.35) =>
  hull(archProfile(w, z0, z1).flatMap(([s, z]) => [[uc + s, face + out * 0.2, z], [uc + s, face - out * depth, z]]));
// Nis in een schuine gevel door p met buitenwaartse normaal n.
const nicheN = (p, n, w, z0, z1, depth = 0.35) => {
  const l = Math.hypot(...n), [nu, nv] = n.map((c) => c / l), [tu, tv] = [-nv, nu];
  return hull(archProfile(w, z0, z1).flatMap(([s, z]) => [0.2, -depth].map((d) => [p[0] + tu * s + nu * d, p[1] + tv * s + nv * d, z])));
};
// Ruit (wijzerplaat) in een gevel met normaal +-u of +-v.
const diamond = (axisU, face, out, c, zc, r = 0.7, depth = 0.3) => {
  const pts = [[0, zc - r], [r, zc], [0, zc + r], [-r, zc]];
  return hull(pts.flatMap(([s, z]) => [face + out * 0.2, face - out * depth].map((f) => (axisU ? [f, c + s, z] : [c + s, f, z]))));
};

const cuts = [];
// Voorgevel: portaalnis (BAG: 0,45 m terugliggend, v = -1,3..1,65) en het grote
// spitsboogvenster met roos erboven (foto's), smalle vensters naast het portaal.
cuts.push(nicheU(NU0, -1, 0.15, 2.4, 0, 3.9, 0.55));
cuts.push(nicheU(NU0, -1, 0.15, 2.6, 4.6, 9.6));
cuts.push(nicheU(NU0, -1, -1.75, 0.6, 1.4, 2.8), nicheU(NU0, -1, 2.3, 0.6, 1.4, 2.8));
// Toren: hoog smal venster in de voorkant, per zijde twee galmgaten en een
// ruitvormige wijzerplaat onder de kroonlijst (foto's).
cuts.push(nicheU(WU0, -1, WVC, 0.7, 5.2, 10.4));
for (const [axisU, face, out] of [[true, WU0, -1], [true, WU1, 1], [false, WV0, -1], [false, WV1, 1]]) {
  const c = axisU ? WVC : WUC;
  for (const s of [-0.55, 0.55]) cuts.push(axisU ? nicheU(face, out, c + s, 0.7, 11.6, 14.6) : nicheV(face, out, c + s, 0.7, 11.6, 14.6));
  cuts.push(diamond(axisU, face, out, c, 15.9));
}
// Zijbeuken: een spitsboogvenster in elke kopgevel van de dwarse dakjes.
// Oost staat de lage aanbouw voor de twee voorste kopgevels (nis boven het
// platte dak); west staat het portaal voor de travee bij het dwarsschip.
for (const c of aisleBays) {
  cuts.push(c === -1 ? nicheV(-bayOut(c, -1), -1, c, 1.1, 1.1, 4.6) : nicheV(-bayOut(c, -1), -1, c, 1.0, 3.1, 5.4));
  if (c !== -1) cuts.push(nicheV(bayOut(c, 1), 1, c, 1.1, 1.1, 4.6));
}
// Kopgevels van het dwarsschip: groot spitsboogvenster.
cuts.push(nicheV(TV0, -1, TUC, 2.4, 2.0, 8.0), nicheV(TV1, 1, TUC, 2.4, 2.6, 8.0));
// Koorsluiting: een lancetvenster in elk vlak.
cuts.push(nicheU(16.45, 1, 0, 0.9, 2.2, 6.0));
cuts.push(nicheN([15.475, -2.425], [2.15, -1.95], 0.9, 2.2, 6.0), nicheN([15.475, 2.425], [2.15, 1.95], 0.9, 2.2, 6.0));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Antonius van Padua Terwolde",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-15.2, 0], [-15.2, -4], [-15.2, 3], [-12.5, 5.2], [-6, 6.8], [4, 9.2],
      [13, 4.4], [17.3, 0], [15.5, -3.5], [12, -10.9], [4, -9.1], [-14, -6.5],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0285100000107400"],
    description:
      "Neogotische kruisvormige pseudobasiliek van H. Kroes (1920-1921) met vierkante toren en tentdak naast de voorgevel; oorsprong midden op de schipas, X-as langs de as van de voorgevel (zuid) naar het koor (noord), maten uit BAG, 3D BAG en AHN, nissen en tentdaktop uit foto's geschat.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      transeptRidgeNapM: +(GROUND_NAP + TR).toFixed(2),
      choirRidgeNapM: +(GROUND_NAP + CR).toFixed(2),
      aisleGableRidgeNapM: +(GROUND_NAP + AISLE_RIDGE).toFixed(2),
      towerCorniceNapM: +(GROUND_NAP + WC).toFixed(2),
      towerApexNapM: +(GROUND_NAP + APEX).toFixed(2),
      lengthM: +(16.45 - NU0).toFixed(2),
      transeptWidthM: +(TV1 - TV0).toFixed(2),
      roofPitchDeg: +((Math.atan(SL) * 180) / Math.PI).toFixed(1),
    },
    sources: [
      "https://reliwiki.nl/index.php/Terwolde,_Kerkstraat_32_-_Antonius_van_Padua_(1921_-_2015)",
      "https://www.archimon.nl/gelderland/voorst.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000107400",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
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
