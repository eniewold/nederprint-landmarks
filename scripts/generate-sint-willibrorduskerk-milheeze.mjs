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

const groundHeight = 24.985;
const topNap = 53.4;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-6.031,0.662], [0.02,0.971], [0.007,5.27], [-11.853,5.237],
  [-11.905,23.587], [-12.236,23.584], [-12.424,29.732], [-20.04,29.94],
  [-20.187,29.44], [-22.431,29.472], [-22.707,29.86], [-23.28,29.623],
  [-23.119,29.214], [-24.301,27.633], [-24.681,27.628], [-24.839,26.995],
  [-24.418,26.959], [-24.488,23.522], [-30.944,23.469], [-30.944,0.623],
  [-23.808,0.692], [-23.795,0.502], [-18.946,0.429], [-18.92,0.528],
  [-11.847,0.473], [-11.809,0.713],
];

const nave = roofed(rect(-27.48,3.55,-15.37,28.19),z(32.01),rect(-21.47,3.74,-21.31,28.13),z(37.59));
const apsePlan = [[-24.58,25.71],[-18.17,25.71],[-18.22,29.79],[-20.03,30.01],[-23.22,29.88],[-24.58,27.65]];
const apse = roofed(apsePlan,z(34.06),rect(-21.73,26.11,-21.55,28.28),z(37.37));
const modernWings = [
  prism(rect(-31.0,.57,-23.26,23.56),base,z(30.82)),
  prism(rect(-19.1,.38,-11.72,24.08),base,z(30.78)),
  prism(rect(-20.27,23.5,-12.15,30.0),base,z(28.7)),
  prism(rect(-11.96,.6,.07,5.32),base,z(28.41)),
];
const towerBase = rect(-24.13,.37,-18.76,4.84);
const mid = rect(-24.01,.54,-18.93,4.72);
const belfry = rect(-23.89,.59,-19.01,4.67);
const cap = octagon(-21.45,2.59,2.25,1.86,.52);
const shoulder = octagon(-21.44,2.53,1.09,1.02,.37);
const westTower = union([
  prism(towerBase,base,z(35.0)),
  loft(towerBase,mid,z(34.93),z(35.83)),
  prism(mid,z(35.75),z(39.05)),
  loft(mid,belfry,z(38.97),z(39.6)),
  prism(belfry,z(39.52),z(42.89)),
  loft(belfry,cap,z(42.81),z(43.59)),
  loft(cap,shoulder,z(43.51),z(47.57)),
  loft(shoulder,rect(-21.89,1.95,-20.97,2.87),z(47.49),z(topNap)),
  loft(belfry,rect(-21.55,.65,-21.35,4.55),z(42.74),z(46.25)),
  loft(belfry,rect(-23.79,2.49,-19.11,2.65),z(42.74),z(46.25)),
]);
const cuts = [
  niche([-21.4,.51],0,1.41,z(25.24),z(29.51),.6),
  niche([-21.4,.54],0,1.41,z(31.52),z(34.84),.59),
  ...[-22.4,-20.43].flatMap(x=>[
    niche([x,.59],0,.99,z(39.77),z(42.67),.49),
    niche([x,4.67],180,.99,z(39.77),z(42.67),.49),
  ]),
  ...[1.46,3.51].flatMap(y=>[
    niche([-23.89,y],-90,.97,z(39.77),z(42.67),.51),
    niche([-19.01,y],90,.97,z(39.77),z(42.67),.51),
  ]),
  ...[3.12,6.83,10.43,14.01,17.76,21.55].flatMap(y=>[
    niche([-30.94,y],-90,1.18,z(27.02),z(29.79),.54),
    ...(y > 5.4 ? [niche([-11.85,y],90,1.18,z(27.02),z(29.79),.54)] : []),
  ]),
  niche([-21.38,29.5],180,1.19,z(30.19),z(33.81),.55),
];
const church = onFootprint([nave,apse,...modernWings,westTower],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-willibrorduskerk-milheeze",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Willibrorduskerk",
    "origin": [
      182239.7705,
      390466.77675
    ],
    "xAxis": [
      0.0201351,
      -0.9997973
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.1652100000001107"
    ],
    "description": "Sint-Willibrorduskerk in Milheeze met de laatgotische westtoren, een laag pannendak boven het schip en de later toegevoegde lage aanbouwen.",
    "realWorld": {
      "ahnGroundNapM": 24.985,
      "ahnTopNapM": 50.85,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 28.415
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1652100000001107",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8596",
      "https://www.brabantorgel.nl/milheeze-sint-willibrorduskerk/",
      "https://www.heemkundekringbakelenmilheeze.nl/historie-willibrorduskerk-06-bouwwerkzaamheden",
      "https://wandelingenmetwillem.jouwweb.nl/brabant/schutsboom-route-milheeze"
    ]
  },
});
