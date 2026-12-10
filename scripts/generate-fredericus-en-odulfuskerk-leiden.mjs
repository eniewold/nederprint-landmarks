import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.722;
const topNap = 16.26;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [9.972,-3.568], [9.988,-0.647], [12.215,-0.649], [12.213,1.964],
  [9.879,1.966], [9.883,4.893], [-8.055,4.893], [-8.055,2.473],
  [-9.25,2.478], [-9.314,-5.096], [-10.866,-5.095], [-10.892,-8.285],
  [-8.637,-8.286], [-8.758,-7.086], [-6.069,-7.088], [-6.068,-3.56],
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

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}

const nave=roof([[-9.37,-3.70],[10.01,-3.66],[9.93,4.95],[-8.04,4.96],[-8.04,2.47],[-9.39,2.51]],
 8.44,rect(-9.18,.16,9.97,.81),12.63);
const northGable=roof(rect(8.92,-3.62,10.05,4.95),8.62,rect(8.95,.08,10.01,.92),12.76);
const entrance=roof(rect(9.41,-.72,12.26,2.04),4.63,rect(9.46,.26,12.20,.77),6.13);
const apse=roof(rect(-9.37,-3.13,-7.96,2.55),6.02,rect(-9.33,.29,-8.01,.81),8.68);
const connector=roof([[-10.95,-8.35],[-8.59,-8.35],[-8.62,-7.12],[-5.98,-7.12],[-5.99,-3.43],[-9.37,-3.43],[-9.42,-5.08],[-10.94,-5.08]],
 4.12,rect(-9.33,-4.57,-6.13,-3.89),4.78);
const dormer=roof(rect(1.26,-3.63,6.48,-1.49),8.66,rect(4.02,-3.59,4.57,-1.53),11.49);
const bell=radial([.93,.52],8,[[11.55,.83],[13.46,.82],[14.40,.72],[14.91,.76],
 [15.32,.66],[15.79,.51],[topNap,.45]],Math.PI/8);
const cuts=[
 ...[-5.46,-2.13,1.17,4.54,7.69].map((x,i)=>roundArch([x,4.78],180,[1.55,1.18,1.19,1.20,1.58][i],3.80,8.03,.59)),
 ...[-.62,.49,1.60].map((y,i)=>roundArch([9.84,y],90,i===1?.92:.73,7.64,i===1?10.77:9.85,.56)),
 roundArch([10.88,1.86],180,1.06,1.17,4.11,.60),
 ...[.11,1.10].map(y=>roundArch([12.12,y],90,.68,2.79,4.37,.47)),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return squareNiche([.93+.68*Math.cos(t),.52+.68*Math.sin(t)],a,.53,13.66,14.59,.31);}),
];
const church=finish(footprint,[nave,northGable,entrance,apse,connector,dormer,bell],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "fredericus-en-odulfuskerk-leiden",
  base,
  nodes,
  catalog: {
    name: "Fredericus en Odulfuskerk",
    origin: [94216.864,463064.707],
    xAxis: [0.3679279598,0.9298542985],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0546100000061104"],
    description: "Oud-katholieke zaalkerk uit 1925 met een dakruiter met helmdak, aangebouwd noordportaal en vijf rondboogvensters aan de westzijde.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 16.263,
      estimatedSpireNapM: topNap,
      modelHeightM: 15.538,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000061104",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/515053",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.monumenten.nl/monument/515053",
      "https://oudkatholiek.nl/nieuws/2026/02/parochie-in-the-picture-leiden/",
    ],
  },
});
