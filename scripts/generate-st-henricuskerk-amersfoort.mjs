// Sint-Henricuskerk in het Soesterkwartier. +X loopt van de westtoren
// naar het koor. De kappen zijn gereconstrueerd uit BAG en AHN.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "st-henricuskerk-amersfoort";
const origin = [154015,463312];
const angle = -16.933974316 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.26;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west,east,south,north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  },prism(outline,base,40));
}

const naveRoof = [[0,-1.139,31.644],[-0.006,1.143,28.31]];
const nave = roofed(foot(-19.42,7.89,-6.84,9.52),naveRoof);
const westHall = roofed([[-24.12,-4.18],[-18.79,-4.18],[-18.79,7.27],[-24.12,7.03]],
  [[0.003,-1.132,26.301],[-0.003,1.154,22.979]]);
const choirBay = roofed(foot(6.78,15.46,-3.55,5.51),
  [[-0.018,1.175,28.412],[0.007,-1.160,31.619],[-1.779,0.006,53.448]]);
const southAisle = roofed(foot(-19.24,-0.91,-8.99,-6.58), [[0,0.528,17.282]]);
const northAisle = roofed(foot(-20.11,-2.47,9.12,11.94), [[0.001,-0.529,18.836]]);

const southTransept = roofed([[-0.91,-13.94],[14.93,-13.94],[15.27,-6.90],[15.16,0.45],[-0.96,0.48]],
  [[1.145,-0.006,21.942],[-1.135,-0.013,37.835],[-0.001,1.188,37.42]]);
const northTransept = roofed([[-0.93,2.14],[15.09,2.14],[15.09,17.91],[6.79,17.96],[6.79,16.98],[-0.91,16.96]],
  [[1.134,-0.008,22.004],[-1.139,0.018,37.887],[-0.005,-1.185,40.964]]);

const apse = roofed([[14.83,-2.70],[22.19,-3.27],[24.04,-2.54],[26.10,-0.46],
  [26.38,0.12],[26.33,2.95],[26.08,3.56],[24.04,5.58],[23.44,5.83],[14.93,5.56]],
  [[-0.007,1.452,25.1],[0.008,-1.469,29.199],[-0.950,-1.069,49.358],
   [-1.131,0.889,50.501],[-1.603,0.033,62.931]]);
const northChapel = roofed([[10.12,4.84],[18.79,4.87],[21.00,5.83],[20.54,7.43],
  [20.19,7.98],[18.71,9.27],[17.22,9.76],[10.14,9.79]],
  [[0.004,1.197,20.117],[-0.032,-1.597,36.611],[-1.045,1.07,38.054],[-1.348,-0.375,51.205]]);
const southChapel = roofed([[10.22,-7.10],[17.61,-7.10],[19.17,-5.62],[19.51,-4.15],
  [18.72,-2.12],[16.65,-0.79],[10.29,-1.51]],
  [[-0.055,1.601,32.171],[0.004,-1.730,22.382],[-1.210,0.650,48.361],[-1.372,-0.863,47.612]]);

const baptistery = roofed([[-24.29,9.58],[-24.29,11.32],[-22.92,12.97],[-22.52,13.11],
  [-20.77,13.11],[-20.37,12.95],[-19.32,11.91],[-19.32,9.27],[-22.06,7.08],[-22.76,7.81]],
  [[0.038,-1.594,33.772],[1.004,0.818,29.017],[1.469,-0.598,54.429],
   [-1.820,-0.584,-16.365],[-1.116,1.509,-23.003]]);

const northWingLow = roofed(foot(6.76,15.35,16.52,19.96), [[-0.004,-0.022,10.356]]);
const northWing = roofed([[14.92,9.22],[18.72,9.22],[18.73,19.96],[14.92,19.96]],
  [[-0.021,-0.003,12.689]]);
const southWing = roofed(foot(16.46,24.20,-13.94,-6.44),
  [[1.217,0.016,-9.748],[-1.255,0.003,42.245],[-0.001,-0.935,7.746]]);
const sideRoof = roofed(foot(14.84,19.57,-13.94,-8.64),
  [[0.093,1.334,27.534],[0.058,-1.346,-1.533]]);
const southPassage = roofed(foot(18.19,23.91,-7.15,-3.42), [[-0.021,0.009,11.509]]);

const sideConnection = roofed(foot(14.70,16.76,-8.80,-6.82), [[0.003,0.008,12.85]]);
const baptisteryConnection = roofed(foot(-22.15,-19.18,7.01,9.30), [[0.46,0.007,22.515]]);

const towerWest = -24.91;
const towerEast = -18.81;
const towerSouth = -10.57;
const towerNorth = -4.46;
const towerFoot = foot(towerWest,towerEast,towerSouth,towerNorth);
const towerTop = foot(-24.75,-18.96,-10.51,-4.52);
const ledge = foot(-25.26,-18.44,-11.01,-4.02);
const apex = [-21.99,-7.59,z(54.40)];
const tower = union([
  hull([...ring3(towerFoot,base),...ring3(towerTop,z(36.53))]),
  hull([...ring3(foot(-24.72,-18.99,-10.48,-4.55),z(35.85)),...ring3(ledge,z(36.76))]),
  hull([...ring3(ledge,z(36.76)),apex]),
]);

const crossingCentre = [6.99,1.42];
const oct = radius => circle(crossingCentre,radius,8,Math.PI / 8);
const crossing = union([
  prism(oct(1.38),z(27.27),z(32.89)),
  hull([...ring3(oct(1.36),z(32.57)),...ring3(oct(1.47),z(32.84)),[7.01,1.42,z(36.20)]]),
]);
const turretCentre = [-1.53,15.13];
const turretBase = [[-2.53,13.90],[-1.92,13.47],[-0.82,13.63],[-0.26,14.58],[-0.28,15.92],
  [-0.92,16.47],[-1.68,16.26],[-2.47,15.91],[-2.80,15.14]];
const turretTop = circle(turretCentre,1.19,8,Math.PI / 8);
const turret = union([
  hull([...ring3(turretBase,base),...ring3(turretTop,z(25.92))]),
  hull([...ring3(turretTop,z(25.92)),[turretCentre[0],turretCentre[1],z(32.48)]]),
]);
const apseTurret = union([
  prism(foot(21.33,22.28,1.14,2.08),z(25.19),z(27.74)),
  hull([...ring3(foot(21.33,22.28,1.14,2.08),z(27.69)),[21.80,1.60,z(29.58)]]),
]);
function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inner = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.45 * depth : h]);
  const outer = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.62 : h]);
  return hull([...faceProfile(point, normal, inner, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outer, 0.40)]);
}

function opening(point, normal, width, sill, head, rise, depth, pointed = false) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    const curve = Math.sin(angle);
    profile.push([half * Math.cos(angle), head - rise + rise * (pointed ? curve ** 1.9 : curve)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.27),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom],
      [half, head - reach * 1.44], [-half, head - reach * 1.44]], reach),
  ]);
}


const piers = [];
for (const x of [-15.23,-7.81]) {
  piers.push(buttress([x,-8.98],[0,-1],0.96,12.48,0.98));
  piers.push(buttress([x,11.93],[0,1],0.96,12.38,0.98));
}
for (const [point,normal,head,reach] of [
  [[-0.84,-13.73],[-0.67,-0.74],20.86,0.82],[[14.75,-13.76],[0.63,-0.77],20.51,0.64],
  [[18.06,9.24],[0.30,0.95],19.78,0.96],[[20.42,7.64],[0.76,0.65],19.58,0.91],
  [[23.78,5.57],[0.44,0.90],20.28,0.94],[[26.18,3.33],[0.91,0.41],20.49,1.02],
  [[26.15,-0.26],[0.89,-0.46],20.56,1.08],[[24.06,-2.87],[0.54,-0.84],20.50,0.86],
  [[-24.09,9.30],[-0.92,-0.39],12.76,0.83],[[-24.10,11.52],[-0.94,0.35],12.76,0.83],
  [[-22.80,13.00],[-0.56,0.83],12.82,0.72],[[-20.55,13.03],[0.38,0.92],12.80,0.72],
]) {
  piers.push(buttress(point,normal,0.98,head,reach));
}

const reveals = [
  opening([towerWest,-7.52],[-1,0],2.42,6.14,10.67,1.17,0.63,true),
  opening([-22.10,towerSouth],[0,-1],1.22,8.35,12.98,0.91,0.43,true),
  opening([-22.10,towerNorth],[0,1],1.17,8.35,12.98,0.90,0.43,true),
  opening([7.03,-13.94],[0,-1],3.54,10.87,19.07,1.78,0.54,true),
  opening([3.06,-13.94],[0,-1],1.35,11.23,17.72,1.05,0.38,true),
  opening([10.95,-13.94],[0,-1],1.30,11.23,17.70,0.98,0.39,true),
  opening([7.05,17.90],[0,1],2.47,12.17,18.81,1.45,0.53,true),
  opening([11.00,17.91],[0,1],1.35,12.37,18.07,1.15,0.47,true),
  opening([16.98,19.96],[0,1],2.44,6.63,10.42,0.37,0.45),
];

for (const [wall,side] of [[-6.84,-1],[9.52,1]]) {
  for (const x of [-16.18,-12.56,-8.95,-5.30,-1.59]) {
    reveals.push(opening([x,wall],[0,side],1.72,14.82,20.24,1.14,0.54,true));
  }
}
for (const x of [-17.32,-12.09,-9.34,-5.26,-2.87]) {
  reveals.push(opening([x,-8.99],[0,-1],1.48,8.65,11.70,0.61,0.43,true));
  reveals.push(opening([x,11.94],[0,1],1.24,8.64,11.56,0.55,0.35,true));
}
for (const [point,normal,width,head] of [
  [[25.12,-1.43],[0.72,-0.70],1.64,20.83],[[26.35,1.55],[1,0],1.70,21.51],
  [[25.12,4.51],[0.71,0.70],1.61,20.98],[[19.92,8.20],[0.71,0.70],1.53,19.68],
  [[20.82,6.37],[1,0],1.44,19.69],[[17.28,9.62],[0.13,0.992],1.43,19.20],
  [[18.65,-5.90],[0.72,-0.69],1.65,19.96],[[19.35,-4.10],[1,0],1.41,19.83],
  [[-23.56,12.17],[-0.77,0.64],1.12,11.97],[[-21.70,13.11],[0,1],1.18,12.05],
]) {
  reveals.push(opening(point,normal,width,9.60,head,1.16,0.46,true));
}
const towerFaces = [
  [[-24.76,-7.56],[-1,0]], [[-18.96,-7.56],[1,0]], [[-21.92,-10.52],[0,-1]], [[-21.92,-4.52],[0,1]],
];
const corbels = towerFaces.map(([point,normal]) => hull([
  ...faceProfile(point,normal,[[-0.93,29.52],[0.93,29.52],[0.98,30.80],[-0.98,30.80]],-0.18),
  ...faceProfile(point,normal,[[-0.97,30.53],[0.97,30.53],[0.97,30.80],[-0.97,30.80]],0.55),
]));
for (const [point,[nx,ny]] of towerFaces) {
  for (const offset of [-1.95,1.95]) {
    const p = [point[0] - offset * ny,point[1] + offset * nx];
    reveals.push(opening(p,[nx,ny],0.96,33.26,36.18,0.25,0.51));
  }
  reveals.push(cutProfile(point,[nx,ny],circle([0,34.80],0.92,22),0.29,() => true));
  reveals.push(opening(point,[nx,ny],1.00,30.83,32.55,0.52,0.38,true));
}
const spireInradius = 1.38 * Math.cos(Math.PI / 8);
for (const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const centre = [crossingCentre[0] + nx * spireInradius,crossingCentre[1] + ny * spireInradius];
  reveals.push(opening(centre,[nx,ny],0.92,30.86,32.54,0.39,0.34,true));
}

const solid = union([nave,westHall,choirBay,northAisle,southAisle,northTransept,southTransept,
  apse,northChapel,southChapel,baptistery,northWingLow,northWing,southWing,sideRoof,southPassage,
  sideConnection,baptisteryConnection,tower,crossing,turret,apseTurret,...piers,...corbels]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "St-Henricuskerk (Amersfoort)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-27.3,-8.0],[-26.8,0.60],[-27,10.0],[-25.2,15.5],
      [-18.0,15.5],[-11.0,15.0],[-5,16.0],[0.5,20.1],[9.0,22],[16.7,22.0],
      [21.0,17.2],[24.0,10.2],[28.7,5.2],[29.1,-2.4],[26.5,-8.6],[25,-16.6],[14,-16.6],
      [6,-16.6],[-4.0,-13.7],[-13.0,-11.8],[-19,-13.0]],
    replacesBuildings: ["NL.IMBAG.Pand.0307100000323625"],
    description: "Neogotische kerk met veelhoekig koor, dwarsschip, vieringsruiter en een forse westtoren met naaldspits.",
    realWorld: { kapnokM: 23.88, torenspitsM: 48.14, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 54.77 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000323625",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.amersfoort.nl/ro-online/NL.IMRO.0307.BP00003-0201/t_NL.IMRO.0307.BP00003-0201_3.7.html",
      "https://commons.wikimedia.org/wiki/Category:Sint_Henricuskerk_(Amersfoort)",
    ],
  },
});
