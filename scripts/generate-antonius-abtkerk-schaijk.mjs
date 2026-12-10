import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const z = (nap) => nap - groundHeight;

function loft(lower, upper, low, high) {
  return hull([...ring3(lower, low), ...ring3(upper, high)]);
}

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function taper(lower, upper, low, highNap) {
  return loft(lower, upper, low, z(highNap));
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
    [x - rx + cut, y - ry], [x + rx - cut, y - ry],
    [x + rx, y - ry + cut], [x + rx, y + ry - cut],
    [x + rx - cut, y + ry], [x - rx + cut, y + ry],
    [x - rx, y + ry - cut], [x - rx, y - ry + cut],
  ];
}

function roundRecess([x, y], direction, radius, centre, depth) {
  const section = [[-radius, centre], [-.72*radius, centre-.63*radius],
    [0, centre-.92*radius], [.72*radius, centre-.63*radius],
    [radius, centre], [0, centre+1.12*radius]];
  return prism(section, -depth, .73).rotate([90, 0, direction]).translate([x, y, 0]);
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 10.955;
const topNap = 57.02;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [7.633,0.095], [7.924,-0.375], [8.404,-0.236], [8.231,0.336],
  [8.9,1.054], [9.496,0.833], [9.67,1.333], [9.171,1.516],
  [9.17,2.709], [29.529,2.771], [29.563,1.337], [28.713,1.062],
  [28.922,0.426], [29.744,0.734], [30.986,-0.643], [30.642,-1.442],
  [31.237,-1.702], [31.59,-0.903], [33.445,-0.895], [33.803,-1.69],
  [34.401,-1.419], [34.044,-0.614], [35.307,0.735], [36.089,0.452],
  [36.342,1.078], [35.519,1.372], [35.503,2.947], [40.225,2.964],
  [40.228,1.961], [42.846,1.978], [42.849,0.967], [43.501,0.973],
  [43.493,1.624], [47.184,1.651], [47.17,0.991], [47.731,0.984],
  [47.724,1.654], [47.825,1.669], [47.833,1.778], [48.494,1.764],
  [48.5,2.306], [47.857,2.297], [47.839,6.839], [48.259,7.131],
  [51.542,7.064], [54.162,9.697], [54.147,13.415], [51.566,16.052],
  [48.037,16.024], [47.783,16.292], [47.88,22.108], [48.457,22.211],
  [48.41,22.555], [47.659,22.564], [47.63,23.631], [46.964,23.628],
  [46.967,22.833], [43.452,22.82], [43.449,23.549], [42.61,23.545],
  [42.612,22.862], [41.998,22.86], [42.002,22.268], [42.583,22.272],
  [42.59,20.24], [40.835,20.233], [40.831,21.222], [39.988,21.217],
  [39.991,20.207], [38.267,20.2], [38.263,21.168], [37.514,21.166],
  [37.518,20.22], [35.52,20.213], [35.514,21.578], [36.435,22.149],
  [36.072,22.808], [35.347,22.627], [34.055,23.908], [34.39,24.726],
  [33.822,24.992], [33.361,24.182], [31.679,24.141], [31.048,25.021],
  [30.675,24.74], [31.035,24.029], [29.688,22.49], [28.824,22.903],
  [28.613,22.409], [29.525,21.942], [29.53,20.49], [28.74,20.487],
  [28.737,21.585], [25.818,21.574], [25.822,20.46], [24.922,20.456],
  [24.917,21.604], [24.285,21.602], [24.289,20.402], [19.751,20.384],
  [19.746,21.613], [18.99,21.609], [18.995,20.394], [18.383,20.392],
  [18.379,21.58], [15.095,21.568], [15.101,20.419], [14.482,20.417],
  [14.478,21.658], [13.667,21.655], [13.671,20.415], [9.112,20.398],
  [9.108,21.525], [9.719,21.894], [9.35,22.477], [8.743,22.136],
  [8.238,22.576], [8.394,23.431], [7.788,23.535], [7.67,22.852],
  [6.639,22.882], [6.39,23.499], [5.885,23.292], [6.153,22.653],
  [5.368,21.984], [4.79,22.202], [4.606,21.683], [5.233,21.462],
  [5.192,17.064], [3.87,17.091], [3.87,15.428], [2.888,15.433],
  [2.887,15.874], [1.675,15.875], [1.676,15.423], [1.445,15.438],
  [1.459,15.198], [1.009,15.208], [1.009,7.79], [1.45,7.791],
  [1.444,7.571], [1.666,7.566], [1.665,7.125], [2.859,7.127],
  [2.858,7.568], [3.849,7.563], [3.85,5.908], [5.153,5.903],
  [5.138,1.603], [4.55,1.362], [4.759,0.867], [5.345,1.109],
  [6.122,0.427], [5.86,-0.198], [6.376,-0.423], [6.639,0.211],
];

const nave = roof(rect(7.78,6.54,41.23,16.84),24.05,rect(8.05,11.49,40.64,11.66),31.20);
const aisles = [
  roof(rect(7.57,2.60,30.00,7.41),18.11,rect(7.72,6.64,29.97,6.81),20.42),
  roof(rect(8.04,15.71,30.01,21.72),17.59,rect(8.17,16.05,29.90,16.23),20.47),
  roof(rect(35.30,2.73,43.04,7.47),18.10,rect(35.40,6.67,42.88,6.82),20.43),
  roof(rect(35.29,15.70,43.12,21.43),17.77,rect(35.43,16.02,42.92,16.21),20.61),
];
const gabledChapels = [
  roof(octagon(7.08,2.89,2.51,3.39,1.38),16.27,rect(7.02,1.33,7.19,5.97),23.77),
  roof(octagon(7.17,20.28,2.61,3.33,1.43),16.25,rect(7.08,17.48,7.25,22.24),26.73),
  roof(octagon(32.52,3.04,3.92,4.79,2.05),19.61,rect(32.40,.24,32.57,6.87),26.77),
  roof(octagon(32.56,20.23,3.96,4.85,2.06),18.87,rect(32.51,16.55,32.68,23.34),26.20),
];
const choirParts = [
  roof(rect(39.02,5.88,47.98,16.39),21.37,rect(39.23,11.49,47.88,11.66),27.83),
  roof([[45.78,7.03],[51.66,6.98],[54.22,9.67],[54.22,13.45],[51.68,16.11],[45.87,16.13]],
    20.60,rect(46.02,11.50,50.31,11.67),27.70),
];
const vestry = [
  roof(rect(42.03,.91,48.55,7.23),15.80,rect(45.18,1.61,45.36,7.10),19.59),
  roof(rect(42.01,15.66,48.54,23.68),15.93,rect(45.20,15.84,45.38,23.04),19.54),
  prism(rect(37.43,19.84,41.71,21.29),base,z(16.52)),
  prism(rect(38.03,1.91,42.88,3.23),base,z(16.45)),
];
const baseTower = rect(.95,7.04,9.33,15.90);
const shaft = rect(1.43,7.56,8.52,15.47);
const belfry = rect(1.67,7.80,8.26,15.22);
const spire = octagon(4.98,11.78,2.64,2.97,.87);
const tower = [
  prism(baseTower,base,z(35.51)),
  taper(baseTower,shaft,z(35.39),38.08),
  prism(shaft,z(37.97),z(42.90)),
  taper(shaft,belfry,z(42.82),43.34),
  prism(belfry,z(43.27),z(44.44)),
  taper(spire,rect(4.55,11.47,5.46,12.37),z(44.35),topNap),
];
const cornerTops = [[2.19,8.40],[2.19,14.58],[7.71,8.38],[7.68,14.59]].map(([x,y]) =>
  taper(rect(x-.46,y-.46,x+.46,y+.46),rect(x-.36,y-.36,x+.36,y+.36),z(43.48),45.22));
const stairPlan = octagon(6.26,15.10,1.00,1.32,.37);
const stairTower = roof(stairPlan,28.28,rect(5.83,14.67,6.74,15.58),33.19);
const cuts = [
  niche([1.02,11.55],-90,1.87,z(11.50),z(17.60),.60),
  niche([1.04,11.56],-90,1.49,z(22.84),z(27.71),.61),
  ...[9.58,13.48].map(y => niche([1.10,y],-90,1.35,z(31.67),z(37.88),.64)),
  ...[9.41,11.50,13.59].map(y => niche([1.02,y],-90,.94,z(27.30),z(30.87),.56)),
  roundRecess([1.46,11.54],-90,.83,z(41.14),.52),
  ...[3.49,5.99].flatMap(x => [
    niche([x,7.55],0,1.02,z(31.67),z(37.88),.61),
    niche([x,15.45],180,1.02,z(31.67),z(37.88),.61),
  ]),
  roundRecess([5.0,7.59],0,.83,z(41.14),.52),
  roundRecess([4.99,15.45],180,.83,z(41.14),.52),
  ...[[11.23,20.41],[16.42,21.57],[21.18,20.39],[26.46,21.58]].flatMap(([x,north]) => [
    niche([x,2.72],0,1.24,z(13.62),z(17.70),.55),
    niche([x,north],180,1.24,z(13.62),z(17.70),.55),
    niche([x,6.55],0,1.23,z(21.11),z(24.0),.48),
    niche([x,16.84],180,1.23,z(21.11),z(24.0),.48),
  ]),
  niche([54.15,11.52],90,1.26,z(16.84),z(21.52),.54),
  niche([32.50,-.88],0,1.35,z(15.29),z(22.40),.61),
  niche([32.50,24.15],180,1.35,z(15.29),z(22.40),.61),
];
const church = onFootprint([nave,...aisles,...gabledChapels,...choirParts,...vestry,...tower,...cornerTops,stairTower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "antonius-abtkerk-schaijk",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Antonius Abtkerk",
    "origin": [
      171888.55775,
      417580.0625
    ],
    "xAxis": [
      0.9978066,
      0.0661969
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1685100000132075"
    ],
    "description": "Antonius Abtkerk in Schaijk met westtoren, een driebeukig schip, vier uitbouwkapellen, veelhoekig koor en lage aanbouwen naast de koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 10.955,
      "ahnTopNapM": 56.12,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 46.065
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1685100000132075",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/526211",
      "https://heiligejohannesdedoper.nl/locaties/locatie-schaijk/",
      "https://www.bhic.nl/ontdekken/verhalen/toren-in-een-toren",
      "https://www.ensie.nl/monumenten-in-noord-brabant/de-rk-kerk-st-antonius-abt-in-schaijk"
    ]
  },
});
