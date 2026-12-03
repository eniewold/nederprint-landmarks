// Nicolaaskerk in Heino. Zaalkerk uit 1867 en oudere westtoren.
// +X volgt de lengteas naar de oostgevel. Alle maten zijn meters.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nicolaaskerk-heino";
const origin = [212565, 494542];
const angle = 5.25 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.04;
const base = -0.53;
const z = nap => nap - groundNap;
const footprint = (west, east, south, north) => rect(west, south, east, north);

const naveWest = -9.24;
const naveEast = 14.16;
const naveSouth = -8.04;
const naveNorth = 8.11;
const ridgeY = 0.16;
const naveRidge = 20.50;
const mainRoof = (lo, hi, eaves) => hull([
  ...ring3(footprint(lo, hi, naveSouth, naveNorth), base),
  [lo, naveSouth, z(eaves[0])], [hi, naveSouth, z(eaves[0])],
  [lo, naveNorth, z(eaves[1])], [hi, naveNorth, z(eaves[1])],
  [lo, ridgeY, z(naveRidge)], [hi, ridgeY, z(naveRidge)],
]);
const nave = union([
  mainRoof(naveWest, naveEast, [13.66, 13.72]),
  hull([
    ...ring3(footprint(naveWest + 0.04, naveEast - 0.03, naveSouth + 0.05, naveNorth - 0.05), z(13.54)),
    [-9.44, -8.42, z(14.03)], [14.37, -8.42, z(14.03)],
    [-9.44, 8.48, z(14.02)], [14.37, 8.48, z(14.02)],
    [-9.44, ridgeY, z(naveRidge)], [14.37, ridgeY, z(naveRidge)],
  ]),
]);

function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, base, 24));
}

// De lage oost- en zuidportalen hebben drie aflopende zinken dakvlakken.
const portals = [
  roofed(footprint(0.81, 4.00, -9.78, -7.76), [[0, 0.325, 10.74], [0.52, 0, 6.72], [-0.52, 0, 9.18]]),
  roofed(footprint(13.91, 15.93, -1.65, 1.52), [[-0.408, 0, 13.96], [0, 0.49, 8.30], [0, -0.49, 8.25]]),
];
const gableCrown = hull([
  ...ring3(footprint(13.28, 14.12, -0.32, 0.68), z(19.45)),
  ...ring3(footprint(13.47, 14.60, -0.35, 0.71), z(20.21)),
  ...ring3(footprint(13.47, 14.60, -0.35, 0.71), z(21.28)),
  [14.12, 0.18, z(21.69)],
]);

const towerWest = -14.13;
const towerEast = -9.13;
const towerSouth = -2.44;
const towerNorth = 3.01;
const towerFoot = footprint(towerWest, towerEast, towerSouth, towerNorth);
const towerTop = footprint(-14.16, -9.16, -2.30, 2.82);
const roofFoot = footprint(-14.51, -8.99, -2.64, 3.05);
const spireTop = [-12.18, 0.06, z(29.61)];
const tower = union([
  hull([...ring3(towerFoot, base), ...ring3(towerTop, z(23.95))]),
  hull([...ring3(footprint(-14.11, -9.21, -2.25, 2.77), z(23.38)), ...ring3(roofFoot, z(24.10)), spireTop]),
  prism(footprint(-15.33, -13.91, -0.80, 1.08), base, z(4.24)),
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

// Steunberen lopen langs beide zijgevels en staan diagonaal op de hoeken.
const piers = [];
for (const [wall, side, xs] of [[naveSouth, -1, [-3.44, 8.23]], [naveNorth, 1, [-3.41, 2.43, 8.23]]]) {
  for (const x of xs) piers.push(buttress([x, wall], [0, side], 0.91, 13.79, 0.96));
}
for (const [x, dx] of [[naveWest, -1], [naveEast, 1]]) {
  for (const [y, dy] of [[naveSouth, -1], [naveNorth, 1]]) {
    piers.push(buttress([x, y], [dx * Math.SQRT1_2, dy * Math.SQRT1_2], 0.92, 13.80, 0.93));
  }
}

const reveals = [];
for (const [wall, side] of [[naveSouth, -1], [naveNorth, 1]]) {
  for (const x of [-6.28, -0.69, 5.33, 11.34]) {
    reveals.push(opening([x, wall], [0, side], 1.65, 7.72, 12.64, 1.05, 0.35));
  }
}
for (const y of [-4.86, 0.12, 5.00]) {
  reveals.push(opening([naveEast, y], [1, 0], 1.73, 7.73, 12.73, 1.08, y === 0.12 ? 0.18 : 0.38));
}
reveals.push(
  opening([naveEast, 0.17], [1, 0], 1.39, 15.27, 17.65, 0.64, 0.32),
  opening([15.93, -0.07], [1, 0], 1.50, 4.54, 7.04, 0.10, 0.38),
  opening([2.39, -9.78], [0, -1], 1.50, 4.70, 7.02, 0.10, 0.38),
  opening([-14.14, 0.16], [-1, 0], 1.41, 4.33, 7.78, 1.13, 0.50, true),
  opening([naveWest, 4.89], [-1, 0], 0.93, 5.01, 7.77, 0.62, 0.28),
);

// Galmnissen en wijzerplaten blijven ondiep en lopen aan de bovenzijde schuin af.
for (const [point, normal, clock] of [
  [[-14.16, 0.23], [-1, 0], true], [[-9.16, 0.20], [1, 0], false],
  [[-11.78, -2.31], [0, -1], true], [[-11.78, 2.84], [0, 1], true],
]) {
  reveals.push(opening(point, normal, 1.30, 20.26, 22.97, 0.92, 0.48, true));
  if (clock) reveals.push(cutProfile(point, normal, circle([0, 19.19], 0.67, 20), 0.25, () => true));
}
reveals.push(opening([-14.15, 0.62], [-1, 0], 0.91, 12.56, 14.23, 0.38, 0.32, true));

const solid = union([nave, ...portals, ...piers, gableCrown, tower]).subtract(union(reveals));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Nicolaaskerk (Heino)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16.5, 0], [-11, -9.7], [-5, -10.3], [9, -10.3], [16.4, -5], [16.4, 5], [9, 10.3], [-5, 10.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0177100000205055"],
    description: "Waterstaatszaalkerk met steunberen, twee portalen en een oudere vierkante westtoren met tentkap.",
    realWorld: { kapnokM: z(naveRidge), torenspitsM: spireTop[2], ahnMaaiveldNAP: groundNap },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0177100000205055",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/513199",
      "https://www.protestantsegemeenteheino.nl/de_nicolaaskerk_in_heino/",
      "https://www.dorpsarchiefheino.nl/lemma/nicolaaskerk-63127",
      "https://reliwiki.nl/index.php/Heino,_Dorpsstraat_2_-_Nicolaaskerk",
    ],
  },
});
