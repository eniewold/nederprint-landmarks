// De Hervormde Kerk aan de Kerkstraat in Zwartsluis. +X loopt langs de
// zaal van de driezijdige sluiting naar de westgevel.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "protestantse-gemeente-zwartsluis";
const origin = [201366, 517230];
const angle = -164.0319149 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.71;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (east, west, garden, street) => rect(east, garden, west, street);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 40));
}

const gardenWall = -8.72;
const streetWall = 7.30;
const hallFoot = [
  [-10.54, 7.29], [-14.87, 5.63], [-15.44, -0.23], [-12.74, gardenWall],
  [4.28, gardenWall], [4.28, -5.63], [8.14, -5.63], [8.09, 7.18],
];
const hall = roofed(hallFoot, [
  [-0.017,-0.799,15.027], [-0.016,-1.173,16.621],
  [-0.003,0.814,16.411], [0.003,1.167,18.338],
  [0.789,0.166,20.984], [1.136,-0.052,25.337],
  [1.291,0.422,27.894], [0.456,-1.046,20.65],
  [-1.248,-0.019,21.673],
]);

const hallExtension = roofed(foot(3.29, 15.72, -12.98, -5.60), [[0.001,0.002,5.775]]);
const smallExtension = roofed(foot(0.70, 4.38, -13.50, -9.75), [[-0.009,0.016,4.659]]);
const sideConnection = roofed(foot(0.69, 4.37, -9.95, -8.55), [[0,0.012,4.64]]);
const chimneyFoot = foot(-2.31, -1.32, -9.02, -8.39);
const chimney = prism(chimneyFoot, z(5.52), z(10.39));

const towerEast = 1.65;
const towerWest = 5.80;
const towerBack = 5.85;
const towerFront = 10.26;
const towerFoot = foot(towerEast, towerWest, towerBack, towerFront);
const towerTop = foot(1.61, 5.88, 5.76, 10.19);
const ledge = foot(1.42, 6.05, 5.54, 10.43);
const centre = [3.69, 8.00];
const oct = radius => circle(centre, radius, 8, Math.PI / 8);
const top = [3.74, 7.77, z(33.38)];
const tower = union([
  hull([...ring3(towerFoot, base), ...ring3(towerTop, z(22.40))]),
  hull([...ring3(foot(1.70, 5.80, 5.84, 10.12), z(21.94)), ...ring3(ledge, z(22.45))]),
  hull([...ring3(ledge, z(22.45)), ...ring3(oct(1.70), z(23.86))]),
  hull([...ring3(oct(1.70), z(23.86)), top]),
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
for (const x of [-9.36,-6.14,-3.62,-0.83,1.97]) {
  piers.push(buttress([x,gardenWall], [0,-1], 0.94, 8.10, 0.75));
}
for (const x of [-6.61,-3.58,-0.71]) {
  piers.push(buttress([x,streetWall - 0.05], [0,1], 0.95, 8.07, 0.91));
}
piers.push(buttress([7.98,6.99], [0.70,0.714], 0.93, 7.57, 0.58));
piers.push(buttress([8.11,-0.72], [1,0], 0.94, 10.21, 0.81));

const reveals = [];
for (const x of [-11.21,-7.77,-4.83,-2.14,0.58,3.37]) {
  reveals.push(opening([x,gardenWall], [0,-1], 1.66, 3.40, 7.85, 1.00, 0.42, true));
}
for (const x of [-8.32,-5.06,-2.19,0.57,6.89]) {
  reveals.push(opening([x,streetWall - 0.09], [0,1], 1.68, 3.51, 8.00, 1.07, 0.51, true));
}
for (const [point, normal, width, head] of [
  [[-12.14,6.67],[-0.36,0.933],1.70,8.35],
  [[-15.09,2.50],[-0.995,0.100],1.88,8.90],
  [[-14.28,-4.01],[-0.95,-0.30],1.76,8.26],
  [[8.11,4.32],[1,0],1.86,9.23],
  [[8.13,-2.91],[1,0],1.86,9.10],
]) {
  reveals.push(opening(point, normal, width, 3.28, head, 1.11, 0.54, true));
}
for (const x of [6.07, 7.55, 11.83, 13.31]) {
  reveals.push(opening([x,-12.98], [0,-1], 1.00, 2.67, 4.54, 0.16, 0.32));
}
reveals.push(opening([15.72,-9.24], [1,0], 1.10, 1.76, 4.18, 0.18, 0.31));

for (const [point, [nx,ny]] of [
  [[towerEast,7.99],[-1,0]], [[towerWest + 0.07,7.99],[1,0]],
  [[3.71,towerFront - 0.03],[0,1]], [[3.71,towerBack - 0.07],[0,-1]],
]) {
  for (const offset of [-0.65,0.65]) {
    const p = [point[0] - offset * ny, point[1] + offset * nx];
    reveals.push(opening(p,[nx,ny],0.94,15.35,17.92,0.67,0.44,true));
  }
  reveals.push(cutProfile(point,[nx,ny],circle([0,20.46],0.65,20),0.23,() => true));
}
reveals.push(opening([3.72,towerFront],[0,1],2.20,1.52,6.09,1.14,0.65,true));

const solid = union([hall, hallExtension, smallExtension, sideConnection, chimney, tower, ...piers])
  .subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Protestantse Gemeente Zwartsluis (Zwartsluis)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-17,-2],[-16,6.8],[-11,9.1],[-5,10],[0,12],[4,12.6],[7,10.5],
      [10,3],[16.8,-7.5],[16.5,-14.5],[7,-14.7],[0,-15],[-7,-11.2],[-13,-11.3]],
    replacesBuildings: ["NL.IMBAG.Pand.1896100000010412"],
    description: "Hervormde zaalkerk aan de Kerkstraat met driezijdige sluiting, mansardekap en vierkante toren uit 1934.",
    realWorld: { kapnokM: 14.06, torenspitsM: 31.67, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 33.50 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1896100000010412",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/454880",
      "https://www.hervormdzwartsluis.nl/kerkelijke-gebouwen-wetenswaardigheden-verhuur/kerk",
      "https://www.hervormdzwartsluis.nl/kerkelijke-gebouwen-wetenswaardigheden-verhuur/toren",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Zwartsluis)",
    ],
  },
});
