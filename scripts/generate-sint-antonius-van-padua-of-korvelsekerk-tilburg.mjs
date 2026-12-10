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

function radialBands(x, y, levels, sides) {
  function circle(radius) {
    return Array.from({ length: sides }, (_, i) => {
      const angle = 2 * Math.PI * i / sides;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
  }

  return levels.slice(1).map(([high, topRadius], i) => {
    const [low, baseRadius] = levels[i];
    return taper(circle(baseRadius), circle(topRadius), z(low), high);
  });
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 14.9;
const topNap = 59.63;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [56.287,-8.1], [54.166,-7.882], [47.775,-7.164], [47.885,-5.965],
  [44.211,-5.549], [44.073,-6.751], [40.744,-6.375], [40.88,-5.172],
  [37.454,-4.785], [38.046,0.461], [34.312,0.884], [34.363,1.175],
  [18.437,2.95], [18.39,2.205], [11.455,2.95], [10.22,-8.491],
  [9.128,-8.379], [8.102,-17.874], [9.195,-17.986], [7.953,-29.52],
  [8.717,-29.601], [8.392,-32.588], [14.756,-33.275], [15.003,-31.034],
  [30.665,-32.746], [31.002,-29.681], [34.714,-30.133], [34.974,-27.648],
  [38.413,-28.006], [38.53,-26.887], [41.932,-27.271], [41.806,-28.39],
  [45.423,-28.798], [45.558,-27.593], [48.742,-27.964], [48.632,-28.895],
  [64.399,-27.902], [64.517,-26.959], [54.339,-25.794], [54.718,-22.134],
  [55.832,-22.292], [56.694,-14.573], [55.566,-14.482], [56.073,-10.23],
];

const nave = roof([[24.41,-24.86],[56.63,-28.06],[56.83,-7.95],[26.0,-4.58]],23.27,
  [[24.62,-14.91],[56.59,-18.48],[56.61,-18.30],[24.64,-14.73]],35.55);
const aisles = [
  roof([[30.83,-29.53],[48.52,-29.05],[54.62,-26.12],[54.78,-22.09],[31.03,-19.58]],19.48,
    [[31.19,-24.13],[54.57,-26.27],[54.58,-26.08],[31.20,-23.96]],23.91),
  roof([[33.76,-8.60],[55.61,-10.51],[56.39,-8.04],[37.72,-4.57],[35.54,-1.35]],19.57,
    [[34.72,-8.65],[54.91,-10.46],[54.93,-10.28],[34.73,-8.47]],22.29),
  prism([[48.55,-28.95],[64.46,-28.0],[64.57,-26.92],[54.16,-25.72],[48.75,-26.33]],base,z(20.78)),
  prism(rect(57.59,-28.30,62.88,-27.65),base,z(25.71)),
];
const crossing = roof([[20.73,-19.79],[31.02,-20.71],[30.91,-13.68],[20.58,-12.59]],25.02,
  [[20.78,-14.53],[30.87,-15.60],[30.89,-15.43],[20.80,-14.36]],35.48);
const arms = [
  roof([[11.37,2.96],[33.97,.91],[35.96,1.19],[34.22,-14.95],[13.02,-15.08]],
    25.21,[[26.42,2.68],[26.59,2.67],[24.53,-14.72],[24.36,-14.70]],35.60),
  roof([[8.58,-17.84],[30.97,-20.3],[30.79,-32.83],[14.58,-33.16]],
    24.62,[[24.48,-17.1],[24.66,-17.11],[22.53,-32.70],[22.35,-32.68]],35.60),
];
const choir = [
  roof([[8.03,-17.9],[8.98,-8.40],[14.42,-8.45],[22.74,-9.41],[22.72,-19.71],[13.75,-20.72]],
    24.88,[[9.55,-14.02],[22.52,-15.19],[22.54,-15.01],[9.57,-13.85]],31.68),
  roof([[7.89,-29.49],[8.45,-33.32],[15.1,-33.33],[17.70,-26.12],[14.83,-20.66],[8.1,-20.13]],
    19.76,rect(12.81,-26.30,13.00,-21.5),22.90),
  roof([[10.12,-8.53],[14.80,-9.05],[18.66,-2.8],[18.49,3.02],[11.38,3.05]],
    20.25,rect(14.72,-6.11,14.90,-1.68),22.76),
  roof(rect(31.54,-30.20,35.27,-23.58),20.03,rect(34.15,-29.45,34.33,-23.72),22.58),
  roof(rect(33.77,-7.19,38.69,.55),19.69,rect(36.60,-7.02,36.78,-.13),22.29),
];
const baseTower = [[48.85,-21.15],[55.73,-22.39],[56.79,-14.53],[49.61,-13.64]];
const shaft = [[49.54,-21.24],[55.54,-21.75],[56.20,-15.11],[50.18,-14.54]];
const upper = octagon(52.62,-18.21,2.92,2.90,.92);
const tower = [
  prism(baseTower,base,z(40.78)),
  taper(baseTower,shaft,z(40.69),41.82),
  prism(shaft,z(41.75),z(47.29)),
  taper(shaft,upper,z(47.19),48.01),
  prism(upper,z(48.01),z(51.24)),
  ...radialBands(52.52,-18.21,[[51.16,2.60],[53.36,2.39],
    [55.47,1.85],[57.36,1.07],[topNap,.47]],16),
];
const ruiterBase = octagon(24.65,-14.70,1.12,1.13,.37);
const ruiter = [
  prism(ruiterBase,z(26.9),z(37.86)),
  ...radialBands(24.65,-14.70,[[37.76,1.08],[39.24,1.03],[40.73,.79],[43.26,.46]],12),
];
const cuts = [
  ...[[55.53,-18.21,90],[49.71,-18.21,-90],[52.62,-21.11,0],[52.62,-15.31,180]].map(([x,y,d]) =>
    niche([x,y],d,1.0,z(48.33),z(50.77),.48)),
  niche([56.29,-18.48],84,2.05,z(15.56),z(21.54),.65),
  niche([56.37,-18.35],84,1.16,z(27.33),z(31.07),.58),
  ...[-19.77,-18.20,-16.73].map(v => niche([55.93+.094*(v+18.2),v],84,.86,z(43.19),z(46.80),.60)),
  ...[-26.12,-10.12].map(v => niche([55.93+.094*(v+18.2),v],84,1.18,z(16.0),z(20.47),.57)),
  ...[[33.49,37.18],[37.18,40.18],[41.28,44.84],[45.21,48.95]].flatMap(([x,north]) => [
    niche([x,-25.82-.10*(x-33.49)],-6,1.37,z(20.20),z(23.11),.55),
    niche([north,-5.24-.107*(north-33.49)],174,1.35,z(20.22),z(23.1),.55),
  ]),
  niche([26.42,2.08],174,2.76,z(20.74),z(31.0),.68),
  niche([22.52,-31.92],-6,2.75,z(20.56),z(30.99),.65),
  niche([8.42,-13.61],-96,1.23,z(21.02),z(24.84),.55),
];
const church = onFootprint([nave,...aisles,crossing,...arms,...choir,...tower,...ruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-antonius-van-padua-of-korvelsekerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Antonius van Padua of Korvelsekerk",
    "origin": [
      132791.533,
      395491.03125
    ],
    "xAxis": [
      0.2493711,
      0.968408
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000119104"
    ],
    "description": "Sint-Antonius van Padua of Korvelsekerk in Tilburg met ingebouwde toren met meloenspits, brede kruisarmen, recht gesloten koor en dakruiter.",
    "realWorld": {
      "ahnGroundNapM": 14.9,
      "ahnTopNapM": 58.69,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 44.73
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000119104",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521072",
      "https://www.monumententilburg.nl/monumenten/korvelse-kerk/",
      "https://www.burokade.nl/projecten/korvelse-kerk-tilburg/",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-dionysius-en-antonius-van-paduakerk/"
    ]
  },
});
