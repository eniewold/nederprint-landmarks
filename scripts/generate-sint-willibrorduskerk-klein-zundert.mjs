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

const groundHeight = 9.074;
const topNap = 31.05;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-23.442,13.291], [-22.21,13.37], [-22.082,11.401], [-13.141,11.982],
  [-12.445,10.858], [-10.711,10.975], [-12.693,14.189], [-12.401,14.576],
  [-12.299,15.11], [-12.446,15.551], [-12.751,15.892], [-13.405,16.06],
  [-13.515,17.767], [-12.077,16.325], [-9.264,16.513], [-9.511,20.186],
  [0.89,20.851], [1.01,17.369], [3.655,17.46], [3.702,16.75],
  [3.903,16.763], [4.148,13.174], [1.164,12.969], [0.703,19.606],
  [-8.555,19.116], [-8.229,11.143], [-0.359,11.687], [-0.342,11.431],
  [6.13,11.874], [5.741,17.56], [8.943,17.78], [8.698,21.35],
  [6.466,21.207], [6.256,25.396], [7.192,25.581], [8.472,26.14],
  [8.945,26.526], [9.336,27.162], [9.598,28.259], [9.483,29.502],
  [9.243,30.117], [8.855,30.677], [7.481,31.638], [6.482,31.871],
  [5.79,31.881], [5.635,35.559], [-20.594,34.126], [-20.675,35.559],
  [-25.599,35.275], [-25.337,30.709], [-24.803,30.739], [-24.285,21.706],
  [-22.953,21.781], [-22.82,21.082], [-22.497,20.501], [-22.007,20.026],
  [-21.415,19.72], [-20.814,19.615], [-20.591,19.606], [-20.571,19.48],
  [-17.783,19.66], [-17.661,17.777], [-22.457,17.464], [-22.331,15.537],
  [-23.583,15.455],
];

const navePlan = [[-24.88,21.32],[4.12,23.12],[4.03,34.49],[-24.82,32.96]];
const nave = roofed(navePlan,z(18.68),[[-24.83,26.42],[-24.83,26.55],[4.12,28.27],[4.12,28.4]],z(21.68));
const outerAisles = [
  prism([[-24.41,21.63],[5.98,21.02],[6.26,25.47],[-24.85,26.61]],base,z(13.93)),
  prism([[-25.05,30.73],[5.86,31.72],[5.71,35.63],[-25.05,33.95]],base,z(13.92)),
];
const gabledBays = [
  ...[-19.55,-15.01,-10.82,-6.97,-3.1,1.0].map((x,i)=>{
    const y = 33.65+.24*i;
    return roofed(rect(x-2.0,31.3,x+2.0,y+.89),z(13.94),rect(x-.07,31.44,x+.07,y+.95),z(16.24));
  }),
  ...[-17.9,-14.06,-10.35,-6.49,-2.62,1.29].map((x,i)=>{
    const y=19.43+.16*i;
    const plan = rect(x-1.95,y,x+1.95,24.38);
    const ridge = rect(x-.07,y,x+.07,24.28);
    return hull([...ring3(plan,base),...ring3(plan,z(13.95)),...ring3(ridge,z(16.24))]);
  }),
];
const absisPlan = [[3.57,24.5],[6.32,25.31],[7.38,25.63],[8.49,26.12],[9.36,27.13],[9.67,28.3],[9.55,29.53],
  [9.25,30.17],[8.87,30.73],[7.49,31.69],[6.34,31.96],[3.57,32.23]];
const absis = roofed(absisPlan,z(15.39),rect(3.63,28.15,6.43,28.3),z(20.21));
const towerPlan = [[-25.66,30.66],[-20.57,30.94],[-20.62,35.62],[-25.64,35.33]];
const tower = roofed(towerPlan,z(26.95),rect(-25.65,33.07,-20.59,33.24),z(topNap));
const quarterChapel = roofed([[-24.34,21.64],[-23.01,21.8],[-22.83,21.02],[-22.21,20.27],[-21.45,19.65],[-20.42,19.59],[-20.36,23.4],[-24.42,23.48]],
  z(12.41),rect(-22.44,22.26,-20.38,22.38),z(16.32));
const parishLink = [
  roofed(rect(-22.68,11.37,-11.36,18.3),z(13.78),rect(-22.55,14.4,-11.45,14.56),z(16.94)),
  roofed(rect(-8.57,11.13,1.19,20.14),z(12.34),rect(-8.44,15.2,1.07,15.37),z(13.19)),
  roofed(rect(3.5,16.62,8.97,21.39),z(12.54),rect(3.65,19.37,8.82,19.52),z(14.96)),
  prism(rect(-23.56,13.25,-21.85,15.6),base,z(12.9)),
  prism(rect(-13.81,16.2,-9.22,20.09),base,z(12.67)),
  prism(rect(1.0,11.47,6.17,17.48),base,z(12.43)),
];
const bellGable = loft(rect(2.29,27.57,3.36,29.13),rect(2.35,27.87,3.29,28.81),z(20.82),z(23.12));
const cuts = [
  ...[24.44,27.17].map(y=>niche([-24.56,y],-90,1.75,z(9.51),z(12.89),.81)),
  ...[24.18,26.53,28.83].map((y,i)=>niche([-24.58,y],-90,1.09,z(15.13),z(i===1?19.06:18.08),.77)),
  ...[32.13,34.16].map(y=>niche([-25.48,y],-90,1,z(23.79),z(26.07),.51)),
  ...[-24.47,-23.14,-21.81].map(x=>niche([x,35.34],180,.91,z(23.82),z(26.05),.53)),
  niche([-25.48,33.2],-90,1.0,z(27.32),z(28.59),.48),
  niche([-25.47,33.18],-90,1.12,z(9.41),z(11.76),.6),
  ...[-19.3,-15.18,-11.13,-7.14,-3.17,.77].flatMap((x,i)=>[
    niche([x,34.26+.2*i],180,1.01,z(10.54),z(13.88),.65),
    niche([x,21.95+.22*i],0,.98,z(16.78),z(18.38),.53),
  ]),
  niche([9.5,28.89],90,1.1,z(11.23),z(14.41),.69),
];
const church = onFootprint([nave,...outerAisles,...gabledBays,absis,tower,quarterChapel,...parishLink,bellGable],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-willibrorduskerk-klein-zundert",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Willibrorduskerk",
    "origin": [
      104229.501125,
      388018.146
    ],
    "xAxis": [
      0.458761,
      -0.8885597
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0879100000006895"
    ],
    "description": "Neoromaanse Sint-Willibrorduskerk in Klein Zundert, met asymmetrische zadeldaktoren, dwarskapjes boven de zijbeuken en een halfronde absis.",
    "realWorld": {
      "ahnGroundNapM": 9.074,
      "ahnTopNapM": 30.53,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 21.976
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0879100000006895",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/519318",
      "https://www.kleinzundert.info/nieuwe-bestemming-voor-de-kerk-van-klein-zundert",
      "https://beta.bhic.nl/verhalen/de-h-willibrorduskerk-in-klein-zundert",
      "https://christuskoningzundert.nl/klein-zundert/"
    ]
  },
});
