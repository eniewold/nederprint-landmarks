import { box, circle, hull, prism, rect, ring3, spire, union, writeLandmark } from "./efteling-kit.mjs";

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

const slug = "sint-agathakerk-harreveld";
const origin = [232540.83375,443982.318];
const groundHeight = 19.845;
const footprint = [
  [28.054,-0.499],
  [28.071,-1.326],
  [28.56,-1.414],
  [28.724,-0.513],
  [32.214,-0.424],
  [32.24,-1.398],
  [32.764,-1.398],
  [32.765,-0.827],
  [36.378,-0.831],
  [36.338,1.673],
  [36.628,1.689],
  [36.369,2.756],
  [39.234,4.498],
  [40.107,4.011],
  [40.439,4.429],
  [39.569,5.028],
  [39.569,8.47],
  [40.476,9.122],
  [40.304,9.494],
  [39.436,9.187],
  [36.694,10.683],
  [37.013,11.615],
  [36.514,11.794],
  [36.575,14.328],
  [32.739,14.338],
  [32.715,14.774],
  [32.256,14.76],
  [32.272,13.877],
  [28.504,13.907],
  [28.51,14.778],
  [28.201,14.94],
  [28.225,18.484],
  [21.978,18.501],
  [21.909,13.58],
  [15.68,13.665],
  [15.696,14.671],
  [15.03,14.681],
  [15.017,13.663],
  [11.514,13.711],
  [11.527,14.619],
  [10.868,14.628],
  [10.854,13.61],
  [7.297,13.634],
  [7.294,14.658],
  [6.625,14.663],
  [6.615,13.477],
  [5.508,13.465],
  [5.537,10.755],
  [4.522,10.08],
  [4.533,8.881],
  [3.231,8.869],
  [3.224,9.429],
  [2.722,9.424],
  [2.728,8.771],
  [2.553,8.769],
  [2.556,8.548],
  [1.803,8.54],
  [1.809,7.957],
  [2.456,7.963],
  [2.593,5.016],
  [1.85,4.981],
  [1.88,4.288],
  [2.496,4.331],
  [2.581,3.525],
  [6.514,3.38],
  [6.535,0.407],
  [5.574,0.404],
  [5.518,-0.075],
  [6.333,-0.136],
  [6.717,-0.534],
  [6.782,-1.432],
  [7.348,-1.43],
  [7.422,-0.538],
  [10.966,-0.527],
  [10.937,-1.42],
  [11.463,-1.419],
  [11.461,-0.525],
  [15.115,-0.515],
  [15.097,-1.409],
  [15.787,-1.406],
  [15.785,-0.58],
  [19.329,-0.605],
  [19.313,-1.397],
  [19.987,-1.394],
  [19.984,-0.503],
  [23.658,-0.492],
  [23.662,-1.496],
  [24.223,-1.488],
  [24.209,-0.555],
];

const nave = roofed(rect(5.42, 2.98, 36.22, 10.48), z(31.1),
  [[5.42,6.65],[36.22,6.79]], z(37.87));
const choir = roofed([[32.1,2.88],[36.40,2.74],[39.58,5.02],[39.60,8.59],[36.75,10.83],[32.1,10.5]],
  z(30.04), [[32.09,6.72],[36.16,6.8]], z(37.80));
const southAisle = roofed(rect(6.34,-1.47,36.51,3.10), z(26.69),
  [[6.37,3.04],[35.55,3.04]], z(31.1));
const northAisle = roofed(rect(5.46,10.43,36.6,14.57), z(26.36),
  [[6.34,10.46],[35.73,10.46]], z(31.1));
const sideChapel = roofed(rect(32.0,11.67,36.57,14.46), z(23.41),
  [[32.45,11.79],[34.68,11.79]], z(28.25));
const vestry = box(21.86,13.3,base,28.27,18.55,z(22.84));

const block = rect(2.42,3.55,7.36,9.24);
const stage = rect(2.58,3.73,7.19,9.09);
const bell = rect(2.73,3.88,7.03,8.94);
const lip = rect(2.58,3.73,7.18,9.09);
const towerAt = [4.90,6.41];
const skirt = circle(towerAt,2.35,8,Math.PI/8);
const neck = circle(towerAt,1.10,8,Math.PI/8);
const tower = union([
  prism(block,base,z(30.02)), loft(block,stage,z(29.98),z(30.82)),
  prism(stage,z(30.81),z(37.27)), loft(stage,bell,z(37.24),z(37.91)),
  prism(bell,z(37.89),z(42.54)), loft(bell,lip,z(42.51),z(43.11)),
  loft(lip,skirt,z(43.11),z(44.51)), loft(skirt,neck,z(44.51),z(48.28)),
  spire(towerAt,1.10,z(48.26),z(55.25)),
]);
const cuts = [
  niche([2.42,6.40],-90,2.1,0.65,5.75,.6), niche([2.59,6.40],-90,1.53,7.52,12.42),
  niche([39.57,6.77],90,1.61,4.52,9.63),
  niche([38.19,4.22],49,1.34,4.34,9.53), niche([38.14,9.82],137,1.34,4.36,9.48),
];
for (const x of [8.98,13.14,17.35,21.55,25.79,30.01]) {
  cuts.push(niche([x,-.55],0,1.6,2.48,6.51));
  if (x !== 25.79) cuts.push(niche([x,x>28.25?14.34:13.67],180,1.57,2.48,6.51,.64));
}
for (const [x,y,a] of [[2.74,6.42,-90],[7.03,6.42,90],[4.9,3.88,0],[4.9,8.94,180]]) {
  for (const offset of [-.82,.82]) {
    const t=a*Math.PI/180;
    cuts.push(niche([x+offset*Math.cos(t),y+offset*Math.sin(t)],a,.99,z(38.1),z(42.2),.48));
  }
}
const mass = union([prism(footprint,base,1.12),nave,choir,southAisle,northAisle,sideChapel,vestry])
  .intersect(prism(footprint,base,z(39)));
const church=union([mass,tower]).subtract(union(cuts)).simplify(.0015);

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten volume zonder tunnels zijn');
}

await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Sint-Agathakerk Harreveld", origin, xAxis: [0.9784,0.2066], groundHeight, groundOffsetMetres: 0,
  replacesBuildings: ["NL.IMBAG.Pand.1586100000003373"],
  description: "Neogotische pseudobasiliek met westtoren, zes traveeën, lage zijbeuken en vijfzijdig koor.",
  realWorld: { estimatedSpireNapM: 55.25 },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/516287",
    "https://commons.wikimedia.org/wiki/Category:Sint_Agathakerk_(Harreveld)",
    "https://www.paulus-ludger.nl/index.php/harreveld-over-ons/96-historie-van-de-st-agathekerk",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1586100000003373",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
  ],
} });
