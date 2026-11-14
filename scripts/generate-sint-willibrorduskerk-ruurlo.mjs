// Sint-Willibrorduskerk Ruurlo (Groenloseweg 3): neogotische zaalkerk van
// 1869-1871 naar ontwerp van Pierre Cuypers, met fronttoren aan de noordkant,
// een versmald, recht gesloten koor met roosvenster aan de zuidkant en twee
// paar zijdelingse topgevels (transeptachtige uitbouwen) op het schip. In 1938
// voegde Joh. Sluijmer de twee lage zijbeuken met platte daken toe. Tegen de
// zuidwestkant staan een sacristie en lage verbindingsbouw en een pand met
// zadeldak (parochiehuis). Alles is één BAG-pand (1859100000773023),
// gemeentelijk monument.
//
// Gebouwstelsel: u loopt langs de as van toren naar koor (5 graden rechtsom
// van RD-zuid, uit de nokken in 3D BAG en AHN en de gevels in de BAG), v naar
// het oosten. Hoogtes in meters boven NAP +17,25 (AHN dtm_05m rondom de kerk
// 17,13-17,45).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "sint-willibrorduskerk-ruurlo";
const B = -0.3;
const GROUND_NAP = 17.25;
const O = [227911, 455592];
const DEG = -95; // u naar RD-azimut 185 graden
const axis = [+Math.cos((DEG * Math.PI) / 180).toFixed(5), +Math.sin((DEG * Math.PI) / 180).toFixed(5)];

// Prisma onder een of meer dakvlakken z = a u + b v + c.
const roofed = (poly, planes, z = 60) => {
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
// Bouwdeel met zadeldak langs u en een overstekende goot (o m) op beide
// langszijden: boeiboord tot de goot, daaronder een kraag van 53 graden.
const saddleU = (u0, u1, v0, v1, ridge, slope, o = 0.3) => {
  const vc = (v0 + v1) / 2, planes = ridgeU(vc, ridge, slope), eave = ridge - slope * (v1 - vc);
  return union([
    roofed(rect(u0, v0, u1, v1), planes),
    roofed(rect(u0, v0 - o, u1, v1 + o), planes).trimByPlane([0, 0, 1], eave - 0.45),
    hull([...at(rect(u0, v0, u1, v1), eave - 0.45 - o * 1.33), ...at(rect(u0, v0 - o, u1, v1 + o), eave - 0.45)]),
  ]);
};

// ---------- schip (1869-1871) ----------
// Nok op v = -0,25 op 14,67 (3D BAG NAP +31,96, AHN 31,85-31,9), dakvlakken
// 1,40 (54,4 graden, 3D BAG 54,0-54,6); de goot ligt op v = -6,25 en 5,75
// (AHN), dus op 6,27. Het schip loopt van de toren (u = -11,7, BAG) tot de
// zuidgevel op u = 10,75 (AHN).
const NU0 = -11.7, NU1 = 10.75, NV0 = -6.25, NV1 = 5.75, NVC = (NV0 + NV1) / 2;
const RIDGE = 14.67, SL = 1.4, EAVE = RIDGE - SL * (NV1 - NVC);
const nave = saddleU(NU0, NU1, NV0, NV1, RIDGE, SL);

// Twee paar zijdelingse topgevels (u = -5,15 en 3,1, AHN): nok 10,65 dwars op
// het schip, dakvlakken 1,63 (58,5 graden, 3D BAG 58,1-59,4), 5,3 m breed;
// de gevels staan op v = -6,6 en 6,1, iets buiten de schipmuur.
const GC = [-5.15, 3.1], GR = 10.65, GS = 1.63, GW = 2.65, GV0 = -6.6, GV1 = 6.1;
const crossGables = GC.flatMap((uc) => [
  roofed(rect(uc - GW, GV0, uc + GW, NVC), ridgeV(uc, GR, GS)),
  roofed(rect(uc - GW, NVC, uc + GW, GV1), ridgeV(uc, GR, GS)),
]);

// ---------- zijbeuken (1938) ----------
// Platte daken op 3,75 (AHN 3,9-4,0 boven NAP +17,05; 3D BAG 20,4-21,0).
// BAG: westmuur v = -7,6 met een uitbouw tot -8,78 (u = -3,05 tot 0,98); oostmuur
// v = 7,08 met uitbouwen tot 8,29 (u = -3,18 tot 0,99) en 7,86 (u = 4,91 tot 10,02).
const AH = 3.75, AW = -7.6, AE = 7.08;
const aisles = [
  box(-11.25, AW, B, 5.3, NV0 + 0.1, AH),
  box(-3.05, -8.78, B, 0.98, AW + 0.1, AH),
  box(-11.6, NV1 - 0.1, B, 10.02, AE, AH),
  box(-3.18, AE - 0.1, B, 0.99, 8.29, AH),
  box(4.91, AE - 0.1, B, 10.02, 7.86, AH),
];
// Steunberen op de hoeken en tussen de traveeën (BAG-nokjes), 0,6 m breed en
// 0,45 m diep met een schuine bovenkant van 45 graden tegen de zijbeukmuur.
const pierOut = (u, wall, out, top = 2.5, depth = 0.45) => {
  const s = Math.sign(out);
  return hull([
    ...at(rect(u - 0.3, wall - s * 0.05, u + 0.3, wall + s * depth), B),
    ...at([[u - 0.3, wall + s * depth], [u + 0.3, wall + s * depth]], top),
    ...at([[u - 0.3, wall - s * 0.05], [u + 0.3, wall - s * 0.05]], top + depth),
  ]);
};
const piers = [
  ...[-11.08, -7.06, 1.15].map((u) => pierOut(u, AW, -1)),
  ...[-11.23, -7.2, 1.16].map((u) => pierOut(u, AE, 1)),
];
// Steunberen tegen de schipmuur boven de zijbeuken, naast de topgevels en bij
// de toren (foto vanuit het westen): vanaf het zijbeukdak schuin op naar de goot.
const flyer = (u, wall, out) => {
  const s = Math.sign(out), o = wall + s * 0.85;
  return hull([
    ...at(rect(u - 0.3, wall - s * 0.1, u + 0.3, o), AH - 0.1),
    ...at([[u - 0.3, o], [u + 0.3, o]], AH + 0.45),
    ...at([[u - 0.3, wall - s * 0.1], [u + 0.3, wall - s * 0.1]], EAVE - 0.5),
  ]);
};
const flyerU = [-10.4, ...GC.flatMap((uc) => [uc - GW - 0.3, uc + GW + 0.3])];
const flyers = [...flyerU.map((u) => flyer(u, NV0, -1)), ...flyerU.map((u) => flyer(u, NV1, 1))];

// ---------- koor ----------
// Versmald en recht gesloten: u = 10,75 tot 14,07 (BAG), v = -4,05 tot 3,45
// (AHN, oostmuur BAG 3,39). Nok 11,35 (AHN NAP +28,6), dakvlakken 1,40 als het
// schip, goot 6,1.
const CU1 = 14.07, CV0 = -4.05, CV1 = 3.45, CR = 11.35;
const choir = saddleU(NU1 - 0.3, CU1, CV0, CV1, CR, SL, 0.25);

// ---------- sacristie en lage bouw aan de zuidwestkant ----------
// Platte daken uit het AHN: sacristie 2,6, west daarvan 2,9 en 4,4; een
// dwarse vleugel met zadeldak (nok 6,25 op u = 7,6, helling 0,8 = 39 graden,
// 3D BAG 39-40) tussen schip en parochiehuis.
const low = [
  box(13.9, -3.7, B, 16.82, 1.28, 2.6),
  box(12.7, -11.25, B, 17.71, -3.6, 2.9),
  box(9.9, -11.25, B, 12.8, -3.9, 4.4),
  roofed(rect(5.3, -11.25, 9.9, NV0 + 0.1), ridgeV(7.6, 6.25, 0.8)),
];

// ---------- parochiehuis ----------
// BAG: u = 4,52 tot 18,8, v = -21,2 tot -11,15. Zadeldak met de nok langs u op
// 10,9 (AHN NAP +28,15), dakvlakken 45 graden (3D BAG 43,4-43,8), goot 6,1 met
// een overstek van 0,3 m; topgevels aan beide kopse kanten. Schoorsteen bij
// de nok (AHN 11,7).
const PU0 = 4.52, PU1 = 18.8, PV0 = -21.2, PV1 = -11.15, PR = 10.9, PS = 0.955;
const house = union([
  saddleU(PU0, PU1, PV0, PV1, PR, PS),
  box(14.6, -15.9, 9.4, 15.5, -15.0, 11.7),
]);

// ---------- toren ----------
// BAG en AHN: u = -17,05 tot -10,7, v = -3,43 tot 2,95. Onderbouw tot 6,2 iets
// breder (foto), een versnijding op 15,1, de kroonlijst op 21,7 (AHN NAP
// +38,95 op de rand) met een kraag van 0,25 m. Daarboven een achtkante
// naaldspits (korte schilden op de hoeken van het vierkant) tot
// 34,0 (foto vanuit het westen; het AHN-maximum 38,1 boven NAP +17,05 is het
// kruis met de haan) en vier wijzerplaatgevels van 2,2 m breed tot 25,7.
const TU0 = -17.05, TU1 = -10.7, TV0 = -3.43, TV1 = 2.95, TUC = (TU0 + TU1) / 2, TVC = (TV0 + TV1) / 2;
const L1 = 6.2, L2 = 15.1, TC = 21.7, APEX = 34.0, BROACH = 22.7;
const st = (i) => rect(TU0 + i, TV0 + i, TU1, TV1 - i);
const oct = (r, z) => Array.from({ length: 8 }, (_, k) => [TUC + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), TVC + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z]);
// Hoeklisenen aan de vrije noordhoeken, 0,8 m breed en 0,2 m uitspringend, tot 14,8.
const lisenen = [];
for (const [cv, sv] of [[TV0, 1], [TV1, -1]]) {
  lisenen.push(box(TU0 - 0.2, cv, B, TU0 + 0.9, cv + sv * 0.8, L2 - 0.3));
  lisenen.push(box(TU0, cv - sv * 0.2, TU0 + 0.8, cv + sv * 0.9, L2 - 0.3));
}
const clockGable = (dir) => {
  // dir: 0 noord (-u), 1 west (-v), 2 oost (+v), 3 zuid (+u)
  const w = 1.1, s = (25.7 - TC) / w;
  if (dir === 0) return roofed(rect(TU0 + 0.25, TVC - w, TUC, TVC + w), ridgeU(TVC, 25.7, s)).trimByPlane([0, 0, 1], TC - 0.5);
  if (dir === 3) return roofed(rect(TUC, TVC - w, TU1 - 0.25, TVC + w), ridgeU(TVC, 25.7, s)).trimByPlane([0, 0, 1], TC - 0.5);
  if (dir === 1) return roofed(rect(TUC - w, TV0 + 0.25, TUC + w, TVC), ridgeV(TUC, 25.7, s)).trimByPlane([0, 0, 1], TC - 0.5);
  return roofed(rect(TUC - w, TVC, TUC + w, TV1 - 0.25), ridgeV(TUC, 25.7, s)).trimByPlane([0, 0, 1], TC - 0.5);
};
const tower = union([
  prism(st(0), B, L1),
  hull([...at(st(0), L1 - 0.01), ...at(st(0.15), L1 + 0.15)]),
  prism(st(0.15), L1, L2),
  hull([...at(st(0.15), L2 - 0.01), ...at(st(0.3), L2 + 0.15)]),
  prism(st(0.3), L2, TC - 0.35),
  // Kroonlijst: kraag van 45 graden naar 0,25 m buiten de muur.
  hull([...at(st(0.3), TC - 0.6), ...at(rect(TU0 + 0.05, TV0 + 0.05, TU1 + 0.25, TV1 - 0.05), TC - 0.35), ...at(rect(TU0 + 0.05, TV0 + 0.05, TU1 + 0.25, TV1 - 0.05), TC)]),
  // Naaldspits: korte schilden op de hoeken van het vierkant, achtkant vanaf 22,7.
  hull([...at(st(0.3), TC - 0.01), ...oct(2.7 / Math.cos(Math.PI / 8), BROACH), [TUC, TVC, APEX]]),
  ...[0, 1, 2, 3].map(clockGable),
  ...lisenen,
]);

let solid = union([nave, ...crossGables, ...aisles, ...piers, ...flyers, choir, ...low, tower]);

// ---------- vensters en deuren als blinde nissen ----------
// Nis met een spitse bovenkant zodat het plafond printbaar is. `out` is de
// richting van de buitennormaal in graden (u = 0, v = 90).
const niche = ([cu, cv], w, z0, z1, out, depth = 0.35) => {
  const r = w / 2, prof = [[-r, z0], [r, z0], [r, z1 - r * 0.9], [0, z1], [-r, z1 - r * 0.9]];
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.3, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
// Roosvenster: ronde nis met een spitse bovenkant.
const rose = ([cu, cv], r, zc, out, depth = 0.35) => {
  const prof = [];
  for (let k = 0; k <= 12; k++) { const t = Math.PI + (k * Math.PI) / 12; prof.push([r * Math.cos(t), zc + r * Math.sin(t)]); }
  prof.push([r * Math.cos(Math.PI / 4), zc + r * Math.sin(Math.PI / 4)], [0, zc + r * 1.35], [-r * Math.cos(Math.PI / 4), zc + r * Math.sin(Math.PI / 4)]);
  const local = [];
  for (const [a, z] of prof) for (const d of [-0.3, depth]) local.push([a, d, z]);
  return hull(local).rotate([0, 0, out + 90]).translate([cu, cv, 0]);
};
const S = 0, N = 180, W = -90, E = 90;
const cuts = [];
// Topgevels: groot spitsboogvenster (twee lancetten met vierpas, foto's).
for (const uc of GC) cuts.push(niche([uc, GV0], 2.0, 4.0, 8.6, W), niche([uc, GV1], 2.0, 4.0, 8.6, E));
// Lichtbeuk boven de zijbeuken: gekoppelde lancetvensters per travee.
for (const uc of [-9.25, -1.05]) for (const o of [-0.45, 0.45]) cuts.push(niche([uc + o, NV0], 0.6, 4.0, 5.35, W, 0.3), niche([uc + o, NV1], 0.6, 4.0, 5.35, E, 0.3));
// Zijbeuken: kleine spitsboogvensters tussen de steunberen.
for (const u of [-10.0, -8.2, -5.6, -4.1, 2.4, 4.2]) cuts.push(niche([u, AW], 0.7, 1.0, 2.7, W));
for (const u of [-10.0, -8.4, -5.8, -4.2, 2.3, 3.9]) cuts.push(niche([u, AE], 0.7, 1.0, 2.7, E));
for (const u of [-2.1, -0.1]) cuts.push(niche([u, -8.78], 0.8, 0.9, 2.8, W), niche([u, 8.29], 0.8, 0.9, 2.8, E));
for (const u of [6.4, 8.5]) cuts.push(niche([u, 7.86], 0.8, 0.9, 2.8, E));
// Koor: roosvenster in de zuidgevel (hersteld in 2007), twee vensters in de oostmuur.
cuts.push(rose([CU1, (CV0 + CV1) / 2], 1.3, 7.2, S));
for (const u of [11.6, 13.0]) cuts.push(niche([u, CV1], 1.0, 2.8, 5.4, E));
// Galmgat in de zuidtopgevel van het schip, boven het koordak.
cuts.push(niche([NU1, NVC], 0.8, 11.6, 13.2, S));
// Toren: hoofdingang en venster in de noordgevel, galmgaten op alle vier
// zijden, spleetvensters in de westgevel en de oostgevel.
cuts.push(niche([TU0, TVC], 2.0, B, 4.4, N), niche([TU0 + 0.15, TVC], 1.6, 7.0, 11.0, N));
cuts.push(niche([TU0 + 0.3, TVC], 2.0, 16.3, 20.0, N), niche([TU1, TVC], 2.0, 16.3, 20.0, S));
cuts.push(niche([TUC, TV0 + 0.3], 2.0, 16.3, 20.0, W), niche([TUC, TV1 - 0.3], 2.0, 16.3, 20.0, E));
for (const z of [8.0, 11.8]) cuts.push(niche([TUC, TV0 + 0.15], 0.4, z, z + 1.4, W, 0.3), niche([TUC, TV1 - 0.15], 0.4, z, z + 1.4, E, 0.3));
// Parochiehuis: vensters in de westgevel (twee gekoppelde vensters als één nis, één enkel venster) en in de kopgevels.
for (const [u, w] of [[7.95, 1.8], [11.5, 0.8], [15.2, 1.8]]) cuts.push(niche([u, PV0], w, 0.5, 3.4, W));
for (const v of [-18.6, -13.8]) cuts.push(niche([PU0, v], 0.9, 0.5, 3.4, N), niche([PU1, v], 0.9, 0.5, 3.4, S));
cuts.push(niche([PU0, (PV0 + PV1) / 2], 1.0, 6.6, 8.4, N), niche([PU1, (PV0 + PV1) / 2], 1.0, 6.6, 8.4, S));
solid = solid.subtract(union(cuts));
// Parochiehuis en de schoorsteen op de lage vleugel na de nissen.
solid = union([solid, house, box(7.3, -6.45, 5.5, 8.2, -5.55, 10.2)]);

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Willibrorduskerk Ruurlo",
    origin: O,
    xAxis: axis,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [[-17.8, -0.2], [-15, 3.7], [-15, -4.2], [-9, -8.4], [3, -8.4], [-8, 7.9], [2.5, 7.9], [7.5, 8.6], [12, 4.2], [17.6, -1.2], [15, -22], [19.6, -16], [3.7, -16]],
    replacesBuildings: ["NL.IMBAG.Pand.1859100000773023"],
    description: "Neogotische zaalkerk van Cuypers (1869-1871) met fronttoren en achtkante naaldspits met vier wijzerplaatgevels, twee paar zijdelingse topgevels, lage zijbeuken met platte daken (1938), versmald koor met roosvenster, sacristie en lage bouw, en het parochiehuis met zadeldak aan de zuidwestkant; X langs de as van toren naar koor (5 graden rechtsom van RD-zuid), oorsprong midden in het schip.",
    realWorld: {
      groundNapM: GROUND_NAP,
      naveRidgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      naveEaveNapM: +(GROUND_NAP + EAVE).toFixed(2),
      crossGableRidgeNapM: +(GROUND_NAP + GR).toFixed(2),
      choirRidgeNapM: +(GROUND_NAP + CR).toFixed(2),
      aisleRoofNapM: +(GROUND_NAP + AH).toFixed(2),
      towerCorniceNapM: +(GROUND_NAP + TC).toFixed(2),
      spireApexNapM: +(GROUND_NAP + APEX).toFixed(2),
      parishHouseRidgeNapM: +(GROUND_NAP + PR).toFixed(2),
      naveM: [+(NU1 - NU0).toFixed(2), +(NV1 - NV0).toFixed(2)],
      towerM: [+(TU1 - TU0).toFixed(2), +(TV1 - TV0).toFixed(2)],
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Sint-Willibrorduskerk_(Ruurlo)",
      "https://www.reliwiki.nl/index.php/Ruurlo,_Groenloseweg_3_-_Willibrordus",
      "https://commons.wikimedia.org/wiki/File:Ruurlo,_de_Sint_Willibrorduskerk_foto1_2012-07-22_11.13.JPG",
      "https://commons.wikimedia.org/wiki/File:Ruurlo,_de_Rooms_Katholieke_Sint_Willibrorduskerk_GM1859wikinr174_foto4_2015-08-21_17.46.jpg",
      "https://www.openstreetmap.org/way/258154310",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000773023",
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
