// Zaalkerk aan de Willem van Mechelenstraat in Amersfoort. Het portaal
// met schilddak ligt aan +X en de straatgevel aan -Y.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "katholiek-apostolische-gemeente-amersfoort";
const origin = [155357, 462674];
const angle = -72.718014070 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.64;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (north, south, street, garden) => rect(north, street, south, garden);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 24));
}

const rear = -10.88;
const entry = 7.30;
const street = -7.16;
const garden = 3.78;
const hallRoof = [[-0.001,-1.011,11.913],[-0.006,0.962,15.606]];
const hall = roofed([[rear,street],[entry,street],[entry,garden],[-7.39,garden],
  [-7.39,2.74],[-9.20,2.73],[-9.17,3.66],[-10.38,3.67],[-10.35,2.72],[rear,2.67]], hallRoof);
const backGable = roofed(foot(-10.92,-10.50,-7.16,2.67),
  [[-0.001,-1.011,12.11],[-0.006,0.962,15.80]]);
const entryGable = roofed(foot(6.91,7.40,-7.16,3.55),
  [[-0.001,-1.011,12.12],[-0.006,0.962,15.80]]);
const rearFinial = hull([
  ...ring3(foot(-10.86,-9.93,-2.36,-1.43),z(12.66)),
  ...ring3(foot(-10.96,-10.02,-2.35,-1.42),z(14.37)),
]);
const entryFinial = prism(foot(6.73,7.40,-2.37,-1.44),z(12.95),z(14.19));

const sideHall = roofed([[-7.39,3.17],[11.44,3.14],[11.32,8.16],[-7.39,7.82]],
  [[-0.001,-0.011,5.985]]);
const vestibule = roofed([[7.05,-7.16],[11.57,-7.16],[11.41,3.39],[7.02,3.39]],
  [[-0.044,-0.010,8.984],[-1.133,-0.012,19.231],[-0.038,-1.245,10.383],[-0.020,1.134,14.484]]);
const gardenBay = roofed([[-10.39,2.65],[-9.17,2.70],[-9.17,3.66],[-10.38,3.67]],
  [[-0.001,-1.011,11.95]]);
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
for (const x of [-10.49,-7.27,-3.56,0.50,4.23,7.04]) {
  piers.push(buttress([x,street],[0,-1],0.94,8.55,0.34));
}
for (const x of [-7.14,-3.47,0.51,4.25,7.05]) {
  piers.push(buttress([x,garden],[0,1],0.93,8.25,0.29));
}

const recesses = [
  opening([-10.92,-4.88],[-1,0],1.29,3.67,9.20,1.01,0.19),
  opening([-10.92,1.23],[-1,0],1.28,3.71,9.19,1.03,0.19),
  cutProfile([-10.92,-1.86],[-1,0],circle([0,8.28],0.72,24),0.38,() => true),
  opening([9.84,street],[0,-1],1.81,2.51,5.04,0.14,0.45),
  opening([11.51,-4.14],[1,0],1.02,3.69,5.81,0.22,0.29),
  opening([11.46,0.64],[1,0],1.04,3.69,5.72,0.22,0.29),
];
for (const [wall,side] of [[street,-1],[garden,1]]) {
  for (const centre of [-5.46,-1.54,2.40,5.69]) {
    recesses.push(opening([centre,wall],[0,side],2.65,4.16,8.00,1.05,0.18));
    for (const offset of [-0.70,0.70]) {
      recesses.push(opening([centre + offset,wall - 0.13 * side],[0,side],0.96,4.24,7.75,1.12,0.36,true));
    }
  }
}
for (const x of [-5.1,-1.9,1.38,4.69,8.13]) {
  const edge = 7.82 + 0.34 * (x + 7.39) / 18.71;
  recesses.push(opening([x,edge],[0,1],1.28,3.61,5.17,0.27,0.28));
}

const solid = union([hall,backGable,entryGable,rearFinial,entryFinial,sideHall,vestibule,gardenBay,...piers])
  .subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Katholiek Apostolische Gemeente (Amersfoort)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-12.65,-7.65],[-12.25,-3.01],[-12.19,2.0],[-10.16,5.85],
      [-6.5,9.42],[0,9.62],[6.26,9.40],[12.15,8.52],[12.88,2.66],[13.17,-2.99],
      [13.32,-8.70],[7.15,-9.24],[0.2,-9.21],[-7.39,-9.22]],
    replacesBuildings: ["NL.IMBAG.Pand.0307100000356963"],
    description: "Eenbeukige zaalkerk met gepaarde spitsboogvensters, rond kopgevelvenster, schilddakportaal en lage platte aanbouw.",
    realWorld: { kapnokM: 11.18, geveltopM: 11.73, ahnMaaiveldNAP: groundNap, lidarKruisNAP: 15.23 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000356963",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://cgkamersfoort.nl/de-geschiedenis-van-de-ichthusgemeente/",
      "https://www.allsaintsamersfoort.nl/our-new-home/",
      "https://reliwiki.nl/index.php/Amersfoort,_Willem_van_Mechelenstraat_8_-_Katholiek_Apostolische_Kerk",
    ],
  },
});
