// De Dominicanenkerk en de drie kloostervleugels in Zwolle.
// +X loopt van het kerkfront aan de Assendorperstraat naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "dominicanenklooster-zwolle";
const origin = [203419, 502472];
const angle = 35.045564081 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.88;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 42));
}

const westWing = roofed(foot(-28.19,-15.31,-33.30,17.04),
  [[1.111,0.001,47.099], [-1.115,-0.001,-1.697], [0.001,1.113,53.138]]);
const eastWing = roofed(foot(15.43,27.25,-33.20,22.58),
  [[-1.114,-0.001,46.467],[1.104,0.001,-0.797],[0.001,1.113,53.138]]);
const southWing = roofed([[-28.19,-33.30],[40.39,-33.18],[40.40,-21.43],
  [30.18,-21.43],[27.25,-21.22],[-28.19,-21.39]],
[[0.001,1.113,53.138],[-0.001,-1.111,-7.614],[-1.414,-0.002,73.295],[1.111,0.001,47.099]]);
const eastService = roofed(foot(24.77,30.28,-21.58,-13.74),
  [[-1.408,0.010,58.586],[0.010,-1.419,-4.135]]);
const courtyard = [[-15.93,9.31],[15.50,9.25],[15.44,-17.52],[13.24,-17.52],
  [11.61,-19.05],[11.61,-21.47],[-15.99,-21.42]];
const undercroft = roofed([[11.48,-21.71],[15.97,-21.71],[15.97,-17.29],[13.20,-17.32],[11.48,-18.96]],
  [[0.309,-0.339,-2.346]]);
const corridor = roofed(foot(-15.98,15.68,9.22,15.71), [[-0.001,0.373,5.352]]);
const monasteryFront = roofed(foot(-29.86,-22.50,-17.5,0.36),
  [[-0.017,1.79,38.955],[-0.009,-1.746,4.996]]);
const frontWall = -30.30;
const gableSteps = [
  [-13.48,-5.66,17.62],[-12.55,-6.57,19.45],[-11.68,-7.47,21.28],
  [-10.80,-8.37,22.78],[-10.03,-9.10,24.03],
];
const steppedGable = union(gableSteps.map(([south,north,height]) =>
  prism(foot(frontWall,-29.25,south,north), base, z(height))));
const rearGable = roofed(foot(-6.06,-1.51,-36.11,-29.12),
  [[1.889,-0.003,29.389],[-1.913,-0.008,15.821]]);
const monastery = union([westWing,eastWing,southWing,eastService,undercroft,corridor,
  monasteryFront,steppedGable,rearGable]).subtract(prism(courtyard, base - 0.1, 38));

const naveRoof = [[-0.001,-1.699,80.751],[-0.004,1.713,-14.557]];
const choirRoof = [[0.009,-1.699,80.643],[-0.004,1.732,-15.036]];
const nave = roofed(foot(-32.03,-0.34,20.98,34.34), naveRoof);
const choir = roofed([[-0.70,21.10],[26.83,21.10],[30.38,23.65],[32.08,26.22],[32.23,29.03],
  [31.01,31.91],[28.55,33.47],[27.72,33.57],[-0.70,33.57]],
[...choirRoof, [-1.153,-1.245,98.282],[-1.431,0.812,47.953],[-1.624,-0.038,76.819]]);
const transept = roofed(foot(-6.23,5.46,12.86,43.00),
  [[-1.709,0.015,32.217],[1.672,-0.005,33.997],[-0.021,-1.675,95.814],[-0.004,1.671,2.092]]);
const northAisle = roofed([[-31.98,32.77],[-0.55,32.77],[-0.55,39.94],[-6.23,40.10],
  [-26.81,40.20],[-31.98,39.69]], [[0.002,-0.569,34.573]]);
const southAisle = roofed([[-32.08,16.39],[-28.20,16.39],[-28.20,16.81],[-15.42,16.81],
  [-15.42,15.35],[-0.50,15.35],[-0.50,22.92],[-32.08,22.92]],
[[-0.004,0.552,3.03]]);
const choirAnnex = roofed(foot(5.42,22.03,11.53,22.41), [[0,0.46,12.158]]);
const northAnnex = roofed([[5.34,33.45],[15.97,33.45],[15.91,36.85],[13.08,38.55],
  [10.91,38.55],[10.91,43.01],[5.34,43.01]],
[[-0.039,-1.687,76.776],[0.000,1.704,-45.039],[1.405,-0.027,5.572]]);
const northChapel = roofed(foot(5.37,10.91,35.65,43.01),
  [[-0.015,-1.713,84.797],[0.049,1.399,-40.488],[-1.699,0.029,28.687]]);
const northTurretBase = roofed([[12.34,33.46],[16.18,33.46],[15.91,36.85],[13.08,38.55],[11.66,38.55]],
  [[-1.637,-0.612,58.763],[0.81,-0.57,26.25]]);
const eastChapel = roofed([[22.12,9.13],[28.50,9.13],[30.87,11.39],[30.87,14.60],
  [28.45,17.14],[22.08,17.14]],
[[-0.022,1.627,2.158],[-0.018,-1.611,44.164],[-1.365,0.838,48.184],[-1.286,-1.093,71.554]]);
const westChapel = roofed([[-35.78,18.08],[-34.06,16.39],[-28.12,16.39],[-27.17,19.20],
  [-28.27,22.29],[-34.00,22.22],[-35.78,20.42]],
[[0.021,-1.977,52.396],[0.020,1.855,-21.155],[1.493,0.741,48.306],[1.403,-0.907,76.873]]);
const porch = roofed(foot(-34.87,-31.56,24.27,31.92),
  [[0,1.75,-29.10],[0,-1.75,69.75],[1.08,0,56.99]]);

function cornerTower(centre, radius, sides, cap, tip, rotation) {
  const ring = r => circle(centre, r, sides, rotation);
  return union([
    prism(ring(radius), base, z(cap)),
    hull([...ring3(ring(radius), z(cap)), [centre[0], centre[1], z(tip)]]),
  ]);
}

const towers = [
  cornerTower([-32.28,23.15],1.61,8,31.58,37.88,Math.PI / 8),
  cornerTower([-32.24,32.82],1.62,8,31.68,37.95,Math.PI / 8),
  cornerTower([-29.41,-2.04],1.97,8,18.54,26.19,Math.PI / 8),
  cornerTower([-29.44,-16.80],1.98,8,18.51,25.44,Math.PI / 8),
];
const crossingCentre = [-0.28,28.04];
const hex = radius => circle(crossingCentre, radius, 6, Math.PI / 6);
const baseHex = hex(2.84);
const spireTip = [-0.28,27.97,z(57.55)];
const crossing = union([
  hull([...ring3(baseHex, z(26.77)), ...ring3(baseHex, z(36.83)), ...ring3(hex(2.47), z(41.25))]),
  hull([...ring3(hex(2.43), z(41.05)), ...ring3(hex(2.47), z(41.22)), spireTip]),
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
for (const x of [-25.87,-20.88,-15.86,-10.85]) {
  piers.push(buttress([x,40.08],[0,1],1.08,16.15,0.80));
}
for (const [x, y] of [[-25.93,16.48],[-21.08,16.81],[-16.12,16.81],[-10.99,15.37]]) {
  piers.push(buttress([x,y],[0,-1],1.07,16.62,0.92));
}

function flyingButtress(x, upperWall, outerWall) {
  const side = Math.sign(outerWall - upperWall);
  const a = foot(x - 0.57,x + 0.57,Math.min(upperWall,upperWall + side * 0.25),Math.max(upperWall,upperWall + side * 0.25));
  const b = foot(x - 0.68,x + 0.68,Math.min(outerWall,outerWall - side * 0.25),Math.max(outerWall,outerWall - side * 0.25));
  return hull([...ring3(a,z(11.62)),...ring3(a,z(25.44)),...ring3(b,z(11.62)),...ring3(b,z(16.13))]);
}

for (const x of [-25.87,-20.88,-15.86,-10.85]) {
  piers.push(flyingButtress(x,34.22,39.98));
}
for (const [x,y] of [[-25.93,16.56],[-21.08,16.93],[-16.12,16.93],[-10.99,15.62]]) {
  piers.push(flyingButtress(x,21.15,y));
}
for (const [x,y,nx,ny] of [
  [14.04,33.48,0,1], [20.34,33.57,0,1], [24.89,33.50,0,1],
  [28.38,33.44,0.36,0.933], [30.77,31.80,0.77,0.638], [32.04,29.39,0.96,0.280],
  [32.00,26.42,0.96,-0.280], [30.12,23.63,0.65,-0.760],
  [-6.19,42.59,0,1], [5.17,42.58,0,1],
]) {
  piers.push(buttress([x,y],[nx,ny],1.13,22.14,1.55));
}

const recesses = [
  opening([-32.03,28.11],[-1,0],4.49,15.07,26.81,2.98,0.70,true),
  opening([-34.83,28.11],[-1,0],3.54,1.53,9.62,2.27,0.76,true),
  opening([frontWall,-9.60],[-1,0],3.44,1.65,8.80,1.60,0.67,true),
  opening([frontWall,-9.59],[-1,0],1.50,16.58,20.87,0.72,0.52,true),
  opening([-6.10,42.97],[0,1],1.04,16.72,21.22,1.01,0.37,true),
  opening([-0.35,42.99],[0,1],4.46,11.76,25.22,2.74,0.62,true),
  opening([-0.36,12.87],[0,-1],3.25,12.47,23.51,2.12,0.53,true),
];
for (const x of [-28.43,-23.32,-18.35,-13.4,-8.13]) {
  recesses.push(opening([x,39.99],[0,1],2.42,4.01,10.81,1.34,0.45,true));
  recesses.push(opening([x,34.32],[0,1],2.38,15.42,23.98,1.62,0.61,true));
  recesses.push(opening([x,21.00],[0,-1],2.36,15.15,24.04,1.68,0.56,true));
}
for (const x of [9.25,17.25,22.44,26.52]) {
  recesses.push(opening([x,33.55],[0,1],2.11,14.18,21.94,1.53,0.55,true));
  recesses.push(opening([x,21.08],[0,-1],2.06,13.93,21.78,1.56,0.54,true));
}
for (const [point,normal] of [
  [[31.55,30.49],[0.885,0.465]], [[32.12,27.61],[1,0]], [[31.16,24.86],[0.868,-0.497]],
]) {
  recesses.push(opening(point,normal,1.94,10.42,22.24,1.80,0.55,true));
}
for (const y of [-30.41,-27.14,-23.83,-20.49,-14.12,-10.85,-7.60,-4.42,1.15,4.42,7.71,10.95,14.18]) {
  for (const [sill, top] of [[3.45,6.34],[7.82,10.58],[11.59,14.20]]) {
    const wingWall = y > -17.5 && y < 0.36 ? -29.86 : -28.19;
    const wall = y > -13.1 && y < -6.1 ? frontWall : wingWall;
    recesses.push(opening([wall,y],[-1,0],1.45,sill,top,0.38,0.39));
  }
}
for (const x of [-25.91,-21.95,-17.86,-13.83,-9.74,-1.04,3.02,6.97,11.02,15.05,19.06,23.14,27.05,31.14,35.22,38.18]) {
  for (const [sill, top] of [[3.63,6.15],[8.12,10.74],[12.10,14.32]]) {
    recesses.push(opening([x,-33.25],[0,-1],1.28,sill,top,0.35,0.35));
  }
}
for (const x of [-13.89,-9.77,-5.66,-1.56,2.50,6.61,10.71,13.48]) {
  recesses.push(opening([x,9.28],[0,-1],1.55,3.89,7.23,0.60,0.41,true));
}
for (const [x,y] of [[-32.28,23.15],[-32.24,32.82]]) {
  for (const [nx,ny] of [[-1,0],[0,-1],[0,1]]) {
    recesses.push(opening([x + nx * 1.45,y + ny * 1.45],[nx,ny],0.94,27.11,31.36,0.67,0.34,true));
  }
}
for (const direction of [0,2,4]) {
  const angle = direction * Math.PI / 3;
  const normal = [Math.cos(angle),Math.sin(angle)];
  const r = 2.47 * Math.cos(Math.PI / 6);
  const point = [crossingCentre[0] + r * normal[0],crossingCentre[1] + r * normal[1]];
  recesses.push(opening(point,normal,1.28,39.05,41.45,0.50,0.49,true));
}

const solid = union([monastery,nave,choir,transept,northAisle,southAisle,
  choirAnnex,northAnnex,northChapel,northTurretBase,eastChapel,westChapel,
  porch,crossing,...towers,...piers]).subtract(union(recesses));
// De binnenhof is de enige opening door het volledige volume.
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 1) {
  throw new Error(`Ongeldig kloostervolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Dominicanenklooster (Zwolle)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-37,34],[-38,23],[-36,9],[-35,-7],[-34,-26],[-23,-37],[-12,-38],[6,-37],
      [24,-37],[37,-37],[43,-23],[33,-15],[30,-1],[34,10],[36,25],[28,38],[17,43],[0,46],[-14,44],[-27,44]],
    replacesBuildings: ["NL.IMBAG.Pand.0193100000000020"],
    description: "Neogotische kruiskerk met zeskantige dakruiter, westfront met spitsen en drie kloostervleugels rond een open hof.",
    realWorld: { kapnokM: 31.52, dakruiterM: 55.67, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 57.99 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000000020",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/41547",
      "https://commons.wikimedia.org/wiki/Category:Dominicanenkerk,_Zwolle",
    ],
  },
});
