import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 5.016;
const topNap = 44.6;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-24.524,14.606], [-24.002,14.112], [-24.673,12.22], [-25.343,12.17],
  [-25.319,11.525], [-24.621,11.51], [-23.767,9.749], [-24.203,9.242],
  [-23.795,8.873], [-23.779,8.609], [-24.54,8.554], [-24.632,9.854],
  [-25.699,9.78], [-25.644,8.472], [-26.949,8.398], [-26.887,7.298],
  [-25.563,7.376], [-25.54,6.928], [-25.139,6.701], [-24.96,3.657],
  [-25.327,3.396], [-25.304,2.958], [-26.615,2.873], [-26.56,1.79],
  [-25.598,1.675], [-25.518,0.403], [-23.98,0.517], [-24.077,1.665],
  [-21.452,1.729], [-20.994,-3.651], [-18.46,-3.524], [-18.354,-4.38],
  [-17.555,-4.477], [-17.657,-3.475], [-13.746,-3.152], [-13.706,-4.046],
  [-12.964,-4.09], [-13.05,-3.22], [-10.781,-3.142], [-10.231,-8.63],
  [-10.978,-8.675], [-10.796,-11.709], [-8.052,-11.545], [-7.858,-13.601],
  [-5.874,-13.477], [-5.859,-13.712], [2.545,-13.21], [2.893,-19.015],
  [2.396,-19.046], [2.75,-24.958], [20.475,-23.896], [20.127,-18.116],
  [18.539,-18.211], [18.471,-16.689], [19.605,-16.639], [19.273,-11.072],
  [10.169,-11.64], [9.945,-7.75], [15.061,-7.432], [14.691,-1.088],
  [14.852,-0.934], [15.11,-0.619], [15.299,-0.295], [15.385,-0.1],
  [15.495,0.25], [15.535,0.46], [15.526,1.256], [15.428,1.644],
  [15.17,2.189], [14.488,2.912], [16.746,3.018], [17.127,2.229],
  [17.721,2.53], [17.343,3.299], [19.43,5.747], [20.278,5.432],
  [20.475,6.064], [19.651,6.365], [19.466,9.592], [20.239,9.96],
  [19.966,10.562], [19.162,10.124], [16.79,12.303], [17.053,13.158],
  [16.453,13.351], [16.172,12.534], [13.294,12.317], [13.775,13.91],
  [14.673,14.032], [14.616,14.647], [13.731,14.591], [12.861,16.369],
  [13.448,17.05], [12.958,17.459], [12.371,16.819], [10.525,17.432],
  [10.454,18.332], [9.829,18.313], [9.941,17.453], [9.211,16.921],
  [8.376,18.728], [-0.996,18.163], [-3.07,19.252], [-3.113,19.85],
  [-3.753,19.806], [-3.715,19.185], [-5.525,17.925], [-6.1,18.189],
  [-6.361,17.603], [-5.884,17.366], [-5.753,15.684], [-19.3,14.871],
  [-21.131,15.58], [-21.177,16.229], [-21.812,16.166], [-21.788,15.489],
  [-23.606,14.651], [-24.088,15.073],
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

function niche([x,y], direction, width, lo, hi, depth, outside = 0.83, square = false) {
  const half = width / 2;
  if (square) {
    // De bovenzijde loopt terug naar binnen om steunvrij te blijven.
    const corners = [-depth,outside].flatMap(d => [
      [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
    ]);
    return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
  }
  const shoulder = z(hi) - 1.15 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, outside).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const nave = roof([[-21.08,.29],[15.4,1.94],[16.19,13.07],[-20.87,11.67]],18.98,
  [[-20.95,5.48],[15.48,7.36],[15.48,7.56],[-20.94,5.68]],26.11);
const transept = [
  roof([[-.30,-4.55],[11.52,-4.53],[10.61,8.29],[-1.24,8.1]],18.82,
    [[4.71,-4.44],[4.92,-4.44],[4.35,8.25],[4.13,8.25]],26.51),
  roof([[-2.92,7.21],[10.77,7.76],[8.49,18.86],[-1.08,18.35]],17.53,
    [[4.08,7.34],[4.28,7.37],[3.55,18.68],[3.34,18.67]],26.28),
];
const choir = roof([[10.36,2.38],[16.95,2.88],[19.63,5.72],[20.54,6.37],[20.24,9.98],
  [17.02,12.31],[12.05,12.68],[10.26,9.41]],18.39,rect(10.21,7.21,15.37,7.47),26.44);
const aisles = [
  roof(rect(-21.29,-4.53,.81,4.52),12.54,rect(-21.21,1.54,.6,1.77),15.23),
  roof(rect(-20.2,9.35,.04,16.9),12.35,rect(-20.08,10.15,-.03,10.36),15.31),
  roof(rect(6.78,-8.07,15.12,-.55),11.20,rect(10.83,-5.1,11.05,-.65),16.27),
  roof([[9.42,12.11],[14.78,12.16],[13.88,15.13],[12.03,17.41],[9.67,18.20],[8.51,16.22]],
    10.63,rect(10.40,13.42,10.59,14.31),18.54),
  radial([-21.70,12.20],10,[[5.01,2.9],[11.06,2.9],[18.54,.44]]),
  radial([13.29,1.17],10,[[4.94,2.25],[11.64,2.25],[17.31,.45]]),
  radial([-3.78,17.65],8,[[4.97,2.18],[10.34,2.18],[15.54,.42]]),
];
const rectory = [
  roof([[2.37,-24.99],[20.51,-24.05],[20.14,-17.32],[2.28,-17.82]],13.03,
    [[2.37,-21.04],[20.37,-20.07],[20.39,-19.83],[2.39,-20.81]],18.06),
  prism([[2.87,-18.95],[20.08,-18.05],[19.70,-11.03],[10.12,-11.38],[9.96,-7.72],[3.96,-8.08]],base,z(14.20)),
  roof([[-7.91,-13.75],[5.29,-13.09],[5.13,-7.60],[-6.93,-7.97]],10.74,
    [[-6.49,-11.04],[5.08,-10.51],[5.16,-10.33],[-6.51,-10.87]],13.41),
  prism([[-10.99,-11.74],[-5.96,-11.51],[-5.83,-8.91],[-.0,-8.87],[.21,-3.22],[-10.71,-3.40]],base,z(8.43)),
  prism(rect(4.85,-11.97,10.24,-7.61),base,z(9.14)),
  roof(rect(2.42,-18.91,5.8,-11.41),10.78,rect(4.41,-18.54,4.6,-11.57),14.18),
];
const towerFoot = [[-26.97,1.63],[-18.43,2.08],[-18.06,9.87],[-26.85,9.2]];
const towerUpper = [[-25.82,1.81],[-18.67,2.23],[-18.58,9.14],[-25.72,8.68]];
const shafts = [
  prism(towerFoot,base,z(22.90)),
  tiers([[22.53,towerFoot],[23.41,towerUpper],[31.69,towerUpper]]),
  tiers([[31.17,towerUpper],[31.68,towerUpper],[33.65,circle([-22.19,5.51],2.42,8,Math.PI/8)]]),
  radial([-22.19,5.51],8,[[32.7,2.28],[35.45,1.98],[40.18,1.12],[topNap,.41]],Math.PI/8),
  radial([3.95,7.07],8,[[24.48,1.21],[28.33,1.21],[29.16,1.34],[30.07,1.30],[34.14,.86],[38.83,.41]],Math.PI/8),
];
const recesses = [
  niche([-25.51,5.18],-90,2.60,6.12,12.88,.75),
  niche([-25.51,5.18],-90,1.96,15.81,22.64,.72),
  ...[3.80,6.69].map(y=>niche([-25.6,y],-90,1.03,26.80,30.77,.57)),
  ...[-23.66,-20.42].map(x=>niche([x,8.95],178,1.14,27.01,30.79,.61)),
  ...[-17.18,-12.56,-8.12].flatMap(x=>[
    niche([x,15.73+.06*(x+6)],183,1.42,8.68,12.14,.54),
    niche([x,.88+.05*(x+20)],3,1.62,15.97,18.78,.63),
  ]),
  ...[-17.18,-12.56].map(x=>niche([x,-3.64],3,1.42,8.68,12.06,.53)),
  niche([3.98,18.56],183,2.80,10.82,18.73,.73),
  niche([19.58,7.94],86,1.42,11.85,17.96,.68),
  niche([17.94,11.44],130,1.42,11.85,17.96,.56),
  niche([17.98,4.28],43,1.42,11.85,17.96,.58),
  ...[-22.44,-20.3,-17.74,-14.53,-12.39].flatMap(y=>[
    niche([20.24+(y+23.8)*-.066,y],86,1.06,6.78,10.18,.67,.91,true),
    niche([20.24+(y+23.8)*-.066,y],86,1.04,10.83,13.14,.66,.85,true),
  ]),
];
const church = finish([nave,...transept,choir,...aisles,...rectory,...shafts],recesses);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "heilige-maria-boodschapkerk-zegge",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Heilige Maria Boodschapkerk",
    origin: [94575.847,396696.575],
    xAxis: [0.96728218,-0.25370296],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0840100000275917"],
    description: "Neogotische kruiskerk in Zegge met westtoren, hoge vieringruiter en vijfzijdig koor aan de straat. De pastorie en verbindingsvleugel zijn erbij gemodelleerd.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 34.443,
      estimatedSpireNapM: topNap,
      modelHeightM: 39.584,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0840100000275917",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/525725",
      "https://kennis.cultureelerfgoed.nl/index.php/Complexen/517055",
      "https://www.debonthvanhulten.nl/nl/projecten/vieringtoren-van-de-maria-boodschapkerk",
      "https://www.bndestem.nl/rucphen/historische-kerk-op-de-zeg-dreigt-te-sluiten-financiele-zorgen-drukken-zwaar-op-parochie~aa694b50/"
    ],
  },
});
