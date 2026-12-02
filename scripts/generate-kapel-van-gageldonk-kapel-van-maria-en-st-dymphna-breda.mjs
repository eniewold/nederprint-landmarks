import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  circle, downFaces, flag, hull, prism, ring3, scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "kapel-van-gageldonk-kapel-van-maria-en-st-dymphna-breda";
const origin = [110375.9, 401809.27];
// Richting van de LoD2.2-nok. +X loopt van het westportaal naar het koor.
const angle = Math.atan2(0.220, 6.557);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.67;
const base = -0.24;
const z = (nap) => nap - groundNap;

const walls = [
  [-4.69, -2.77], [1.84, -2.77], [4.27, -1.42],
  [4.27, 1.24], [1.84, 2.67], [-4.69, 2.67],
];
// Twee doorgaande rietvlakken vanaf de westelijke topgevel. Drie schuine
// vakken sluiten in het oosten aan op de driezijdige koorsluiting.
const ridgeY = 0.02;
const ridgeHeight = z(12.91);
const springX = 1.87;
const roof = [
  [0, 1.56, ridgeHeight - 1.56 * ridgeY],
  [0, -1.55, ridgeHeight + 1.55 * ridgeY],
  [-1.73, 0, ridgeHeight + 1.73 * springX],
  [-0.89, -1.54, ridgeHeight + 0.89 * springX + 1.54 * ridgeY],
  [-0.87, 1.56, ridgeHeight + 0.87 * springX - 1.56 * ridgeY],
];
const trimRoof = (solid) => roof.reduce((body, [a, b, c]) => {
  const n = Math.hypot(a, b, 1);
  return body.trimByPlane([a / n, b / n, -1 / n], -c / n);
}, solid);
const nave = trimRoof(prism(walls, base, 12)).trimByPlane([0, 0, -1], -z(12.78));
const eaveOutline = [
  [-4.69, -3.03], [1.90, -3.03], [4.54, -1.58],
  [4.54, 1.37], [1.90, 2.93], [-4.69, 2.93],
];
const eaveLip = trimRoof(hull([
  ...ring3(walls, 4.93),
  ...ring3(eaveOutline, 5.34),
  ...ring3(walls, 6.17),
]));
// Tien gehechte steunberen. De afzaten op halve hoogte en bij de top
// hellen terug tot in de gevel, zoals op de historische en huidige foto's.
function buttress([x, y], direction, width, reach, shoulder, top) {
  const [a, b] = direction;
  const r = Math.hypot(a, b);
  const nx = a / r, ny = b / r;
  const points = [
    [-0.24, base], [reach, base], [reach, shoulder - 0.34],
    [reach - 0.26, shoulder], [reach - 0.26, top - 0.64], [-0.24, top + 0.15],
  ];
  return hull(points.flatMap(([offset, h]) => [-width / 2, width / 2].map((s) =>
    [x + nx * offset - ny * s, y + ny * offset + nx * s, h])));
}
const piers = [
  buttress([-4.69, -2.54], [-1, 0], 0.43, 0.61, 2.30, 4.62),
  buttress([-4.69, 2.52], [-1, 0], 0.46, 0.60, 2.30, 4.62),
  buttress([-4.50, -2.77], [0, -1], 0.42, 0.63, 2.28, 4.52),
  buttress([-4.45, 2.67], [0, 1], 0.47, 0.79, 2.28, 4.52),
  buttress([-0.56, -2.77], [0, -1], 0.49, 0.66, 2.24, 4.46),
  buttress([-0.45, 2.67], [0, 1], 0.58, 0.70, 2.24, 4.46),
  buttress([1.98, -2.66], [0.30, -0.95], 0.54, 0.75, 2.25, 4.57),
  buttress([1.95, 2.60], [0.40, 0.92], 0.48, 0.79, 2.25, 4.57),
  buttress([4.23, -1.41], [0.64, -0.77], 0.49, 0.91, 2.23, 4.49),
  buttress([4.21, 1.23], [0.62, 0.79], 0.55, 0.77, 2.23, 4.49),
];

function recess([x, y], [nx, ny], front, back, depth) {
  const points = (profile, d) => profile.map(([s, h]) =>
    [x + nx * d - ny * s, y + ny * d + nx * s, h]);
  return hull([...points(front, 0.10), ...points(front, 0), ...points(back, -depth)]);
}
function arch(at, normal, width, low, shoulder, high, depth, pointed = false) {
  const r = width / 2;
  const top = pointed ? [[r, shoulder], [0, high], [-r, shoulder]]
    : [[r, shoulder], [r * 0.8, high - 0.12], [0, high], [-r * 0.8, high - 0.12], [-r, shoulder]];
  const profile = (drop) => [[-r, low], [r, low], ...top.map(([s, h]) => [s, h - drop])];
  return recess(at, normal, profile(0), profile(1.13 * depth), depth);
}
const openings = [
  // Westelijke korfboog, het verdiept omlijste roosvenster en de kleinere noorddeur.
  arch([-4.69, -0.01], [-1, 0], 1.10, 0.04, 1.92, 2.23, 0.34),
  arch([-4.69, -0.01], [-1, 0], 1.28, 3.11, 4.12, 4.33, 0.075),
  recess([-4.69, -0.01], [-1, 0], circle([0, 3.70], 0.49, 20),
    circle([0, 3.70], 0.49 - 0.18 * 1.12, 20), 0.18),
  arch([0.43, 2.67], [0, 1], 0.91, 0.03, 1.85, 2.02, 0.22),
  // Open vensters op de twee schuine koorvlakken; het oostelijke
  // middenvenster is dichtgemetseld en daarom als ondiepere nis weergegeven.
  arch([3.06, -2.092], [0.486, -0.874], 1.14, 1.88, 3.62, 4.56, 0.31, true),
  arch([3.06, 1.952], [0.507, 0.862], 1.14, 1.88, 3.62, 4.56, 0.31, true),
  arch([4.27, -0.09], [1, 0], 0.97, 1.82, 3.62, 4.50, 0.14, true),
];

const chapel = union([nave, eaveLip, ...piers]).subtract(union(openings));
if (chapel.status() !== "NoError" || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error("De kapel moet één geldig gesloten en verbonden volume vormen");
}
const overhangs = downFaces(chapel, base);
if (overhangs.length > 0) {
  throw new Error(`Niet-printbare ondervlakken boven de voet: ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0758100000033051";
await writeLandmark({
  slug, base, nodes: [["building:kapel", chapel]],
  catalog: {
    name: "Kapel van Gageldonk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-5.50, 0], [-3.34, -3.12], [-1.70, -3.11], [4.76, 0.04]],
    replacesBuildings: [bag],
    description: "De slotkapel van Gageldonk met westportaal, steil rieten dak, tien steunberen en driezijdig koor. +X loopt van het portaal naar het koor.",
    realWorld: { groundNapM: groundNap, ridgeNapM: 12.78, bagFootprintM2: 48.72 },
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/10432",
      "https://www.hendrickdekeyser.nl/de-huizen/kapel-van-gageldonk",
      "https://commons.wikimedia.org/wiki/File:10432_Kapel_van_Gageldonk.jpg",
      "https://commons.wikimedia.org/wiki/File:Zicht_op_de_kapel_vanuit_het_zuidwesten_-_Gageldonk_-_20074887_-_RCE.jpg",
      "https://commons.wikimedia.org/wiki/File:Kapel_van_Gageldonk_DSCF7360.jpg",
      "https://www.princenhage.net/index.php?action=view&id=2942&item=news",
    ],
  },
});

if (flag("--scale", undefined) === undefined) {
  const out = path.join(path.resolve(flag("--out", path.join(import.meta.dirname, "../models"))), slug);
  const printScale = 100;
  const printFile = `${slug}-1-${printScale}.stl`;
  const factor = scale / printScale;
  const printBody = chapel.translate([0, 0, -base]).scale([factor, factor, factor]);
  const { buffer } = toStl(printBody, "NederPrint Kapel van Gageldonk 1:100 mm Z-up");
  await writeFile(path.join(out, printFile), buffer);
  const jsonPath = path.join(out, `${slug}.json`);
  const item = JSON.parse(await readFile(jsonPath, "utf8"));
  item.printFiles.unshift(printFile);
  await writeFile(jsonPath, JSON.stringify(item, null, 2));
}
