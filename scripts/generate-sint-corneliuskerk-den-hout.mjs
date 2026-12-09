import {
  box, circle, gableRoof, hull, prism, rect, ring3, spire, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "sint-corneliuskerk-den-hout";
const base = -0.3;
const origin = [115263, 407922];
const xAxis = [0.99718, 0.07505];
const groundHeight = 2.793;
const west = [-25.2, -0.3];
const crossing = [3.02, -0.45];

// BAG-contour in het lokale assenstelsel, met kleine uitsteeksels vereenvoudigd.
const footprint = [
  [26.01, 8.34], [9.65, 8.21], [9.65, 7.77], [7.54, 7.87],
  [7.61, 8.9], [7.17, 8.47], [-0.9, 8.47], [-1.29, 8.96],
  [-1.68, 8.63], [-1.29, 7.92], [-5.06, 7.99], [-5.06, 8.44],
  [-23.26, 8.53], [-23.27, 8.05], [-24.76, 8.5], [-26.44, 7.13],
  [-26.65, 4.96], [-26.46, 4.45], [-25.95, 4.01], [-26.75, 3.25],
  [-26.73, 2.25], [-27.48, 2.26], [-27.95, 2.78], [-28.52, 2.24],
  [-28.03, 1.72], [-28.07, -2.26], [-28.57, -2.78], [-27.99, -3.33],
  [-27.51, -2.81], [-26.69, -2.85], [-26.73, -3.85], [-26.03, -4.59],
  [-25.52, -4.56], [-26.73, -5.55], [-26.29, -7.08], [-28.14, -8.21],
  [-10.16, -8.77], [-10.16, -9.33], [-9.71, -9.33], [-9.71, -8.85],
  [-5.87, -8.85], [-5.87, -9.37], [-5.23, -9.37], [-5.23, -8.93],
  [-1.17, -8.93], [-1.91, -9.78], [-1.35, -10.18], [-0.83, -9.36],
  [7.53, -9.36], [7.53, -10.15], [9.54, -10.15], [9.53, -10.54],
  [10.41, -10.54], [10.41, -10.17], [16.8, -10.35], [16.8, -8.65],
  [15.28, -8.65], [15.28, -6.17], [15.53, -6.17], [15.53, -4.82],
  [15.22, -4.6], [17.52, -2.54], [17.98, -2.81], [18.3, -2.2],
  [17.71, -1.8], [17.71, -0.28], [26.14, -0.29],
];

function mass(plan, eaves, crown, ridge) {
  return union([
    prism(plan, base, eaves + 0.02),
    hull([...ring3(plan, eaves), ...ring3(crown, ridge)]),
  ]);
}

function gabledMass(x0, x1, y0, y1, eaves, ridge) {
  const centre = [(x0 + x1) / 2, (y0 + y1) / 2, 0];
  return union([
    box(x0, y0, base, x1, y1, eaves + 0.02),
    gableRoof(x1 - x0, y1 - y0, eaves, ridge).translate(centre),
  ]);
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function pointedNiche(width, bottom, shoulder, apex, depth, angle, [x, y]) {
  const half = width / 2;
  return prism([[-half, bottom], [half, bottom], [half, shoulder],
    [0, apex], [-half, shoulder]], -depth, 0.34)
    .rotate([90, 0, angle]).translate([x, y, 0]);
}

const planMask = prism(footprint, base, 30);
const nave = gabledMass(-25.05, 12.62, -4.78, 4.06, 13.95, 19.25);
const transept = gabledMass(-10.25, 9.02, -4.38, 4.38, 13.93, 19.25)
  .rotate([0, 0, 90]).translate([crossing[0], 0, 0]);
const choir = mass(
  [[10.8, -4.81], [15.2, -4.81], [17.75, -2.3], [17.75, 1.42],
    [15.3, 3.88], [10.8, 3.94]],
  13.83, [[10.81, -0.56], [12.73, -0.56]], 19.18,
);

const southAisle = mass(rect(-28.2, -9.23, -1.4, -4.48), 7.38,
  [[-23.7, -4.48], [-1.4, -4.48]], 10.02);
const northAisle = mass(rect(-26.75, 3.8, -1.25, 8.6), 7.46,
  [[-23.3, 3.8], [-1.25, 3.8]], 9.83);
const southChapel = mass(
  [[7.25, -10.55], [15.35, -10.55], [16.8, -8.68],
    [15.45, -5.4], [12.6, -4.3], [7.25, -4.3]],
  4.53, [[7.4, -4.62], [12.6, -4.62]], 7.03,
);
const northChapel = mass(
  [[7.2, 4], [10.3, 4], [12.2, 6], [11.2, 8.25], [7.2, 8.25]],
  6.85, [[7.3, 5.3], [9.2, 5.3]], 8.82,
);
const eastAnnex = mass(rect(9.55, -0.3, 26.2, 8.4), 4.4,
  [[15.8, 3.85], [22.05, 3.85]], 7.96);

const towerFoot = rect(-28.16, -3.44, -22.22, 3.17);
const towerNeck = circle(west, 3.17, 8, Math.PI / 8);
const spireShoulder = circle(west, 1.8, 8, Math.PI / 8);
const tower = union([
  prism(towerFoot, base, 26.04),
  taper(towerFoot, rect(-28.27, -3.55, -22.11, 3.28), 26.02, 26.58),
  taper(rect(-28.27, -3.55, -22.11, 3.28), towerNeck, 26.58, 28.1),
  taper(towerNeck, spireShoulder, 28.08, 32.65),
  spire(west, 1.8, 32.63, 49.88),
]);
const stairTurrets = [[-24.65, -5.95], [-24.47, 5.91]].map((centre) =>
  union([
    prism(circle(centre, 1.81, 8, Math.PI / 8), base, 8.94),
    spire(centre, 1.81, 8.92, 12.0),
  ]),
);
const ridgeTurret = union([
  prism(circle(crossing, 1.15, 8, Math.PI / 8), 18.25, 21.25),
  taper(circle(crossing, 1.15, 8, Math.PI / 8),
    circle(crossing, 0.64, 8, Math.PI / 8), 21.23, 22.15),
  spire(crossing, 0.64, 22.13, 24.48),
]);

const buttresses = [];
const recesses = [];
for (const side of [-1, 1]) {
  const aisleWall = side < 0 ? -8.78 : 8.48;
  const naveWall = side < 0 ? -4.78 : 4.06;
  const glazingAngle = side === 1 ? 180 : 0;
  for (const x of [-21, -16.7, -12.35, -8, -3.7]) {
    const wall = aisleWall + (side < 0 ? -(x + 12.35) * 0.037 : 0);
    recesses.push(pointedNiche(1.48, 3.08, 5.25, 6.43, 0.48,
      glazingAngle, [x, wall + side * 0.18]));
    for (const offset of [-1.02, 0, 1.02]) {
      recesses.push(pointedNiche(0.9, 10.55, 11.6,
        offset === 0 ? 13.05 : 12.52, 0.36, glazingAngle, [x + offset, naveWall]));
    }
  }
  for (const x of [-18.85, -14.55, -10.05, -5.55]) {
    const y = aisleWall + (side < 0 ? -(x + 12.35) * 0.037 : 0);
    buttresses.push(taper(
      rect(x - 0.51, y - 0.64, x + 0.51, y + 0.64),
      rect(x - 0.49, y - 0.28, x + 0.49, y + 0.28), base, 7.22,
    ));
  }
  for (const dx of [-1.52, 0, 1.52]) {
    recesses.push(pointedNiche(1.2, 7.1, 11.2, dx === 0 ? 13.37 : 12.56,
      0.58, glazingAngle, [crossing[0] + dx, side === 1 ? 8.65 : -9.36]));
  }
}

recesses.push(
  pointedNiche(2.98, 0.65, 4.13, 6.48, 0.58, -90, [-28.05, west[1]]),
  pointedNiche(1.48, 8.4, 12.38, 13.8, 0.48, -90, [-28.05, west[1]]),
  pointedNiche(1.43, 6.9, 10.82, 12.53, 0.5, 90, [17.76, 0]),
);
for (const [angle, x, y] of [[-90, -28.15, -0.15], [90, -22.23, -0.15],
  [0, -25.23, -3.43], [180, -25.23, 3.16]]) {
  const radians = angle * Math.PI / 180;
  for (const offset of [-0.91, 0.91]) {
    recesses.push(pointedNiche(1.25, 19.1, 23.45, 24.82, 0.48, angle,
      [x + offset * Math.cos(radians), y + offset * Math.sin(radians)]));
  }
}

const body = union([
  prism(footprint, base, 1.02), nave, transept, choir, northAisle, southAisle,
  northChapel, southChapel, eastAnnex, ...stairTurrets,
]).intersect(planMask);
const church = union([body, tower, ridgeTurret, ...buttresses]).subtract(union(recesses))
  .simplify(0.001);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume zonder tunnels zijn");
}

await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Corneliuskerk Den Hout",
    origin, xAxis, groundHeight, groundOffsetMetres: 0,
    groundSamplePoints: [[-29, -1.4], [-29, 3.3], [1, -10.6], [15, -11.2], [20, 9.5]],
    replacesBuildings: ["NL.IMBAG.Pand.0826100000000825"],
    description: "Neogotische kruisbasiliek met ingesnoerde achtkante westspits, traptorentjes, dakruiter en vijfzijdig koor. De lokale X-as loopt van de westtoren naar het koor.",
    realWorld: { groundNapM: groundHeight, towerTopNapM: 52.67, naveRidgeNapM: 22.04,
      ridgeTurretTopNapM: 27.27, built: "1877–1878", rijksmonument: 31683 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31683",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0826100000000825",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://commons.wikimedia.org/wiki/Category:Exterior_of_Corneliuskerk_(Den_Hout)",
    ],
  },
});
