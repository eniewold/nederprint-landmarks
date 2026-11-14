// Voormalige Doopsgezinde Kerk Grijpskerk (Herestraat 18, rijksmonument 18788, BAG
// 0056100000000479), zaalkerk van rode baksteen. Volgens de gevelsteen gesticht in 1815 als
// kerk van de doopsgezinde gemeente van Pieterzijl en in 1892 in Grijpskerk herbouwd. Rechthoekige zaal (17,0 x 7,7 m) onder een pannen schilddak, met aan de
// straatkant (noord) een opgetrokken lijstgevel: de voorgevel loopt tot boven de zijgoten door
// en eindigt in een witte kroonlijst, met daarachter een minder steil dakschild. In de
// voorgevel een rondboogdeur tussen twee rondboogvensters, in elke langsgevel drie en in de
// achtergevel (zuid) twee rondboogvensters. Gootlijsten op klossen langs de langsgevels en
// de achtergevel.
//
// Gebouwstelsel = modelstelsel: +X (u) langs de nok naar de voorgevel, 3,4 graden oost van
// noord (BAG-langsgevels en de nok uit 3D BAG/AHN), +Y (v) naar het westen. z = 0 op NAP
// +1,15 m (AHN dtm_05m rond de kerk 1,0 zuidoost tot 1,5 noord). Contour uit de BAG,
// dakvlakken uit de 3D BAG (LoD2.2) en AHN dsm_05m; gevelindeling, kroonlijst, gootlijst en
// vensters geschat uit foto's (Wikimedia Commons, RCE-beeldbank, Reliwiki).
import { union, hull, prism, rect, writeLandmark, scale } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const slug = "doopsgezinde-kerk-grijpskerk";
const B = -0.5;
const GROUND_NAP = 1.15;
// Midden van de BAG-contour.
const ORIGIN = [216498.73, 586708.33];
const AXIS_DEG = 3.4; // oost van noord
const rad = (d) => (d * Math.PI) / 180;
const X_AXIS = [+Math.sin(rad(AXIS_DEG)).toFixed(6), +Math.cos(rad(AXIS_DEG)).toFixed(6)];

// Hoofdmaten (m, z boven NAP +1,15).
const US = -8.5, UN = 8.5; // achtergevel (zuid) en voorgevel (noord)
const W = 3.86; // halve breedte tussen de langsgevels
const E = 5.42; // goot langs de zijgevels en de achtergevel, NAP +6,57
const SLOPE = 1.04; // zijschilden (46 graden) -> nok NAP +10,58
const HIP_S = 1.4; // achterschild (54 graden)
const F = 6.9; // bovenkant kroonlijst voorgevel, NAP +8,05
const HIP_N = 0.98; // voorschild achter de lijstgevel (44 graden)
const O = 0.35; // overstek gootlijst
const RIDGE = E + SLOPE * W;

// Prisma onder (sign -1) of boven (sign +1) een stel vlakken z = a u + b v + c.
const cut = (s, planes, sign = -1) => {
  for (const [a, b, c] of planes) {
    const n = Math.hypot(a, b, 1);
    s = sign < 0 ? s.trimByPlane([a / n, b / n, -1 / n], -c / n) : s.trimByPlane([-a / n, -b / n, 1 / n], c / n);
  }
  return s;
};

// Muren van de zaal tot de goot.
const walls = prism(rect(US, -W, UN, W), B, E);

// Schilddak met gootlijst: de dakvlakken lopen door tot over het overstek; onder het overstek
// een schuine kraag van 45 graden naar de muur.
const roofPlanes = [
  [0, -SLOPE, E + SLOPE * W], // west (+v)
  [0, SLOPE, E + SLOPE * W], // oost (-v)
  [HIP_S, 0, E - HIP_S * US], // achterschild
  [-HIP_N, 0, F + HIP_N * UN], // voorschild vanaf de kroonlijst
];
let roof = prism(rect(US - O, -W - O, UN, W + O), E - 2 * O - 0.3, RIDGE + 1);
roof = cut(roof, roofPlanes);
roof = cut(roof, [
  [0, 1, E - O - 0.3 - (W + O)], // kraag west: z >= v - (W + O) + E - O - 0,3 (boeiboord 0,3 m)
  [0, -1, E - O - 0.3 - (W + O)],
  [-1, 0, E - O - 0.3 + (US - O)], // kraag zuid
], +1);

// Opgetrokken lijstgevel aan de straatkant met kroonlijst (0,3 m overstek, 45 graden kraag),
// die 0,3 m om de hoeken loopt.
const T = 0.6; // dikte van de opgetrokken gevel
const front = prism(rect(UN - T, -W, UN, W), B, F - 0.3);
const cornice = hull([
  ...[[UN - T, -W], [UN, -W], [UN, W], [UN - T, W]].map(([u, v]) => [u, v, F - 0.6]),
  ...[[UN - T, -W - 0.3], [UN + 0.3, -W - 0.3], [UN + 0.3, W + 0.3], [UN - T, W + 0.3]].map(([u, v]) => [u, v, F - 0.3]),
  ...[[UN - T, -W - 0.3], [UN + 0.3, -W - 0.3], [UN + 0.3, W + 0.3], [UN - T, W + 0.3]].map(([u, v]) => [u, v, F]),
]);

let solid = union([walls, roof, front, cornice]);

// Blinde nis met een spitse top (ca. 50 graden), `depth` de muur in. [x, y] op het
// geveloppervlak, [ox, oy] de buitennormaal.
const niche = ([x, y], [ox, oy], w, z0, z1, depth = 0.3) => {
  const r = w / 2, pts = [];
  for (const [a, z] of [[-r, z0], [r, z0], [r, z1 - 1.2 * r], [0, z1], [-r, z1 - 1.2 * r]]) for (const d of [-depth, 0.6]) pts.push([a, d, z]);
  return hull(pts).rotate([0, 0, (Math.atan2(-ox, oy) * 180) / Math.PI]).translate([x, y, 0]);
};
const cuts = [];
// Langsgevels: drie rondboogvensters, de achterste 6 m zonder venster (preekstoel).
for (const u of [-2.1, 1.75, 5.6]) {
  cuts.push(niche([u, W], [0, 1], 1.2, 1.4, 4.2), niche([u, -W], [0, -1], 1.2, 1.4, 4.2));
}
// Achtergevel: twee rondboogvensters.
for (const v of [-1.95, 1.95]) cuts.push(niche([US, v], [-1, 0], 1.2, 1.4, 4.2));
// Voorgevel: rondboogdeur tussen twee rondboogvensters.
for (const v of [-2.0, 2.0]) cuts.push(niche([UN, v], [1, 0], 1.2, 1.4, 4.1));
cuts.push(niche([UN, 0], [1, 0], 1.0, B, 2.4));
solid = solid.subtract(union(cuts));

if (process.argv.includes("--components")) for (const c of solid.decompose()) console.log("component", c.volume(), c.boundingBox());
const out = (u, v) => [+u.toFixed(2), +v.toFixed(2)];
await writeLandmark({
  slug,
  base: B,
  nodes: [["building:kerk", solid]],
  catalog: {
    name: "Doopsgezinde Kerk Grijpskerk",
    origin: ORIGIN,
    xAxis: X_AXIS,
    groundOffsetMetres: -0.4,
    // 0,75 m buiten de muren, langs beide langsgevels en voor beide kopse kanten.
    groundSamplePoints: [
      out(-6, W + 0.75), out(0, W + 0.75), out(6, W + 0.75),
      out(-6, -W - 0.75), out(0, -W - 0.75), out(6, -W - 0.75),
      out(US - 0.75, -2), out(US - 0.75, 2), out(UN + 0.75, -2), out(UN + 0.75, 2),
    ],
    replacesBuildings: ["NL.IMBAG.Pand.0056100000000479"],
    description:
      "Zaalkerk uit 1892 onder een schilddak met opgetrokken lijstgevel aan de Herestraat; oorsprong midden BAG-contour, X-as langs de nok naar de voorgevel (noord).",
    realWorld: {
      groundNapM: GROUND_NAP,
      lengthM: UN - US,
      widthM: 2 * W,
      eavesNapM: +(GROUND_NAP + E).toFixed(2),
      frontCorniceNapM: +(GROUND_NAP + F).toFixed(2),
      ridgeNapM: +(GROUND_NAP + RIDGE).toFixed(2),
      built: 1892,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/18788",
      "https://reliwiki.nl/index.php/Grijpskerk,_Herestraat_18_-_Doopsgezinde_Kerk",
      "https://commons.wikimedia.org/wiki/File:Doopsgezinde_Vermaning_Grijpskerk.jpg",
      "https://commons.wikimedia.org/wiki/File:Doopsgezinde_Vermaning_Grijpskerk_-_voorzijde.jpg",
      "https://commons.wikimedia.org/wiki/File:Voorgevel_met_kroonlijst,_gevelsteen_boven_de_deur,_boogvormige_ramen_met_roedenverdeling_-_Grijpskerk_-_20400769_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Zijgevel_met_muurbegroeiing,_boogvormige_ramen_met_roedenverdeling,_haan_op_de_nok_-_Grijpskerk_-_20400771_-_RCE.jpg",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000479",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

// STL's op 1:100 en 1:1000 uit de STL op de werkschaal.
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
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) {
    const off = 84 + t * 50 + 12 + k * 4;
    result.writeFloatLE((input.readFloatLE(off) * scale) / target, off);
  }
  await writeFile(path.join(dir, `${slug}-1-${target}.stl`), result);
}
const mf = path.join(dir, `${slug}.json`),
  j = JSON.parse(await readFile(mf, "utf8"));
j.printFiles = [...new Set([`${slug}-1-${scale}.stl`, `${slug}-1-1000.stl`, `${slug}-1-100.stl`])];
await writeFile(mf, JSON.stringify(j, null, 2));
