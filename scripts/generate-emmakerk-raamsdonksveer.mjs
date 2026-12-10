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

const groundHeight = 1.29;
const topNap = 26.06;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [11.256,17.465], [11.486,17.189], [2.332,9.741], [2.1,10.019],
  [1.446,9.502], [1.972,8.845], [2.251,9.075], [3.168,7.924],
  [2.892,7.704], [3.121,7.416], [2.05,6.567], [1.839,6.842],
  [0.987,6.153], [1.675,5.289], [1.952,5.519], [6.413,0.067],
  [6.134,-0.175], [6.841,-1.041], [7.713,-0.354], [7.494,-0.077],
  [8.563,0.772], [8.792,0.484], [9.079,0.712], [10.02,-0.493],
  [9.742,-0.714], [10.26,-1.308], [10.94,-0.825], [10.732,-0.53],
  [19.853,6.962], [20.083,6.685], [20.176,6.763], [21.456,5.201],
  [21.279,4.895], [22.022,4.529], [22.173,4.859], [24.364,4.628],
  [24.452,4.281], [25.263,4.491], [25.163,4.839], [26.875,6.249],
  [27.196,6.089], [27.571,6.831], [27.252,6.99], [27.412,9.1],
  [27.616,9.086], [27.692,10.082], [26.996,10.134], [25.53,12.02],
  [26.277,12.601], [26.468,12.354], [27.206,12.926], [26.674,13.61],
  [26.276,13.299], [25.508,14.285], [26.636,15.162], [26.108,15.843],
  [26.641,16.257], [27.264,16.21], [27.316,16.885], [27.039,16.905],
  [27.223,19.339], [27.631,19.308], [27.692,20.112], [27.268,20.145],
  [25.928,21.866], [25.988,22.655], [25.35,22.705], [25.325,22.366],
  [22.754,22.562], [22.779,22.898], [22.107,22.948], [22.058,22.312],
  [20.011,20.719], [18.437,22.743], [18.794,23.023], [18.318,23.633],
  [17.747,23.188], [17.911,22.978], [17.127,22.368], [15.899,23.946],
  [15.961,24.773], [15.125,24.835], [15.081,24.264], [13.001,24.423],
  [12.913,24.77], [12.114,24.568], [12.203,24.221], [10.534,22.826],
  [10.228,23.014], [9.796,22.3], [10.092,22.123], [9.783,20.026],
  [9.435,19.927], [9.679,19.071], [10.028,19.169], [11.348,17.543],
];

const angle = 39;
const c = Math.cos(angle*Math.PI/180);
const s = Math.sin(angle*Math.PI/180);
const point = (u,v) => [6.83+c*u-s*v,-1.04+s*u+c*v];
const plan = (points) => points.map(([u,v]) => point(u,v));
const block = (u,v,U,V) => plan(rect(u,v,U,V));
const detail = (u,v,a,w,lo,hi,d) => niche(point(u,v),angle+a,w,z(lo),z(hi),d);
const nave = roof(block(-.10,-2.03,23.91,11.23),10.87,block(.02,4.65,23.89,4.82),17.11);
const south = roof(plan([[15.18,-1.44],[15.18,-4.97],[17.55,-7.01],[20.54,-7.02],[22.75,-4.91],[22.75,-1.42]]),
  9.02,block(18.98,-4.74,19.13,-1.45),11.31);
const north = roof(plan([[15.15,10.63],[15.13,13.97],[17.32,16.28],[20.54,16.37],[22.79,14.07],[22.80,10.6]]),
  8.98,block(18.9,10.64,19.05,14.50),11.41);
const east = roof(plan([[21.96,-.13],[26.06,.02],[29.27,3.04],[29.38,6.20],[26.80,8.74],[21.98,8.73]]),
  9.31,block(22.04,4.57,26.52,4.73),11.83);
const rearLinks = [
  prism(block(23.62,-2.03,24.65,.21),base,z(7.42)),
  roof(block(22.72,8.27,24.49,11.97),7.31,block(22.78,9.66,24.44,9.82),9.76),
];
const entrance = block(-.04,1.02,3.72,8.28);
const towerShaft = block(.14,2.77,3.68,6.52);
const lantern = plan(octagon(1.86,4.67,1.27,1.28,.39));
const cap = plan(octagon(1.86,4.67,1.13,1.14,.36));
const tower = [
  prism(entrance,base,z(14.86)),
  taper(entrance,block(.10,1.31,3.65,8.10),z(14.78),15.55),
  prism(towerShaft,base,z(18.86)),
  taper(towerShaft,lantern,z(18.75),19.43),
  prism(lantern,z(19.35),z(21.86)),
  taper(lantern,cap,z(21.78),22.09),
  taper(cap,block(1.43,4.23,2.33,5.13),z(22.01),topNap),
  ...[.26,9.08].map(v => taper(block(-.02,v-.43,1.14,v+.44),block(.12,v-.36,1.04,v+.36),base,14.24)),
];
const buttresses = [2.67,15.16,24.20].flatMap(u => [
  taper(block(u-.48,-2.42,u+.48,-1.52),block(u-.37,-1.95,u+.37,-1.52),base,9.06),
  taper(block(u-.49,10.69,u+.49,11.64),block(u-.37,10.69,u+.37,11.20),base,9.09),
]);
const cuts = [
  detail(0,4.67,-90,1.99,1.89,5.14,.66),
  detail(0,4.67,-90,1.65,7.75,12.71,.69),
  detail(.14,4.66,-90,.93,16.18,17.39,.54),
  detail(.59,4.67,-90,.88,19.65,21.58,.44),
  detail(3.13,4.67,90,.88,19.65,21.58,.44),
  detail(1.86,3.39,0,.88,19.65,21.58,.44),
  detail(1.86,5.95,180,.88,19.65,21.58,.44),
  ...[5.46,9.56,13.04].flatMap(u => [
    detail(u,-2.03,0,1.14,5.0,9.65,.57),
    detail(u,11.23,180,1.14,5.0,9.65,.57),
  ]),
  detail(19.23,-6.96,0,1.14,3.83,8.57,.57),
  detail(19.05,16.24,180,1.14,3.82,8.51,.57),
  detail(29.28,4.63,90,1.13,3.89,8.43,.56),
];
const church = onFootprint([nave,south,north,east,...rearLinks,...tower,...buttresses],cuts);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "emmakerk-raamsdonksveer",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Emmakerk",
    "origin": [
      119618.5715625,
      411893.053
    ],
    "xAxis": [
      0.9886182,
      0.1504462
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0779100000000602"
    ],
    "description": "Emmakerk in Raamsdonksveer met neogotisch schip, drie driezijdige sluitingen en een westtorentje met achtkante spits.",
    "realWorld": {
      "ahnGroundNapM": 1.29,
      "ahnTopNapM": 25.27,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 24.77
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0779100000000602",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/520053",
      "https://www.pkngeertruidenberg.nl/emmakerk",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Raamsdonksveer)"
    ]
  },
});
