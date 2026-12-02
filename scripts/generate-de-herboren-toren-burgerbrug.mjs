// De Herboren Toren in Burgerbrug, met de houten dakruiter boven de voorgevel.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-herboren-toren-burgerbrug';
const origin = [108791, 529093];
const angle = Math.atan2(1.9841, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.57;
const base = 0;
const nap = z => z - groundNap;

const rear = -9.685;
const front = 9.815;
const south = -5.482;
const north = 5.646;
const nave = prism(rect(rear, south, front, north), base, 16);
const roofPlanes = [[-0.0012, 1.235, 11.990], [0.0012, -1.213, 11.705]];
let hall = nave;
for (const [a, b, c] of roofPlanes) {
  const length = Math.hypot(a, b, 1);
  hall = hall.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const ornaments = [];
for (const [x0, x1] of [[rear - 0.06, rear + 0.60], [front - 0.64, front + 0.08]]) {
  for (const [y0, y1] of [[south - 0.06, south + 0.69], [north - 0.65, north + 0.06]]) {
    ornaments.push(prism(rect(x0, y0, x1, y1), base, nap(5.46)));
  }
}
ornaments.push(prism(rect(rear - 0.16, -0.39, rear + 0.43, 0.33), base, nap(5.60)));
for (const y of [south, north]) {
  const outer = y + Math.sign(y) * 0.14;
  const inner = y - Math.sign(y) * 0.22;
  for (const x of [-5.91, -2.02, 1.92, 5.83]) {
    ornaments.push(prism(rect(x - 0.18, Math.min(outer, inner), x + 0.18, Math.max(outer, inner)),
      base, nap(y > 0 ? 4.82 : 5.08)));
  }
}
ornaments.push(prism(rect(rear + 0.02, -0.51, rear + 0.84, 0.36), nap(11.02), nap(12.58)));

// De houten dakruiter heeft twee vierkante geledingen met afzonderlijke kroonlijsten.
const towerX = 8.29;
const towerY = -0.09;
const square = ([x, y], r) => rect(x - r, y - r, x + r, y + r);
const tower = [towerX, towerY];
const towerFoot = rect(6.78, -1.45, 9.80, 1.27);
const belfry = rect(6.89, -1.37, 9.72, 1.19);
const spireRing = r => circle(tower, r, 8, Math.PI / 8);
ornaments.push(
  prism(towerFoot, nap(8.45), nap(14.86)),
  taper(towerFoot, rect(6.59, -1.66, 9.99, 1.48), 14.67, 14.96),
  prism(belfry, nap(14.82), nap(17.65)),
  taper(belfry, rect(6.64, -1.63, 9.94, 1.45), 17.49, 17.82),
  prism(rect(6.69, -1.56, 9.89, 1.38), nap(17.79), nap(17.94)),
  taper(spireRing(1.08), spireRing(0.82), 17.75, 18.53),
  taper(spireRing(0.82), spireRing(0.34), 18.50, 20.60),
  taper(spireRing(0.34), spireRing(0.28), 20.58, 21.53),
);

// De balustrade is als massief reliëf met vier hoekstijlen uitgevoerd.
const railOuter = square(tower, 1.47);
ornaments.push(prism(railOuter, nap(17.76), nap(18.46))
  .subtract(prism(square(tower, 1.05), nap(17.87), nap(18.50))));
for (const dx of [-1.22, 1.22]) {
  for (const dy of [-1.22, 1.22]) {
    ornaments.push(prism(square([towerX + dx, towerY + dy], 0.24), nap(17.72), nap(18.59)));
  }
}

function niche([x, y], [nx, ny], width, foot, head, depth, crown) {
  const r = width / 2;
  const outline = [[-r, foot], [r, foot]];
  for (let i = 0; i <= 8; i++) {
    const a = i * Math.PI / 8;
    outline.push([r * Math.cos(a), head - crown + crown * Math.sin(a)]);
  }
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x - ny * side + nx * distance, y + nx * side + ny * distance,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.52, -0.65), ...rim(-depth, 1.20 * depth)]);
}

const windows = [];
for (const [y, side] of [[south, -1], [north, 1]]) {
  for (const x of [-7.61, -3.86, -0.05, 3.89, 7.69]) {
    windows.push(niche([x, y], [0, side], 1.61, 0.98, 4.42, 0.32, 0.82));
  }
}
for (const y of [-3.12, 3.04]) {
  windows.push(niche([front, y], [1, 0], 1.66, 1.11, 4.48, 0.37, 0.83));
}
for (const y of [-2.84, 2.92]) {
  windows.push(niche([rear, y], [-1, 0], 1.62, 0.97, 4.20, 0.32, 0.81));
}
windows.push(niche([front, -0.09], [1, 0], 1.71, 5.78, 8.93, 0.37, 0.86),
  niche([rear, -0.06], [-1, 0], 1.04, 9.48, 10.61, 0.28, 0.50),
  niche([front, -0.09], [1, 0], 1.80, 0.07, 3.37, 0.45, 0.88));

// Portaal aan de Burgerweg met pilasters en een ondersteunde kroonlijst.
for (const y of [-1.28, 1.10]) {
  ornaments.push(prism(rect(9.67, y - 0.24, 10.18, y + 0.24), base, nap(4.41)));
}
ornaments.push(taper(rect(9.35, -1.50, 9.70, 1.32), rect(9.35, -1.69, 10.25, 1.51), 3.69, 4.49),
  prism(rect(9.69, -1.66, 10.22, 1.48), nap(4.46), nap(4.56)),
  taper(rect(9.63, -1.54, 10.48, 1.36), rect(9.63, -1.41, 10.16, 1.23), groundNap, 0.01));

for (const [centre, normal, clock] of [
  [[9.72, towerY], [1, 0], [9.80, towerY]],
  [[6.89, towerY], [-1, 0], [6.78, towerY]],
  [[towerX, 1.19], [0, 1], [towerX, 1.27]],
  [[towerX, -1.37], [0, -1], [towerX, -1.45]],
]) {
  windows.push(niche(centre, normal, 1.08, 15.53, 17.11, 0.29, 0.50));
  windows.push(niche(clock, normal, 1.42, 12.86, 14.27, 0.26, 0.25));
}

const church = union([hall, ...ornaments]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'De Herboren Toren (Burgerbrug)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[11, 0], [11, 4], [10, -7], [5, -7], [1, -7], [-5, -7], [-9, -7],
      [-11, -4], [-11, 0], [-11, 4], [-9, 7], [-5, 7], [0, 7], [5, 7], [10, 7]],
    replacesBuildings: ['NL.IMBAG.Pand.0476100000008742'],
    description: 'Voormalige hervormde zaalkerk in Burgerbrug met houten dakruiter, rondboogvensters en neoclassicistisch portaal.',
    realWorld: {
      naveRidgeMetresAboveNap: 11.85, spireMetresAboveNap: 21.53, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0476100000008742',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.herborentoren.nl/over/',
      'https://www.monumenten.nl/monument/41934',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0043.php',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Burgerbrug)',
    ],
  },
});
