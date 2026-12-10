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

const slug = "sint-martinuskerk-wergea";
const origin = [185853.28125,574004.82];
const groundHeight = 0.107;
const footprint = [
  [0.812,0],
  [13.633,0.898],
  [12.831,13.089],
  [16.333,13.368],
  [16.052,17.335],
  [16.344,17.386],
  [16.357,18.362],
  [19.375,18.475],
  [19.427,17.678],
  [20.407,17.741],
  [20.445,18.589],
  [23.45,18.754],
  [23.665,15.688],
  [22.61,15.612],
  [22.584,14.789],
  [23.755,14.789],
  [23.794,13.837],
  [24.672,13.863],
  [24.659,14.915],
  [31.51,15.346],
  [31.586,14.319],
  [32.235,14.383],
  [32.196,15.448],
  [35.927,15.599],
  [35.711,19.641],
  [38.245,19.769],
  [38.321,18.931],
  [39.302,18.907],
  [39.212,20.161],
  [39.248,20.203],
  [41.277,18.547],
  [43.461,21.057],
  [42.094,22.281],
  [42.229,22.658],
  [41.084,23.241],
  [40.987,26.186],
  [42.091,26.735],
  [41.841,27.24],
  [40.813,26.722],
  [38.536,28.676],
  [38.898,29.771],
  [38.352,29.942],
  [38.014,28.884],
  [35.159,28.7],
  [35.075,29.702],
  [34.516,29.665],
  [34.587,28.652],
  [31.394,28.437],
  [31.157,31.908],
  [32.17,31.939],
  [32.151,32.512],
  [31.115,32.443],
  [31.052,33.467],
  [30.248,33.405],
  [30.32,32.389],
  [23.675,31.939],
  [23.6,32.972],
  [22.808,32.915],
  [22.863,31.884],
  [21.836,31.817],
  [21.883,31.253],
  [22.909,31.337],
  [23.191,27.886],
  [19.875,27.667],
  [19.812,28.691],
  [19.006,28.637],
  [19.078,27.614],
  [15.985,27.408],
  [15.92,28.43],
  [15.12,28.378],
  [15.185,27.356],
  [12.092,27.151],
  [12.026,28.172],
  [11.229,28.119],
  [11.295,27.098],
  [9,26.948],
  [8.937,27.967],
  [8.133,27.917],
  [8.188,26.894],
  [7.172,26.818],
  [7.211,26.251],
  [8.229,26.321],
  [8.344,24.642],
  [5.183,24.43],
  [5.118,25.404],
  [4.568,25.367],
  [4.625,24.394],
  [3.644,24.319],
  [3.701,23.422],
  [4.685,23.49],
  [4.849,21.033],
  [3.868,20.971],
  [3.937,20.069],
  [4.911,20.137],
  [4.974,19.155],
  [5.873,19.214],
  [5.808,20.199],
  [8.615,20.387],
  [8.711,18.701],
  [7.734,18.646],
  [7.75,18.346],
  [6.513,18.274],
  [6.816,13.015],
  [0,12.68],
];

const nave = roofed([[4.63, 20.19], [8.58, 20.47], [8.75, 18.6], [37.4, 20.1],
  [37.26, 28.73], [8.04, 26.87], [4.0, 24.41]], z(10.3),
  [[6.4, 22.58], [36.75, 24.40]], z(17.39));
const transept = roofed([[23.26, 15.52], [32.01, 15.32], [31.02, 32.13], [22.82, 31.7]],
  z(10.81), [[28.1, 15.5], [27.44, 32.05]], z(17.52));
const choir = roofed([[34.36, 20.1], [39.34, 20.13], [41.16, 22.2], [41.08, 26.16],
  [38.53, 28.74], [34.5, 28.42]], z(10.01), [[34.35, 24.22], [37.26, 24.46]], z(17.31));
const sacristy = roofed(rect(15.96, 13.3, 23.55, 18.81), z(4.65),
  [[16.21, 15.39], [22.98, 15.73]], z(6.38));
const link = roofed([[6.59, 11.4], [16.35, 13.39], [16.09, 17.32], [6.45, 18.36]],
  z(4.53), [[7.49, 15.43], [15.92, 15.52]], z(6.35));
const parish = roofed([[0.81, 0], [13.63, 0.89], [12.82, 13.09], [0, 12.68]],
  z(6.76), [[3.54, 6.26], [10.03, 6.73]], z(9.43));
const eastChapel = roofed([[39.01, 20.12], [41.28, 18.54], [43.46, 21.06], [42.13, 22.3], [41.4, 24.1]],
  z(3.44), [[41.18, 21.36]], z(4.48));

const towerAt = [6.46, 22.25];
const shaft = rect(4.55, 20.23, 8.53, 24.4);
const oct = circle(towerAt, 2.04, 8, Math.PI / 8);
const neck = circle(towerAt, 1.22, 8, Math.PI / 8);
const tower = union([
  prism(shaft, base, 13.35), loft(shaft, oct, 13.32, 14.85),
  prism(oct, 14.83, 21.42), loft(oct, neck, 21.40, 25.04),
  spire(towerAt, 1.22, 25.01, 38.69),
]);
const cuts = [
  niche([4.55, 22.30], -90, 1.3, 0.9, 6.02),
  niche([27.97, 15.51], 0, 2.15, 4.6, 11.41),
  niche([27.20, 32.18], 180, 2.15, 4.6, 11.41),
  niche([41.08, 24.32], 90, 1.67, 3.62, 9.84),
  niche([40.11, 27.61], 133, 1.42, 3.62, 9.55),
  niche([40.22, 21.41], 46, 1.42, 3.62, 9.55),
];
for (const x of [10.42, 13.75, 17.72, 21.56]) {
  cuts.push(niche([x, 26.98 + (x - 10.42) * 0.064], 176, 1.52, 3.6, 9.54, 0.58));
  cuts.push(niche([x, 18.82 - (x - 10.42) * 0.26], 0, 1.40, 4.09, 9.44, 0.49));
}
for (const [x, y, d] of [[4.57, 22.25, -90], [8.34, 22.25, 90], [6.46, 20.37, 0], [6.46, 24.13, 180]]) {
  cuts.push(niche([x, y], d, 0.98, 16.64, 20.69, 0.45));
}
for (const x of [3.35, 6.67, 10.09]) {
  cuts.push(niche([x, 0.055 * x], 0, 1.05, 0.82, 3.15, 0.41));
  cuts.push(niche([x, 0.055 * x], 0, 1.05, 3.75, 5.99, 0.41));
}
const church = union([
  union([prism(footprint, base, 1.16), nave, choir, transept, parish, link, sacristy, eastChapel])
    .intersect(prism(footprint, base, 19.1)),
  tower,
]).subtract(union(cuts)).simplify(0.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Sint-Martinuskerk Wergea", origin, xAxis: [1, 0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0055100000253099"],
  description: "Neogotische kruiskerk met achtzijdige torenbekroning, driezijdig koor, verbindingslid en schilddakpastorie.",
  realWorld: {"rijksmonument":514864,"towerDsmNapM":38.88},
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/514864",
    "https://www.tsjerkepaad.nl/overzicht-kerken/wergea-sint-martinus-kerk",
    "https://commons.wikimedia.org/wiki/File:Sint-Martinuskerk_Warga.jpg",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000253099",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
