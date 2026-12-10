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

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 14.533;
const topNap = 37.26;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [7.056,14.109], [6.619,10.739], [3.258,11.175], [2.236,3.243],
  [4.997,-0.509], [12.143,-1.437], [11.884,-3.465], [15.039,-3.863],
  [15.298,-1.836], [22.499,-2.997], [25.774,-0.442], [27.074,-1.633],
  [27.126,-2.201], [27.763,-3.052], [29.005,-3.154], [29.21,-0.137],
  [29.426,-0.028], [29.598,2.459], [30.763,14.109],
];

const hall = [[2.20,3.21],[4.99,-.57],[22.56,-3.04],[25.86,-.52],[26.74,4.59],[24.91,12.27],[6.62,13.21],[3.23,11.22]];
const roofline = roof(hall,25.16,[[6.23,5.08],[22.78,2.77],[22.80,2.94],[6.25,5.25]],31.17);
const extension = [
  prism([[6.59,10.43],[24.78,8.48],[28.82,1.82],[29.60,2.36],[30.81,14.17],[7.01,14.17]],base,z(18.14)),
  prism([[24.73,3.82],[26.52,-.79],[27.10,-1.69],[27.16,-2.27],[27.81,-3.08],[29.08,-3.20],[29.66,2.50],[26.01,6.86]],base,z(18.12)),
  prism([[2.96,8.60],[6.63,8.40],[6.68,10.82],[3.26,11.20]],base,z(17.50)),
];
const portico = roof([[11.87,-3.48],[15.08,-3.91],[15.46,-1.20],[12.25,-.76]],
  18.21,[[13.36,-3.69],[13.53,-3.71],[13.91,-.97],[13.74,-.94]],19.34);
const gable = roof([[8.28,-1.82],[15.97,-2.55],[17.22,1.36],[8.46,2.72]],
  25.13,[[12.27,-1.91],[12.43,-1.93],[13.17,1.84],[13.00,1.86]],27.38);
const drum = octagon(14.55,4.10,1.57,1.49,.47);
const lantern = octagon(14.49,4.09,1.31,1.26,.40);
const dome = octagon(14.46,4.08,1.18,1.14,.36);
const ruiter = [
  prism(drum,z(28.48),z(33.22)),
  taper(drum,lantern,z(33.08),33.70),
  prism(lantern,z(33.62),z(35.19)),
  taper(lantern,dome,z(35.08),35.67),
  taper(dome,rect(14.00,3.62,14.92,4.54),z(35.60),topNap),
];
const cuts = [
  niche([13.37,-3.66],-7.9,1.32,z(14.77),z(17.75),.56),
  niche([13.95,-2.36],-7.9,.95,z(20.20),z(23.07),.51),
  ...[6.22,9.12,16.62,19.82,22.30].map(x =>
    niche([x,-.51-.140*(x-4.997)],-8,1.08,z(19.08),z(24.47),.58)),
  ...[8.91,13.11,17.30,21.41].map(x =>
    niche([x,13.21-.052*(x-6.62)],177,1.06,z(19.11),z(23.98),.50)),
  niche([14.48,2.82],0,.73,z(33.85),z(35.02),.44),
  niche([14.48,5.34],180,.73,z(33.85),z(35.02),.44),
  niche([13.18,4.11],-90,.73,z(33.85),z(35.02),.44),
];
const church = onFootprint([roofline,...extension,portico,gable,...ruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "pauluskerk-tilburg",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Pauluskerk",
    "origin": [
      133833.1635,
      396300.915
    ],
    "xAxis": [
      0.9600378,
      0.2798704
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0855100000369049"
    ],
    "description": "Pauluskerk aan de Heuvelstraat in Tilburg met langwerpig achtkante zaal, gekroonde dakruiter en lage, platte achterbouw.",
    "realWorld": {
      "ahnGroundNapM": 14.533,
      "ahnTopNapM": 36.56,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 22.727
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000369049",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35712",
      "https://www.monumententilburg.nl/monumenten/pauluskerk/",
      "https://www.openmonumentendag.nl/monument/pauluskerk-5/",
      "https://kesselsmuseum.nl/wp-content/uploads/25-286-RUI-Open-Monumentendag-BoekjeA5-v4.pdf"
    ]
  },
});
