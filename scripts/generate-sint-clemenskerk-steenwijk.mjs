// Sint-Clemenskerk aan de Molenstraat in Steenwijk, ontwerp Alfred Tepe.
// De westtoren, pseudobasiliek en vijfzijdige koorsluiting volgen BAG en AHN.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-clemenskerk-steenwijk";
const origin = [204324, 533443];
const angle = 5.5364145 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 7.93;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 40));
}

const mainRoof = [[0.003, 1.66, 23.27], [-0.008, -1.58, 20.25]];
const nave = roofed(foot(-9.57, 14.25, -4.25, 3.74), mainRoof);
const choir = roofed([[11.35,-4.23],[14.12,-4.19],[15.28,-3.69],[16.86,-2.11],
  [16.86,0.33],[15.12,2.07],[14.22,3.75],[11.35,3.74]],
[...mainRoof, [-1.143,-1.119,36.59], [-1.387,1.005,42.33], [-1.69,0,45.46]]);
const aisleSouth = roofed(foot(-9.49, 11.47, -6.86, -4.08), [[0, 0.643, 18.952]]);
const aisleNorth = roofed(foot(-9.39, 11.48, 2.96, 5.16), [[0, -0.63, 17.73]]);
const sacristy = roofed([[0.99,4.96],[11.51,4.96],[11.51,7.56],[1.02,7.72]],
  [[-0.007,0,10.60]]);
const sacristyGable = roofed(foot(11.34, 15.12, 2.01, 7.52),
  [[1.234,-0.028,-1.43],[-1.248,0.003,31.399],[-0.015,-1.197,21.554]]);
const leanTo = roofed(foot(6.68, 10.77, -8.77, -6.66), [[0.003,0.032,10.716]]);
const baptistery = roofed([[-12.78,1.47],[-9.22,1.47],[-9.22,5.67],[-10.17,6.64],[-11.85,6.64],[-12.78,5.7]],
  [[1.096,-0.031,28.646],[-1.023,-0.168,5.845],[0.036,-1.085,21.959]]);

const towerWest = -14.40;
const towerEast = -9.32;
const towerSouth = -3.32;
const towerNorth = 1.61;
const towerCentre = [-11.98, -0.85];
const ledge = foot(-14.86, -8.85, -3.87, 2.17);
const oct = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const apex = [-11.98, -0.85, z(41.55)];
const tower = union([
  prism(foot(towerWest, towerEast, towerSouth, towerNorth), base, z(26.02)),
  hull([...ring3(foot(towerWest, towerEast, towerSouth, towerNorth), z(25.10)), ...ring3(ledge, z(25.94))]),
  hull([...ring3(ledge, z(25.94)), ...ring3(oct(1.93), z(28.74))]),
  hull([...ring3(oct(1.95), z(28.66)), apex]),
]);

const stairOutline = [[-12.1,-3.17],[-9.49,-3.17],[-9.49,-4.75],[-10.24,-5.53],[-11.33,-5.53],[-12.10,-4.74]];
const stair = union([
  prism(stairOutline, base, z(19.75)),
  hull([...ring3(stairOutline, z(19.68)), [-11.11,-4.02,z(21.18)], [-10.55,-4.02,z(21.18)]]),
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
    ...faceProfile(point, normal, [[-half,bottom],[half,bottom],[half,head],[-half,head]], -0.27),
    ...faceProfile(point, normal, [[-half,bottom],[half,bottom],
      [half,head - reach * 1.44],[-half,head - reach * 1.44]], reach),
  ]);
}

const piers = [];
const reveals = [];
for (const [wall, side, east] of [[-6.86, -1, 11.3], [5.16, 1, 0.6]]) {
  for (const x of [-9.18, -5.05, -0.92, 3.18, 7.29, 11.22].filter(x => x < east)) {
    piers.push(buttress([x,wall], [0,side], 0.94, 13.75, 0.58));
  }
  for (const x of [-7.12, -2.96, 1.12, 5.21, 9.26].filter(x => x < east)) {
    reveals.push(opening([x,wall], [0,side], 1.66, 9.62, 13.90, 1.03, 0.36, true));
  }
}

for (const [point, normal] of [
  [[15.92,-3.05],[0.705,-0.709]], [[16.86,-0.88],[1,0]], [[16.01,1.19],[0.704,0.710]],
]) {
  reveals.push(opening(point, normal, 1.38, 10.41, 16.08, 1.10, 0.40, true));
}
for (const y of [-3.03, 1.32]) piers.push(buttress([towerWest,y], [-1,0], 0.99, 17.28, 0.34));
reveals.push(
  opening([towerWest,-0.85], [-1,0], 1.66, 7.55, 10.87, 0.18, 0.53),
  opening([towerWest,-0.85], [-1,0], 2.39, 11.02, 17.45, 1.80, 0.58, true),
  opening([-10.80,-5.53], [0,-1], 0.92, 15.85, 17.90, 0.46, 0.34, true),
  opening([-11.03,6.64], [0,1], 1.24, 9.72, 13.20, 0.90, 0.35, true),
);
for (const [point,[nx,ny]] of [
  [[towerWest,-0.85],[-1,0]], [[towerEast,-0.85],[1,0]], [[-11.88,towerNorth],[0,1]], [[-11.88,towerSouth],[0,-1]],
]) {
  for (const offset of [-1.26, 0, 1.26]) {
    const p = [point[0] - offset * ny, point[1] + offset * nx];
    reveals.push(opening(p, [nx,ny], 0.92, 21.77, 24.86, 0.75, 0.39, true));
  }
}
for (const y of [-2.27,-0.85,0.57]) {
  reveals.push(opening([towerWest,y], [-1,0], 0.93, 18.15, 20.79, 0.58, 0.30, true));
}

const solid = union([nave, choir, aisleSouth, aisleNorth, sacristy, sacristyGable,
  leanTo, baptistery, stair, tower, ...piers]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint-Clemenskerk (Steenwijk)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-17,-0.85],[-15,-6.2],[-7,-9.6],[2,-9.5],[11,-9.8],
      [18,-2.7],[17,5.0],[10,9.2],[1,9.1],[-9.7,8.7],[-15.3,4.4]],
    replacesBuildings: ["NL.IMBAG.Pand.1708100000023936"],
    description: "Driebeukige neogotische pseudobasiliek met ingesnoerde westspits, vijfzijdig traptorentje en vijfzijdige koorsluiting.",
    realWorld: { kapnokM: 13.83, torenspitsM: 33.62, ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 41.59 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000023936",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/508643",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/508643",
      "https://commons.wikimedia.org/wiki/Category:RK_Sint-Clemenskerk,_Steenwijk",
      "https://reliwiki.nl/index.php/Steenwijk,_Molenstraat_23_-_Clemens",
    ],
  },
});
