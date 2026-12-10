import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.628;
const topNap = 27.78;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-13.369,2.603], [-14.21,2.606], [-14.212,1.725], [-13.371,1.722],
  [-13.382,-1.848], [-14.223,-1.845], [-14.226,-2.675], [-13.385,-2.678],
  [-13.386,-6.397], [-12.627,-6.409], [-12.604,-5.5], [-9.563,-5.578],
  [-9.587,-6.549], [-8.707,-6.571], [-8.683,-5.571], [-2.375,-5.76],
  [-2.397,-6.721], [-1.478,-6.743], [-1.455,-5.773], [1.165,-5.851],
  [1.142,-6.811], [2.083,-6.834], [2.106,-5.873], [4.875,-5.942],
  [4.853,-6.903], [5.742,-6.925], [5.765,-5.964], [8.555,-6.104],
  [8.593,-6.844], [9.402,-6.805], [9.195,-2.906], [15.715,-2.785],
  [15.715,-2.894], [16.514,-2.878], [16.452,3.194], [15.682,3.186],
  [15.682,3.075], [9.242,2.924], [9.244,6.654], [8.463,6.657],
  [8.46,5.737], [5.471,5.737], [5.462,6.657], [4.613,6.648],
  [4.621,5.739], [1.91,5.737], [1.912,6.647], [1.042,6.65],
  [1.04,5.74], [-1.68,5.738], [-1.688,6.647], [-2.527,6.65],
  [-2.529,5.741], [-5.639,5.729], [-5.637,6.65], [-6.507,6.643],
  [-6.499,5.732], [-8.979,5.729], [-8.977,6.639], [-9.727,6.641],
  [-9.729,5.731], [-12.639,5.73], [-12.647,6.641], [-13.367,6.643],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function tiers(levels) {
  return union(levels.slice(1).map(([high, top], index) => {
    const [low, bottom] = levels[index];
    return hull([...ring3(bottom, Math.max(base, z(low))), ...ring3(top, z(high))]);
  }));
}

function radial(center, sides, levels, phase = 0) {
  return tiers(levels.map(([nap, radius]) => [nap, circle(center, radius, sides, phase)]));
}

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof(rect(-13.50,-5.95,9.42,5.86),6.02,rect(-13.48,-.10,9.39,.14),15.15);
const endGables = [
  roof(rect(-13.55,-6.02,-12.97,5.89),6.02,rect(-13.54,-.22,-12.99,.23),15.95),
  roof(rect(8.81,-6.04,9.40,5.83),6.02,rect(8.84,-.12,9.39,.16),15.34),
];
const vestry = roof(rect(8.99,-3.04,16.60,3.27),4.52,rect(9.0,.04,16.58,.22),7.34);
const buttresses = [
  ...[-12.98,-9.16,-1.9,1.64,5.28,8.94].map(x=>
    roof(rect(x-.48,-7.03,x+.48,-5.46),4.68,rect(x-.47,-5.79,x+.47,-5.55),6.0)),
  ...[-12.98,-9.34,-6.05,-2.14,1.48,5.0,8.86].map(x=>
    roof(rect(x-.48,5.45,x+.48,6.78),4.75,rect(x-.47,5.47,x+.47,5.72),5.99)),
];
const bell = [
  prism(rect(-11.56,-2.41,-7.26,2.38),z(10.17),z(19.72)),
  tiers([[19.32,rect(-11.56,-2.41,-7.26,2.38)],[20.15,rect(-11.57,-2.41,-7.25,2.38)],
    [21.37,circle([-9.43,-.02],1.39,8,Math.PI/8)]]),
  radial([-9.43,-.02],8,[[20.71,1.39],[23.46,1.05],[25.83,.63],[topNap,.41]],Math.PI/8),
];
const cuts = [
  ...[-10.6,-9.42,-8.25].flatMap(x=>[
    arch([x,-2.44],0,.69,17.41,19.41,.57),
    arch([x,2.42],180,.69,17.41,19.41,.57),
  ]),
  ...[-1.27,0,1.27].flatMap(y=>[
    arch([-11.58,y],-90,.69,17.41,19.41,.55),
    arch([-7.24,y],90,.69,17.41,19.41,.55),
  ]),
  ...[-10.79,-7.52,-3.72,-.16,3.38,7.17].flatMap(x=>[
    arch([x,-5.93],0,1.32,1.36,5.76,.52),
    arch([x,5.79],180,1.32,1.36,5.79,.52),
  ]),
  arch([-13.42,.0],-90,1.59,.05,4.35,.67),
  ...[11.33,14.18].flatMap(x=>[
    squareNiche([x,-2.86],1,.86,.54,3.54,.56),
    squareNiche([x,3.05],181,.86,.54,3.54,.56),
  ]),
  squareNiche([16.46,.0],90,1.14,-.34,3.62,.65),
];
const church = finish(footprint,[nave,...endGables,vestry,...buttresses,...bell],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "protestantse-kerk-benningbroek",
  base,
  nodes,
  catalog: {
    name: "Protestantse Kerk (Witte Kerkje)",
    origin: [131338.708,523846.644],
    xAxis: [0.9999955,0.00299999],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0420100000006908"],
    description: "Het Witte Kerkje in Benningbroek met spitsboogramen, steunberen, klokkentoren op het schip en een lage consistorie aan de oostzijde.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 27.637,
      estimatedSpireNapM: topNap,
      modelHeightM: 28.408,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000006908",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30680",
      "https://www.pg-hetvierkant.nl/kerk_benningbroek_1/",
      "https://westfriesgenootschap.nl/het-witte-kerkje-van-benningbroek",
      "https://www.lijnendoordetijd.nl/wp-content/uploads/2022/06/kroniek2019.pdf#page=2",
      "https://www.nhnieuws.nl/nieuws/286163/weeff-spotlight-het-witte-kerkje-van-benningbroek"
    ],
  },
});
