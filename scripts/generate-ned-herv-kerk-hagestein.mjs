// Hervormde kerk aan de Dorpsstraat. +X loopt van de westtoren naar het driezijdige koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "ned-herv-kerk-hagestein";
const origin = [136695,443605];
const angle = 28.11108838432907 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.46;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west,east,south,north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,40));
}

const hall = roofed([[-8.54,-8.32],[-7.72,-8.38],[-7.73,-7.66],[7.38,-7.66],
  [7.71,-8.22],[8.25,-8.16],[8.98,-6.85],[12.03,-5.17],[12.10,0.12],
  [8.10,2.52],[7.53,2.92],[-7.63,2.52],[-7.64,3.54],[-8.54,3.54]], [
  [-0.009,1.315,22.224], [-0.013,-1.324,15.43], [-0.761,-1.294,21.182],
  [-0.750,1.302,27.970], [-1.468,-0.003,30.035],
]);
const entrance = roofed([[-1.97,2.45],[1.15,2.67],[1.14,4.83],[-1.97,4.80]], [[-0.003,-0.002,8.439]]);
const annex = roofed([[7.86,-11.62],[11.52,-12.04],[11.57,-8.80],[9.65,-8.58],
  [8.96,-6.84],[8.21,-7.27]], [[-0.007,0,7.669]]);

const shaftBase = [[-14.03,-5.83],[-8.46,-5.93],[-8.51,0.57],[-14.26,0.52]];
const shaftTop = [[-13.98,-5.44],[-7.97,-5.39],[-8.10,0.68],[-14.04,0.59]];
const shaft = hull([...ring3(shaftBase,base),...ring3(shaftTop,z(24.77))]);
const rim = [[-14.19,-5.61],[-7.85,-5.60],[-7.95,0.88],[-14.26,0.81]];
const apex = [-11.10,-2.28,z(30.76)];
function shaftProfile(nap, edge) {
  const ratio = (z(nap)-base) / (z(24.77)-base);
  const corners = [[-1,-1],[1,-1],[1,1],[-1,1]];
  return shaftBase.map((point,i) =>
    point.map((coordinate,j) => coordinate + ratio * (shaftTop[i][j]-coordinate) + edge * corners[i][j]));
}

const bands = [8.45,13.10,19.54].map(nap =>
  hull([...ring3(shaftProfile(nap-0.42,-0.05),z(nap-0.42)),
    ...ring3(shaftProfile(nap,0.15),z(nap)),
    ...ring3(shaftProfile(nap+0.12,0.15),z(nap+0.12))]));
const tower = union([
  shaft,...bands,
  hull([...ring3([[-13.96,-5.38],[-8.07,-5.35],[-8.18,0.63],[-13.97,0.55]],z(24.41)),
    ...ring3(rim,z(25.05))]),
  hull([...ring3(rim,z(25.05)),apex]),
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



const piers = [
  buttress([-7.88,-7.76],[0,-1],0.90,11.44,0.46),
  buttress([7.47,-7.75],[0,-1],0.92,11.72,0.54),
  buttress([11.92,-5.09],[0.69,-0.72],0.90,11.30,0.48),
  buttress([12.04,-0.11],[0.85,0.527],0.92,11.29,0.51),
  buttress([7.93,2.65],[0.28,0.96],0.91,11.20,0.53),
  buttress([-7.87,2.64],[0,1],0.90,11.23,0.44),
];

const recesses = [
  opening([-0.40,4.82],[0,1],1.61,4.53,7.12,0.44,0.57),
  cutProfile([-0.42,2.69],[0,1],circle([0,10.15],0.83,24),0.38,() => true),
  opening([9.84,1.48],[0.514,0.858],1.48,6.42,10.95,0.83,0.52),
  opening([12.06,-2.46],[1,0],1.43,5.66,9.34,0.46,0.49),
  opening([9.62,-6.47],[0.48,-0.88],1.45,7.57,11.18,0.74,0.49),
  opening([9.70,-11.83],[0.115,-0.993],1.29,4.50,6.71,0.40,0.44),
  opening([-14.14,-2.66],[-1,0],1.40,4.53,7.53,0.74,0.60,true),
];
for (const x of [-5.47,0.01,5.15]) {
  recesses.push(opening([x,-7.66],[0,-1],1.63,6.43,11.29,0.82,0.52));
}
for (const [x,y] of [[-5.06,2.60],[4.70,2.84]]) {
  recesses.push(opening([x,y],[0,1],1.63,6.60,11.38,0.83,0.53));
}

function clockRelief(point, normal, offset) {
  const centre = [offset,23.18];
  const inner = circle(centre,0.77,22);
  const outer = circle(centre,0.41,22);
  return hull([...faceProfile(point,normal,inner,-0.15),...faceProfile(point,normal,outer,0.13)]);
}

const clocks = [];
for (const [point,normal,hasClock] of [
  [[-14.05,-2.47],[-1,0],true], [[-8.10,-2.48],[1,0],false],
  [[-11.07,-5.53],[0,-1],true], [[-11.10,0.65],[0,1],false],
]) {
  const [nx,ny] = normal;
  for (const offset of [-0.89,0.17]) {
    const at = [point[0]-ny*offset,point[1]+nx*offset];
    recesses.push(opening(at,normal,0.91,20.10,24.27,0.60,0.66));
  }
  if (nx !== 1) recesses.push(opening(point,normal,1.89,15.03,17.90,0.91,0.35));
  if (nx !== 1) recesses.push(opening(point,normal,1.67,10.18,11.95,0.44,0.33));
  if (hasClock) clocks.push(clockRelief(point,normal,1.55));
}

const solid = union([hall,entrance,annex,tower,...piers,...clocks]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Ned. Herv. Kerk (Hagestein)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16,-7],[-16,1],[-12,3],[-8,6],[-4,6],[-0.4,6.3],[5,5],
      [10,4.2],[15,0.2],[14,-8],[13,-13],[7,-14],[4,-10],[-3,-10],[-9,-10]],
    replacesBuildings: ["NL.IMBAG.Pand.0620100000000384"],
    description: "Negentiende-eeuwse zaalkerk met driezijdige sluiting en middeleeuwse westtoren met een lage piramidekap.",
    realWorld: { schipnokM:14.47, torenkapM:26.30, maaiveldNAP:groundNap, lidarBekroningNAP:32.908 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0620100000000384",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/19983",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/19984",
      "https://www.vijfheerenlanden.nl/projecten/dorpswoonvisie-hagestein",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Hagestein",
    ],
  },
});
