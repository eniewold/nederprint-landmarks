// Sint-Lambertuskerk en vrijstaande Lambertustoren aan Helvoirtseweg 5 en 7, Vught.
// BAG zet de gebouwen uit; AHN en foto's bepalen dakvlakken, geledingen en reliëf.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-lambertuskerk-vught';
const origin = [148850, 407980];
const angle = Math.atan2(0.035, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.57;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 42);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

// Het bewaarde koor en de hoge westgevel met twee verlaagde dwarsarmen.
const choir = roofed([
  [4.24, -5.61], [12.13, -5.62], [12.19, -5.40], [23.72, -5.40],
  [26.89, -2.13], [26.97, 1.49], [24.12, 4.12], [12.34, 4.08],
  [12.24, 4.83], [4.51, 4.91],
], [
  [0.006, 1.421, 25.87], [0.007, -1.444, 24.79],
  [-1.374, 1.164, 57.76], [-1.809, 0.008, 66.84], [-1.383, -1.134, 57.12],
]);
const southArm = roofed([
  [4.25, -12.21], [11.89, -12.16], [11.87, -5.75], [12.19, -5.72], [12.19, -5.41], [4.22, -5.41],
], [[1.13, -0.025, 5.76], [-1.119, -0.024, 23.88]]);
const northArm = roofed([
  [4.63, 4.70], [12.50, 4.72], [12.58, 11.12], [4.59, 11.17],
], [[1.17, 0.004, 5.30], [-1.128, 0.016, 24.33]]);

function buttress([x, y], [nx, ny], width, out, high, shoulder = high - 0.85) {
  const shape = (w, d) => [[-0.31, -w / 2], [d, -w / 2], [d, w / 2], [-0.31, w / 2]]
    .map(([u, v]) => [x + nx * u - ny * v, y + ny * u + nx * v]);
  const foot = shape(width, out);
  const mid = shape(width, out * 0.70);
  return union([
    taper(foot, foot, groundNap, shoulder - 0.50),
    taper(foot, mid, shoulder - 0.50, shoulder),
    taper(mid, shape(width * 0.84, out * 0.13), shoulder, high),
  ]);
}

const choirButtresses = [
  ...[12.32, 16.00, 20.10].map(x => buttress([x, -5.41], [0, -1], 0.91, 1.16, 17.58)),
  ...[12.64, 16.46, 20.47].map(x => buttress([x, 4.13], [0, 1], 0.96, 1.04, 17.98)),
  buttress([23.79, -5.24], [0.48, -0.877], 0.97, 1.14, 17.92),
  buttress([26.64, -2.14], [0.82, -0.572], 0.82, 0.99, 17.87),
  buttress([26.82, 1.43], [0.85, 0.527], 0.91, 1.02, 17.74),
  buttress([23.94, 4.03], [0.45, 0.893], 0.95, 1.17, 18.18),
];
const armButtresses = [
  buttress([4.32, -11.88], [-0.67, -0.742], 0.95, 0.99, 11.50),
  buttress([11.80, -11.94], [0.735, -0.678], 0.90, 0.96, 11.49),
  buttress([4.71, 10.77], [-0.74, 0.673], 0.91, 1.06, 11.20),
  buttress([12.41, 10.67], [0.63, 0.776], 0.92, 0.92, 11.47),
  buttress([4.31, -5.36], [-1, 0], 0.91, 0.57, 17.76),
  buttress([4.52, 4.71], [-1, 0], 0.93, 0.56, 17.45),
];

function niche([x, y], [nx, ny], width, sill, head, depth, crown) {
  const half = width / 2;
  const outline = [[-half, sill], [half, sill], [half, head - crown],
    [0.73 * half, head - 0.24 * crown], [0, head],
    [-0.73 * half, head - 0.24 * crown], [-half, head - crown]];
  const ring = (d, drop) => outline.map(([side, z]) => [
    x + nx * d - ny * side, y + ny * d + nx * side, nap(z === sill ? z : z - drop),
  ]);
  return hull([...ring(0.61, -0.87), ...ring(-depth, 1.54 * depth)]);
}

const vestibule = roofed(rect(3.43, -1.27, 4.42, 0.65), [[0.35, 0, 8.14]]);
const choirWindows = [
  ...[13.9, 18.02, 22.17].map(x => niche([x, -5.40], [0, -1], 1.71, 9.40, 16.26, 0.38, 0.96)),
  ...[14.24, 18.57, 22.39].map(x => niche([x, 4.10], [0, 1], 1.72, 9.61, 16.29, 0.38, 0.91)),
  niche([25.17, -3.90], [0.718, -0.696], 1.66, 9.42, 16.05, 0.42, 1.02),
  niche([26.92, -0.35], [1, 0], 1.75, 9.34, 16.12, 0.38, 0.94),
  niche([25.56, 2.80], [0.678, 0.735], 1.60, 9.38, 16.11, 0.37, 1.01),
  niche([4.35, -0.38], [-1, 0], 1.67, 11.27, 18.07, 0.41, 1.28),
  niche([4.37, -0.38], [-1, 0], 0.70, 20.53, 21.62, 0.30, 0.18),
  niche([3.44, -0.31], [-1, 0], 1.23, 5.84, 8.97, 0.35, 0.18),
];
const armWindows = [
  ...[5.96, 8.05, 10.18].map(x => niche([x, -12.18], [0, -1], 1.15, 6.63, 9.66, 0.34, 0.21)),
  niche([8.08, -12.18], [0, -1], 0.72, 11.24, 12.62, 0.29, 0.17),
  niche([4.24, -8.67], [-1, 0], 1.08, 7.30, 9.46, 0.33, 0.21),
  niche([8.26, 11.14], [0, 1], 1.19, 7.30, 9.45, 0.36, 0.21),
  niche([4.60, 8.04], [-1, 0], 1.04, 7.28, 9.38, 0.30, 0.25),
];
const church = union([choir, northArm, southArm, vestibule, ...choirButtresses, ...armButtresses])
  .subtract(union([...choirWindows, ...armWindows]));

// Vierkante torenschacht met drie geledingen, hoekberen en veelhoekige trapspil.
const towerFoot = rect(-20.78, -5.06, -10.62, 4.57);
const towerMid = rect(-20.65, -4.95, -10.76, 4.49);
const towerWall = rect(-20.53, -4.84, -10.87, 4.38);
const corniceOutline = rect(-20.66, -4.99, -10.74, 4.53);
const shaft = union([
  taper(towerFoot, towerMid, groundNap, 22.01),
  taper(towerMid, towerWall, 22.01, 42.24),
  taper(towerWall, corniceOutline, 42.04, 42.37),
  taper(corniceOutline, corniceOutline, 42.37, 43.03),
]);

const endpoints = [[-20.79, -5.04], [-10.65, -5.05], [-20.79, 4.55], [-10.61, 4.54]];
function towerPier([x, y], sx, sy, towards, reach) {
  function outline(depth) {
    const points = [[-0.60, 0.28], [depth, 0.28], [depth, 1.62], [-0.60, 1.62]];
    return points.map(([d, u]) => towards === 'x'
      ? [x + sx * d, y - sy * u]
      : [x - sx * u, y + sy * d]);
  }
  const foot = outline(reach);
  const plinth = outline(reach * 0.80);
  const middle = outline(reach * 0.61);
  const top = outline(reach * 0.21);
  return union([
    taper(foot, foot, groundNap, 11.04),
    taper(foot, plinth, 11.04, 12.35),
    taper(plinth, middle, 12.35, 22.02),
    taper(middle, top, 22.02, 42.31),
  ]);
}
const towerPiers = endpoints.flatMap((p, i) => {
  const sx = i % 2 ? 1 : -1;
  const sy = i < 2 ? -1 : 1;
  return [towerPier(p, sx, sy, 'x', sx === 1 ? 0.81 : 1.76), towerPier(p, sx, sy, 'y', 1.76)];
});
const stairFoot = [[-19.35, 3.92], [-16.95, 3.92], [-16.96, 5.67], [-18.40, 6.42], [-19.32, 5.76]];
const stairTop = [[-19.19, 3.95], [-17.15, 3.95], [-17.14, 5.39], [-18.34, 5.93], [-19.18, 5.42]];
const stair = union([
  taper(stairFoot, stairTop, groundNap, 42.27),
  taper(stairTop, [[-19.05, 4.29], [-17.21, 4.29], [-18.31, 5.31]], 42.27, 43.38),
]);
// Het lage schilddak valt binnen de stenen kroon. De metalen omloop blijft weg.
const towerRoof = roofed(rect(-20.48, -4.80, -10.91, 4.35), [
  [0.532, 0, 53.216], [-0.543, 0, 36.392],
  [0, 0.631, 44.940], [0, -0.594, 44.840],
], nap(42.15));

const bands = [[13.26, 0.13], [21.71, 0.18], [26.11, 0.12], [31.74, 0.18], [34.63, 0.13]].map(([z, reach]) => {
  const rim = rect(-20.60 - reach, -4.91 - reach, -10.80 + reach, 4.42 + reach);
  return union([
    taper(towerWall, rim, z - 0.47, z),
    taper(rim, towerWall, z, z + 0.37),
  ]);
});

const towerFaces = [
  [[-20.58, -0.24], [-1, 0]], [[-15.72, -4.92], [0, -1]],
  [[-10.81, -0.24], [1, 0]], [[-15.72, 4.43], [0, 1]],
];
function clock([x, y], [nx, ny], z) {
  const ring = (d, drop) => circle([0, z], 0.61, 12)
    .map(([u, h]) => [x + nx * d - ny * u, y + ny * d + nx * u, nap(h - drop)]);
  return hull([...ring(0.58, -0.75), ...ring(-0.31, 0.49)]);
}
const shift = ([x, y], [nx, ny], d) => [x - ny * d, y + nx * d];
const belfry = towerFaces.flatMap(([p, n]) => {
  // Aan de noordkant neemt de trapspil één geveltravee in.
  const bays = n[1] > 0 ? [-2.49, 0] : [-2.49, 0, 2.49];
  return [
    clock(p, n, 40.12),
    ...bays.map(v => niche(shift(p, n, v), n, 1.80, 31.32, 39.26, 0.45, 1.04)),
    ...bays.map(v => niche(shift(p, n, v), n, 1.55, 33.26, 35.77, 0.57, 0.37)),
    ...bays.map(v => niche(shift(p, n, v), n, 1.48, 23.21, 28.83, 0.40, 0.95)),
  ];
});
const towerDoorways = [
  niche([-20.75, -0.25], [-1, 0], 1.72, 5.70, 9.62, 0.45, 0.50),
  niche([-20.68, -0.25], [-1, 0], 1.78, 10.40, 17.45, 0.43, 1.05),
  niche([-10.65, -0.25], [1, 0], 5.96, 5.65, 17.62, 0.35, 2.22),
  niche([-10.73, -0.24], [1, 0], 0.96, 19.63, 22.12, 0.35, 0.48),
  niche([-18.38, 6.03], [0, 1], 0.46, 14.47, 16.78, 0.31, 0.26),
  niche([-18.38, 5.86], [0, 1], 0.48, 22.21, 24.71, 0.31, 0.25),
];
const tower = union([shaft, stair, towerRoof, ...towerPiers, ...bands])
  .subtract(union([...belfry, ...towerDoorways]));

const nodes = [['building:kerk', church], ['building:toren', tower]];
for (const [name, solid] of nodes) {
  if (solid.status() !== 'NoError' || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(name + ' moet één gesloten volume zijn');
  }
  const overhangs = downFaces(solid, base);
  if (overhangs.length) throw new Error(name + ' heeft neerwaartse vlakken: ' + JSON.stringify(overhangs));
}

await writeLandmark({
  slug, base, nodes,
  catalog: {
    name: 'Sint-Lambertuskerk (Vught)',
    origin, xAxis, groundOffsetMetres: -0.43,
    groundSamplePoints: [[-24, 0], [-23, -8], [-14, -9], [-7, -6], [-7, 1], [-9, 8], [0, 0],
      [1, -12], [6, -14], [13, -14], [22, -8], [29, -4], [30, 1], [24, 8], [14, 13], [6, 13], [1, 9]],
    replacesBuildings: ['NL.IMBAG.Pand.0865100000004147', 'NL.IMBAG.Pand.0865100000016732'],
    description: 'Laatgotisch koor met verlaagde dwarsarmen aan Helvoirtseweg 5 en de in de negentiende eeuw vrijgekomen Lambertustoren aan Helvoirtseweg 7. De lokale +X-as volgt de kerknok naar het koor.',
    realWorld: {
      choirRidgeMetresAboveNap: 25.49, towerRoofMetresAboveNap: 44.89, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0865100000004147',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0865100000016732',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38158',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38159',
      'https://lambertuskerkvught.nl/monumentaal-gebouw/bouw',
      'https://www.visitvught.nl/locaties/505056507/sint-lambertustoren-vughtse-toren',
      'https://commons.wikimedia.org/wiki/Category:Sint_Lambertuskerk,_Vught',
    ],
  },
});
