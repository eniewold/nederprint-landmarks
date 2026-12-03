// Zuiderkapel aan de Boslaan. +Y loopt naar het portaal en de klokkenlantaarn.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "zuiderkapel-bilthoven";
const origin = [142583,459795];
const angle = -16.78579285133826 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.52;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,24));
}

const hall = roofed([[-12.42,-22.79],[-2.45,-22.79],[-2.54,4.31],[-4.54,6.45],
  [-10.49,6.49],[-12.49,4.26]], [
  [1.357,-0.002,24.665], [-1.322,-0.025,4.25], [-0.014,-1.303,15.573], [-0.004,0.634,22.358],
]);
const westTransept = roofed(foot(-19.62,-10.51,-12.14,-2.48), [
  [-0.001,1.400,24.930], [0.006,-1.371,4.080],
]);
const eastTransept = roofed(foot(-4.46,4.93,-12.16,-2.38), [
  [-0.009,1.392,24.715], [0.006,-1.371,4.079],
]);
const porch = roofed(foot(-9.58,-5.45,5.84,7.93), [
  [1.301,-0.007,20.427], [-1.259,-0.006,0.731],
]);
const rearAnnex = roofed(foot(-2.70,0.75,-19.43,-12.05), [[-0.659,0,6.123]]);
const stairBay = roofed([[-12.00,-12.40],[-13.20,-12.14],[-14.33,-13.29],
  [-14.33,-15.36],[-13.32,-16.44],[-11.95,-16.44]], [
  [1.241,-0.177,22.955], [0.219,1.157,29.459], [0.076,-1.367,-8.236],
]);

const bellCentre = [-7.58,1.21];
const bellRing = radius => circle(bellCentre,radius,8,Math.PI / 8);
const top = [-7.60,1.21,z(18.86)];
const bell = union([
  hull([...ring3(bellRing(1.82),z(10.88)), ...ring3(bellRing(1.10),z(14.03)),
    ...ring3(bellRing(0.82),z(15.53))]),
  prism(bellRing(0.87),z(15.26),z(17.39)),
  hull([...ring3(bellRing(0.83),z(17.13)), ...ring3(bellRing(1.08),z(17.53)),
    ...ring3(bellRing(1.02),z(17.73)), ...ring3(bellRing(0.66),z(18.40)), top]),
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


const recesses = [
  opening([-7.53,7.93],[0,1],1.93,4.56,8.36,0.78,0.57),
  opening([-7.52,7.93],[0,1],0.87,9.01,9.86,0.35,0.33),
  opening([-19.62,-7.55],[-1,0],2.20,6.33,12.84,1.02,0.62,true),
  opening([4.93,-7.42],[1,0],2.22,6.29,12.64,1.06,0.61,true),
  opening([0.75,-16.41],[1,0],1.39,4.55,5.50,0.26,0.32),
  opening([-14.33,-14.32],[-1,0],1.10,5.45,7.91,0.45,0.38),
];
for (const [x, side, rearWindows] of [[-12.49,-1,[-20.20,-17.07]],[-2.54,1,[-20.20]]]) {
  for (const y of [...rearWindows,-1.30,1.25,3.54]) {
    recesses.push(opening([x,y],[side,0],1.14,5.30,7.00,0.40,0.37));
  }
}
for (const [y,side] of [[-2.43,1],[-12.15,-1]]) {
  for (const x of [-18.23,-15.86,-13.56,-1.13,1.21,3.45]) {
    recesses.push(opening([x,y],[0,side],1.17,5.39,6.94,0.39,0.36));
  }
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const point = [bellCentre[0] + nx * 0.79,bellCentre[1] + ny * 0.79];
  recesses.push(opening(point,[nx,ny],0.89,15.77,17.33,0.34,0.31));
}

function dormer(x, y, side, eave, peak) {
  const near = y + side * 0.43;
  const far = y - side * 0.67;
  return hull([
    [x-0.52,near,z(eave-2.0)],[x+0.52,near,z(eave-2.0)],
    [x-0.52,far,z(eave-2.0)],[x+0.52,far,z(eave-2.0)],
    [x-0.52,near,z(eave)],[x+0.52,near,z(eave)],[x,near,z(peak)],
    [x-0.52,far,z(peak-0.75)],[x+0.52,far,z(peak-0.75)],[x,far,z(peak)],
  ]);
}
const dormers = [
  dormer(-17.05,-4.73,1,11.50,12.10), dormer(-14.55,-4.73,1,11.52,12.12),
  dormer(0.00,-4.75,1,11.52,12.12), dormer(2.84,-4.75,1,11.54,12.14),
];

const solid = union([hall, westTransept, eastTransept, porch, rearAnnex, stairBay, bell, ...dormers])
  .subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kapelvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kapel",solid]],
  catalog: {
    name: "Zuiderkapel (Bilthoven)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-22,-12.5],[-22,-7],[-22,-1.8],[-15,0],[-13.7,5.6],
      [-9.5,9.5],[-3.4,8.4],[0.20,2.50],[4.4,0],[7,-6],[5,-14],[2,-20],
      [-5,-24],[-11,-24],[-15.7,-20]],
    replacesBuildings: ["NL.IMBAG.Pand.0310100000669604"],
    description: "Biltsche kapel met gekruiste zadeldaken, afgeschuinde entree, klein voorportaal en achtzijdige klokkenlantaarn.",
    realWorld: { bagOmtrekM2:465.1, hoofdnokM:9.91, hoogsteDakruiterM:14.34, ahnMaaiveldNAP:groundNap, lidarBekroningNAP:18.835 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0310100000669604",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://historischekringdebilt.nl/zuiderkapel/",
      "https://www.dbnl.org/tekst/gron052utre02_01/gron052utre02_01_0005.php",
      "https://archimon.nl/utrecht/debilt.html",
    ],
  },
});
