// Evangelisch-Lutherse Kerk in Kampen, neoclassicistische zaalkerk van Nicolaas Plomp.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "evangelisch-lutherse-kerk-kampen";
const origin = [190736, 508069];
const angle = 15.0557 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.05;
const base = -0.44;
const z = nap => nap - groundNap;
const footprint = (west, east, south, north) => rect(west, south, east, north);

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 25));
}

const hall = roofed([[-9.59, -7.12], [11.02, -7.12], [11.21, 4.57], [-9.60, 5.09]], [
  [0.010, 0.821, 18.699], [-0.009, -0.809, 17.044], [0.002, 0.20, 16.314], [0.002, -0.187, 15.881],
  [-0.965, 0.011, 23.824],
]);
const sideRooms = [
  roofed([[-9.76, 4.89], [-2.20, 4.70], [-2.12, 9.40], [-9.70, 9.44]], [
    [0.908, -0.032, 16.03], [-0.882, 0.019, 4.24], [-0.032, -1.221, 18.71],
  ]),
  roofed([[-2.84, 4.69], [3.31, 4.61], [3.43, 7.54], [1.84, 7.62], [1.85, 9.20], [-2.84, 9.36]], [
    [0.017, -0.23, 6.464],
  ]),
];

// Portiek met twee Dorische zuilen, zijpilasters en een driehoekig fronton.
const facade = prism(footprint(-9.68, -9.38, -7.11, 4.63), base, z(12.88));
const plinth = hull([
  ...ring3(footprint(-10.56, -9.46, -7.14, 4.70), base),
  ...ring3(footprint(-10.56, -9.46, -7.14, 4.70), z(3.43)),
  ...ring3(footprint(-10.34, -9.26, -7.06, 4.62), z(3.62)),
]);
const pilasters = [-6.31, 3.94].map(y => prism(footprint(-10.29, -9.47, y - 0.69, y + 0.69), z(3.26), z(12.40)));
function column(y) {
  const ring = r => circle([-9.91, y], r, 20);
  return union([
    hull([...ring3(ring(0.62), z(3.27)), ...ring3(ring(0.62), z(3.61)), ...ring3(ring(0.51), z(3.74))]),
    hull([...ring3(ring(0.52), z(3.65)), ...ring3(ring(0.46), z(11.57))]),
    hull([...ring3(ring(0.45), z(11.50)), ...ring3(ring(0.61), z(11.72)), ...ring3(ring(0.62), z(12.41))]),
  ]);
}
const columns = [column(-3.12), column(0.84)];
const cornice = hull([
  ...ring3(footprint(-9.65, -9.48, -7.04, 4.59), z(11.45)),
  ...ring3(footprint(-10.49, -9.38, -7.21, 4.78), z(12.66)),
  ...ring3(footprint(-10.49, -9.38, -7.21, 4.78), z(13.13)),
]);
const tympanum = roofed(footprint(-10.47, -9.41, -7.13, 4.72),
  [[0, 0.421, 16.13], [0, -0.424, 15.20]], z(12.69));

const turret = [-8.52, -0.98];
const oct = r => circle(turret, r, 8, Math.PI / 8);
const round = r => circle(turret, r, 24);
const cupola = union([
  hull([...ring3(oct(1.33), z(14.55)), ...ring3(oct(1.28), z(15.91)), ...ring3(oct(1.04), z(16.42))]),
  hull([...ring3(oct(1.04), z(16.38)), ...ring3(oct(1.00), z(17.05))]),
  prism(round(0.91), z(16.83), z(19.76)),
  hull([...ring3(round(0.88), z(19.61)), ...ring3(round(1.12), z(20.02)),
    ...ring3(round(1.12), z(20.27)), ...ring3(round(0.94), z(20.46)),
    ...ring3(round(0.54), z(20.66)), ...ring3(round(0.42), z(20.82))]),
]);

// De zwaan is als een afgeronde massieve bekroning verbonden met het koepeldak.
function swanRing(x, y, width, length, nap) {
  return ring3(circle([0, 0], 1, 16).map(([dx, dy]) => [x + width * dx, y + length * dy]), z(nap));
}

const swan = union([
  hull([
    ...swanRing(-8.52, -1.02, 0.38, 0.43, 20.72),
    ...swanRing(-8.52, -1.09, 0.50, 0.65, 21.05),
    ...swanRing(-8.49, -1.04, 0.42, 0.61, 21.34),
    [-8.51, -1.69, z(21.54)],
  ]),
  hull([
    ...swanRing(-8.51, -0.99, 0.38, 0.35, 21.10),
    ...swanRing(-8.46, -0.69, 0.38, 0.36, 21.68),
    ...swanRing(-8.44, -0.61, 0.32, 0.32, 22.00),
    [-8.43, -0.64, z(22.28)],
  ]),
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

const reveals = [];
const front = [-1, 0];
const centerY = -1.15;
for (const y of [-5.00, centerY, 2.84]) {
  reveals.push(opening([-9.67, y], front, 1.80, 7.71, 9.56, 1.51, 0.36, true));
}
for (const y of [-5.00, 2.84]) {
  reveals.push(opening([-9.67, y], front, 1.36, 4.77, 6.81, 0.40, 0.34, true));
}
reveals.push(opening([-9.68, centerY], front, 1.78, 3.15, 6.58, 0.10, 0.51));
reveals.push(cutProfile([-10.47, centerY], front, circle([0, 14.19], 0.63, 24), 0.32, () => true));
reveals.push(cutProfile([-10.48, centerY], front,
  [[-5.20, 13.23], [5.20, 13.23], [0, 15.34]], 0.14, () => true));
for (const y of [6.45, 8.19]) {
  reveals.push(opening([-9.74, y], front, 1.15, 3.21, 5.68, 0.12, 0.25));
}
for (const x of [-6.12, -0.42, 4.85]) {
  reveals.push(opening([x, 4.86 - 0.024 * x], [0.024, 1], 1.62, 7.44, 11.63, 1.20, 0.32, true));
}
for (const y of [-4.56, 2.16]) {
  reveals.push(opening([11.10 + 0.016 * y, y], [1, -0.016], 1.65, 6.35, 11.87, 1.22, 0.32, true));
}
for (let i = 0; i < 8; i++) {
  const theta = i * Math.PI / 4;
  const normal = [Math.cos(theta), Math.sin(theta)];
  const p = [turret[0] + normal[0] * 0.92, turret[1] + normal[1] * 0.92];
  reveals.push(opening(p, normal, 0.47, 17.24, 19.19, 0.21, 0.20));
}

const solid = union([hall, ...sideRooms, facade, plinth, ...pilasters, ...columns, cornice, tympanum,
  cupola, swan]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Evangelisch-Lutherse Kerk (Kampen)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14.4, -5], [-14.4, 0], [-14.4, 5], [-12, 9], [6.8, 7.1], [6.8, 8.2]],
    replacesBuildings: ["NL.IMBAG.Pand.0166100000013466"],
    description: "Neoclassicistische zaalkerk aan de Burgwal met twee Dorische zuilen, driehoekig fronton en koepeltorentje met zwaan.",
    realWorld: { kapnokM: 14.06, koepelM: 18.77, zwaanM: 20.23, ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000013466",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23024",
      "https://www.lutherinkampen.nl/ons-gebouw/",
      "https://www.openmonumentendag.nl/monument/evangelisch-lutherse-kerk-10/",
      "https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk,_Kampen",
    ],
  },
});
