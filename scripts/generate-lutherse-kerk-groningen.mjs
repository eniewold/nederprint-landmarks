import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  const roof = loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1));
  return union([prism(plan, base, eaves + 0.02), roof]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.48) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.62)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 5.333;
const topNap = 19.72;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [38.331, 20.891], [17.034, 20.679], [17.035, 22.943], [9.865, 22.943],
  [10.171, 20.672], [10.157, 4.507], [4.203, 4.513], [4.2, -1.806],
  [11.67, -1.811], [11.672, 0.107], [12.798, 0.106], [12.804, 6.157],
  [16.102, 6.153], [22.98, 6.318], [45.365, 6.561], [45.269, 21.025],
];

const hallPlan = [[10.08, 6.03], [38.4, 6.45], [38.98, 8.1], [38.98, 20.97], [10.07, 20.76]];
const hall = roofed(hallPlan, z(10.74), rect(13.52, 13.16, 37.09, 13.25), z(topNap));
const frontHousePlan = [[38.13, 6.39], [45.47, 6.48], [45.35, 21.13], [38.05, 21]];
const frontHouse = roofed(frontHousePlan, z(14.55), rect(42.23, 9.1, 42.32, 18.8), z(17.93));
const centralGable = roofed(rect(41.8, 11.21, 44.68, 16.77), z(15.05), rect(42.21, 13.91, 44.61, 14), z(17.91));
// De straatgevel heeft een doorgaande lijst met een gebogen middenbekroning.
const facade = prism([[44.25, 6.42], [45.46, 6.49], [45.36, 21.08], [44.25, 21.08]], base, z(14.98));
const pedimentProfile = [
  [-2.4, z(14.84)], [2.4, z(14.84)], [2.4, z(15.24)], [2.07, z(15.7)],
  [1.52, z(16.14)], [.8, z(16.42)], [0, z(16.52)], [-.8, z(16.42)],
  [-1.52, z(16.14)], [-2.07, z(15.7)], [-2.4, z(15.24)],
];
const pediment = prism(pedimentProfile, -.55, .28).rotate([90, 0, 90]).translate([45.23, 13.96, 0]);
const southernGable = roofed(rect(42.52, 7.06, 44.78, 11.53), z(14.57), rect(43.01, 9.02, 44.7, 9.11), z(17.51));
const northernGable = roofed(rect(42.55, 16.35, 44.77, 20.55), z(14.57), rect(43.01, 18.53, 44.7, 18.62), z(17.66));
const southRear = roofed(rect(4.15, -1.9, 12.89, 6.28), z(8.41), rect(4.32, 2.68, 12.77, 3.2), z(9.05));
const northRear = roofed(rect(9.81, 18, 17.12, 23.02), z(8.01), rect(10.12, 18.35, 16.91, 19.38), z(8.38));
const joiningRoom = roofed(rect(10.08, 4.39, 16.28, 9.28), z(9.45), rect(11.28, 6.71, 15.11, 6.81), z(11.3));
const cuts = [
  niche([45.31, 13.96], 90, 2.14, z(5.52), z(9.86), .72),
  ...[8.07, 10.01, 11.86, 16.07, 17.94, 19.83].flatMap(y => [
    niche([45.34, y], 90, 1.03, z(6.11), z(9.32), .49),
    niche([45.34, y], 90, 1.03, z(10.11), z(13.71), .49),
  ]),
  ...[15.6, 20.12, 24.64, 29.16, 33.68].flatMap(x => [
    niche([x, 6.26], 0, 1.52, z(7.33), z(10.25), .66),
    niche([x, 20.69], 180, 1.52, z(7.33), z(10.25), .66),
  ]),
  niche([10.88, 13.22], -90, 1.33, z(11.9), z(13.39), .59),
  niche([4.2, 1.15], -90, 1.25, z(5.55), z(7.71), .53),
];
const church = onFootprint([
  hall, frontHouse, facade, pediment, centralGable, southernGable, northernGable, southRear, northRear, joiningRoom,
], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "lutherse-kerk-groningen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Lutherse Kerk",
    "origin": [
      233688.19025,
      581647.719
    ],
    "xAxis": [
      0.9186682,
      0.3950301
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0014100010909231"
    ],
    "description": "Zeventiende-eeuwse Lutherse schuilkerk met lang zadeldak achter het negentiende-eeuwse voorhuis aan de Haddingestraat.",
    "realWorld": {
      "ahnGroundNapM": 5.333,
      "ahnHighestRoofNapM": 19.87,
      "ridgeNapM": topNap,
      "modelHeightM": 14.387
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010909231",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/18483",
    "https://staatingroningen.nl/collectie/lutherse-kerk-lutherzaal",
      "https://www.svlk.nl/Informatieboekje%20Lutherse%20kerk%20Groningen%2C%20Haddingestraat%2023%2C%20voor%20website.pdf"
    ]
  },
});
