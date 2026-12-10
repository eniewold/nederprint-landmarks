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


function octagon(x, y, rx, ry, cut) {
  return [
    [x-rx+cut, y-ry], [x+rx-cut, y-ry], [x+rx, y-ry+cut], [x+rx, y+ry-cut],
    [x+rx-cut, y+ry], [x-rx+cut, y+ry], [x-rx, y+ry-cut], [x-rx, y-ry+cut],
  ];
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(spireTop) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}


function buttress(x, outer, inner, width, height) {
  const edge = inner + (outer - inner) * 0.24;
  const foot = rect(x - width / 2, Math.min(outer, inner), x + width / 2, Math.max(outer, inner));
  const top = rect(x - width / 2, Math.min(edge, inner), x + width / 2, Math.max(edge, inner));
  return union([prism(foot, base, height - 1.25), loft(foot, top, height - 1.28, height)]);
}

const groundHeight = 5.474;
const spireTop = 47.2;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [33.072,17.301], [30.611,17.326], [30.613,8.943], [26.49,8.943],
  [26.492,5.917], [8.264,5.913], [8.265,1.933], [2.415,1.855],
  [2.415,1.053], [3.196,1.064], [3.242,-2.332], [2.412,-2.341],
  [2.413,-3.142], [5.673,-3.099], [5.672,-4.598], [6.429,-5.259],
  [7.401,-5.259], [8.188,-4.419], [8.344,-4.421], [8.346,-6.827],
  [7.186,-6.818], [7.247,-7.593], [8.339,-7.601], [8.331,-8.58],
  [9.101,-8.586], [9.109,-7.705], [12.007,-7.708], [11.997,-8.588],
  [12.766,-8.597], [12.771,-7.722], [15.518,-7.746], [15.508,-8.627],
  [16.278,-8.635], [16.287,-7.753], [19.042,-7.783], [19.033,-8.664],
  [19.804,-8.671], [19.813,-7.793], [22.543,-7.822], [22.533,-8.702],
  [23.303,-8.709], [23.313,-7.829], [26.327,-7.833], [26.318,-10.074],
  [25.429,-10.071], [25.427,-10.841], [26.316,-10.844], [26.313,-11.734],
  [27.07,-11.729], [27.081,-10.866], [32.282,-10.871], [32.282,-11.761],
  [33.03,-11.758], [33.046,-10.89], [33.911,-10.895], [33.919,-10.791],
  [35.107,-10.786], [35.47,-11.144], [35.852,-10.768], [35.494,-10.4],
  [35.455,-7.87], [35.955,-7.862], [36.224,-8.432], [36.825,-8.188],
  [36.654,-7.764], [37.382,-6.886], [37.933,-7.096], [38.176,-6.502],
  [37.638,-6.275], [37.638,-5.184], [38.168,-4.967], [37.916,-4.337],
  [39.183,-4.357], [39.527,-5.198], [40.231,-4.913], [39.898,-4.07],
  [41.314,-2.69], [42.143,-3.039], [42.444,-2.349], [41.613,-1.989],
  [41.63,-0.024], [42.467,0.321], [42.196,1.023], [41.342,0.693],
  [39.958,2.095], [40.296,2.937], [39.591,3.231], [39.244,2.391],
  [37.948,2.4], [38.204,3.009], [37.668,3.238], [37.677,4.32],
  [38.214,4.548], [37.975,5.147], [37.424,4.928], [36.663,5.693],
  [36.88,6.242], [36.742,6.308], [36.744,8.045], [37.528,8.034],
  [37.708,7.593], [38.194,7.791], [38.033,8.239], [38.607,8.801],
  [39.04,8.616], [39.254,9.113], [38.809,9.301], [38.808,10.109],
  [39.251,10.287], [39.073,10.777], [38.6,10.61], [38.034,11.185],
  [38.221,11.629], [37.722,11.838], [37.539,11.405], [36.754,11.419],
  [36.786,13.262], [37.235,13.708], [36.851,14.092], [36.405,13.646],
  [33.057,13.662],
];

const nave = roofed(rect(5.5, -4.1, 31.7, 2.45), z(16.7), rect(5.5, -0.86, 31.7, -0.8), z(22.15));
const northAisle = roofed(rect(7.7, 1.8, 29, 6.05), z(10.3), rect(7.7, 1.86, 29, 1.94), z(16.5));
const southAisle = roofed(rect(7.5, -8.8, 27, -3.1), z(11.25), rect(8.15, -3.38, 27, -3.24), z(16.45));
const transept = roofed(rect(25.35, -11.85, 34.55, 6.1), z(14.55), rect(29.85, -11.15, 29.94, 5.85), z(22.2));
const choirPlan = [[32.8, -4.4], [39.7, -4.4], [42.52, -1.96], [42.52, .07], [39.7, 2.46], [32.8, 2.46]];
const choir = roofed(choirPlan, z(14.8), rect(33.05, -.93, 39.47, -.85), z(22.07));
const southChapel = roofed(rect(32, -10.95, 38.3, -3.8), z(11.1), rect(33.8, -5.2, 36, -5.05), z(16.15));
const northChapel = roofed(rect(33.55, 1.6, 39.35, 7.65), z(10.1), rect(33.8, 4.65, 36.1, 4.78), z(16.05));
const sacristy = roofed(rect(30.3, 5.2, 39.4, 17.45), z(8.95), rect(33.15, 9.2, 35, 11.6), z(13.55));

const tower = rect(2.42, -3.17, 8.28, 1.97);
const bellStage = rect(2.59, -3, 8.11, 1.8);
const spireFoot = octagon(5.35, -.6, 2.65, 2.26, .79);
const spireShoulder = octagon(5.35, -.6, 1.7, 1.64, .5);
const towerMass = union([
  prism(tower, base, z(19.2)),
  loft(tower, bellStage, z(19.1), z(20.1)),
  prism(bellStage, z(20.02), z(27.65)),
  loft(bellStage, spireFoot, z(27.56), z(28.1)),
  loft(spireFoot, spireShoulder, z(28.02), z(32.4)),
  loft(spireShoulder, rect(4.90, -1.05, 5.80, -.15), z(32.3), z(spireTop)),
  roofed(rect(5.35, -5.35, 8.55, -2.35), z(15.85), rect(6.54, -3.84, 7.84, -3.18), z(19)),
]);

const buttresses = [
  ...[8.7, 12.38, 15.9, 19.42, 22.92].map(x => buttress(x, -8.78, -7.24, 1.08, 4.1)),
  ...[26.69, 32.7].map(x => buttress(x, -11.85, -10.35, 1.1, 5.2)),
  buttress(39.66, 3.33, 1.15, 1.30, 7.0),
];

const cuts = [
  niche([2.42, -.62], -90, 1.65, z(6.05), z(9.25), .72),
  niche([2.59, -.62], -90, 1.22, z(22.3), z(26.65)),
  niche([5.4, -3], 0, 1.2, z(22.3), z(26.65)),
  niche([5.4, 1.8], 180, 1.2, z(22.3), z(26.65)),
  niche([8.11, -.62], 90, 1.2, z(22.3), z(26.65)),
  ...[10.55, 14.15, 17.9, 21.2, 24.7].map(x => niche([x, -7.76], 0, 1.12, z(6.7), z(10.3), .66)),
  ...[11, 15, 19, 23].map(x => niche([x, 5.91], 180, 1.12, z(6.7), z(9.9))),
  niche([29.66, -10.87], 0, 1.9, z(7.8), z(14.2)),
  niche([29.87, 5.92], 180, 1.9, z(7.8), z(13.8)),
  niche([41.61, -.95], 90, 1.27, z(8), z(14)),
];
const church = onFootprint([nave, northAisle, southAisle, transept, choir, southChapel, northChapel, sacristy, towerMass, ...buttresses], cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "rk-hh-petrus-en-pauluskerk-varik",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "R.K. H.H. Petrus en Pauluskerk",
    "origin": [
      153733.892875,
      425908.073
    ],
    "xAxis": [
      0.6090822,
      0.7931071
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0304100000009170"
    ],
    "description": "Tepekerk met driebeukig schip, dwarsbeuk, driezijdig koor, zijkapellen en een westtoren met ingesnoerde naaldspits.",
    "realWorld": {
      "ahnGroundNapM": 5.474,
      "ahnTopNapM": 46.7,
      "estimatedSpireNapM": spireTop,
      "modelHeightM": 41.726
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000009170",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.pdok.nl/introductie/-/article/luchtfoto-pdok",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/522047",
      "https://archimon.nl/gelderland/varikpetrus.html"
    ]
  },
});
