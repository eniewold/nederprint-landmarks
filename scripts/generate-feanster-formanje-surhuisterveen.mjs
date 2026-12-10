import { circle, union, prism, spire, hull, rect, ring3, writeLandmark } from "./efteling-kit.mjs";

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

const slug = "feanster-formanje-surhuisterveen";
const origin = [206642.19925,577277.9735];
const groundHeight = 1.253;
const footprint = [
  [17.273,19.944],
  [12.849,14.26],
  [7.982,18.234],
  [0,8.283],
  [10.378,0],
  [18.857,10.79],
  [25.338,5.613],
  [30.856,12.635],
  [24.203,17.931],
  [30.89,25.294],
  [30.784,25.368],
  [30.62,28.057],
  [30.716,28.104],
  [30.55,28.47],
  [30.455,28.421],
  [28.412,30.278],
  [28.456,30.375],
  [28.06,30.598],
  [27.997,30.498],
  [25.401,30.503],
  [25.331,30.604],
  [16.419,20.846],
];

const nave = roofed([[16.42, 20.85], [24.19, 17.85], [30.88, 25.28],
  [30.64, 28.16], [28.35, 30.52], [25.32, 30.60]], z(6.88),
  [[19.51, 18.66], [28.01, 27.77]], z(11.37));
const westLink = roofed([[12.81, 14.24], [16.14, 11.58], [21.82, 18.78], [16.39, 21.02]],
  z(5.45), [[15.96, 14.11], [19.39, 18.47]], z(8.06));
const rearWing = roofed([[18.56, 10.63], [25.34, 5.61], [30.87, 12.64], [24.15, 18.07]],
  z(5.10), [[18.7, 15.55], [27.64, 8.36]], z(7.40));
const parish = roofed([[0, 8.28], [10.38, 0], [18.86, 10.79], [8, 18.24]],
  z(6.52), [[4.56, 8.66], [9.85, 4.59], [13.92, 9.63], [8.14, 13.79]], z(9.30));

const lanternAt = [20.10, 19.27];
const lanternBase = circle(lanternAt, 1.01, 8, Math.PI / 8);
const lantern = union([prism(lanternBase, base, 11.34),
  spire(lanternAt, 1.01, 11.29, 12.63)]);
const cuts = [
  niche([29.68, 29.13], 137, 1.38, 2.35, 5.94, 0.53),
  niche([22.13, 26.99], -43, 1.42, 2.30, 5.98),
  niche([19.58, 24.13], -43, 1.42, 2.30, 5.98),
  niche([28.39, 22.69], 137, 1.42, 2.30, 5.98),
  niche([26.37, 20.36], 137, 1.42, 2.30, 5.98),
];
for (const [x, y, heading] of [[3.15, 5.79, -40], [6.9, 2.71, -40], [9.0, 1.11, -40],
  [2.83, 11.79, -130], [4.96, 14.48, -130], [13.31, 14.96, 144]]) {
  cuts.push(niche([x, y], heading, 1.02, 0.9, 2.69, 0.34));
  cuts.push(niche([x, y], heading, 1.02, 3.32, 5.02, 0.34));
}
const exterior = union([
  union([prism(footprint, base, 1.05), nave, parish, westLink, rearWing])
    .intersect(prism(footprint, base, 13.1)),
  lantern,
]);
const church = exterior.subtract(union(cuts)).simplify(0.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Feanster Formanje Surhuisterveen", origin, xAxis: [1, 0], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.0059100000824341"],
  description: "Doopsgezinde zaalkerk met driezijdige sluiting en dakruiter, verbonden met de pastorie en zuidelijke achterbouw.",
  realWorld: {"rijksmonument":7049,"pastorieRijksmonument":502209},
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/7049",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/502209",
    "https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Surhuisterveen",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000824341",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
