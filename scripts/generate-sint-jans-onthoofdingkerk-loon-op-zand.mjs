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

const groundHeight = 11.872;
const topNap = 68.87;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [37.092,45.018], [35.091,45.002], [35.231,33.051], [28.309,32.964],
  [27.538,33.804], [26.966,33.23], [27.701,32.487], [27.662,28.773],
  [7.085,28.773], [6.63,29.265], [6.274,28.898], [6.669,28.478],
  [6.461,24.425], [5.299,25.647], [4.132,24.443], [5.329,23.248],
  [5.299,21.812], [5.696,21.523], [5.687,19.252], [5.229,18.933],
  [5.185,17.471], [3.952,16.3], [5.143,15.124], [6.335,16.242],
  [10.195,16.219], [10.187,15.753], [8.664,14.783], [8.269,15.023],
  [8.016,14.608], [8.403,14.371], [8.492,13.037], [8.104,12.849],
  [8.359,12.441], [8.713,12.604], [9.897,11.938], [9.91,11.286],
  [10.396,11.285], [10.399,11.904], [27.315,12.015], [27.185,7.89],
  [26.35,7.027], [26.987,6.423], [27.883,7.345], [34.554,7.142],
  [34.465,-5.441], [34.071,-5.434], [34.067,-5.759], [42.41,-5.961],
  [42.433,-5.58], [42.101,-5.565], [42.357,10.944], [53.977,14.659],
  [52.886,18.058], [57.288,19.452], [56.755,21.66], [52.618,20.213],
  [51.713,20.2], [51.696,21.653], [50.694,21.642], [50.66,24.361],
  [49.03,24.34], [48.971,28.998], [47.772,28.983], [47.732,32.054],
  [41.854,31.979], [41.693,44.752], [39.899,44.729], [39.87,47.121],
  [37.064,47.085],
];

const nave = roofed(rect(12.1,15.77,35.67,25.24),z(23.26),rect(12.3,20.18,35.51,20.34),z(29.27));
const aisles = [
  roofed(rect(7.91,11.25,27.88,17.42),z(18.47),rect(8.1,16.91,27.76,17.06),z(24.68)),
  roofed(rect(5.77,24.07,28.32,29.28),z(18.98),rect(5.93,24.2,28.12,24.35),z(23.79)),
];
const porchBays = [
  ...[17.61,20.13,22.26,24.61].map(x=>{
    const plan=rect(x-1.11,14.4,x+1.11,17.63);
    const ridge=rect(x-.07,14.49,x+.07,17.51);
    return hull([...ring3(plan,base),...ring3(plan,z(23.52)),...ring3(ridge,z(27.27))]);
  }),
  ...[15.72,17.83,20.15,22.27,24.06,25.85].map(x=>{
    const plan=rect(x-1.02,22.66,x+1.02,25.12);
    const ridge=rect(x-.07,22.77,x+.07,24.95);
    return hull([...ring3(plan,base),...ring3(plan,z(23.49)),...ring3(ridge,z(27.12))]);
  }),
];
const southTransept=roofed(rect(26.69,6.38,36.03,20.78),z(23.18),rect(31.59,6.38,31.75,20.69),z(29.42));
const northTransept=roofed(rect(26.79,19.74,37.42,33.85),z(23.1),rect(31.61,19.84,31.78,33.85),z(29.22));
const choirPlan=[[34.49,15.37],[41.58,15.39],[44.02,16.57],[45.27,19.47],[44.36,22.59],[42.56,24.19],[34.49,24.36]];
const choir=roofed(choirPlan,z(19.68),rect(34.56,20.09,42.45,20.25),z(26.06));
const annexes=[
  roofed([[33.98,-6.02],[42.48,-6.02],[42.44,12.95],[34.13,13.3]],z(16.79),rect(38.1,-5.7,38.26,12.9),z(22.94)),
  roofed([[35.15,27.22],[42.52,27.12],[41.74,44.89],[35.03,45.05]],z(16.04),rect(38.38,27.38,38.54,44.69),z(23.12)),
  roofed([[39.37,10.64],[54.08,14.6],[52.69,18.23],[47.81,17.78],[39.44,16.77]],z(16.16),rect(40.27,13.04,53.42,16.14),z(21.86)),
  prism([[41.44,16.77],[52.48,18.45],[52.49,20.12],[51.75,21.7],[51.02,25.12],[48.97,29.6],[47.59,31.98],[41.44,31.98]],base,z(15.67)),
  roofed(rect(35.06,23.32,42.01,27.83),z(14.98),rect(35.2,24.93,41.9,25.08),z(21.46)),
  prism(rect(36.95,44.51,39.98,47.21),base,z(14.71)),
  roofed([[52.28,17.79],[57.38,19.39],[56.83,21.73],[51.71,20.51]],z(16.36),rect(55.16,19.34,56.89,20.3),z(22.47)),
];
const towerFoot = rect(5.14,16.03,14.04,24.57);
const shaft = rect(5.47,16.27,13.79,24.35);
const belfry = rect(5.8,16.51,13.56,24.12);
const roofFoot = octagon(9.49,20.35,3.55,3.51,1.14);
const shoulder = octagon(9.4,20.36,1.49,1.48,.5);
const tower = union([
  prism(towerFoot,base,z(24.67)),
  loft(towerFoot,shaft,z(24.58),z(26.04)),
  prism(shaft,z(25.95),z(37.72)),
  loft(shaft,belfry,z(37.64),z(38.51)),
  prism(belfry,z(38.43),z(44.72)),
  loft(belfry,roofFoot,z(44.64),z(45.46)),
  loft(roofFoot,shoulder,z(45.37),z(55.69)),
  loft(shoulder,rect(8.94,19.92,9.86,20.84),z(55.61),z(topNap)),
]);
const buttresses = [[5.09,16.28,16.44,45.55],[5.29,24.21,24.04,48.2]].map(([x,y,upperY,peak])=>{
  const plan=octagon(x,y,1.27,1.24,.49), center=octagon(x+.28,upperY,.7,.68,.26);
  return union([
    prism(plan,base,z(22.37)),
    loft(plan,center,z(22.28),z(25.27)),
    prism(center,z(25.18),z(41.8)),
    loft(center,rect(x-.18,upperY-.46,x+.74,upperY+.46),z(41.72),z(peak)),
  ]);
});
const lantern = octagon(35.12,20.37,1.15,1.13,.37);
const tip = octagon(35.12,20.37,.91,.92,.35);
const dakruiter=union([
  prism(lantern,z(22.5),z(31.37)),
  loft(lantern,tip,z(31.29),z(32.12)),
  loft(tip,rect(34.66,19.91,35.58,20.83),z(32.07),z(35.27)),
]);
const cuts = [
  niche([5.29,20.35],-90,1.57,z(12.1),z(17.47),.59),
  niche([5.3,20.35],-90,1.99,z(18.88),z(24.41),.67),
  ...[18.75,21.98].flatMap(y=>[
    niche([5.8,y],-90,1.3,z(39.16),z(44.1),.59),
    niche([13.56,y],90,1.3,z(39.16),z(44.1),.59),
  ]),
  ...[7.94,11.25].flatMap(x=>[
    niche([x,16.51],0,1.27,z(39.16),z(44.1),.57),
    niche([x,24.12],180,1.27,z(39.16),z(44.1),.57),
  ]),
  ...[15.65,19.09,22.85,25.98].flatMap(x=>[
    niche([x,11.98],0,1.29,z(13.45),z(18.37),.58),
    niche([x,28.73],180,1.29,z(13.45),z(18.58),.58),
  ]),
  niche([28.96,7.23],0,1.58,z(15.52),z(22.08),.77),
  niche([29.66,32.96],180,1.58,z(15.52),z(22.56),.62),
  niche([44.69,19.5],90,1.24,z(16.82),z(22.21),.55),
  niche([35.12,19.24],0,.91,z(29.48),z(31.42),.37),
];
const church = onFootprint([nave,...aisles,...porchBays,southTransept,northTransept,choir,...annexes,tower,...buttresses,dakruiter],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-jans-onthoofdingkerk-loon-op-zand",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Jans Onthoofdingkerk",
    "origin": [
      133162.42875,
      404254.8645
    ],
    "xAxis": [
      0.9860119,
      0.1666752
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0809100000005173"
    ],
    "description": "Sint-Jans Onthoofdingkerk in Loon op Zand met gotische westtoren, dwarspand, lager driezijdig koor en de aangebouwde volumes aan de koorzijde.",
    "realWorld": {
      "ahnGroundNapM": 11.872,
      "ahnTopNapM": 45.55,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 56.998
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000005173",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/26169",
      "https://deketsheuvel.club-assistent.nl/back-site/upload/deketsheuvel/content/Kindercanon-Loon-op-Zand-2018.pdf#page=10",
      "https://www.loonopzand.nl/fileadmin/redacteuren/internet/Verhuizen-Wonen-Belastingen/Projecten/Kerkenvisie/16.a._Bijlage_1._Vast_te_stellen_Kerkenvisie_Loon_op_Zand.pdf#page=42",
      "https://heemkundekringloonoptsandt.nl/monumenten-3/kerk-sint-jans-onthoofding/",
      "https://www.bd.nl/loon-op-zand/winkels-horeca-en-cultuur-in-loon-op-zand-willen-open-wij-kunnen-lokale-ondernemers-niet-missen~a92f022f/167454147/"
    ]
  },
});
