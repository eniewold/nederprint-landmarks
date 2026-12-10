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

const groundHeight = 6.367;
const topNap = 51.62;
// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [6.24,23.804], [6.961,16.337], [6.32,16.682], [5.843,15.979],
  [6.629,15.115], [6.626,12.05], [6.514,11.711], [5.059,13.601],
  [3.345,13.308], [1.91,12.105], [1.939,10.745], [1.554,10.705],
  [1.554,4.697], [4.934,4.802], [4.96,3.929], [5.559,3.326],
  [6.8,3.319], [6.821,0.122], [6.156,-0.56], [6.538,-0.928],
  [7.221,-0.26], [7.437,-0.241], [7.465,-1.083], [12.136,-1.073],
  [12.135,-0.104], [30.126,0.075], [30.145,-0.919], [30.67,-0.915],
  [30.655,-0.468], [36.518,-0.45], [36.514,3.22], [36.806,3.349],
  [36.429,4.231], [38.316,6.161], [39.222,5.797], [39.426,6.293],
  [38.54,6.664], [38.498,9.369], [39.504,9.792], [39.051,10.311],
  [38.312,9.988], [36.592,11.505], [36.908,12.578], [36.512,12.871],
  [36.322,16.486], [33.269,16.363], [33.213,18.177], [29.949,18.204],
  [29.972,15.839], [25.978,15.842], [25.921,16.955], [25.091,16.943],
  [25.068,15.79], [23.278,15.732], [23.193,24.535], [8.956,23.861],
  [8.803,25.364], [6.506,25.205], [6.631,23.84],
];

const nave = roofed(rect(6.39,1.88,36.75,13.32),z(17.91),rect(6.61,7.88,36.61,8.03),z(24.57));
const choirPlan = [[33.77,3.55],[36.67,4.14],[38.63,6.42],[38.6,9.52],[36.53,11.67],[33.73,12.58]];
const choir = roofed(choirPlan,z(17.6),rect(34.1,7.92,36.35,8.06),z(24.46));
const aisles = [
  roofed(rect(5.2,-.25,32.01,4.12),z(14.98),rect(5.36,3.71,31.89,3.86),z(17.97)),
  roofed(rect(5.92,11.56,30.96,16.98),z(14.54),rect(6.14,12.35,30.82,12.5),z(17.54)),
];
const annexes = [
  roofed(rect(9.11,15.75,23.34,24.59),z(10.03),rect(11.13,20.72,21.5,20.88),z(12.76)),
  prism(rect(6.18,15.71,10.06,25.39),base,z(9.9)),
  roofed(rect(29.88,12.18,36.49,18.26),z(10.22),rect(30.83,14.4,36.38,14.55),z(13.31)),
  roofed(rect(30.09,-.98,36.85,4.37),z(10.09),rect(31.44,1.51,36.69,1.65),z(13.28)),
  roofed(octagon(4.44,11.67,2.61,2.03,.82),z(10.74),rect(4.19,11.74,4.32,11.88),z(13.23)),
  prism(rect(6.73,-1.12,12.17,.39),base,z(9.69)),
];
const towerFoot = rect(1.48,4.62,7.36,10.96);
const belfry = rect(1.61,4.76,7.27,10.88);
const cap = octagon(4.46,7.91,2.61,2.8,.85);
const spireShoulder = octagon(4.45,7.97,1.25,1.29,.43);
const westTower = union([
  prism(towerFoot,base,z(28.55)),
  loft(towerFoot,belfry,z(28.47),z(29.26)),
  prism(belfry,z(29.17),z(32.16)),
  loft(belfry,cap,z(32.09),z(32.68)),
  loft(cap,spireShoulder,z(32.6),z(38.08)),
  loft(spireShoulder,rect(3.99,7.59,4.91,8.51),z(38),z(topNap)),
  loft(rect(1.61,4.76,7.27,10.88),rect(4.34,4.86,4.56,10.78),z(32.07),z(35.81)),
  loft(rect(1.61,4.76,7.27,10.88),rect(1.71,7.69,7.17,7.89),z(32.07),z(35.81)),
]);
const cuts = [
  niche([1.54,7.71],-90,1.68,z(6.61),z(11.5),.67),
  niche([1.57,7.72],-90,1.51,z(14.31),z(20.69),.59),
  ...[6.39,9.38].flatMap(y=>[
    niche([1.61,y],-90,1.07,z(29.57),z(34.43),.53),
    niche([7.21,y],90,1.07,z(29.57),z(34.43),.53),
  ]),
  ...[3.13,5.75].flatMap(x=>[
    niche([x,4.77],0,1.02,z(29.68),z(33.62),.56),
    niche([x,10.84],180,1.02,z(29.68),z(33.62),.56),
  ]),
  ...[9.79,14.24,18.69,23.09,27.56].flatMap(x=>[
    niche([x,-.06],0,1.3,z(8.76),z(14.38),.53),
    niche([x,13.3],180,1.18,z(17.68),z(20.37),.50),
  ]),
  niche([27.56,15.81],180,1.28,z(9.2),z(14.43),.57),
  ...[12.41,16.9,21.2].map((x,i)=>niche([x,24.02+.19*i],180,.98,z(7.46),z(9.66),.51)),
  niche([38.54,8.04],90,1.25,z(11.03),z(18.46),.62),
  niche([36.99,10.99],133,1.2,z(12.1),z(18.3),.65),
  niche([36.99,5.13],49,1.2,z(12.1),z(18.3),.65),
];
const church = onFootprint([nave,choir,...aisles,...annexes,westTower],cuts);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-remigiuskerk-lithoijen",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    "name": "Sint-Remigiuskerk",
    "origin": [
      160285.50725,
      423649.63825
    ],
    "xAxis": [
      0.9896308,
      0.1436346
    ],
    "groundHeight": groundHeight,
    "groundOffsetMetres": 0,
    "replacesBuildings": [
      "NL.IMBAG.Pand.0828100001488137"
    ],
    "description": "Sint-Remigiuskerk in Lithoijen met neogotische westtoren, lang driebeukig schip, veelhoekig koor en de aangebouwde Koenraadtzaal.",
    "realWorld": {
      "ahnGroundNapM": 6.367,
      "ahnTopNapM": 51,
      "estimatedSpireNapM": topNap,
      "modelHeightM": 45.253
    },
    "sources": [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001488137",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/516570",
      "https://www.monumenten.nl/monument/516570",
      "https://www.stadsarchiefoss.nl/OssData/documents/openmonumentendag%20boekje%20A6%202013.pdf#page=28",
      "https://kennis.cultureelerfgoed.nl/index.php/Complexen/516569"
    ]
  },
});
