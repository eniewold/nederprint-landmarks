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

const groundHeight = 9.573;
const topNap = 29.04;
// Grondvlak van het bestaande bouwvolume, afgeleid uit LoD2.2 en de luchtfoto van 2026.
const footprint = [
  [27.691,-0.239], [27.496,-0.283], [26.024,-2.228], [25.563,-2.837],
  [25.641,-3.223], [16.866,-4.968], [16.779,-4.986], [16.761,-4.755],
  [13.88,-3.105], [13.866,-3.008], [13.152,1.928], [12.799,4.374],
  [14.993,4.699], [15.985,4.845], [23.603,6.298], [23.642,6.082],
  [23.799,5.991], [26.549,4.423], [26.773,4.455], [26.873,4.065],
  [26.937,3.815], [28.192,4.087], [28.525,2.427], [28.884,0.638],
  [27.589,0.399], [27.623,0.19],
];

const hallPlan = [[12.74,4.42],[13.83,-3.07],[16.77,-5.02],[25.68,-3.28],[27.76,-.23],[26.86,4.53],[23.61,6.34],[15.83,4.92]];
const main = roof(hallPlan,17.69,[[15.58,-.06],[24.87,1.78],[24.85,1.95],[15.56,.11]],22.62);
const portal = roof([[26.05,-.04],[28.95,.56],[28.22,4.14],[25.57,3.59]],
  17.62,[[26.00,1.49],[28.54,1.99],[28.49,2.17],[25.96,1.66]],18.83);
const tower = octagon(23.31,1.37,1.35,1.31,.45);
const lantern = octagon(23.31,1.38,1.09,1.06,.35);
const turret = [
  prism(tower,z(19.97),z(24.61)),
  taper(tower,lantern,z(24.52),25.2),
  prism(lantern,z(25.12),z(26.82)),
  taper(lantern,rect(22.87,.92,23.78,1.83),z(26.73),topNap),
];
const cuts = [
  niche([28.50,2.35],102,1.32,z(10.05),z(13.45),.59),
  roundRecess([28.50,2.34],102,.70,z(15.25),.57),
  ...[17.70,21.77].flatMap(x => [
    niche([x,-4.81+.195*(x-17.70)],11,1.15,z(12.37),z(17.23),.53),
    niche([x,5.24+.195*(x-17.70)],191,1.15,z(12.37),z(17.23),.53),
  ]),
  niche([13.23,1.31],-82,1.08,z(11.57),z(15.97),.55),
  niche([23.30,.31],0,.75,z(25.32),z(26.63),.39),
  niche([24.40,1.40],90,.75,z(25.32),z(26.63),.39),
];
const church = onFootprint([main,portal,...turret],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-veghel",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Nederlands Hervormde Kerk",
    "origin": [
      165958.390875,
      403019.119
    ],
    "xAxis": [
      0.7617212,
      0.647905
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0860100001910090"
    ],
    "description": "Nederlands Hervormde Kerk aan de Hoofdstraat in Veghel, het Lodewijkskerkje, met langwerpig achtkantige zaal, portaal en dakruiter.",
    "realWorld": {
      "ahnGroundNapM": 9.573,
      "ahnTopNapM": 28.32,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 19.467
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001910090",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37036",
      "https://www.bezoekmeierijstad.nl/locaties-overzicht/21913232/lodewijks-kerkje",
      "https://www.pdok.nl/-/hoge-resolutie-luchtfoto-2026-nu-beschikbaar-bij-pdok",
      "https://lokaalnieuwsmeierijstad.nl/gemeentebladgemeente-meierijstad-te-verlenen-omgevingsvergunning-aanbouwen-aan-het-bestaande-kerkje-hoofdstraat-53-5461jd-veghel/"
    ]
  },
});
