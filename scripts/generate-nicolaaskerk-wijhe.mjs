// De Nicolaaskerk in Wijhe. +X loopt van de westtoren naar de koorzijde.
// Dakvlakken en torenprofiel volgen 3DBAG en AHN, geveldetails de foto's.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nicolaaskerk-wijhe";
const origin = [205919, 489159];
const angle = -1.267 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 6.72;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 40));
}

const southWall = -11.22;
const nave = roofed(foot(-11.25, 3.59, -5.24, 6.52),
  [[0.014,-1.366,22.725], [-0.037,1.419,22.063]]);
const choir = roofed([[3.50,-5.24], [13.31,-5.18], [15.29,-3.86], [17.04,-1.82],
  [17.38,-0.98], [17.29,1.48], [17.00,2.34], [15.11,4.36], [13.09,5.04], [3.50,5.29]],
[[-0.059,-1.345,22.389], [-0.037,1.419,22.063], [-1.547,0.2,41.566],
  [-1.203,-0.955,37.282], [-1.201,1.117,37.272]]);
const southAisle = roofed([[-10.96,southWall], [14.45,southWall], [16.63,-9.42],
  [16.87,-8.55], [16.75,-6.87], [15.65,-5.09], [-10.96,-5.01]],
[[0.007,-1.607,6.868], [0.009,1.534,32.786], [1.942,-0.045,36.263],
  [-2.161,-0.242,49.176], [-1.663,1.376,55.71]]);
const northAisle = roofed(foot(-17.58, 3.67, 3.77, 8.83), [[0.007,-0.877,19.539]]);
const northChapel = roofed([[3.29,5.03],[12.35,5.02],[13.17,5.64],[13.55,6.83],[13.72,8.42],
  [13.58,9.31],[12.83,11.86],[8.56,12.06],[3.58,12.10],[3.58,11.18],[3.29,11.18]],
[[-0.045,-1.441,32.181], [0.026,1.682,6.165], [-2.144,-0.249,45.669], [-1.419,0.896,28.198]]);
const southPorch = roofed(foot(-17.58, -10.84, -7.09, -3.48),
  [[-0.004,0.838,16.425],[1.099,-0.015,29.694]]);

const towerWest = -17.58;
const towerEast = -10.71;
const towerNorth = 3.98;
const towerSouth = -3.58;
const shaftFoot = foot(towerWest, towerEast, towerSouth, towerNorth);
const shaftTop = foot(-17.47, -10.71, -3.48, 3.90);
const ledge = foot(-17.84, -10.29, -3.71, 4.12);
const towerCentre = [-14.04, 0.18];
const apex = [-14.30, -0.34, z(58.20)];
const oct = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const spireKnee = 37.46;
const spireRadius = 3.22;
const tower = union([
  hull([...ring3(shaftFoot, base), ...ring3(shaftTop, z(33.07))]),
  hull([...ring3(shaftTop, z(32.52)), ...ring3(ledge, z(33.29))]),
  hull([...ring3(ledge, z(33.29)), ...ring3(oct(spireRadius), z(spireKnee))]),
  hull([...ring3(oct(spireRadius), z(spireKnee)), apex]),
]);

function clock(normal) {
  const centreHeight = 38.12;
  const radius = spireRadius * Math.cos(Math.PI / 8);
  const disc = (size, d) => circle([0, centreHeight], size, 22).map(([v, h]) => {
    const t = (h - spireKnee) / (58.20 - spireKnee);
    return [towerCentre[0] + t * (apex[0] - towerCentre[0]) + normal[0] * (radius * (1 - t) + d) - normal[1] * v,
      towerCentre[1] + t * (apex[1] - towerCentre[1]) + normal[1] * (radius * (1 - t) + d) + normal[0] * v, z(h)];
  });
  return hull([...disc(0.94, -0.19), ...disc(0.48, 0.12)]);
}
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
for (const [wall, side, xs, reach, head] of [
  [southWall,-1,[-5.89,-1.07,4.48,7.77,11.58],1.10,14.45],
  [8.83,1,[-13.71,-10.20,-5.57,-0.92],0.91,12.30],
  [12.10,1,[3.98,8.10],0.89,13.50],
]) {
  for (const x of xs) piers.push(buttress([x, wall], [0, side], 0.96, head, reach));
}
for (const [point, normal, head] of [
  [[14.70,-11.03],[0.68,-0.73],15.05], [[16.68,-8.91],[0.97,-0.24],15.05],
  [[16.58,-6.37],[0.83,0.55],14.49], [[17.18,-1.56],[0.93,-0.37],14.96],
  [[17.16,1.96],[0.93,0.37],15.19], [[14.97,4.61],[0.50,0.866],14.20],
  [[13.53,6.33],[0.94,-0.34],13.84], [[13.58,9.02],[0.97,0.24],13.95],
  [[13.01,11.38],[0.64,0.77],13.58], [[-10.79,-10.94],[-0.70,-0.714],14.79],
  [[-17.45,8.54],[-0.75,0.66],11.32],
]) {
  piers.push(buttress(point, normal, 0.95, head, 0.98));
}

const recesses = [
  opening([towerWest,0.18],[-1,0],2.08,6.37,11.36,1.06,0.55),
  opening([towerWest + 0.08,0.24],[-1,0],1.00,14.96,17.33,0.56,0.34),
  opening([-16.08,-7.09],[0,-1],1.32,6.82,9.88,0.51,0.44),
  opening([-7.46,southWall],[0,-1],1.67,6.86,9.78,0.45,0.45),
  opening([2.22,southWall],[0,-1],1.62,6.75,9.84,0.39,0.43),
];
for (const x of [-8.85,-3.56,1.67,5.96,9.76,13.06]) {
  recesses.push(opening([x,southWall],[0,-1],2.12,10.22,15.10,1.36,0.55,true));
}
for (const x of [-15.57,-12.05,-7.89,-3.22,1.22]) {
  recesses.push(opening([x,8.83],[0,1],1.61,8.62,11.56,0.71,0.40,true));
}
for (const x of [6.24,10.59]) {
  recesses.push(opening([x,12.08],[0,1],1.86,9.04,13.50,1.01,0.49,true));
}
for (const [point, normal, width, top] of [
  [[15.69,-10.25],[0.65,-0.75],1.59,15.53], [[16.79,-7.76],[1,0],1.40,15.46],
  [[16.0,-5.8],[0.82,0.57],1.26,14.10],
  [[16.10,-2.79],[0.76,-0.65],1.64,15.19], [[17.33,0.20],[1,0],1.78,16.53],
  [[16.03,3.35],[0.716,0.697],1.60,15.42],
  [[13.39,5.98],[0.90,-0.435],1.33,13.74], [[13.66,7.58],[1,0],1.35,14.42],
  [[13.31,10.12],[0.95,0.31],1.45,14.23],
]) {
  recesses.push(opening(point,normal,width,9.28,top,1.13,0.46,true));
}
for (const [point, [nx,ny]] of [
  [[-17.48,0.18],[-1,0]], [[towerEast,0.18],[1,0]], [[-14.02,3.90],[0,1]], [[-14.02,-3.49],[0,-1]],
]) {
  recesses.push(opening(point,[nx,ny],1.48,27.50,31.89,0.85,0.64,true));
  for (const offset of [-1.42,1.42]) {
    const p = [point[0] - offset * ny, point[1] + offset * nx];
    recesses.push(opening(p,[nx,ny],0.95,27.15,31.63,0.67,0.35,true));
  }
  for (const [sill, top] of [[15.03,20.44],[20.82,24.49]]) {
    for (const offset of [-1.61,1.61]) {
      const p = [point[0] - offset * ny, point[1] + offset * nx];
      recesses.push(opening(p,[nx,ny],1.61,sill,top,0.67,0.27));
    }
  }
}

const clocks = [[1,0],[0,1],[-1,0],[0,-1]].map(clock);
const solid = union([nave, choir, northAisle, northChapel, southAisle, southPorch, tower, ...piers, ...clocks])
  .subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nicolaaskerk (Wijhe)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,1],[-20,-7],[-13,-11.5],[-5,-14],[4,-14],[12,-14],[19,-7],
      [20,1],[16,8],[10,14],[1,14],[-6,10.7],[-14,10.6]],
    replacesBuildings: ["NL.IMBAG.Pand.1773100000006211"],
    description: "Driebeukige middeleeuwse kerk met drie veelhoekige sluitingen en een westtoren met lange achtzijdige spits.",
    realWorld: { kapnokM: 15.80, torenspitsM: 51.48, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 58.63 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1773100000006211",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.olst-wijhe.nl/samenleven/kunst-en-cultuur/rijksmonumentenlijst-olst-wijhe",
      "https://www.vriendennicolaas.nl/nicolaaskerk",
      "https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Wijhe)",
    ],
  },
});
