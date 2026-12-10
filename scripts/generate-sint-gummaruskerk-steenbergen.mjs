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

const groundHeight = 1.848;
const topNap = 80.34;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [12.322,63.625], [11.658,64.235], [10.486,62.962], [10.635,62.822],
  [5.171,56.883], [-1.362,62.896], [-2.848,61.281], [-2.607,61.059],
  [-10.837,52.117], [-11.077,52.338], [-12.585,50.699], [-6.095,44.725],
  [-11.592,38.752], [-11.733,38.882], [-12.931,37.58], [-11.624,36.375],
  [-11.469,36.545], [-8.98,34.256], [-11.299,31.737], [-11.451,31.876],
  [-12.417,30.825], [-11.364,29.854], [-11.212,30.02], [-9.726,28.652],
  [-12.856,25.25], [-12.611,25.009], [-12.708,24.869], [-12.827,24.628],
  [-12.902,24.376], [-12.931,24.11], [-12.913,23.845], [-12.852,23.588],
  [-12.745,23.343], [-12.598,23.123], [-12.414,22.932], [-12.201,22.773],
  [-11.962,22.655], [-11.709,22.581], [-11.443,22.551], [-11.178,22.567],
  [-10.921,22.629], [-10.677,22.737], [-10.456,22.883], [-10.345,22.982],
  [-9.056,21.794], [-10.023,20.746], [-3.348,14.589], [-2.366,15.651],
  [-1.078,14.462], [-1.228,14.257], [-1.346,14.018], [-1.422,13.764],
  [-1.451,13.5], [-1.434,13.236], [-1.372,12.978], [-1.265,12.735],
  [-1.119,12.514], [-0.941,12.328], [-0.5,12.055], [0.006,11.945],
  [0.614,12.043], [1.131,12.375], [1.378,12.134], [4.351,15.409],
  [6.875,13.084], [7.848,14.14], [7.686,14.29], [9.979,16.83],
  [12.402,14.54], [12.252,14.38], [13.583,13.191], [14.799,14.47],
  [14.637,14.621], [20.159,20.553], [26.702,14.579], [28.184,16.208],
  [27.859,16.508], [29.668,18.477], [29.996,18.188], [34.377,22.981],
  [34.611,23.238], [34.279,23.533], [36.083,25.509], [36.406,25.209],
  [37.887,26.837], [36.291,28.279], [36.217,28.204], [34.826,29.46],
  [40.774,35.967], [38.252,38.27], [41.729,42.003], [40.209,43.428],
  [41.632,44.957], [41.71,44.876], [45.24,48.739], [37.17,56.113],
  [35.649,54.452], [35.24,54.411], [34.476,58.335], [34.076,59.005],
  [30.966,61.841], [30.251,62.168], [26.155,62.598], [25.409,62.441],
  [22.668,60.866], [22.752,61.178], [22.803,61.634], [22.774,62.089],
  [22.666,62.535], [22.482,62.954], [22.229,63.336], [21.913,63.666],
  [21.545,63.938], [21.135,64.14], [20.697,64.27], [20.242,64.32],
  [19.784,64.291], [19.34,64.183], [18.92,64], [18.541,63.747],
  [18.323,63.553], [18.084,63.77], [17.566,63.199], [17.812,62.977],
  [16.428,61.447], [16.399,61.882], [16.29,62.323], [16.108,62.74],
  [15.856,63.118], [15.544,63.448], [15.177,63.716], [14.769,63.918],
  [14.333,64.046], [13.881,64.098], [13.429,64.068], [12.986,63.962],
  [12.569,63.779],
];

const angle = 47.4;
const c = Math.cos(angle*Math.PI/180);
const s = Math.sin(angle*Math.PI/180);
const point = (u,v) => [12.95+c*u-s*v,38.93+s*u+c*v];
const plan = points => points.map(([u,v]) => point(u,v));
const block = (u,v,U,V) => plan(rect(u,v,U,V));
const polygon = (u,v,a,b,cut) => plan(octagon(u,v,a,b,cut));
const detail = (u,v,a,w,lo,hi,d) => niche(point(u,v),angle+a,w,z(lo),z(hi),d);
const rose = (u,v,a,r,h,d) => roundRecess(point(u,v),angle+a,r,z(h),d);
const nave = roof(block(-27.58,-8.07,-5.50,8.20),20.69,block(-27.41,-.05,-5.66,.12),32.35);
const westFront = roof(block(-29.02,-4.64,-23.56,4.72),23.31,block(-28.92,-.06,-23.68,.11),32.38);
const chapels = [
  roof(block(-23.19,-13.10,-8.40,-7.46),9.46,block(-22.84,-9.82,-8.52,-9.66),13.80),
  roof(block(-23.18,7.44,-8.40,13.27),9.44,block(-22.79,9.89,-8.58,10.05),13.80),
  roof(block(-18.64,-17.98,-8.31,-9.41),11.31,block(-13.49,-17.86,-13.32,-9.52),19.91),
  roof(block(-18.64,9.15,-8.30,18.19),11.46,block(-13.49,9.24,-13.32,18.12),19.91),
  prism(block(-28.95,6.21,-22.81,9.82),base,z(7.84)),
  prism(block(-28.99,-9.73,-22.82,-6.11),base,z(7.85)),
];
const transept = [
  roof(block(-8.57,-18.62,7.94,-5.63),20.91,block(-.35,-18.49,-.18,-5.69),32.53),
  roof(block(-8.61,5.68,7.85,18.64),20.75,block(-.32,5.74,-.15,18.55),32.52),
  roof(block(-8.69,17.73,8.01,26.83),9.88,block(-8.53,22.29,7.91,22.46),16.99),
  roof(block(-8.68,-26.68,8.06,-17.19),9.16,block(-8.57,-22.46,7.89,-22.28),17.71),
  roof(block(5.40,-26.62,8.07,-23.74),11.52,block(6.63,-25.97,6.82,-24.19),19.68),
  roof(block(-8.69,-26.67,-4.60,-23.09),11.52,block(-7.29,-26.36,-7.12,-23.21),19.65),
];
const choir = [
  roof(block(6.55,-8.08,17.96,8.13),20.64,block(6.72,.00,17.77,.17),32.49),
  roof(plan([[17.49,-5.63],[22.96,-5.93],[25.7,-4.55],[27.16,-2.17],[27.13,2.43],[24.91,5.10],[22.88,6.20],[17.49,6.02]]),
    16.48,block(17.64,.01,23.25,.18),24.47),
  roof(block(17.50,4.65,23.52,8.66),9.35,block(17.65,6.4,23.40,6.56),11.54),
  roof(polygon(20.80,10.31,3.56,2.63,.88),8.65,block(19.91,10.03,22.25,10.22),11.49),
  roof(polygon(17.24,14.53,2.58,3.31,.94),9.13,block(16.19,14.07,18.38,14.23),12.21),
  roof(polygon(25.76,.66,3.44,6.69,2.25),9.34,block(24.28,1.33,27.31,1.49),11.93),
];
const annexes = [
  roof(block(7.75,7.62,18.03,18.14),11.47,block(12.76,7.74,12.95,17.98),19.98),
  roof(block(7.77,-18.38,17.81,-8.08),11.65,block(12.78,-18.20,12.96,-8.18),20.02),
  prism(block(7.77,-22.55,16.73,-17.22),base,z(10.55)),
  prism(block(16.61,-19.11,25.89,-12.56),base,z(11.99)),
  roof(block(17.45,-13.23,25.90,-4.66),11.69,block(18.26,-8.98,25.62,-8.80),12.85),
  roof(block(23.27,-17.19,29.13,-6.12),8.58,block(26.44,-17.02,26.61,-6.24),14.22),
];
const drumFoot = block(-8.42,-8.21,8.20,8.29);
const drumWall = polygon(-.15,.03,5.36,5.40,1.83);
const belfry = polygon(-.14,.03,4.87,4.90,1.57);
const spireFoot = polygon(-.12,.03,4.42,4.47,1.40);
const next = polygon(-.09,.03,3.48,3.55,1.00);
const shoulder = polygon(-.03,.03,2.13,2.18,.63);
const tower = [
  prism(drumFoot,base,z(35.29)),
  taper(drumFoot,drumWall,z(35.19),38.06),
  prism(drumWall,z(38.06),z(46.68)),
  taper(drumWall,belfry,z(46.55),48.29),
  prism(belfry,z(48.19),z(55.01)),
  taper(belfry,spireFoot,z(54.91),57.37),
  taper(spireFoot,next,z(57.28),63.06),
  taper(next,shoulder,z(62.98),70.10),
  taper(shoulder,block(-.45,-.46,.46,.45),z(70.01),topNap),
];
const satellites = [[-5.73,.02],[5.64,-.22],[-.34,5.75],[-.20,-5.78]].flatMap(([u,v],i) => {
  const lower = polygon(u,v,1.37,1.39,.42);
  const upper = polygon(u,v,1.20,1.22,.36);
  return [
    prism(lower,z(31.97),z(44.22)),
    taper(lower,upper,z(44.12),45.18),
    taper(upper,block(u-.45,v-.45,u+.46,v+.46),z(45.09),52.48-.12*i),
  ];
});
const turrets = [[-27.40,-7.77,26.22,35.24],[-27.37,7.87,26.17,35.17],
  [-8.05,-17.42,22.64,29.12],[-8.11,17.45,22.65,29.18],
  [7.28,-17.49,23.02,29.56],[7.26,17.52,22.90,29.51],
  [-18.01,-16.77,15.84,22.16],[-18.03,16.90,16.10,22.29],
  [17.12,-16.55,16.17,22.34],[17.11,16.67,16.21,22.28]]
  .map(([u,v,wall,cap]) => roof(polygon(u,v,1.47,1.46,.51),wall,
    block(u-.45,v-.45,u+.46,v+.46),cap));
const cuts = [
  detail(-28.95,.05,-90,2.72,2.59,10.11,.78),
  rose(-28.94,.04,-90,2.26,17.41,.84),
  ...[-2.65,-1.34,.01,1.36,2.67].map(v => detail(-28.93,v,-90,.76,22.43,28.49,.62)),
  ...[-19.79,-15.08,-10.51].flatMap(u => [
    detail(u,-8.03,0,1.36,15.82,20.15,.53),
    detail(u,8.17,180,1.36,15.82,20.15,.53),
  ]),
  ...[-2.56,2.44].flatMap(v => [
    detail(-4.99,v,-90,1.49,48.76,54.46,.61),
    detail(4.73,v,90,1.49,48.76,54.46,.61),
  ]),
  ...[-2.64,2.29].flatMap(u => [
    detail(u,-4.87,0,1.50,48.76,54.46,.61),
    detail(u,4.92,180,1.50,48.76,54.46,.61),
  ]),
  ...[-4.53,0,4.42].flatMap(u => [
    detail(u,-18.53,0,1.35,14.22,21.65,.60),
    detail(u,18.62,180,1.35,14.22,21.65,.60),
  ]),
  detail(27.08,.22,90,1.38,12.0,17.42,.51),
];
const church = onFootprint([nave,westFront,...chapels,...transept,...choir,...annexes,...tower,...satellites,...turrets],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-gummaruskerk-steenbergen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Gummaruskerk",
    "origin": [
      80867.727875,
      400437.286
    ],
    "xAxis": [
      0.8777054,
      -0.4792006
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0851100000009439"
    ],
    "description": "Sint-Gummaruskerk in Steenbergen met hoge vieringtoren, vier hoektorentjes, westfront met roosvenster, kruisarmen en samengestelde koorzijde.",
    "realWorld": {
      "ahnGroundNapM": 1.848,
      "ahnTopNapM": 76.08,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 78.492
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000009439",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34519",
      "https://www.stadsherautensteenbergen.nl/weetjes/sint-gummaruskerk-1900-1902",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34519",
      "https://raad.gemeente-steenbergen.nl/Vergaderingen/Oordeelvormende-vergadering/2020/13-mei/19%3A30/32B-Bijlage-rapport-toekomst-Gummaruskerk-Steenbergen-BBM2000153.pdf",
      "https://www.kijkopsteenbergen.nl/nieuws/algemeen/30388/gummaruskerk-ontving-meer-dan-12000-bezoekers-in-2023"
    ]
  },
});
