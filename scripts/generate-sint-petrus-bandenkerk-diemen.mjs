import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -1.072;
const topNap = 32.19;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-16.052,10.186], [-16.278,8.036], [-17.083,8.121], [-17.339,5.671],
  [-18.004,5.742], [-18.56,0.467], [-17.901,0.397], [-18.172,-2.174],
  [-17.517,-2.243], [-17.765,-4.587], [-14.424,-4.94], [-14.711,-7.981],
  [-17.876,-10.567], [-16.616,-12.108], [-12.746,-9.084], [-12.307,-5.162],
  [-11.214,-5.278], [-11.34,-6.474], [-8.118,-6.813], [-8.011,-5.811],
  [4.316,-7.114], [4.159,-8.593], [9.679,-9.176], [9.453,-11.309],
  [17.03,-12.108], [17.878,-4.064], [16.887,-3.959], [17.663,3.4],
  [14.099,3.776], [14.53,7.893], [6.149,8.774], [6.035,7.705],
  [-6.317,9.134], [-6.173,10.221], [-9.229,10.627], [-9.348,9.485],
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

// BAG-as volgt een buitenmaat. Het schip en de dwarskap liggen daar circa 6° schuin op.
const skew = (part)=>part.rotate([0,0,-6]);
const nave = roof(rect(-14.45,-6.75,12.16,8.34),6.87,rect(-14.40,.63,12.15,.88),15.43);
const eastEnd = roof(rect(11.02,-6.72,12.06,8.34),7.04,rect(11.04,.59,12.04,.90),15.65);
const choir = roof(rect(10.47,-4.86,17.42,5.21),7.79,rect(11.18,.55,16.30,.85),12.75);
const transepts = [
  roof(rect(4.52,-8.18,13.91,-2.61),5.76,rect(7.18,-8.17,7.53,-2.62),11.11),
  roof(rect(4.72,4.08,14.22,9.44),5.68,rect(8.30,4.10,8.64,9.42),11.14),
];
const westwork = [
  roof(rect(-17.68,-2.35,-11.0,4.55),10.18,rect(-14.48,-2.30,-14.05,4.52),13.22),
  roof(rect(-18.08,-1.34,-14.73,3.34),6.14,rect(-18.07,.90,-14.72,1.19),11.15),
  roof(rect(-18.60,-.81,-16.57,2.32),5.97,rect(-18.57,.67,-16.55,.93),9.55),
  roof(rect(-17.50,-5.05,-12.47,-1.25),4.37,rect(-16.38,-2.43,-13.30,-1.38),6.87),
  roof(rect(-17.82,3.31,-12.30,8.44),4.74,rect(-16.40,3.32,-13.10,4.22),7.02),
  prism(rect(-9.85,7.24,-6.80,9.66),base,z(5.33)),
  prism(rect(-11.30,-7.81,-8.38,-5.68),base,z(5.22)),
];
const tower = [
  tiers([[10.43,rect(-17.21,-1.84,-11.24,4.22)],[20.17,rect(-16.52,-1.29,-11.86,3.76)],
    [21.17,rect(-16.81,-1.55,-11.59,4.03)],[22.52,rect(-16.81,-1.55,-11.59,4.03)]]),
  tiers([[22.17,rect(-16.69,-1.45,-11.69,3.97)],[22.82,rect(-17.01,-1.78,-11.37,4.27)],
    [24.05,rect(-16.35,-1.14,-12.02,3.65)],[26.12,rect(-15.35,-.28,-13.02,2.80)],
    [28.84,rect(-14.74,.65,-13.74,1.85)],[30.13,circle([-14.20,1.23],.52,8)],
    [topNap,circle([-14.20,1.23],.37,8)]]),
];
const dormers = [
  ...[-5.48,2.69].flatMap(x=>[
    roof(rect(x-.62,-4.05,x+.62,-2.15),11.14,rect(x-.10,-3.78,x+.10,-2.14),12.92),
    roof(rect(x-.62,3.75,x+.62,5.54),11.22,rect(x-.11,3.75,x+.11,5.25),13.06),
  ]),
  roof(rect(13.71,-2.98,15.08,-1.26),9.47,rect(14.28,-2.69,14.51,-1.39),11.76),
];
const cuts = [
  roundArch([-18.59,.77],-90,1.81,-.95,4.05,.77),
  rose([-18.10,1.08],-90,.78,7.58,.53),
  rose([-17.11,2.70],-90,.55,8.83,.56),
  rose([-17.50,-2.42],-90,.57,8.69,.55),
  roundArch([-17.64,-3.55],-90,1.22,-.95,3.16,.63),
  roundArch([-17.63,6.42],-90,1.27,-.95,3.35,.61),
  ...[-5.75,-1.21,3.12].flatMap(x=>[-.85,0,.85].flatMap((d,i)=>[
    roundArch([x+d,-6.75],0,.59,2.21,i===1?6.28:5.72,.47),
    roundArch([x+d,8.32],180,.59,2.21,i===1?6.28:5.72,.47),
  ])),
  ...[-.04,1.21,2.52].flatMap(y=>[
    roundArch([-16.81,y],-90,.69,20.56,22.10,.46),
    roundArch([-11.60,y],90,.69,20.56,22.10,.46),
  ]),
  ...[-15.47,-14.19,-12.87].flatMap(x=>[
    roundArch([x,-1.55],0,.69,20.56,22.10,.46),
    roundArch([x,4.02],180,.69,20.56,22.10,.46),
  ]),
  rose([-16.62,1.23],-90,.64,19.66,.52),
  rose([8.41,9.35],180,.76,7.61,.56),
  rose([7.34,-8.06],0,.76,7.62,.55),
  roundArch([8.47,9.37],180,1.38,-.88,3.87,.56),
  ...[3.08,.40,-2.43].map(y=>roundArch([17.26,y],90,1.08,3.25,8.31,.51)),
  squareNiche([12.03,.74],90,1.04,13.53,14.90,.57),
];
const sacristy = prism([[9.42,-11.37],[17.09,-12.17],[17.84,-4.02],[11.74,-3.91]],base,z(4.54));
const connector = prism([[-17.92,-10.61],[-16.61,-12.15],[-12.68,-9.10],[-12.24,-5.07],[-14.21,-4.73],[-14.72,-7.95]],base,z(3.68));
const outerCuts = [squareNiche([16.67,-9.47],88,1.12,-.45,3.63,.69)];
const church = finish(footprint,[
  ...[nave,eastEnd,choir,...transepts,...westwork,...tower,...dormers].map(skew),sacristy,connector,
],[...cuts.map(skew),...outerCuts]);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-petrus-bandenkerk-diemen",
  base,
  nodes,
  catalog: {
    name: "Sint-Petrus'-Bandenkerk",
    origin: [125824.483,483551.97],
    xAxis: [0.2181229852,0.9759212895],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0384100000004250"],
    description: "Hallenkerk met rondvensters, westwerk, vierkante klokkentoren met glooiend tentdak, transept en verlaagd koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 32.825,
      estimatedSpireNapM: topNap,
      modelHeightM: 33.262,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0384100000004250",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/509011",
      "https://www.diemernieuws.nl/algemeen/algemeen/77643/klok-sint-petrus-bandenkerk-is-al-tijdje-stil",
      "https://www.diemernieuws.nl/mensen/mensen/367173/zondagmiddag-kerstconcert-in-sint-petrus-bandenkerk",
      "https://www.dh-architectuur.nl/werk/pastorie-diemen/",
    ],
  },
});
