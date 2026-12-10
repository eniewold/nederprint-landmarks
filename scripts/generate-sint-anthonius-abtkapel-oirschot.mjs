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

const groundHeight = 14.377;
const topNap = 22.03;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [0.072,0.747], [0.031,5.945], [-7.772,5.964], [-9.22,4.407],
  [-9.216,2.267], [-7.725,0.747],
];

const hall = roof([[-9.25,2.25],[-7.76,.71],[.09,.71],[.09,5.98],[-7.85,5.99],[-9.25,4.45]],
  17.68,rect(-8.05,3.38,.064,3.52),20.48);
const front = rect(-.86,1.2,.085,5.48);
const belfry = rect(-.78,2.67,.085,4.17);
const facade = [
  taper(front,rect(-.80,2.74,.083,4.13),base,20.62),
  prism(belfry,z(19.93),z(20.94)),
  taper(belfry,rect(-.48,3.12,.064,3.73),z(20.86),topNap),
];
const cuts = [
  niche([.05,3.42],90,1.26,z(14.86),z(16.87),.43),
  niche([.055,3.42],90,.64,z(17.63),z(18.86),.36),
  niche([.054,3.42],90,.69,z(20.13),z(20.88),.34),
  ...[-2.00,-4.4,-6.73].flatMap(x => [
    niche([x,.75],0,.7,z(15.87),z(17.23),.37),
    niche([x,5.95],180,.7,z(15.87),z(17.23),.37),
  ]),
];
const church = onFootprint([hall,...facade],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-anthonius-abtkapel-oirschot",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Anthonius Abtkapel",
    "origin": [
      151808.415,
      391419.74275
    ],
    "xAxis": [
      0.0961889,
      -0.9953631
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0823100000009659"
    ],
    "description": "Sint-Anthonius Abtkapel in Straten bij Oirschot met driezijdige koorsluiting, een doorlopend zadeldak en een kleine klokkengevel boven de ingang.",
    "realWorld": {
      "ahnGroundNapM": 14.377,
      "ahnTopNapM": 20.88,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 7.653
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0823100000009659",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/31354",
      "https://www.visitbrabant.com/en/locations/2943310604/straten-and-de-sint-antoniuskapel",
      "https://www.museumdevierquartieren.nl/erfgoedplatform"
    ]
  },
});
