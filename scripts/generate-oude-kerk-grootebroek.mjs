// Oude Kerk in Grootebroek, met de scheefstaande middeleeuwse westtoren.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oude-kerk-grootebroek';
const origin = [143633, 523363];
const angle = Math.atan2(-0.156, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.24;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 54);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const hall = roofed([[-9.87, -5.344], [-3.952, -5.373], [16.882, -5.412],
  [16.847, 6.302], [-9.866, 6.265]], [[-0.012, 1.223, 14.893], [-0.008, -1.085, 15.137]]);

const details = [];
// Het onderliggende metselwerk helt naar de zuidkant. De klokkengeleding
// staat grotendeels in het lood en heeft een eigen kroon en borstwering.
const foot = [[-17.634, -4.016], [-9.842, -4.206], [-9.90, 3.821], [-17.548, 4.054]];
const footCentre = [-13.731, -0.087];
const lowerLean = [0.53, -1.47];
const belfryCentre = [-13.20, -1.56];
const spireCentre = [-13.02, -2.66];
const spireTopNap = 51.45;
function shiftedFoot(z, margin = 0) {
  const part = (z - groundNap) / (21.9 - groundNap);
  const factor = 1 - 0.039 * part + margin / 4;
  return foot.map(p => p.map((c, i) => footCentre[i] + (c - footCentre[i]) * factor + lowerLean[i] * part));
}
details.push(taper(shiftedFoot(groundNap), shiftedFoot(22.21), groundNap, 22.21));
for (const z of [8.14, 14.44, 21.99]) {
  const low = z - 0.30;
  details.push(hull([...ring3(shiftedFoot(low), nap(low)), ...ring3(shiftedFoot(z, 0.16), nap(z)),
    ...ring3(shiftedFoot(z + 0.10, 0.16), nap(z + 0.10))]));
}
const square = ([x, y], half) => rect(x - half, y - half, x + half, y + half);
const upper = square(belfryCentre, 3.63);
const edge = square(belfryCentre, 3.80);
details.push(taper(shiftedFoot(21.86), upper, 21.86, 22.35),
  prism(upper, nap(22.18), nap(29.72)),
  hull([...ring3(upper, nap(29.39)), ...ring3(edge, nap(29.69)), ...ring3(edge, nap(29.98))]));
const rail = prism(square(belfryCentre, 3.72), nap(29.82), nap(30.85))
  .subtract(prism(square(belfryCentre, 3.22), nap(29.96), nap(30.94)));
details.push(rail);

for (const dx of [-3.49, 3.49]) {
  for (const dy of [-3.49, 3.49]) {
    const centre = [belfryCentre[0] + dx, belfryCentre[1] + dy];
    const octagon = r => circle(centre, r, 8, Math.PI / 8);
    details.push(taper(octagon(0.325), octagon(0.31), 29.78, 31.32),
      taper(octagon(0.305), octagon(0.14), 31.30, 32.12));
  }
}
const spire = (centre, radius) => circle(centre, radius, 8, Math.PI / 8);
details.push(taper(spire([-13.15, -1.88], 3.36), spire([-13.12, -2.09], 2.91), 29.83, 31.24),
  taper(spire([-13.12, -2.09], 2.89), spire([-13.02, -2.63], 0.51), 31.21, 48.88),
  taper(spire([-13.02, -2.63], 0.50), spire(spireCentre, 0.19), 48.85, spireTopNap));

// Lisenen en de neoclassicistische kroonlijst blijven oppervlaktereliëf.
for (const [wall, side] of [[6.276, 1], [-5.378, -1]]) {
  for (const x of [-9.41, -4.81, -0.16, 4.49, 9.18, 13.85, 16.61]) {
    const [y0, y1] = [wall - 0.24 * side, wall + 0.20 * side].sort((a, b) => a - b);
    details.push(prism(rect(x - 0.16, y0, x + 0.16, y1), base, nap(8.02)));
  }
  const [ys0, ys1] = [wall - 0.15 * side, wall + 0.23 * side].sort((a, b) => a - b);
  const [yt0, yt1] = [wall - 0.19 * side, wall - 0.085 * side].sort((a, b) => a - b);
  details.push(hull([...ring3(rect(-9.61, yt0, 16.70, yt1), nap(7.39)),
    ...ring3(rect(-9.61, ys0, 16.70, ys1), nap(7.85)),
    ...ring3(rect(-9.61, ys0, 16.70, ys1), nap(8.00))]));
}
for (const y of [-1.52, 2.26]) {
  details.push(prism(rect(16.70, y - 0.14, 17.005, y + 0.14), base, nap(10.24)));
}
details.push(prism(rect(16.23, -0.17, 16.82, 0.42), nap(14.03), nap(15.73)),
  taper(rect(-17.88, -1.40, -17.32, 0.91), rect(-17.67, -1.34, -17.34, 0.85), groundNap, 0.55));

function archOutline(width, foot, head, rise, pointed) {
  const r = width / 2;
  const outline = [[-r, foot], [r, foot]];
  if (pointed) {
    const h = head - rise;
    return [...outline, [r, h], [r * 0.72, h + 0.49 * rise], [0, head],
      [-r * 0.72, h + 0.49 * rise], [-r, h]];
  }
  for (let i = 0; i <= 8; i++) {
    const t = Math.PI * i / 8;
    outline.push([r * Math.cos(t), head - rise + rise * Math.sin(t)]);
  }
  return outline;
}

function opening(point, normal, width, foot, head, depth, rise, pointed = false, slope = [0, 0]) {
  const outline = archOutline(width, foot, head, rise, pointed);
  const [x, y] = point;
  const [nx, ny] = normal;
  const rim = (d, shift) => outline.map(([v, h]) => {
    const z = h + (h > foot ? shift : 0);
    return [x + nx * d - ny * v + slope[0] * z, y + ny * d + nx * v + slope[1] * z, nap(z)];
  });
  return hull([...rim(0.62, 0.80), ...rim(-depth, -1.38 * depth)]);
}

function clock([x, y], [nx, ny], z, radius) {
  const ring = (d, lift) => circle([0, z], radius, 20).map(([v, h]) => [
    x + nx * d - ny * v, y + ny * d + nx * v, nap(h + lift),
  ]);
  return hull([...ring(0.49, 0.67), ...ring(-0.29, -0.42)]);
}

const windows = [];
for (const [wall, side] of [[6.28, 1], [-5.38, -1]]) {
  for (const x of [-7.17, -2.46, 2.19, 6.84, 11.50, 15.23]) {
    windows.push(opening([x, wall], [0, side], 1.58, 2.38, 6.66, 0.38, 0.74));
  }
}
windows.push(opening([16.866, -3.27], [1, 0], 1.75, 2.22, 6.78, 0.42, 0.86),
  opening([16.866, 3.94], [1, 0], 1.74, 2.22, 6.78, 0.42, 0.85),
  opening([16.866, 0.29], [1, 0], 1.89, 6.01, 10.36, 0.52, 0.93),
  clock([16.866, 0.13], [1, 0], 12.36, 0.52),
  opening([-17.60, -0.11], [-1, 0], 1.56, 0.55, 3.54, 0.53, 0.74));

const shaftSlope = lowerLean.map(v => v / (21.9 - groundNap));
for (const [centre, normal, upperFace] of [
  [[-17.57, -0.082], [-1, 0], [-16.83, -1.56]], [[-9.87, -0.08], [1, 0], [-9.57, -1.56]],
  [[-13.731, 3.95], [0, 1], [-13.20, 2.07]], [[-13.731, -4.11], [0, -1], [-13.20, -5.19]],
]) {
  const [nx, ny] = normal;
  const [ux, uy] = upperFace;
  for (const d of [-2.64, -1.68, -0.72, 0.72, 1.68, 2.64]) {
    windows.push(opening([centre[0] - ny * d, centre[1] + nx * d], normal,
      0.80, 14.61, 21.24, 0.48, 1.02, true, shaftSlope));
  }
  for (const d of (nx === 1 ? [] : [-2.13, -0.71, 0.71, 2.13])) {
    windows.push(opening([centre[0] - ny * d, centre[1] + nx * d], normal,
      0.81, 8.53, 13.62, 0.31, 0.84, true, shaftSlope));
  }
  for (const d of [-1.46, 1.46]) {
    windows.push(opening([ux - ny * d, uy + nx * d], normal, 1.78, 22.78, 26.38, 0.56, 0.90));
  }
  for (const d of [-2.83, -1.88, -0.94, 0, 0.94, 1.88, 2.83]) {
    windows.push(opening([ux - ny * d, uy + nx * d], normal, 0.55, 28.27, 29.13, 0.25, 0.28));
  }
  windows.push(clock(upperFace, normal, 27.64, 0.68));
}

const church = union([hall, ...details]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-westtoren', church]],
  catalog: {
    name: 'Oude Kerk (Grootebroek)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,-2],[-20,2],[-20,6],[-16,7],[-10,7],[-4,7],[2,7],
      [8,7],[14,7],[20,5],[20,0],[19,-5]],
    replacesBuildings: ['NL.IMBAG.Pand.0532100000000315'],
    description: 'Neoclassicistische zaalkerk uit 1848 met hellende laatmiddeleeuwse westtoren en spits uit 1884.',
    realWorld: {
      naveRidgeMetresAboveNap: 15.1, towerCorniceMetresAboveNap: 29.98,
      estimatedSpireMetresAboveNap: spireTopNap, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0532100000000315',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18783',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18784',
      'https://deoudekerk8.weebly.com/geschiedenis.html',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Grootebroek)',
    ],
  },
});
