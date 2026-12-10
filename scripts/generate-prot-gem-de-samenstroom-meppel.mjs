import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.739;
const topNap = 29.62;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [5.417,18.943], [-7.162,18.914], [-7.145,13.034], [-8.693,13.054], [-8.638,18.86], [-14.33,18.811],
  [-14.323,0.823], [-14.704,0.825], [-14.545,-11.51], [-8.388,-11.422], [-8.448,-7.749], [-6.993,-7.78],
  [-7.016,-14.792], [-7.324,-14.793], [-7.336,-18.213], [-5.047,-18.221], [-5.038,-18.008], [-3.97,-18.033],
  [-3.994,-23.287], [2.026,-23.318], [2.025,-23.113], [4.156,-23.17], [4.158,-23.455], [10.18,-23.426],
  [10.236,-9.271], [4.316,-9.178], [4.366,-5.735], [5.232,-5.741], [5.253,-2.617], [8.466,-2.658],
  [8.741,-2.366], [8.711,0.264], [18.318,0.213], [18.718,-0.193], [18.994,0.08], [19.169,0.253],
  [18.766,0.675], [18.79,3.053], [19.173,3.462], [18.633,4.039], [18.635,4.712], [18.312,4.723],
  [18.308,8.362], [18.634,8.364], [18.641,8.894], [18.3,8.914], [18.308,9.572], [18.438,9.568],
  [19.045,10.173], [19.051,11.025], [18.445,11.647], [18.333,11.672], [18.321,12.538], [18.57,12.809],
  [18.294,13.098], [18.124,12.901], [8.624,12.88], [8.66,15.672], [5.402,15.713],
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

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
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

const nave = roof(rect(-10.52,-1.23,18.42,14.46),9.87,rect(-10.02,6.42,18.30,6.68),16.24);
const transept = roof(rect(-7.74,-6.15,7.23,19.01),10.28,rect(-1.11,-3.15,-.76,16.44),16.34);
const gableEnds = [
  roof(rect(-7.16,15.79,5.50,18.98),11.09,rect(-1.22,15.83,-.69,18.88),16.33),
  roof(rect(-7.74,-6.10,4.90,-2.31),10.74,rect(-1.14,-3.36,-.72,-2.30),16.33),
];
const aisles = [
  roof(rect(-14.76,.39,-9.62,18.92),5.87,rect(-10.64,.63,-10.31,18.16),8.25),
  roof(rect(4.14,-2.85,9.12,.66),8.82,rect(4.4,.15,8.85,.40),11.80),
  roof(rect(5.19,12.61,8.75,15.74),9.58,rect(5.5,12.83,6.10,15.61),11.05),
];
const foyer = prism(rect(-7.39,-23.48,10.29,-7.76),base,z(8.27));
const lowLink = prism(rect(-14.76,-11.61,-6.82,1.13),base,z(6.11));
const link = prism(rect(-8.57,-15.86,5.23,.52),base,z(4.96));
const sideAnnex = roof(rect(-4.28,-8.51,5.28,-4.88),4.99,rect(-4.07,-5.90,5.07,-5.72),6.37);
const stair = prism(rect(1.63,-17.94,4.69,-15.01),base,z(10.90));
const tower = tiers([
  [1.40,rect(14.98,.24,18.88,4.47)],
  [10.33,rect(15.15,.28,18.83,4.43)],
  [16.74,rect(15.27,.41,18.82,4.30)],
  [17.36,rect(15.37,.55,18.72,4.13)],
  [19.72,rect(15.49,.62,18.70,3.98)],
  [20.24,rect(15.74,.77,18.53,3.71)],
]);
const steeple = radial([17.10,2.13],8,[[20.05,1.46],[21.60,1.36],[24.25,.84],[28.10,.47],[topNap,.45]],Math.PI/8);
const secondTower = tiers([
  [1.40,rect(16.81,9.56,19.08,11.86)],
  [12.42,rect(16.85,9.58,19.07,11.82)],
  [15.76,rect(16.91,9.68,19.02,11.72)],
  [19.66,circle([17.96,10.67],.45,8,Math.PI/8)],
]);
const cuts = [
  arch([18.70,2.28],90,1.57,2.31,6.37,.75),
  rose([18.47,6.42],90,1.31,9.80,.68),
  rose([18.63,2.22],90,.73,16.71,.56),
  arch([18.65,2.22],90,1.02,17.74,19.38,.49),
  arch([18.78,10.66],90,.96,12.35,15.27,.51),
  roundArch([7.28,-2.61],0,1.63,4.41,9.05,.70),
  roundArch([12.46,.24],0,1.63,4.41,9.05,.74),
  ...[-4.34,2.52].map(x=>roundArch([x,18.90],180,1.56,3.34,8.86,.66)),
  roundArch([6.46,15.69],180,1.54,3.34,8.71,.65),
  ...[10.47,15.02].map(x=>roundArch([x,12.88],180,1.59,3.34,8.86,.66)),
  roundArch([-.90,18.88],180,2.43,4.34,12.41,.63),
  rose([-.92,-5.79],0,1.13,11.42,.51),
  roundArch([.25,-23.32],0,3.12,2.12,5.81,.69),
  squareNiche([7.21,-23.36],0,1.78,2.20,5.30,.53),
  roundArch([-6.43,-18.17],0,1.57,2.19,5.64,.53),
];
const church = finish(footprint,[nave,transept,...gableEnds,...aisles,foyer,lowLink,link,sideAnnex,stair,tower,steeple,secondTower],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "prot-gem-de-samenstroom-meppel",
  base,
  nodes,
  catalog: {
    name: "De Samenstroom",
    origin: [209353.39,523534.761],
    xAxis: [-0.0139621803,0.999902524],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0119100000000308"],
    description: "Neogotische kruiskerk aan de Groenmarkt met twee ongelijk hoge torens en een moderne ontmoetingsvleugel.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 29.457,
      estimatedSpireNapM: topNap,
      modelHeightM: 27.881,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000000308",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.hulsarchitecten.nl/2022/06/02/opening-de-samenstroom-meppel/",
      "https://www.pgmeppel.nl/oude-kerk/",
      "https://api1.ibabs.eu/publicdownload.aspx?id=8da4ec12-0a85-43cc-822f-67fc2120fbde&site=Meppel#page=35",
    ],
  },
});
