// De Christelijke Gereformeerde Kerk in Ameide bestaat uit het kerkje
// aan de Achterweg, de grotere kerkzaal en een laag verbindingsdeel.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "christelijke-gereformeerde-kerk-ameide";
const origin = [125663, 440949];
const angle = -70.488180581 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.96;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (north, south, rear, street) => rect(north, rear, south, street);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 24));
}

const oldFront = 16.91;
const oldWalls = [[-7.53,4.42],[-0.58,4.42],[-0.51,16.88],[-7.46,oldFront]];
const chapel = roofed(oldWalls, [[-1.166,0,5.75],[1.141,-0.003,15.20]]);
const finialFoot = foot(-4.58,-3.61,16.23,17.04);
const finial = union([
  hull([...ring3(foot(-4.57,-3.62,16.25,16.70),z(8.62)), ...ring3(finialFoot,z(9.38)), ...ring3(finialFoot,z(10.91))]),
  hull([...ring3(finialFoot,z(10.68)),...ring3(foot(-4.65,-3.54,16.15,17.14),z(11.04))]),
  hull([...ring3(foot(-4.65,-3.54,16.15,17.14),z(11.04)),[-4.08,16.77,z(11.10)]]),
]);

const newWalls = [[-6.12,-14.96],[8.89,-14.96],[8.91,-1.96],[-6.02,-1.87]];
const hall = roofed(newWalls, [[-0.003,0.583,14.99],[-0.011,-0.582,5.34]]);
const link = roofed([[-7.54,4.42],[-5.66,4.43],[-5.74,-2.14],[4.90,-2.14],
  [4.98,5.04],[1.48,5.12],[1.41,3.85],[-0.65,3.86],[-0.61,4.59],[-7.53,4.59]],
[[0.002,-0.005,5.069]]);
const portico = roofed(foot(1.46,4.98,3.91,5.18), [[1.50,0,2.77],[-1.50,0,12.46]]);
const porticoCrown = hull([...ring3(foot(2.78,3.69,4.19,5.08),z(6.30)),
  ...ring3(foot(2.77,3.70,4.17,5.25),z(6.77)), ...ring3(foot(2.77,3.70,4.17,5.25),z(7.71))]);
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
for (const [x,side] of [[-7.51,-1],[-0.54,1]]) {
  for (const y of [6.82,10.15,13.43,16.42]) {
    piers.push(buttress([x,y],[side,0],0.93,6.45,0.25));
  }
}
for (const x of [-7.13,-1.01]) {
  piers.push(buttress([x,16.81],[0,1],0.93,6.09,0.27));
}

const recesses = [
  opening([-4.08,oldFront - 0.02],[0,1],1.90,1.97,6.07,0.95,0.52,true),
  opening([-6.08,oldFront],[0,1],0.91,4.10,6.26,0.66,0.38,true),
  opening([-2.03,oldFront - 0.02],[0,1],0.91,4.13,6.26,0.66,0.38,true),
  cutProfile([-4.07,oldFront - 0.02],[0,1],circle([0,8.05],0.69,22),0.29,() => true),
  opening([3.23,5.18],[0,1],1.99,2.00,4.77,0.48,0.52),
  cutProfile([3.23,5.18],[0,1],circle([0,6.14],0.47,20),0.23,() => true),
  opening([7.21,-1.94],[0,1],1.45,3.16,6.61,0.09,0.41),
];
for (const [x,side] of [[-7.49,-1],[-0.54,1]]) {
  for (const y of [8.52,11.86,14.92]) {
    recesses.push(opening([x,y],[side,0],1.21,3.61,6.57,0.77,0.44,true));
  }
}
for (const [x,side] of [[-6.07,-1],[8.90,1]]) {
  for (const y of [-12.18,-8.84,-5.52]) {
    recesses.push(opening([x,y],[side,0],1.52,3.34,6.42,0.12,0.35));
  }
}
for (const x of [-3.88,1.31,6.36]) {
  recesses.push(opening([x,-14.96],[0,-1],1.36,3.20,5.71,0.14,0.35));
}

const solid = union([chapel,finial,hall,link,portico,porticoCrown,...piers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Christelijke Gereformeerde Kerk (Ameide)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-9.83,6.10],[-9.55,13.65],[-9.17,17.21],[-3.88,19.01],
      [1.71,18.42],[3.57,10.75],[6.79,4.86],[10.61,-2.90],[10.65,-11.63],
      [4.38,-17.35],[-1.54,-17.27],[-7.83,-16.80],[-8.37,-8.04],[-9.47,-1.14]],
    replacesBuildings: ["NL.IMBAG.Pand.0707100000378688"],
    description: "Historische neogotische zaalkerk met gevelrozet, lage verbinding en een grotere kerkzaal met eigen puntgevelportaal.",
    realWorld: { kapnokOudeKerkM: 8.53, kapnokNieuweZaalM: 8.21, gevelbekroningM: 9.14, ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000378688",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.ameide-tienhoven.nl/open-monumentendag-2026/",
      "https://www.openmonumentendag.nl/monument/christelijk-gereformeerde-kerk-ameide/",
      "https://reliwiki.nl/index.php/Ameide,_J.W._van_Puttestraat_5_-_Christelijke_Gereformeerde_Kerk",
    ],
  },
});
