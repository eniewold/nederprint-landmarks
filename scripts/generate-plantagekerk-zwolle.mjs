// De Plantagekerk in Zwolle is een T-vormige zaalkerk. De ingang aan
// het plantsoen ligt aan +Y. De voormalige kosterswoning ligt aan -Y.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "plantagekerk-zwolle";
const origin = [203260, 502984];
const angle = -144.1238853 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.69;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (east, west, back, front) => rect(east, back, west, front);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 32));
}

const east = -20.42;
const west = 15.51;
const parkWall = 10.02;
const hallRoof = [[0.007,0.723,19.916],[-0.007,-0.726,21.577]];
const hall = roofed([[east,-7.12],[west,-7.36],[west,9.82],[east,10.20]], hallRoof);
const frontRoof = [[0.742,-0.001,22.586],[-0.740,0.009,18.861]];
const front = roofed([[-10.86,1.52],[6.13,1.44],[6.12,15.03],[-10.86,15.15]], frontRoof);
const frontWall = 15.80;
const risalit = roofed(foot(-6.29,1.54,14.74,frontWall), frontRoof);

const eastPorch = roofed(foot(-22.62,-20.28,-0.16,3.23),
  [[0,0.97,6.20],[0,-0.97,9.18]]);
const westPorch = roofed(foot(15.33,15.98,-6.78,-3.15),
  [[0,0.04,7.63]]);
const passage = roofed(foot(8.43,14.56,-8.84,-7.18), [[0.01,0.012,8.85]]);
const sextonHouse = roofed([[8.27,-13.57],[16.15,-13.84],[16.32,-8.51],[8.44,-8.58]],
  [[0.021,0.999,22.403], [0.001,-1.03,-0.435], [0.951,0,1.00], [-0.951,0,24.38]]);

function pilaster(outline, capNap, reach) {
  const [x0,y0] = outline[0];
  const [x1,y1] = outline[2];
  return union([
    prism(outline, base, z(capNap - 0.18)),
    hull([...ring3(outline,z(capNap - 0.50)),
      ...ring3(foot(x0 - reach,x1 + reach,y0 - reach,y1 + reach),z(capNap - 0.10))]),
    hull([...ring3(foot(x0 - reach,x1 + reach,y0 - reach,y1 + reach),z(capNap - 0.10)),
      ...ring3(foot(x0 + 0.05,x1 - 0.05,y0 + 0.05,y1 - 0.05),z(capNap + 0.11))]),
  ]);
}

const piers = [];
for (const [bounds, cap] of [
  [[-20.87,-19.49,-7.70,-6.34],17.37], [[-20.86,-19.49,9.24,10.67],17.30],
  [[-16.18,-14.75,9.69,10.60],15.08], [[-11.35,-10.20,9.78,10.66],15.12],
  [[-11.32,-9.80,14.17,15.68],16.86], [[-6.37,-5.30,15.00,15.82],20.60],
  [[0.63,1.62,14.99,15.82],20.59], [[5.27,6.59,14.10,15.50],16.77],
  [[5.53,6.58,9.60,10.36],15.36], [[10.21,11.24,9.54,10.25],15.10],
  [[14.66,16.13,8.87,10.18],16.80], [[-2.85,-1.75,-7.99,-7.06],15.34],
]) {
  piers.push(pilaster(foot(...bounds),cap,0.13));
}

function capital(outline, bottom, top, ledge) {
  const [x0,y0] = outline[0];
  const [x1,y1] = outline[2];
  return hull([...ring3(outline,z(bottom)),...ring3(foot(x0 - ledge,x1 + ledge,y0 - ledge,y1 + ledge),z(top))]);
}

const crownBase = foot(-4.04,-0.69,13.96,15.43);
const crownMid = foot(-3.79,-0.94,14.02,15.18);
const crownTop = foot(-2.95,-1.88,14.04,15.13);
const crown = union([
  prism(crownBase,z(18.64),z(22.06)),
  capital(crownBase,21.68,22.15,0.20),
  prism(crownMid,z(21.86),z(23.57)),
  capital(crownMid,23.24,23.64,0.16),
  prism(crownTop,z(23.42),z(26.42)),
  capital(crownTop,26.13,26.60,0.14),
  hull([...ring3(foot(-3.09,-1.74,13.90,15.27),z(26.60)),[-2.42,14.60,z(26.72)]]),
]);

const endFinials = [
  pilaster(foot(-20.62,-19.67,0.58,1.54),21.39,0.09),
  pilaster(foot(14.55,15.57,0.50,1.48),21.35,0.09),
];
const frontSteps = union([
  prism(foot(-4.02,-0.85,15.61,16.29),base,z(3.43)),
  prism(foot(-3.79,-1.08,15.62,16.08),z(3.34),z(3.71)),
]);
const frontPortal = roofed(foot(-4.04,-0.80,15.65,16.24),[[1.27,0.0,10.69],[-1.27,0.0,4.52]]);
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

const dormers = [
  [-15.49,8.52,6.99,17.30],[10.49,8.43,6.96,17.31],
  [-8.28,-5.95,-4.42,17.43],[2.83,-5.94,-4.41,17.40],
].map(([x, face, back, peak]) => hull([
  ...ring3(foot(x - 0.53,x + 0.53,Math.min(face,back),Math.max(face,back)),z(14.55)),
  [x - 0.53,face,z(peak - 0.65)],[x + 0.53,face,z(peak - 0.65)],
  [x,face,z(peak)],[x,back,z(peak - 0.15)],
]));
const recesses = [
  opening([-2.41,16.24],[0,1],2.20,3.59,7.17,1.13,0.56),
  opening([-2.42,frontWall],[0,1],3.54,7.93,17.13,1.52,0.62),
  opening([-2.40,15.43],[0,1],1.21,18.62,21.05,0.58,0.32),
  opening([-8.39,15.13],[0,1],2.16,7.24,13.07,0.98,0.48),
  opening([3.68,15.08],[0,1],2.17,7.30,13.15,0.98,0.48),
  opening([-8.49,15.13],[0,1],1.63,3.85,5.95,0.51,0.35),
  opening([3.68,15.08],[0,1],1.63,3.83,6.04,0.51,0.35),
  opening([-22.62,1.53],[-1,0],2.13,2.60,6.66,0.91,0.59),
  opening([15.98,-4.91],[1,0],1.64,2.69,6.44,0.55,0.42),
  opening([16.23,-10.53],[1,0],1.13,3.01,5.17,0.23,0.31),
  opening([16.26,-11.52],[1,0],1.15,6.31,8.23,0.23,0.31),
];
for (const [x,y] of [[-18.01,10.18],[-13.20,10.16],[8.51,9.89],[12.88,9.86]]) {
  recesses.push(opening([x,y],[0,1],2.09,7.04,13.19,1.05,0.48));
  recesses.push(opening([x,y],[0,1],1.55,3.83,5.99,0.51,0.35));
}
for (const [x,side] of [[east,-1],[west,1]]) {
  for (const [y,width] of [[-4.41,2.14],[1.51,2.30],[6.74,2.15]]) {
    recesses.push(opening([x,y],[side,0],width,7.18,13.78,1.12,0.54));
  }
  recesses.push(cutProfile([x,1.46],[side,0],circle([0,17.24],1.04,24),0.34,() => true));
}

const solid = union([hall,front,risalit,eastPorch,westPorch,passage,sextonHouse,
  crown,frontPortal,frontSteps,...piers,...endFinials,...dormers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Plantagekerk (Zwolle)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23.4,-5.5],[-24,4.1],[-22,11],[-16,12],[-12.6,17.4],
      [-5,18.3],[1,18],[8,16],[13.2,12.5],[18,10.5],[18,2.5],[16.6,-7.6],
      [12,-15.0],[6,-8.55],[-2,-8.63],[-10,-8.72],[-17,-8.75]],
    replacesBuildings: ["NL.IMBAG.Pand.0193100000005916"],
    description: "Eclectische T-vormige zaalkerk met neorenaissance gevelbekroning en aangesloten voormalige kosterswoning.",
    realWorld: { kapnokM: 18.09, gevelbekroningM: 24.03, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 26.74 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000005916",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/401775",
      "https://www.tijdbeeld.com/projecten/84/zwolle",
      "https://commons.wikimedia.org/wiki/Category:Plantagekerk,_Zwolle",
    ],
  },
});
