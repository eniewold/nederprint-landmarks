// Kerk van Midwolde (Hoofdstraat 134, rijksmonument 23982), hervormde kerk op het kerkhof, eigendom van de
// Stichting Oude Groninger Kerken. Romaans bakstenen schip uit de twaalfde eeuw met aan de noordzijde nog
// kleine rondboogvensters en een dichtgezet rondboogportaal; het dertiende-eeuwse koor is later recht
// gesloten en ligt onder hetzelfde zadeldak, met een kleine versprong in de noordgevel. De oostgevel heeft
// twee grote blinde spitsboognissen, een spitsboogvenster, twee kleine vensters en een pinakel op de top.
// Tegen de westgevel staat de hoge slanke zadeldaktoren: de onderste helft (twaalfde eeuw) heeft op de
// westelijke hoeken zware, schuin oplopende steunmassa's, de bovenbouw (rond 1400) is recht, met een
// rondboogfries onder de kap, twee galmgaten naast elkaar en een daaronder in elke zijde, en een zadeldak
// met de nok oost-west en pinakels op de topgevels en de hoeken.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar het oosten, 1,77 graden ten noorden van oost
// (vlakfit van beide dakvlakken in AHN dsm_05m; de BAG-contour is scheef), +Y (v) naar het noorden. z = 0 op
// NAP +2,7 m, het maaiveld langs de noordgevel en het oostelijke deel van de zuidgevel (AHN dtm_05m; zuid
// 2,9 tot 3,0 bij de toren). Het maaiveld loopt naar de oostgevel af tot 2,5 en west van de toren tot 1,9 tot
// 2,2 naar de weg; daarom ligt de onderkant op -0,8 m en staan de maaiveldpunten alleen langs de langsgevels.
//
// Contouren uit de BAG en het AHN, dakvlakken, nok, goten en de torenkap uit AHN dsm_05m (vlakfit per
// dakvlak), de voet van de steunmassa's uit het DSM en het DTM-gat rond de toren; gevelindeling, vensters,
// deuren, fries en pinakels en de hoogte waarop de steunmassa's in de torenwand overgaan geschat uit
// RCE-foto's en recente foto's op Wikimedia Commons.
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "kerk-midwolde";
const B = -0.8; // vlakke onderkant; dieper dan gewoonlijk omdat het maaiveld voor de oostgevel en west van de toren lager ligt
const GROUND_NAP = 2.7;
const nap = (h) => +(h - GROUND_NAP).toFixed(3);
// Op de nok van het schip, 1,5 m oostelijk van de lijn tussen westgevel van het schip en oostgevel.
const ORIGIN = [222216.2, 577540.35];
const AXIS_DEG = 1.77;
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.cos(rad(AXIS_DEG)).toFixed(6), +Math.sin(rad(AXIS_DEG)).toFixed(6)];

// Prisma onder een stel vlakken z <= a u + b v + c.
const roofed = (poly, planes, z0 = B, top = 45) => {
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
const ring = (poly, z) => poly.map(([x, y]) => [x, y, z]);
const raise = (planes, dz) => planes.map(([a, b, c]) => [a, b, c + dz]);

// ---------- maten (meters, NAP uit het AHN, omgerekend met nap()) ----------
// Schip en koor: muren uit BAG en DSM-goten, westgevel van het schip (naast de toren) op u = -13,3.
const NAVE = { u0: -13.3, uJ: 1.5, u1: 11.7, s: -5.05, n: 4.7, nChoir: 4.45 };
const RIDGE = nap(16.5), SLOPE = 1.45; // nok NAP +16,5, dakvlakken 55,4 graden (vlakfit, beide zijden gelijk)
const roofAt = (v) => RIDGE - SLOPE * Math.abs(v);
const roofPlanes = [[0, SLOPE, RIDGE], [0, -SLOPE, RIDGE]];
const EAVE_S = -5.2, EAVE_N = 4.95; // gootranden (DSM): zuid NAP +8,96, noord NAP +9,32
// Toren: bovenbouw 6,2 bij 6,1 m (DSM-omhullende van de kap), nok oost-west op NAP +33,9, kap 58 graden.
const T = { u0: -17.7, u1: -11.5, v0: -2.95, v1: 3.15 };
const TVC = (T.v0 + T.v1) / 2;
const T_RIDGE = nap(33.9), T_SLOPE = 1.6, T_OVER = 0.25;
const towerPlanes = [[0, T_SLOPE, T_RIDGE - T_SLOPE * TVC], [0, -T_SLOPE, T_RIDGE + T_SLOPE * TVC]];
const T_EAVE = T_RIDGE - T_SLOPE * ((T.v1 - T.v0) / 2 + T_OVER); // gootrand NAP +28,6
// Steunmassa's op de westelijke hoeken: voet uit DSM en DTM-gat, overgang in de torenwand op NAP +16,5 (foto's).
const BUT = { u: -19.4, s: -4.75, n: TVC + (TVC + 4.75), uIn: -15.8, inset: 1.0, top: nap(16.5) };

const parts = [];
// ---------- schip en koor ----------
parts.push(roofed(rect(NAVE.u0, NAVE.s, NAVE.uJ, NAVE.n), roofPlanes));
parts.push(roofed(rect(NAVE.uJ, NAVE.s, NAVE.u1, NAVE.nChoir), roofPlanes));
// Goten: dakoverstek met een gootlijst op een kraag van 45 graden.
const eave = (uA, uB, vw, ve) => {
  const zw = roofAt(vw), ze = roofAt(ve), d = Math.abs(ve - vw), pts = [];
  const vi = vw - 0.1 * Math.sign(ve - vw); // 0,1 m de muur in, zodat de lijst met de muur versmelt
  for (const u of [uA, uB]) pts.push([u, vi, zw], [u, vi, ze - 0.1 - d], [u, vw, zw], [u, vw, ze - 0.1 - d], [u, ve, ze], [u, ve, ze - 0.1]);
  return hull(pts);
};
parts.push(eave(NAVE.u0, NAVE.u1, NAVE.s, EAVE_S));
parts.push(eave(NAVE.u0, NAVE.uJ + 0.01, NAVE.n, EAVE_N));
parts.push(eave(NAVE.uJ, NAVE.u1, NAVE.nChoir, EAVE_N));
// Oostgevel: 0,3 m boven het dakvlak, met een pinakel op de top.
parts.push(roofed(rect(NAVE.u1 - 0.6, NAVE.s, NAVE.u1, NAVE.nChoir), raise(roofPlanes, 0.3)));
parts.push(prism(rect(NAVE.u1 - 0.9, -0.45, NAVE.u1, 0.45), RIDGE - 0.4, nap(17.7)));
// Westgevel van het schip naast de toren: 0,35 m boven het dakvlak.
parts.push(roofed(rect(NAVE.u0, NAVE.s, NAVE.u0 + 0.6, NAVE.n), raise(roofPlanes, 0.35)));

// ---------- toren ----------
{
  const core = rect(T.u0, T.v0, T.u1, T.v1);
  const wide = rect(T.u0 - T_OVER, T.v0 - T_OVER, T.u1 + T_OVER, T.v1 + T_OVER);
  parts.push(prism(core, B, T_EAVE));
  // Rondboogfries rondom als lijst op een kraag van 45 graden, tot de gootrand van de kap.
  parts.push(hull([...ring(core, nap(28.0)), ...ring(wide, nap(28.0) + T_OVER), ...ring(wide, T_EAVE)]));
  // Zadeldak met de nok oost-west; de topgevels west en oost 0,25 m boven het dakvlak.
  parts.push(roofed(rect(T.u0, T.v0 - T_OVER, T.u1, T.v1 + T_OVER), towerPlanes, T_EAVE - 0.05));
  for (const u of [T.u0, T.u1 - 0.6]) parts.push(roofed(rect(u, T.v0, u + 0.6, T.v1), raise(towerPlanes, 0.25), T_EAVE - 0.05));
  // Pinakels: op beide topgevels en op de vier hoeken.
  for (const u of [T.u0 + 0.3, T.u1 - 0.3]) parts.push(prism(rect(u - 0.45, TVC - 0.45, u + 0.45, TVC + 0.45), T_RIDGE - 0.5, nap(34.9)));
  for (const u of [T.u0 - 0.15, T.u1 - 0.75]) for (const v of [T.v0 - 0.15, T.v1 - 0.75]) parts.push(prism(rect(u, v, u + 0.9, v + 0.9), T_EAVE - 0.05, nap(30.3)));
  // Steunmassa's op de zuidwest- en noordwesthoek: schuin oplopend van de voet tot de hoek van de
  // bovenbouw; de binnenzijden staan verticaal (de rechte lijnen op de west- en zuidgevel).
  for (const [vc, vb, vIn] of [[T.v0, BUT.s, T.v0 + BUT.inset], [T.v1, BUT.n, T.v1 - BUT.inset]]) {
    parts.push(hull([
      [BUT.u, vb, B], [BUT.uIn, vb, B], [BUT.u, vIn, B], [BUT.uIn, vIn, B],
      [T.u0, vc, BUT.top], [BUT.uIn, vc, BUT.top], [T.u0, vIn, BUT.top],
    ]));
  }
}

let solid = union(parts);

// ---------- nissen ----------
const cuts = [];
// Zuidgevel (foto's recht van voren): spitsboogvensters, het rondboogdeurtje en een klein hoog venster.
cuts.push(niche([-9.66, NAVE.s], [0, -1], 1.3, nap(4.3), nap(8.1)));
for (const u of [-1.8, 3.44, 8.2]) cuts.push(niche([u, NAVE.s], [0, -1], 1.3, nap(4.3), nap(7.9)));
cuts.push(niche([-7.3, NAVE.s], [0, -1], 1.5, B + 0.3, nap(4.75), 0.4));
cuts.push(niche([-5.3, NAVE.s], [0, -1], 0.9, nap(7.0), nap(8.4)));
// Noordgevel: drie kleine romaanse vensters hoog in het schip, het dichtgezette portaal en een deurtje in het koor.
for (const u of [0.54, -1.74, -5.53]) cuts.push(niche([u, NAVE.n], [0, 1], 0.8, nap(6.9), nap(8.1)));
cuts.push(niche([-3.4, NAVE.n], [0, 1], 1.6, B + 0.3, nap(5.3), 0.4));
cuts.push(niche([2.5, NAVE.nChoir], [0, 1], 1.0, B + 0.3, nap(4.9), 0.4));
// Oostgevel: twee grote blinde spitsboognissen, een spitsboogvenster en twee kleine vensters in de top.
for (const v of [-1.6, 1.3]) cuts.push(niche([NAVE.u1, v], [1, 0], 2.0, nap(4.4), nap(8.2), 0.3));
cuts.push(niche([NAVE.u1, -0.1], [1, 0], 0.9, nap(9.2), nap(11.4)));
for (const v of [-0.85, 0.65]) cuts.push(niche([NAVE.u1, v], [1, 0], 0.6, nap(12.6), nap(13.7), 0.3));
// Toren: in elke zijde twee galmgaten naast elkaar en een daaronder; ingang in de westgevel.
{
  const tu = (T.u0 + T.u1) / 2;
  const faces = [[[T.u0, TVC], [-1, 0], [0, 1]], [[T.u1, TVC], [1, 0], [0, 1]], [[tu, T.v0], [0, -1], [1, 0]], [[tu, T.v1], [0, 1], [1, 0]]];
  for (const [[x, y], n, [tx, ty]] of faces) {
    for (const s of [-1, 1]) cuts.push(niche([x + s * tx, y + s * ty], n, 1.0, nap(23.6), nap(26.0), 0.4));
    cuts.push(niche([x, y], n, 1.0, nap(18.5), nap(21.0), 0.4));
  }
  cuts.push(niche([T.u0, TVC], [-1, 0], 1.6, B + 0.3, nap(5.7), 0.45));
}
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());

await writeLandmark({
  slug, base: B, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Kerk Midwolde",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.3,
    groundSamplePoints: [
      [-12, -5.6], [-8, -5.6], [-4, -5.6], [0, -5.6], [4, -5.6], [7, -5.6],
      [-12, 5.3], [-8, 5.3], [-4, 5.3], [0, 5.3], [4, 5.3], [7, 5.3],
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0022100000010650"],
    description: "Oorsprong op de nok van het schip, X langs de nok naar het oosten (1,77 graden ten noorden van oost); romaans schip met recht gesloten koor onder één zadeldak, oostgevel met blinde spitsboognissen en pinakel, en de hoge slanke zadeldaktoren met schuin oplopende steunmassa's op de westhoeken, rondboogfries, galmgaten en pinakels.",
    realWorld: {
      groundNapM: GROUND_NAP, naveEaveNapM: [8.96, 9.32], naveRidgeNapM: 16.5, roofPitchDeg: 55.4,
      naveLengthM: 25.0, naveWidthM: 9.75, choirWidthM: 9.5,
      towerPlanM: [6.2, 6.1], towerEaveNapM: 28.6, towerRidgeNapM: 33.9, towerRoofPitchDeg: 58, towerPinnacleNapM: 34.9,
      towerButtressBaseM: [8.0, 9.7], towerButtressTopNapM: 16.5,
    },
    sources: [
      "https://nl.wikipedia.org/wiki/Kerk_van_Midwolde",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23982",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Midwolde)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0022100000010650",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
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
