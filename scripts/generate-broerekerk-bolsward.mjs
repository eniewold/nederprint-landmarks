import { box, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "broerekerk-bolsward";
const origin = [164247.509875, 563905.4425];
const angle = Math.atan2(1.17, 28.2);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundHeight = 1.85;
const base = -0.3;
const z = (nap) => nap - groundHeight;

const footprint = [
  [2.8, 20.16], [1.62, 20.08], [0.84, 20.84], [0.14, 20.12], [0.8, 19.49],
  [0.81, 16.95], [0.01, 16.07], [0, 14.61], [0.65, 14.68], [0.81, 6.64],
  [0.3, 6.6], [0.35, 4.78], [0.84, 4.72], [1.37, 3.98], [1.41, 1.34],
  [0.87, 0.59], [1.65, 0], [2.45, 0.95], [13.9, 1.48], [30.65, 2.13],
  [30.46, 6.81], [33.26, 6.96], [34.2, 6.4], [34.31, 6.99], [39.66, 7.11],
  [39.79, 6.57], [40.95, 6.98], [40.65, 7.51], [43.54, 9.6], [44.09, 9.26],
  [44.82, 10.16], [44.07, 10.78], [44.11, 14.51], [40.64, 16.45], [39.31, 16.61],
  [30.53, 16.77], [30.66, 21.75], [22.91, 21.71], [22.95, 21.07],
].map(([x, y]) => [x * xAxis[0] + y * xAxis[1], -x * xAxis[1] + y * xAxis[0]]);

const barrel = [
  [5.45, 14.25], [5.9, 15.39], [6.8, 16.92], [8, 18.1], [9.47, 19.14],
  [11.04, 19.8], [12.49, 19.33], [13.77, 18.53], [14.92, 17.45],
  [15.89, 16.04], [16.54, 14.88],
];

// Langsdoorsnedes volgen het tongewelf. Bij het koor lopen de
// glasvlakken langs de schuine sluiting naar de laatste rib af.
const naveEnd = 39.85;
const centralMass = (section, first, last) => {
  const full = [[section[0][0], base], ...section.map(([y, h]) => [y, z(h)]),
    [section.at(-1)[0], base]];
  return hull(full.flatMap(([y, h]) => [[first, y, h], [last, y, h]]));
};
const roofBounded = centralMass(barrel, 0.6, 45.8)
  .trimByPlane([-0.794, 0.0, -0.608], -0.794 * naveEnd - 0.608 * z(19.8));
const southAisle = centralMass([[0.7, 9.9], [2.0, 10.35], [3.4, 11.18],
  [4.57, 12.02], [5.98, 13.42], [6.26, 13.68]], 0.72, 30.95);
const northAisle = centralMass([[14.83, 15.17], [16.8, 14.05], [18.4, 12.32],
  [19.9, 10.72], [21, 10.1]], 0.75, 30.95);
const annex = union([
  prism(rect(22.8, 16.2, 31.6, 21.2), base, z(11.98)),
  hull([...ring3(rect(22.8, 16.2, 31.6, 21.2), z(11.95)),
    [22.8, 18.80, z(16.0)], [31.6, 18.8, z(16.0)]]),
]);

// Trapsgewijze westelijke topgevel. Elke trede heeft voldoende hoogte
// en staat in een eigen vlak, los van het achterliggende glasprofiel.
const westGable = [
  [0.55, base], [20.3, base], [20.3, z(9.4)], [19.0, z(9.4)],
  [19.0, z(10.68)], [17.36, z(10.68)], [17.36, z(12.32)],
  [16.25, z(12.32)], [16.25, z(14.55)], [15.14, z(14.55)],
  [15.14, z(16.40)], [14.12, z(16.40)], [14.12, z(17.91)],
  [13.14, z(17.91)], [13.14, z(19.34)], [12.17, z(19.34)],
  [12.17, z(20.76)], [10.26, z(20.76)], [10.26, z(19.34)],
  [9.32, z(19.34)], [9.32, z(17.91)], [8.36, z(17.91)],
  [8.36, z(16.40)], [7.28, z(16.40)], [7.28, z(14.55)],
  [6.22, z(14.55)], [6.22, z(12.32)], [4.55, z(12.32)],
  [4.55, z(10.6)], [2.57, z(10.6)], [2.57, z(9.3)], [0.55, z(9.3)],
];
const west = prism(westGable, 0.1, 2.18).rotate([90, 0, 90]);

function recess([x, y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const section = [[-half, z(lo)], [half, z(lo)], [half, z(hi) - 1.22 * half],
    [0, z(hi)], [-half, z(hi) - 1.22 * half]];
  return prism(section, -depth, 0.85)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const relief = [
  recess([0.85, 10.9], -90, 2.72, 2.75, 7.5, 0.45),
  recess([0.85, 10.9], -90, 2.6, 9.68, 16.35, 0.52),
  recess([0.85, 7.78], -90, 1.21, 10.75, 14.7, 0.35),
  recess([0.85, 14.42], -90, 1.21, 10.75, 14.7, 0.35),
  recess([44.61, 10.38], 90, 2.07, 7.12, 14.11, 0.4),
  recess([42.65, 7.62], 35, 1.5, 6.61, 12.8, 0.5),
  recess([42.78, 13.43], 136, 1.53, 6.65, 12.82, 0.48),
];

for (const x of [4.56, 9.4, 14.24, 19.08, 23.92, 28.04]) {
  relief.push(recess([x, 0.96], 0, 1.74, 4.12, 8.82, 0.52));
}
for (const x of [4.6, 9.5, 14.4, 19.3]) {
  relief.push(recess([x, 20.26], 180, 1.71, 4.12, 8.82, 0.45));
}
for (const x of [33.8, 37.05]) {
  relief.push(recess([x, 5.56], 0, 1.6, 5.95, 13.81, 0.52));
  relief.push(recess([x, 15.36], 180, 1.6, 5.95, 13.81, 0.52));
}

const mask = prism(footprint, base, z(24.5));
const full = union([prism(footprint, base, z(4.0)), west, roofBounded, southAisle, northAisle, annex])
  .intersect(mask);
const church = full.subtract(union(relief)).simplify(0.0015);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Broerekerk Bolsward", origin, xAxis, groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[-0.8, 10.2], [16, -0.4], [33, 17.0], [45.7, 10.0]],
    replacesBuildings: ["NL.IMBAG.Pand.0064100000128036"],
    description: "Driebeukige Broerekerk met getrapte westgevel en de glazen tongewelfkap uit 2006. De kap is massief voor print op schaal.",
    realWorld: { groundNapM: groundHeight, glassRidgeNapMEstimated: 19.8,
      gableTopNapM: 20.76, rijksmonument: 9807 },
    sources: [
      "https://kennis.cultureelerfgoed.nl/index.php/Monumentkenmerken/9807",
      "https://www.octatube.nl/nl_NL/project-item.html/projectitem/28",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0064100000128036",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
