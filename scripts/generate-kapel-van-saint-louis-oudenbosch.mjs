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

function semicircle(x, y, rx, ry) {
  return Array.from({ length: 19 }, (_, i) => {
    const angle = Math.PI / 2 + i * Math.PI / 18;
    return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
  });
}

function radialTower(x, y, levels, sides) {
  function circle(radius) {
    return Array.from({ length: sides }, (_, i) => {
      const angle = 2 * Math.PI * i / sides;
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
    });
  }

  return union(levels.slice(1).map(([high, topRadius], i) => {
    const [low, baseRadius] = levels[i];
    return taper(circle(baseRadius), circle(topRadius), z(low), high);
  }));
}

function onFootprint(masses, cuts) {
  const foundation = prism(footprint, base, 0.7);
  const clip = prism(footprint, base - 0.1, z(topNap) + 1);
  return union([foundation, union(masses).intersect(clip)]).subtract(union(cuts));
}

const groundHeight = 1.816;
const topNap = 47.38;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [45.185,-2.758], [45.027,4.774], [41.26,4.783], [41.24,-3.105],
  [24.527,-3.089], [24.521,-0.432], [14.357,-0.381], [14.334,-2.882],
  [13.992,-2.88], [13.994,-3.071], [7.258,-3.058], [7.276,-4.082],
  [6.351,-4.29], [5.209,-4.743], [4.163,-5.387], [3.244,-6.204],
  [2.48,-7.166], [1.896,-8.247], [1.51,-9.413], [1.399,-9.981],
  [1.336,-10.586], [1.371,-11.828], [1.621,-13.044], [2.079,-14.199],
  [2.73,-15.256], [3.556,-16.185], [4.529,-16.958], [5.623,-17.547],
  [6.802,-17.94], [7.182,-18.02], [7.18,-19.019], [11.546,-19.052],
  [11.547,-19.251], [14.329,-19.254], [14.326,-21.753], [24.504,-21.761],
  [24.505,-19.262], [40.899,-19.213], [40.875,-26.923], [44.592,-26.988],
  [45.002,-19.409], [45.485,-19.414], [45.485,-2.915],
];

const westApsis = semicircle(8.24,-11.08,6.98,6.92);
const upperApsis = semicircle(10.88,-11.08,8.16,5.10);
const rear = [
  roof(westApsis,14.56,rect(7.62,-11.18,8.20,-10.98),16.12),
  roof(upperApsis,21.48,rect(7.76,-11.18,10.81,-10.98),24.27),
  roof(rect(7.16,-19.35,15.1,-3.02),14.03,rect(7.56,-11.2,14.99,-10.97),16.23),
];
const cross = [
  roof(rect(10.91,-19.50,28.21,-3.03),24.95,rect(11.17,-11.17,28.07,-10.96),25.35),
  roof(rect(14.20,-21.82,24.61,-.32),21.44,rect(19.34,-21.72,19.53,-.42),24.18),
  roof(rect(25.05,-17.42,41.69,-5.69),21.02,rect(25.16,-11.11,41.59,-10.96),24.23),
  roof(rect(24.40,-6.14,41.77,-3.03),14.09,rect(24.5,-5.99,41.75,-5.81),15.84),
  roof(rect(24.40,-19.33,41.48,-16.08),14.03,rect(24.54,-16.34,41.42,-16.17),15.82),
];
const galleries = [
  roof(rect(41.19,-3.58,45.21,4.84),9.27,rect(42.14,-3.48,43.33,4.74),10.48),
  roof(rect(40.83,-27.03,45.08,-18.48),9.31,rect(41.81,-26.91,43.17,-18.55),10.54),
  prism(rect(40.88,-27.00,44.65,-26.32),base,z(13.58)),
];
const front = [
  prism(rect(40.66,-19.48,45.00,-2.62),base,z(21.33)),
  taper(rect(40.66,-19.48,45.00,-2.62),rect(41.49,-19.13,45.50,-3.03),z(21.29),22.59),
  prism(rect(41.49,-19.13,45.50,-3.03),z(22.59),z(24.47)),
  roof(rect(41.79,-18.33,45.54,-4.02),24.41,rect(42.23,-11.17,45.52,-11),27.86),
  prism(rect(42.21,-13.02,45.49,-9.55),z(25.00),z(29.20)),
  taper(rect(42.21,-13.02,45.49,-9.55),rect(43.16,-12.0,44.65,-10.55),z(29.10),31.02),
];
const columns = [-18.51,-16.97,-13.63,-8.60,-5.27,-3.69].map(y =>
  roof(rect(44.24,y-.52,45.52,y+.52),21.32,rect(44.31,y-.45,45.46,y+.45),22.18));
const pinnacles = [-18.16,-15.31,-7.33,-4.35].map(y =>
  taper(rect(43.56,y-.53,44.62,y+.53),rect(43.68,y-.40,44.50,y+.40),z(24.13),26.25));
const dome = radialTower(19.56,-11.25,[
  [23.75,8.16],[27.06,8.16],[27.83,8.02],[29.21,7.81],[31.25,7.55],
  [33.20,7.08],[35.14,6.18],[36.65,4.80],[37.85,3.21],[38.49,2.21],
  [39.1,1.93],[41.81,1.93],[42.56,1.72],[43.50,1.34],[44.59,.78],
  [45.43,.57],[topNap,.47],
],24);
const cuts = [
  niche([45.48,-11.10],90,2.31,z(2.41),z(6.23),.83),
  niche([45.48,-11.10],90,2.08,z(10.68),z(19.59),.83),
  ...[-15.31,-6.96].map(y => niche([45.48,y],90,1.64,z(11.04),z(19.36),.79)),
  ...[-24.90,-22.55,0.07,2.56].map(y => niche([44.98,y],90,1.17,z(3.13),z(7.56),.62)),
  ...[12.65,15.8,21.95,25.17].flatMap((x,i) => {
    const y = i===0 || i===3 ? -18.99 : -21.75;
    return [niche([x,y],0,1.27,z(12.53),z(18.63),.64)];
  }),
  ...[28.64,33.1,37.31].map(x => niche([x,-3.08],180,1.33,z(10.25),z(13.72),.60)),
  niche([21.48,-11.23],90,1.03,z(39.33),z(41.61),.38),
  niche([19.58,-9.31],180,1.03,z(39.33),z(41.61),.38),
  niche([17.63,-11.23],-90,1.03,z(39.33),z(41.61),.38),
  niche([19.58,-13.19],0,1.03,z(39.33),z(41.61),.38),
];
const church = onFootprint([...rear,...cross,...galleries,...front,...columns,...pinnacles,dome],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "kapel-van-saint-louis-oudenbosch",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Kapel van Saint-Louis",
    "origin": [
      95355.777875,
      400162.573
    ],
    "xAxis": [
      0.1151532,
      0.9933477
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1655100000488926"
    ],
    "description": "Kapel van Saint-Louis in Oudenbosch met Romeins geïnspireerde voorgevel, zijgalerijen, grote koepel boven de kruising en halfronde koorsluiting.",
    "realWorld": {
      "ahnGroundNapM": 1.816,
      "ahnTopNapM": 46.57,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 45.564
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000488926",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31937",
      "https://www.debonthvanhulten.nl/nl/projecten/kapel-saint-louis",
      "https://www.cultuuroudenbosch.nl/kapel-saint-louis",
      "https://www.omroepbrabant.nl/nieuws/3282956/zo-wordt-het-kruis-op-de-koepel-van-de-kapel-van-saint-louis-gezet"
    ]
  },
});
