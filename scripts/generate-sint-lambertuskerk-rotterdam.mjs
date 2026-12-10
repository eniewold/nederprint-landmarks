import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -1.262;
const topNap = 60.65;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-25.365,3.104], [-25.371,1.603], [-26.871,1.609], [-26.87,0.76], [-25.74,0.738], [-25.736,0.061],
  [-25.512,0.059], [-25.523,-0.162], [-25.298,-0.164], [-25.297,-2.611], [-25.516,-2.623], [-25.514,-2.838],
  [-25.724,-2.853], [-25.714,-3.544], [-26.839,-3.566], [-26.834,-4.406], [-25.348,-4.395], [-25.337,-5.88],
  [-24.485,-5.869], [-24.504,-4.488], [-23.643,-4.48], [-23.637,-5.373], [-22.917,-6.115], [-22.639,-6.117],
  [-22.643,-6.458], [-22.849,-6.464], [-22.85,-8.642], [-22.635,-8.64], [-22.638,-9.39], [-23.277,-9.377],
  [-23.276,-9.925], [-22.631,-9.951], [-22.622,-10.588], [-22.093,-10.58], [-22.074,-9.954], [-19.436,-9.877],
  [-19.431,-11.242], [-18.906,-11.243], [-18.899,-10.923], [-15.41,-10.921], [-15.407,-11.244], [-14.868,-11.239],
  [-14.826,-9.946], [-11.36,-9.977], [-11.396,-11.251], [-10.848,-11.25], [-10.851,-10.927], [-7.397,-10.932],
  [-7.394,-11.255], [-6.859,-11.26], [-6.859,-11.118], [-6.855,-9.984], [-3.647,-9.958], [-3.648,-10.183],
  [-3.42,-10.175], [-3.419,-12.376], [-3.644,-12.374], [-3.647,-13.317], [-4.16,-13.836], [-3.767,-14.204],
  [-3.228,-13.674], [0.778,-13.668], [0.775,-14.859], [0.879,-14.867], [0.883,-16.618], [0.439,-17.346],
  [0.795,-17.561], [1.097,-17.034], [4.98,-17.013], [4.968,-17.567], [5.516,-17.566], [5.526,-17.044],
  [9.415,-17.036], [9.87,-17.492], [10.166,-17.2], [9.649,-16.655], [9.647,-14.98], [9.842,-15.142],
  [10.301,-15.149], [10.524,-15.375], [11.632,-14.294], [11.409,-14.067], [11.403,-13.614], [11.722,-13.513],
  [13.46,-13.515], [13.934,-13.979], [14.256,-13.675], [13.76,-13.213], [13.861,-10.312], [13.857,-9.874],
  [13.855,-9.665], [17.434,-9.461], [17.748,-10.142], [18.144,-9.953], [17.928,-9.461], [18.817,-8.584],
  [19.324,-8.771], [19.489,-8.374], [18.99,-8.168], [18.971,-6.894], [19.484,-6.708], [19.33,-6.305],
  [18.827,-6.495], [18.272,-5.935], [20.528,-5.269], [20.966,-5.88], [21.4,-5.566], [20.969,-4.936],
  [22.336,-3.108], [23.031,-3.336], [23.205,-2.835], [22.451,-2.595], [22.456,-0.268], [23.168,-0.041],
  [23.003,0.474], [22.298,0.234], [20.949,2.059], [21.387,2.661], [20.95,2.971], [20.521,2.365],
  [18.035,3.12], [18.057,6.288], [18.921,6.273], [18.915,6.479], [20.188,6.466], [20.689,7.015],
  [22.505,8.997], [19.698,11.734], [16.683,14.519], [15.526,16.119], [13.306,18.272], [12.996,17.949],
  [12.033,16.941], [11.04,15.903], [9.555,14.487], [9.338,14.26], [5.458,14.248], [5.444,14.79],
  [4.909,14.795], [4.901,14.251], [1.044,14.241], [0.514,14.727], [0.214,14.425], [0.763,13.879],
  [0.682,12.129], [0.683,10.947], [0.227,10.946], [-2.518,10.935], [-3.348,10.931], [-3.787,11.402],
  [-3.784,13.365], [-11.19,13.365], [-11.213,8.351], [-11.413,8.333], [-11.43,7.051], [-15.235,7.064],
  [-15.227,8.35], [-15.43,8.353], [-15.436,8.034], [-18.937,8.057], [-18.931,8.377], [-19.146,8.375],
  [-19.155,8.818], [-19.048,8.819], [-19.051,9.142], [-22.136,9.24], [-22.47,9.209], [-22.521,9.153],
  [-22.564,9.106], [-22.463,8.788], [-22.462,7.714], [-22.672,7.699], [-22.678,7.079], [-23.328,7.064],
  [-23.319,6.535], [-22.677,6.531], [-22.683,5.772], [-22.889,5.766], [-22.9,3.592], [-22.675,3.59],
  [-22.778,3.05], [-22.675,2.516], [-22.68,1.595], [-24.526,1.596], [-24.52,3.096],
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

const nave = roof(rect(-22.8,-6.35,20.25,3.55),13.1,rect(-22.6,-1.7,19.7,-1.40),17.85);
const choir = roof([[15.7,-6.5],[20.86,-5.1],[23.25,-2.61],[23.2,.15],[20.86,2.4],[15.7,3.6]],
  12.30,rect(15.85,-1.65,18.75,-1.4),17.83);
const transept = roof(rect(-.05,-14.2,10.05,11.6),12.65,rect(5.18,-13.95,5.48,11.55),17.86);
const transeptChapels = [
  roof(rect(-4.3,-14.25,.78,-6.0),7.25,rect(-.03,-13.95,.36,-6.24),9.9),
  roof(rect(-4.05,3.2,.8,11.5),7.25,rect(-.08,3.3,.36,11.3),9.8),
  roof(rect(.38,-17.57,10.22,-12.1),5.48,rect(.64,-13.85,9.96,-13.45),7.55),
  roof(rect(.24,10.1,10.02,14.84),5.66,rect(.55,10.18,9.78,10.47),7.35),
];
const aisles = [
  roof(rect(-23.28,-11.27,.55,-5.47),6.58,rect(-22.8,-6.55,.50,-6.30),9.91),
  roof(rect(-23.3,2.9,.7,9.35),6.40,rect(-23.16,3.0,.62,3.26),9.90),
  roof(rect(9.7,-10.25,19.75,-5.46),7.12,rect(9.8,-6.72,17.4,-6.35),9.81),
  roof(rect(9.7,2.9,19.57,8.35),6.56,rect(9.8,3.05,18.8,3.31),9.84),
];
const annexes = [
  roof([[9.03,13.50],[13.31,18.31],[22.56,9.0],[18.4,6.32],[15.9,7.19],[12.68,9.70]],
    4.12,[[13.2,14.01],[18.36,8.83],[18.03,8.31],[12.92,13.49]],7.03),
  roof(rect(-11.46,6.75,-3.40,13.44),2.70,rect(-3.85,7.10,-3.50,13.2),3.83),
  roof(rect(9.1,-14.18,14.28,-9.6),5.40,rect(9.2,-13.95,9.52,-9.8),7.59),
];
const tower = tiers([
  [-1.6,rect(-25.61,-4.47,-19.05,1.67)],
  [20.4,rect(-25.51,-4.43,-19.17,1.62)],
  [31.9,rect(-25.43,-4.42,-19.35,1.65)],
  [34.5,circle([-22.42,-1.35],3.18,8,Math.PI/8)],
  [36.75,circle([-22.42,-1.35],2.42,8,Math.PI/8)],
]);
const steeple = radial([-22.42,-1.35],8,[[35.85,2.48],[38.1,2.37],[42.85,1.78],[54.1,.94],[60.13,.50],[topNap,.45]],Math.PI/8);
const gables = [0,90,180,270].map(deg=>
  roof(rect(-1.22,-2.73,1.22,-1.77),34.45,rect(-.13,-2.68,.13,-1.75),37.7)
    .rotate([0,0,deg]).translate([-22.42,-1.35,0]));
const towerButtresses = [-4.18,1.34].map(y=>
  tiers([[-1.60,rect(-27.05,y-.48,-23.88,y+.53)],[15.40,rect(-26.6,y-.43,-23.86,y+.47)],
    [30.40,rect(-25.89,y-.39,-24.12,y+.43)],[34.7,rect(-25.44,y-.30,-24.65,y+.32)]]));
const pinnacles = [-8.0,5.59].flatMap(y=>[
  tiers([[-1.55,rect(-22.83,y-.9,-20.4,y+.86)],[9.1,rect(-22.8,y-.84,-20.45,y+.85)],
   [15.2,rect(-22.41,y-.58,-21.22,y+.60)],[17.7,rect(-22.36,y-.50,-21.33,y+.51)]]),
  radial([-21.83,y],8,[[17.14,.49],[17.78,.72],[20.65,.45]],Math.PI/8),
  hull([...ring3(rect(-22.28,Math.min(y-.58,-1.8),-21.39,Math.max(y+.58,-.89)),base),
    ...ring3(rect(-22.28,y-.58,-21.39,y+.58),z(10.3)),
    ...ring3(rect(-22.01,-1.80,-21.48,-.89),z(18.9))]),
]);
const stairSpire = radial([10.88,-14.29],8,[[-1.60,1.2],[15.9,1.12],[19.95,.46]],Math.PI/8);
const portal = arch([-25.60,-1.37],-90,2.35,.90,7.30,.65);
const roseWindow = rose([-25.46,-1.40],-90,1.30,14.55,.70);
const bellNiches = [-3.02,.16].map(y=>arch([-25.45,y],-90,1.37,23.72,31.42,.84));
const glazing = [-17.15,-13.08,-9.07,-5.14].flatMap(x=>[
  arch([x,-10.84],0,1.45,3.0,6.22,.80),
   roundArch([x,-6.31],0,1.35,10.43,12.76,.70),
  roundArch([x,3.49],180,1.35,10.4,12.71,.70),
]);
const ends = [
  arch([5.27,-16.96],0,2.87,.94,6.48,.76),
  arch([5.32,14.24],180,2.96,1.1,6.60,.76),
  rose([5.34,-13.70],0,1.32,12.95,.61),
  rose([5.31,11.16],180,1.30,12.92,.62),
  arch([22.36,-1.33],90,1.38,4.52,10.9,.65),
  arch([21.31,1.91],55,1.2,4.49,10.6,.68),
  arch([21.31,-4.49],124,1.2,4.49,10.6,.68),
];
const church = finish(footprint,[nave,choir,transept,...transeptChapels,...aisles,...annexes,tower,steeple,
  ...gables,...towerButtresses,...pinnacles,stairSpire],[portal,roseWindow,...bellNiches,...glazing,...ends]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-lambertuskerk-rotterdam",
  base,
  nodes,
  catalog: {
    name: "Sint-Lambertuskerk",
    origin: [94923.27,437220.392],
    xAxis: [0.9316912276,0.3632512305],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0599100000658762"],
    description: "Neogotische kruisbasiliek in Kralingen, met een hoge achtzijdige naaldspits, zijbeuken en een vijfzijdig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 60.293,
      estimatedSpireNapM: topNap,
      modelHeightM: 61.912,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000658762",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/506428",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.huurmanbouwhistorie.nl/projecten/bouwhistorische-verkenning-lambertuskerk-kralingen",
      "https://www.monumenten.nl/monument/506428",
    ],
  },
});
