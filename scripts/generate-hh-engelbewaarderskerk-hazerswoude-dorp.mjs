import { rect, circle, union, prism, spire, hull, ring3, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roofed(plan, eaves, crown, ridge) {
  return union([prism(plan, base, eaves + 0.02), loft(plan, crown, eaves, ridge).intersect(prism(plan, base, ridge + 0.1))]);
}

function niche([x, y], direction, width, lo, hi, depth = 0.46) {
  const half = width / 2;
  const section = [[-half, lo], [half, lo], [half, hi - 1.24 * half],
    [0, hi], [-half, hi - 1.24 * half]];
  return prism(section, -depth, 0.56)
    .rotate([90, 0, direction]).translate([x, y, 0]);
}

const slug = "hh-engelbewaarderskerk-hazerswoude-dorp";
const origin = [99931.752125,456762.25075];
const groundHeight = -1.802;
const footprint = [
  [9.135,35.933],
  [8.459,35.966],
  [8.42,35.197],
  [7.661,35.223],
  [7.631,34.534],
  [8.4,34.5],
  [8.372,33.871],
  [5.763,33.978],
  [5.767,34.09],
  [5.336,34.111],
  [5.357,34.887],
  [4.67,34.905],
  [4.644,34.378],
  [4.077,34.405],
  [4.047,33.806],
  [4.747,33.771],
  [4.657,31.973],
  [3.957,32.008],
  [3.928,31.409],
  [4.627,31.374],
  [4.456,27.978],
  [3.857,28.008],
  [3.827,27.409],
  [4.426,27.379],
  [4.262,24.084],
  [3.663,24.114],
  [3.633,23.515],
  [4.232,23.485],
  [4.056,19.989],
  [3.558,20.013],
  [3.528,19.414],
  [4.127,19.384],
  [3.961,16.089],
  [3.362,16.119],
  [3.327,15.42],
  [3.926,15.39],
  [3.762,12.094],
  [3.163,12.124],
  [3.148,11.824],
  [0.142,11.976],
  [0,7.755],
  [3.006,7.628],
  [3.002,7.528],
  [3.702,7.498],
  [3.689,7.197],
  [5.088,7.137],
  [5.054,6.378],
  [3.648,6.439],
  [3.489,2.817],
  [4.898,2.755],
  [7.525,0.166],
  [10.888,0],
  [12.538,1.766],
  [13.661,1.742],
  [13.62,0.943],
  [17.515,0.741],
  [17.577,1.939],
  [18.575,1.887],
  [18.823,6.681],
  [17.625,6.744],
  [18.146,16.762],
  [19.224,15.353],
  [21.344,15.276],
  [22.67,16.397],
  [22.763,19.196],
  [29.06,18.986],
  [29.39,33.202],
  [28.748,33.227],
  [28.754,33.138],
  [25.239,33.245],
  [25.232,33.42],
  [22.405,33.53],
  [22.398,33.339],
  [18.853,33.444],
  [18.842,33.521],
  [18.215,33.542],
  [18.2,33.283],
  [16.821,33.322],
  [16.821,33.659],
  [16.123,33.689],
  [16.148,34.457],
  [15.465,34.478],
  [15.422,33.723],
  [15,33.732],
  [14.98,33.624],
  [12.364,33.727],
  [12.39,34.356],
  [13.159,34.322],
  [13.189,35.004],
  [12.392,35.097],
  [12.446,35.801],
  [11.859,35.83],
  [11.827,35.219],
  [9.105,35.354],
];

const nave = roofed([[3.62, 6.4], [16.62, 6.24], [17.02, 33.85], [4.1, 34.64]],
  z(8.43), [[9.23, 6.39], [10.26, 34.6]], z(15.04));
const choir = roofed([[4.16, 6.7], [3.49, 2.81], [4.9, 2.75], [7.53, 0.17], [10.89, 0],
  [13.63, 2.67], [14.2, 6.48]], z(8.07), [[9.25, 4.2], [9.25, 6.72]], z(12.64));
const parish = roofed([[17.55, 19.29], [29.07, 18.99], [29.41, 33.33], [18.1, 33.58]],
  z(7.21), [[23.34, 22], [23.61, 30.48]], z(10.21));
const eastChapel = roofed(rect(13.45, 0.72, 18.89, 7.61), z(2.15), [[15.88, 2.46], [16.02, 6.71]], z(3.35));
const link = roofed([[17.49, 17.16], [19.25, 15.26], [21.37, 15.22], [22.78, 16.4], [23.02, 24.15], [17.75, 24.15]],
  z(3.36), [[19.94, 17.26], [20.01, 23.8]], z(5.12));
const eastAisle = roofed(rect(14.98, 6.92, 18.82, 33.77), z(2.08), [[15.44, 7.1], [16.14, 33.65]], z(3.2));
const westAnnex = roofed(rect(-0.02, 7.58, 4.64, 12.02), z(1.23), [[3.71, 7.75], [3.71, 11.96]], z(2.65));

const towerAt = [10.28, 33.37];
const shaft = rect(7.94, 30.80, 12.75, 35.17);
const collar = rect(7.77, 30.66, 12.91, 35.32);
const skirt = circle(towerAt, 2.10, 8, Math.PI / 8);
const shoulder = circle(towerAt, 1.35, 8, Math.PI / 8);
const tower = union([
  prism(shaft, base, 25.65),
  loft(shaft, collar, 25.61, 26.31),
  loft(collar, skirt, 26.31, 28.30),
  loft(skirt, shoulder, 28.30, 33.12),
  spire(towerAt, 1.35, 33.10, 44.65),
]);

const cuts = [
  niche([10.3, 35.21], 180, 2.2, 0.52, 4.45),
  niche([10.3, 35.17], 180, 1.86, 7.25, 12.16),
  niche([9.28, 0.19], 0, 1.32, 4.67, 8.73),
  niche([12.39, 1.55], 51, 1.12, 4.52, 8.38),
  niche([6.67, 1.15], -51, 1.12, 4.52, 8.38),
];
for (const y of [10.1, 13.82, 17.82, 21.85, 25.82, 29.75]) {
  const x = 3.65 + 0.035 * (y - 10.1);
  cuts.push(niche([x, y], -92, 1.56, 4.35, 8.91, 0.58));
  cuts.push(niche([16.48 + 0.018 * (y - 10.1), y], 89, 1.52, 4.45, 8.91, 0.57));
}
for (const [x, y, direction] of [[10.28, 35.17, 180], [10.28, 30.80, 0], [7.94, 33.34, -90], [12.75, 33.34, 90]]) {
  const a = direction * Math.PI / 180;
  for (const offset of [-0.75, 0.75]) {
    cuts.push(niche([x + offset * Math.cos(a), y + offset * Math.sin(a)], direction, 0.92, 19.88, 24.70));
  }
}
const church = union([
  union([prism(footprint, base, 1.22), nave, choir, parish, eastChapel, link, eastAisle, westAnnex])
    .intersect(prism(footprint, base, 20.0)),
  tower,
]).subtract(union(cuts)).simplify(0.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "H.H. Engelbewaarderskerk Hazerswoude-Dorp", origin, xAxis: [1, 0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.1672100000000252"],
  description: "Eenbeukige neoromaanse kerk met een half-ingebouwde toren, ingesnoerde spits, driezijdig koor en aangrenzende pastorie.",
  realWorld: {"towerPublishedM":45,"towerModelM":44.65},
  sources: [
    "https://stramien.nl/projecten/groot-onderhoud-engelbewaarderskerk-hazerswoude-dorp/",
    "https://www.ad.nl/alphen/lekgeschoten-haan-keert-terug-op-torenspits-hazerswoudse-kerk~a446d185/",
    "https://alphenaandenrijn.bestuurlijkeinformatie.nl/Document/View/dd4894bf-4b52-4cbf-b0ef-3d5c009767a5",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000252",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
