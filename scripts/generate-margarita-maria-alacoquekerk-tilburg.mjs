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

const groundHeight = 15.623;
const topNap = 49.93;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-9.722,23.151], [-7.565,23.149], [-7.603,29.082], [0.386,29.133],
  [0.388,28.347], [18.528,28.359], [18.528,27.78], [19.028,27.78],
  [19.029,27.28], [19.528,27.281], [19.528,27.781], [28.677,27.784],
  [28.677,27.079], [28.853,27.079], [28.855,15.981], [38.055,15.981],
  [38.053,33.046], [38.553,33.046], [38.554,33.341], [43.564,33.314],
  [43.748,32.796], [44.305,32.996], [44.1,33.486], [47.87,36.09],
  [49.842,38.448], [48.895,38.765], [48.826,45.852], [49.345,46.037],
  [49.143,46.592], [48.656,46.387], [43.595,51.387], [43.77,51.927],
  [43.256,52.114], [42.998,51.647], [37.566,51.643], [37.571,53.153],
  [37.156,53.11], [37.168,55.87], [34.291,55.875], [34.293,56.57],
  [34.736,56.572], [34.734,57.222], [34.085,57.22], [34.088,57.883],
  [33.386,57.903], [33.376,57.356], [19.571,57.352], [19.585,57.889],
  [18.972,57.903], [18.952,57.407], [18.359,57.319], [18.363,56.693],
  [18.5,56.694], [18.503,56.532], [0.231,56.596], [0.213,54.921],
  [-5.465,54.983], [-5.464,55.32], [-9.858,55.297], [-9.852,55.072],
  [-10.07,55.077], [-10.038,48.388], [-8.505,48.382], [-8.498,36.302],
  [-10,36.29], [-9.994,30.901], [-9.756,30.904],
];

const main = roof(rect(-5.96,30.26,38.14,54.44),26.06,rect(-5.92,42.24,38.05,42.42),40.23);
const transepts = [
  roof(octagon(26.57,35.02,8.52,8.10,1.47),27.10,rect(26.29,28.49,26.47,42.60),37.98),
  roof(octagon(26.20,49.05,8.15,8.96,1.53),27.17,rect(26.29,42.46,26.47,56.38),37.99),
];
const west = [
  roof(rect(-10.14,30.73,-5.42,36.47),24.38,rect(-8.21,33.52,-7.1,33.69),26.31),
  roof(rect(-10.18,48.25,-5.35,55.37),24.49,rect(-8.69,51.61,-6.76,51.77),26.54),
  roof(rect(-8.99,36.14,-5.43,48.51),22.25,rect(-8.45,42.28,-5.49,42.46),25.40),
  roof(rect(-6.02,30.29,-4.6,54.46),26.20,rect(-6.0,42.28,-4.65,42.45),40.45),
  taper(octagon(-5.33,42.39,.55,.57,.18),rect(-5.76,41.94,-4.85,42.85),z(37.32),42.65),
  roof(rect(-8.57,39.17,-5.51,45.55),22.40,rect(-8.49,42.29,-5.56,42.46),26.13),
];
const choir = [
  roof([[37.34,34.87],[43.65,35.64],[46.06,38.00],[46.11,46.64],[42.93,49.24],[37.30,49.52]],
    27.72,rect(37.50,42.26,41.88,42.44),35.56),
  roof([[37.94,33.15],[43.72,33.2],[48.03,36.10],[49.89,38.34],[49.02,45.74],[43.72,51.70],[37.47,51.76]],
    21.04,rect(40.36,38.50,43.75,45.76),23.13),
  roof(rect(33.35,51.55,37.64,56.70),18.11,rect(34.39,53.39,36.77,53.56),19.49),
];
const recent = [
  prism(rect(-10.03,23.07,-7.41,29.45),base,z(19.59)),
  prism(rect(-7.65,27.99,19.10,31.76),base,z(19.60)),
  prism(rect(.18,52.77,18.75,57.22),base,z(19.53)),
  prism(rect(28.79,15.92,38.11,31.53),base,z(19.84)),
];
const lanternFoot = rect(33.53,39.57,39.02,44.92);
const lantern = octagon(36.18,42.30,2.16,2.18,.69);
const spire = octagon(36.23,42.26,1.82,1.84,.58);
const eastTower = [
  prism(lanternFoot,z(32.36),z(41.16)),
  taper(lanternFoot,lantern,z(41.08),42.38),
  prism(lantern,z(42.30),z(43.93)),
  taper(lantern,spire,z(43.85),44.78),
  taper(spire,rect(35.92,41.78,36.83,42.69),z(44.70),topNap),
];
const cuts = [
  ...[38.71,42.24,45.77].map(y => niche([-8.68,y],-90,1.29,z(16.31),z(21.09),.65)),
  niche([-5.91,42.4],-90,6.58,z(27.15),z(35.34),.75),
  roundRecess([-5.91,42.40],-90,.75,z(37.15),.53),
  ...[.84,5.18,9.78,14.26].flatMap(x => [
    niche([x,30.29],0,1.62,z(20.77),z(25.77),.63),
    niche([x,54.39],180,1.62,z(20.77),z(25.77),.63),
  ]),
  ...[[22.48,27.72],[26.38,27.72],[30.31,26.92]].flatMap(([x,south]) => [
    niche([x,south],0,1.50,z(19.57),z(26.81),.61),
    niche([x,57.35],180,1.50,z(19.57),z(26.81),.61),
  ]),
  niche([36.18,44.47],180,1.02,z(42.53),z(43.80),.44),
  niche([36.18,40.13],0,1.02,z(42.53),z(43.80),.44),
  ...[30.47,32.53,34.64,36.55].map(x => niche([x,15.98],0,1.17,z(16.32),z(19.15),.44)),
  ...[2.53,5.83,9.1,12.56,15.9].map(x => niche([x,56.55],180,1.72,z(16.19),z(19.01),.44)),
];
const church = onFootprint([main,...transepts,...west,...choir,...recent,...eastTower],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "margarita-maria-alacoquekerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Margarita Maria Alacoquekerk",
    "origin": [
      132477.8555,
      395998.40025
    ],
    "xAxis": [
      0.9220019,
      -0.3871853
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000380757"
    ],
    "description": "Margarita Maria Alacoquekerk aan de Ringbaan-West in Tilburg met steile schipkap, transepten, meerzijdig koor, dakruiter en de lage volumes van Villa Maria.",
    "realWorld": {
      "ahnGroundNapM": 15.623,
      "ahnTopNapM": 49.08,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 34.307
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000380757",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521196",
      "https://dagvandearchitectuur-tilburg.nl/margarita-maria-alacoque-kerk/",
      "https://www.openmonumentendag.nl/monument/h-margarita-maria-alacoque-kerk/",
      "https://www.monumententilburg.nl/monumenten/kerk-margarita-maria-alacoque-ringbaan-west-300/"
    ]
  },
});
