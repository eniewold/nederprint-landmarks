// Michaëlkerk aan de Rijksstraatweg. +X loopt van de westtoren naar het koor.
import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "michaelkerk-leersum";
const origin = [158157,446927];
const angle = -5.232700171799629 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.43;
const base = -0.75;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,40));
}

const hallSouth = roofed([[-10.42,-13.93],[1.18,-13.92],[1.98,-9.60],[1.28,-6.11],
  [1.29,-5.24],[-10.46,-5.24]], [[0.022,1.316,31.789],[0.049,-1.353,6.312]]);
const transept = roofed([[-9.87,-9.56],[1.18,-9.56],[0.78,2.01],[-9.87,2.41]], [
  [-1.012,0.005,14.406],[0.998,0.013,23.902],
]);
const choir = roofed([[0.89,-13.94],[4.30,-13.82],[8.40,-12.97],[8.40,-6.11],[0.91,-6.11]], [
  [0.069,-1.406,3.847],[-0.013,1.356,30.734],
]);
const consistory = roofed([[1.02,-15.52],[3.02,-17.32],[6.00,-17.32],[7.92,-15.19],
  [7.92,-11.27],[1.02,-11.19]], [
  [1.133,0.231,14.35],[-1.145,0.081,22.361],[-0.011,1.204,33.159],
]);

const connector = roofed([
  [-9.87,1.87],[-0.99,1.87],[-0.95,4.52],[0.45,3.97],[1.03,5.17],
  [-2.97,6.23],[-9.78,10.06],[-12.91,4.58],[-8.36,4.76],[-8.36,2.33],
], [[-0.001,-0.002,11.764]]);
const michaelHouse = roofed([
  [-12.91,4.58],[-1.13,4.54],[0.41,3.95],[0.96,5.14],[1.54,4.83],
  [5.21,11.72],[2.98,12.41],[3.28,13.41],[-6.39,16.35],[-6.48,16.04],[-7.13,16.22],
], [[0.872,-0.26,22.541],[-0.879,0.269,11.983]]);
const intake = roofed([[2.74,9.43],[3.91,9.07],[5.21,11.72],[2.98,12.41]],
  [[0.029,-0.014,11.841]]);

const shaftBase = [[-13.99,-11.61],[-9.83,-11.61],[-9.83,-7.15],[-13.99,-7.15]];
const shaftTop = [[-13.96,-11.61],[-9.63,-11.54],[-9.59,-7.28],[-13.89,-7.20]];
const insetShaft = [[-13.89,-11.53],[-9.73,-11.45],[-9.70,-7.39],[-13.80,-7.29]];
const towerRim = [[-14.14,-11.82],[-9.39,-11.76],[-9.32,-7.13],[-14.06,-7.01]];
const apex = [-11.66,-9.65,z(30.76)];
function shaftProfile(nap, edge) {
  const ratio = (z(nap)-base) / (z(25.24)-base);
  const corners = [[-1,-1],[1,-1],[1,1],[-1,1]];
  return shaftBase.map((point,i) =>
    point.map((coordinate,j) => coordinate + ratio * (shaftTop[i][j]-coordinate) + edge * corners[i][j]));
}

const bands = [15.79,19.74].map(nap =>
  hull([...ring3(shaftProfile(nap-0.44,-0.05),z(nap-0.44)),
    ...ring3(shaftProfile(nap,0.16),z(nap)),
    ...ring3(shaftProfile(nap+0.13,0.16),z(nap+0.13))]));
const tower = union([
  hull([...ring3(shaftBase,base),...ring3(shaftTop,z(25.24))]),
  ...bands,
  hull([...ring3(insetShaft,z(24.72)),...ring3(towerRim,z(25.43))]),
  hull([...ring3(towerRim,z(25.43)),apex]),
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
for (const [point,normal,width,head,reach] of [
  [[-7.92,-13.93],[0,-1],0.90,12.54,0.44],[[-2.81,-13.93],[0,-1],0.94,12.67,0.46],
  [[0.86,-13.90],[0,-1],0.92,12.17,0.42],[[8.40,-6.66],[1,0],0.90,11.82,0.37],
  [[8.39,-12.66],[1,0],0.91,11.66,0.41],[[0.81,-1.30],[1,0],0.93,12.05,0.44],
  [[-9.83,-1.20],[-1,0],0.92,12.11,0.42],[[3.04,-17.27],[-0.44,-0.90],0.91,11.77,0.36],
  [[5.99,-17.27],[0.42,-0.91],0.90,11.69,0.35],
]) {
  piers.push(buttress(point,normal,width,head,reach));
}

const recesses = [
  opening([-13.99,-9.44],[-1,0],1.28,8.48,11.07,0.57,0.54),
  opening([-13.98,-9.42],[-1,0],1.18,11.36,15.47,0.70,0.56),
  opening([8.40,-9.62],[1,0],1.43,10.38,14.97,0.87,0.48),
  opening([4.50,-17.32],[0,-1],1.28,9.68,12.69,0.57,0.48),
  opening([2.07,-16.46],[-0.668,-0.744],1.11,9.62,12.31,0.48,0.41),
  opening([7.03,-16.12],[0.743,-0.669],1.13,9.79,12.19,0.48,0.42),
  opening([1.54,4.96],[0.88,-0.475],1.75,8.50,11.79,0.29,0.63),
];
for (const x of [-6.28,-1.91]) {
  recesses.push(opening([x,-13.93],[0,-1],1.42,9.83,13.04,0.65,0.50));
}
for (const [x,side,ys] of [
  [-9.86,-1,[-4.01,-0.25]],[0.96,1,[-3.97,-0.13]],
]) {
  for (const y of ys) recesses.push(opening([x,y],[side,0],1.48,9.48,13.22,0.74,0.44));
}
for (const [point,[nx,ny],hasClock] of [
  [[-13.95,-9.38],[-1,0],true],[[-9.62,-9.42],[1,0],false],
  [[-11.78,-11.58],[0,-1],true],[[-11.75,-7.21],[0,1],true],
]) {
  recesses.push(opening(point,[nx,ny],1.67,21.41,23.64,0.72,0.68));
  if (hasClock) recesses.push(cutProfile(point,[nx,ny],circle([0,24.63],0.60,20),0.28,() => true));
}
for (const [point,normal] of [
  [[-2.95,15.26],[0.30,0.954]],[[0.78,14.20],[0.30,0.954]],
]) {
  recesses.push(opening(point,normal,1.51,8.91,11.18,0.31,0.44));
}

const solid = union([hallSouth,transept,choir,consistory,connector,michaelHouse,intake,tower,...piers])
  .subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Michaëlkerk (Leersum)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16,-11],[-16,-5],[-13,0],[-14,6],[-11,13],[-8,18],
      [-4,19],[3,15],[7,12],[4,6],[3,2],[6,-4],[10,-7],[10,-13],[9,-17],
      [5,-19],[0,-18],[-5,-16],[-13,-14]],
    replacesBuildings: ["NL.IMBAG.Pand.1581100000002097"],
    description: "Middeleeuwse Michaëlkerk met rechte koorsluiting, westtoren, lagere consistorie en aangebouwd Michaëlhuis.",
    realWorld: { schipnokM:10.77, torenkapM:22.33, ahnMaaiveldNAP:groundNap, lidarBekroningNAP:32.257 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000002097",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/24078",
      "https://www.michaelkerkleersum.nl/over_ons",
      "https://www.michaelkerkleersum.nl/welkom_1/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Leersum",
    ],
  },
});
