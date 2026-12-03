// De Grote of Sint-Nicolaaskerk in Benschop. +X loopt van de westtoren naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nicolaas-benschop";
const origin = [126926, 446865];
const angle = 7.544105505567669 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.10;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 40));
}

const nave = roofed([[-17.92,-7.79],[4.09,-7.79],[4.09,6.04],[-17.79,6.28]], [
  [0.035,1.436,20.001], [-0.044,-1.438,16.693],
]);
const southTransept = roofed([[0.02,-13.46],[7.98,-13.62],[8.13,0.18],[0.12,0.18]], [
  [1.429,-0.013,10.245], [-1.452,0.011,21.677],
]);
const northTransept = roofed([[0.10,-1.34],[8.12,-1.34],[8.22,10.62],[0.27,10.71]], [
  [1.466,-0.02,10.095], [-1.416,0.002,21.561],
]);
const choir = roofed([[4.06,-5.51],[15.67,-5.53],[16.02,-5.86],[18.58,-3.04],
  [18.62,-0.12],[16.56,2.52],[14.58,2.61],[4.06,2.91]], [
  [-0.031,1.354,17.848], [-0.024,-1.376,14.412],
  [-1.909,0.526,46.051], [-1.661,-0.962,40.447],
]);
const northAnnex = roofed([[7.98,3.98],[15.71,4.38],[15.77,9.90],[8.10,9.99]], [
  [0.034,1.325,-1.562], [-0.035,-1.32,18.887],
]);
const northPassage = roofed(foot(7.98, 14.66, 2.45, 4.65), [[-0.011,-0.024,4.216]]);
const southChapel = roofed([[7.76,-10.78],[12.64,-10.79],[12.71,-5.30],[7.76,-5.28]], [
  [-1.062,-0.032,17.515],
]);
const porch = roofed(foot(-3.79, 0.26, -10.79, -7.52), [
  [1.44,0,10.28], [-1.44,0,5.25], [0,0.94,15.92],
]);

const towerWest = -17.87;
const towerEast = -12.89;
const towerSouth = -4.35;
const towerNorth = 2.23;
const towerCentre = [-15.30,-1.02];
const spireKnee = 22.30;
const apex = [-15.43,-1.25,z(39.08)];
const spireRing = circle(towerCentre, 2.43, 8, Math.PI / 8);
const shaftFoot = foot(towerWest,towerEast,towerSouth,towerNorth);
const ledge = foot(-18.05,-12.63,-4.55,2.41);
const tower = union([
  prism(shaftFoot,base,z(20.20)),
  hull([...ring3(shaftFoot,z(19.62)), ...ring3(ledge,z(20.40))]),
  hull([...ring3(ledge,z(20.40)), ...ring3(spireRing,z(spireKnee))]),
  hull([...ring3(spireRing,z(spireKnee)), apex]),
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
for (const [locations, normal, width, reach, height] of [
  [[[-13.20,-7.79],[-9.70,-7.79],[-6.33,-7.79]], [0,-1], 0.75, 0.59, 8.63],
  [[[-13.10,6.23],[-9.48,6.17],[-5.79,6.10]], [0,1], 0.72, 0.56, 8.21],
  [[[0.59,-13.47],[7.45,-13.60]], [0,-1], 0.93, 0.48, 9.91],
  [[[0.63,10.70],[7.59,10.64]], [0,1], 0.81, 0.44, 9.18],
  [[[16.10,-5.77]], [0.54,-0.842], 0.93, 0.49, 8.18],
  [[[18.56,-3.07]], [0.89,-0.456], 0.87, 0.51, 8.64],
  [[[18.61,-0.40]], [0.967,0.255], 0.84, 0.51, 8.44],
  [[[16.50,2.52]], [0.22,0.975], 0.75, 0.47, 8.54],
]) {
  for (const point of locations) piers.push(buttress(point, normal, width, height, reach));
}

const recesses = [
  opening([towerWest,-1.07],[-1,0],1.90,1.20,4.66,0.74,0.47,true),
  opening([towerWest,-1.06],[-1,0],0.84,9.32,10.69,0.44,0.40),
  opening([3.94,-13.54],[0,-1],3.02,4.27,13.50,1.45,0.53,true),
  opening([4.04,10.66],[0,1],2.65,4.56,12.95,1.36,0.51,true),
  opening([-1.76,-10.79],[0,-1],1.45,1.19,4.17,0.63,0.48,true),
  opening([11.84,-5.52],[0,-1],1.47,4.46,8.48,0.72,0.48,true),
  opening([14.48,-5.53],[0,-1],1.53,4.01,8.83,0.83,0.54,true),
  opening([17.26,-4.50],[0.741,-0.671],1.60,3.99,8.64,0.88,0.47,true),
  opening([18.60,-1.70],[1,0],1.35,4.07,8.41,0.77,0.50,true),
  opening([17.56,1.24],[0.788,0.616],1.38,4.49,8.87,0.80,0.47,true),
  opening([12.53,9.94],[0,1],1.22,1.83,4.19,0.54,0.38),
  opening([15.73,7.36],[1,0],1.30,1.38,5.02,0.65,0.49,true),
];
for (const x of [-14.72,-11.43,-7.99,-4.83]) {
  recesses.push(opening([x,-7.79],[0,-1],1.51,3.63,7.72,0.85,0.49,true));
}
for (const x of [-14.55,-11.35,-7.55,-3.79]) {
  recesses.push(opening([x,6.17],[0,1],1.50,3.15,7.65,0.76,0.49,true));
}
for (const [point, [nx,ny]] of [
  [[towerWest,-1.06],[-1,0]], [[towerEast,-1.06],[1,0]],
  [[-15.31,towerSouth],[0,-1]], [[-15.31,towerNorth],[0,1]],
]) {
  for (const offset of [-0.78,0.78]) {
    const openingCentre = [point[0] - offset * ny, point[1] + offset * nx];
    recesses.push(opening(openingCentre,[nx,ny],0.90,15.67,18.50,0.60,0.48));
  }
}

const solid = union([nave, southTransept, northTransept, choir, northAnnex,
  northPassage, southChapel, porch, tower, ...piers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nicolaas (Benschop)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,-6],[-20,2],[-16,9],[-6,9],[-5,-10],[-3,-13],
      [3,-15],[9,-14],[14,-12],[17,-7],[20,-2],[18,4],[17,9],[7,13],[0,13]],
    replacesBuildings: ["NL.IMBAG.Pand.0331100000251904"],
    description: "Eenbeukige gotische kruiskerk met vierkante westtoren, achtzijdige spits, lager koor en aangebouwde zijvolumes.",
    realWorld: { schipnokM: 17.30, transeptnokM: 14.83, koornokM: 14.83, torenspitsM: 37.98,
      ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 38.861 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000251904",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/8952",
      "https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/benschop/nederlands-hervormde-kerk/",
      "https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Nicolaaskerk_(Benschop)",
    ],
  },
});
