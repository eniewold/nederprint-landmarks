import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 6.552;
const topNap = 41.2;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-19.487,9.329], [-19.488,4.405], [-20.086,3.861], [-19.754,3.496],
  [-20.968,2.393], [-22.093,2.392], [-22.094,1.373], [-21.408,1.373],
  [-21.409,-1.328], [-22.092,-1.327], [-22.091,-1.952], [-23.017,-1.951],
  [-23.016,-9.463], [-19.379,-10.239], [-19.071,-8.8], [19.195,-8.898],
  [19.193,-9.571], [20.598,-9.574], [20.601,-8.761], [20.011,-8.76],
  [20.022,-4.332], [20.602,-4.334], [20.604,-3.692], [23.619,-3.698],
  [23.619,3.788], [20.515,3.787], [20.514,4.451], [19.944,4.45],
  [19.944,9.329],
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

const nave = roof(rect(-14.63,-9.41,20.62,9.43),18.86,rect(-8.04,-.05,20.59,.48),28.40);
const front = roof(rect(18.64,-9.42,20.62,9.41),18.88,rect(18.65,-.14,20.60,.55),29.37);
const apsePlan = [[-11.35,-4.50],[-17.63,-4.50],[-21.45,-2.14],[-22.20,0],[-21.45,2.52],[-17.63,4.55],[-11.35,4.55]];
const apse = roof(apsePlan,17.92,rect(-13.89,-.06,-8.23,.47),28.34);
const sacristies = [
  prism(rect(-23.09,-10.36,-13.80,-3.68),base,z(11.53)),
  prism(rect(-19.58,4.32,-13.71,9.42),base,z(11.87)),
  prism(rect(-23.10,-9.54,-19.09,-1.80),base,z(10.49)),
];
const tower = [
  tiers([[6.40,rect(17.80,-4.41,23.69,4.46)],[26.10,rect(18.45,-4.19,23.69,4.23)],
    [29.16,rect(19.15,-3.46,23.67,3.54)],[30.97,rect(19.67,-2.44,23.58,2.63)],
    [33.01,rect(19.67,-2.44,23.58,2.63)]]),
  ...[-1,1].flatMap(side=>[
    roof(rect(20.20,side<0?-2.49:1.75,23.41,side<0?-1.60:2.61),32.16,
      rect(21.33,side<0?-2.42:1.80,22.17,side<0?-1.66:2.58),34.88),
    roof(rect(side<0?19.60:22.64,-2.46,side<0?20.43:23.62,2.65),32.30,
      rect(side<0?19.66:22.69,-.22,side<0?20.38:23.57,.48),34.88),
  ]),
  radial([21.73,.14],8,[[32.13,1.98],[32.66,2.20],[34.14,2.04],[38.08,.94],[40.72,.47],[topNap,.36]],Math.PI/8),
];
const buttresses = [
  ...[-13.55,-6.84,-.32,6.27,12.77,19.65].flatMap(x=>[-1,1].map(side=>
    roof(rect(x-.44,side<0?-9.62:8.60,x+.44,side<0?-8.42:9.41),15.90,
      rect(x-.40,side<0?-9.16:8.80,x+.40,side<0?-8.59:9.11),18.22))),
];
const dormers = [-5.64,10.96].flatMap(x=>[-1,1].map(side=>
  roof(rect(x-.63,side<0?-6.34:4.30,x+.63,side<0?-4.12:6.49),22.54,
    rect(x-.11,side<0?-6.02:4.38,x+.11,side<0?-4.17:6.26),24.98)));
const ridgeFinial = radial([-13.15,.20],8,[[25.47,.66],[27.50,.66],[28.51,.49],[29.24,.39]],Math.PI/8);
const cuts = [
  arch([23.61,.14],90,2.47,6.52,10.98,.72),
  arch([23.61,.14],90,2.01,12.13,18.26,.61),
  ...[-6.71,6.64].flatMap(y=>[
    arch([20.01,y],90,1.35,6.56,10.02,.58),
    arch([20.00,y],90,1.48,11.38,17.90,.59),
  ]),
  ...[-10.01,-3.57,2.98,9.57,16.33].flatMap(x=>[
    arch([x,-8.84],0,1.81,10.27,17.64,.57),
    arch([x,9.32],180,1.82,10.28,17.68,.56),
  ]),
  arch([-21.40,-1.13],-90,1.18,13.07,17.16,.52),
  arch([-22.08,.14],-90,1.09,12.53,17.51,.60),
  arch([-20.40,2.96],-52,1.08,13.04,17.20,.55),
  squareNiche([-22.99,-5.57],-90,1.00,6.54,10.03,.54),
  squareNiche([-19.47,6.86],-90,1.02,6.55,10.11,.57),
  ...[0,90,180,270].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return arch([21.63+1.94*Math.cos(angle),.11+2.52*Math.sin(angle)],a,1.12,30.23,32.36,.52);
  }),
  rose([23.57,.02],90,.58,28.22,.55),
];
const church = finish(footprint,[nave,front,apse,...sacristies,...tower,...buttresses,...dormers,ridgeFinial],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-agneskerk-egmond-aan-zee",
  base,
  nodes,
  catalog: {
    name: "Sint-Agneskerk",
    origin: [103355.38,514832.85],
    xAxis: [0.2804372278,-0.9598723672],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0373100000017406"],
    description: "Oud-katholieke kerk met vijf traveeën, twee sacristieën, vijfzijdig koor en een achtzijdige torenspits.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 41.006,
      estimatedSpireNapM: topNap,
      modelHeightM: 34.648,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000017406",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/515972",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/515972",
      "https://streekstadcentraal.nl/60152149-samen-zingen-in-de-oud-katholieke-kerk-van-egmond-aan-zee",
      "https://www.ab-in-den-urlaub.de/magazin/reisetipps/egmond-aan-zee/",
    ],
  },
});
