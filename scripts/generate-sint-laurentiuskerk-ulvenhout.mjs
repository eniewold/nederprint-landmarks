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

const groundHeight = 4.514;
const topNap = 69.28;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [52.675,-26.394], [53.121,-26.583], [53.288,-26.212], [54.08,-26.585],
  [56.762,-21.044], [55.987,-20.596], [56.13,-20.219], [55.808,-20.025],
  [56.822,-17.839], [55.284,-16.964], [56.572,-14.341], [57.189,-14.328],
  [57.175,-13.832], [56.61,-13.733], [56.02,-12.254], [56.521,-11.792],
  [56.115,-11.393], [55.643,-11.838], [54.249,-11.125], [54.247,-10.535],
  [53.955,-10.422], [57.321,-3.579], [66.34,-7.954], [68.653,-7.163],
  [69.903,-4.442], [69.046,-2.25], [72.703,5.149], [59.663,11.453],
  [57.039,6.024], [56.204,6.438], [54.661,3.315], [45.821,7.684],
  [44.436,4.882], [43.547,5.321], [42.73,3.67], [54.874,-2.332],
  [54.313,-3.451], [52.113,-2.349], [50.352,-5.864], [49.839,-5.591],
  [48.607,-5.982], [48.239,-6.717], [44.25,-4.706], [43.111,-5.145],
  [38.479,-2.82], [36.837,1.028], [37.547,1.676], [37.035,2.256],
  [36.271,1.502], [32.873,3.226], [32.913,4.266], [32.194,4.285],
  [32.181,3.298], [28.176,2.136], [25.932,3.255], [27.905,7.319],
  [21.596,10.381], [21.02,9.217], [16.403,11.453], [15.561,9.749],
  [13.649,10.661], [11.059,5.407], [12.898,4.63], [11.341,3.798],
  [11.852,2.278], [11.66,2.209], [11.968,1.503], [10.139,0.034],
  [9.412,0.688], [9.027,0.263], [9.8,-0.375], [8.813,-2.358],
  [7.864,-2.162], [7.743,-2.702], [8.696,-2.892], [8.868,-5.088],
  [7.947,-5.411], [8.117,-5.929], [9.044,-5.609], [10.305,-7.424],
  [9.635,-8.186], [9.87,-8.383], [9.497,-9.141], [8.848,-9.361],
  [9.015,-9.884], [9.612,-9.746], [9.588,-10.391], [9.412,-10.744],
  [9.956,-12.308], [10.257,-12.475], [10.336,-13.233], [10.586,-13.21],
  [11.275,-13.076], [13.303,-15.721], [13.018,-16.31], [13.447,-16.519],
  [13.68,-16.037], [18.39,-18.333], [19.951,-22.076], [19.004,-22.939],
  [19.435,-23.415], [20.278,-22.633], [23.89,-24.328], [23.717,-25.502],
  [24.17,-25.525], [25.032,-28.528], [25.775,-28.36], [26.166,-29.875],
  [30.169,-28.713], [29.779,-27.198], [31.024,-26.812], [36.86,-29.789],
  [38.721,-27.45], [39.242,-26.513], [43.927,-28.862], [44.53,-30.348],
  [44.109,-30.673], [44.472,-31.201], [44.731,-30.714], [46.057,-31.421],
  [46.142,-32.073], [46.709,-32.087], [46.744,-31.439], [48.326,-30.933],
  [48.775,-31.424], [49.135,-31.081], [48.692,-30.514], [49.939,-27.896],
  [51.62,-28.684],
];

const angle = -26.1;
const c = Math.cos(angle*Math.PI/180);
const s = Math.sin(angle*Math.PI/180);
const point = (u,v) => [51.63+c*u-s*v,-21.84+s*u+c*v];
const plan = points => points.map(([u,v]) => point(u,v));
const block = (u,v,U,V) => plan(rect(u,v,U,V));
const polygon = (u,v,a,b,cut) => plan(octagon(u,v,a,b,cut));
const detail = (u,v,a,w,lo,hi,d) => niche(point(u,v),angle+a,w,z(lo),z(hi),d);
const nave = roof(block(-26.18,-6.73,-2.78,6.85),20.43,block(-26.01,-.19,-2.91,-.02),29.63);
const aisles = [
  roof(block(-22.07,-11.33,-2.39,-4.29),12.69,block(-21.95,-5.36,-2.53,-5.18),17.22),
  roof(block(-22.01,4.51,-2.40,12.25),12.32,block(-21.91,5.45,-2.52,5.62),17.18),
];
const transept = [
  roof(polygon(-26.19,-7.44,6.47,8.15,2.30),20.56,block(-26.38,-13.8,-26.21,-.38),29.46),
  roof(polygon(-26.30,7.36,6.00,8.36,2.11),20.74,block(-26.42,.37,-26.25,13.39),29.56),
  roof(polygon(-17.54,-10.25,3.35,3.08,1.12),13.56,block(-17.68,-8.65,-17.5,-6.77),18.23),
  roof(polygon(-18.13,9.17,3.27,3.05,1.11),13.66,block(-18.20,6.90,-18.03,8.92),18.25),
  roof(polygon(-35.19,-9.26,3.33,2.87,.98),13.59,block(-35.30,-8.50,-35.13,-6.64),18.23),
  roof(polygon(-35.39,8.92,3.25,2.85,.99),14.18,block(-35.63,7.12,-35.46,9.19),18.44),
];
const choir = [
  roof(block(-39.09,-6.12,-26.09,6.04),20.38,block(-39.01,-.24,-26.20,-.06),29.53),
  roof(plan([[-38.48,-5.93],[-42.86,-6.03],[-46.95,-4.45],[-48.38,-1.82],[-48.34,1.85],[-46.76,4.28],[-42.58,5.67],[-38.42,5.70]]),
    19.78,block(-43.13,-.22,-38.62,-.04),27.99),
  roof(polygon(-41.32,-8.50,3.22,2.25,.84),12.40,block(-40.97,-8.07,-39.15,-7.88),16.74),
  roof(polygon(-40.13,8.66,2.32,2.49,.92),13.04,block(-40.08,6.76,-39.91,9.88),17.89),
  roof(block(-48.52,6.08,-42.01,12.16),10.02,block(-47.42,9.66,-43.05,9.84),14.79),
  prism(block(-41.30,10.13,-34.09,15.87),base,z(8.65)),
];
const chapels = [
  roof(polygon(-1.28,-8.12,2.92,3.88,1.43),11.70,block(-1.84,-7.02,-.35,-6.84),18.73),
  roof(polygon(-1.46,7.28,3.07,4.20,1.32),11.68,block(-2.01,6.39,-.91,6.54),17.59),
  roof(polygon(2.07,4.05,2.41,2.80,1.03),12.12,block(1.35,3.71,2.81,3.88),17.85),
];
const rectory = [
  roof(plan([[-8.37,21.18],[-7.56,20.12],[8.88,19.74],[8.91,24.65],[7.10,26.40],[7.10,33.60],[-7.51,33.61]]),
    13.72,block(-2.32,23.97,3.24,30.18),19.32),
  roof(polygon(6.78,21.29,2.08,2.48,.93),13.77,block(6.27,21.18,7.48,21.35),18.02),
  roof(block(-18.29,18.89,-6.39,25.53),8.06,block(-18.13,21.40,-6.48,21.56),12.64),
  prism(block(-19.28,18.96,-17.86,20.88),base,z(8.24)),
  prism(block(-14.69,9.27,-2.58,18.90),base,z(8.13)),
  prism(block(-8.27,16.95,-2.86,21.63),base,z(10.48)),
  prism(block(-18.10,-14.50,-8.99,-9.67),base,z(7.77)),
];
const towerFoot = block(-5.84,-4.35,4.37,4.50);
const shaft = block(-5.09,-3.98,4.07,4.16);
const belfry = block(-4.44,-3.50,3.72,3.79);
const spire = polygon(-.23,-.01,3.18,3.24,.99);
const shoulder = polygon(-.10,.01,1.55,1.60,.53);
const tower = [
  prism(towerFoot,base,z(29.61)),
  taper(towerFoot,shaft,z(29.51),31.34),
  prism(shaft,z(31.25),z(37.12)),
  taper(shaft,belfry,z(37.03),38.23),
  prism(belfry,z(38.13),z(43.46)),
  taper(belfry,spire,z(43.36),44.53),
  taper(spire,shoulder,z(44.43),55.30),
  taper(shoulder,block(-.46,-.46,.45,.45),z(55.20),topNap),
];
const spires = [[-3.63,-2.95],[-3.63,3.26],[3.13,-2.95],[3.13,3.26]].map(([u,v]) =>
  taper(block(u-.47,v-.47,u+.47,v+.47),block(u-.45,v-.45,u+.46,v+.46),z(42.08),47.45));
const ruiterShaft = polygon(-26.16,-.08,1.19,1.11,.34);
const ruiter = [
  prism(ruiterShaft,z(26.19),z(33.04)),
  taper(ruiterShaft,block(-26.60,-.54,-25.69,.37),z(32.95),40.62),
];
const cuts = [
  detail(4.28,.0,90,1.99,5.18,11.80,.70),
  ...[-1.28,1.27].map(v => detail(4.20,v,90,1.00,13.24,20.89,.59)),
  ...[-2.00,0,2.00].map(v => detail(4.07,v,90,.98,26.71,32.01,.57)),
  ...[-1.62,1.65].map(v => detail(3.71,v,90,1.12,38.78,43.14,.56)),
  ...[-2.39,.94].flatMap(u => [
    detail(u,-3.49,0,1.06,38.78,43.14,.56),
    detail(u,3.78,180,1.06,38.78,43.14,.56),
  ]),
  ...[-16.76,-12.04,-7.70].flatMap(u => [
    detail(u,-6.73,0,1.28,16.69,20.33,.57),
    detail(u,6.86,180,1.29,16.69,20.33,.56),
  ]),
  detail(-26.27,-14.75,0,2.00,13.56,23.95,.64),
  detail(-26.18,14.79,180,1.98,13.47,23.94,.63),
  detail(-48.22,.04,-90,1.44,13.84,21.61,.62),
  ...[-4.67,-.59,3.46].map(u => detail(u,33.48,180,1.28,8.59,13.12,.52)),
];
const church = onFootprint([nave,...aisles,...transept,...choir,...chapels,...rectory,...tower,...spires,...ruiter],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-laurentiuskerk-ulvenhout",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Laurentiuskerk",
    "origin": [
      114001.7568125,
      396021.00675
    ],
    "xAxis": [
      0.6155413,
      0.7881046
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0758100000077747"
    ],
    "description": "Sint-Laurentiuskerk in Ulvenhout met hoge oosttoren, transept, vijfzijdig koor, verbindingsvleugel en pastorie.",
    "realWorld": {
      "ahnGroundNapM": 4.514,
      "ahnTopNapM": 68.44,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 64.766
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000077747",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/complexen/519115",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519116",
      "https://kunstinbreda.nl/religieus/kerken/ulvenhout/",
      "https://www.ww2cemeteries.com/nieuw-ginneken-ulvenhout-war-cemetery.html"
    ]
  },
});
