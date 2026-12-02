// De Samenvaart, Molenvaart 21 in Anna Paulowna. BAG, AHN6 en de provinciale opnamen.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-samenvaart-anna-paulowna';
const origin = [117707, 541736];
const angle = Math.atan2(-0.864, -0.502);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.59;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 25);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

const axisY = 0.06;
const roofPlanes = [[-0.0024, 0.626, 13.197], [-0.0024, -0.618, 13.273]];
const nave = roofed([
  [-9.71, -6.36], [-9.56, -6.36], [-9.56, -6.50], [9.95, -6.50],
  [9.95, 6.58], [-9.49, 6.58], [-9.49, 6.45], [-9.64, 6.45],
], roofPlanes);
const gableShoulders = roofed(rect(-9.72, -6.41, -9.14, 6.52),
  [[-0.0024, 0.626, 13.34], [-0.0024, -0.618, 13.41]]);
const front = -10.70;
const back = -5.15;
const sideL = -2.37;
const sideR = 2.61;
const towerFoot = rect(front, sideL, back, sideR);
const tower = prism(towerFoot, base, nap(15.62));
const coping = rect(-10.92, -2.58, -4.92, 2.82);
const cornice = union([
  taper(towerFoot, coping, 15.26, 15.63),
  taper(coping, coping, 15.63, 16.02),
]);

const shaftCorners = [[-10.54, -2.21], [-10.54, 2.45], [-5.31, -2.21], [-5.31, 2.45]];
const cornerPiers = shaftCorners.map(([x, y]) => taper(
  rect(x - 0.35, y - 0.35, x + 0.35, y + 0.35),
  rect(x - 0.35, y - 0.35, x + 0.35, y + 0.35), 15.75, 16.65,
));

const towerX = -7.89;
const towerY = 0.22;
const octagon = radius => circle([towerX, towerY], radius, 8, Math.PI / 8);
const spire = union([
  taper(octagon(1.76), octagon(1.63), 15.88, 16.44),
  taper(octagon(1.63), octagon(0.41), 16.44, 21.63),
  taper(octagon(0.41), octagon(0.20), 21.63, 23.26),
]);

const northButtresses = [[-9.05, 0.76], [-4.29, 0.91], [-0.09, 0.66], [4.23, 0.90], [8.58, 0.73]];
const southButtresses = [[-8.95, 0.62], [-4.29, 0.86], [0.03, 0.73], [4.38, 0.76], [8.60, 0.82]];
const buttresses = [];
for (const [side, bays] of [[-1, northButtresses], [1, southButtresses]]) {
  const edge = side === 1 ? 6.58 : 6.50;
  for (const [x, width] of bays) {
    const footprint = (halfWidth, reach) => {
      const [y0, y1] = [side * (edge - 0.22), side * (edge + reach)].sort((a, b) => a - b);
      return rect(x - halfWidth, y0, x + halfWidth, y1);
    };
    const lower = footprint(width / 2, 0.87);
    const mid = footprint(width / 2, 0.74);
    const upper = footprint(width * 0.40, 0.33);
    buttresses.push(union([
      taper(lower, lower, groundNap, 3.46),
      taper(lower, mid, 3.46, 3.89),
      taper(mid, mid, 3.89, 6.76),
      taper(mid, upper, 6.76, 8.86),
      taper(upper, upper, 8.86, 9.18),
    ]));
  }
}
for (const [y, width] of [[-2.36, 0.84], [2.43, 0.68]]) {
  const lower = rect(9.80, y - width / 2, 10.91, y + width / 2);
  const mid = rect(9.80, y - width / 2, 10.79, y + width / 2);
  const upper = rect(9.80, y - width * 0.42, 10.32, y + width * 0.42);
  buttresses.push(union([
    taper(lower, lower, groundNap, 3.12),
    taper(lower, mid, 3.12, 3.53),
    taper(mid, mid, 3.53, 6.45),
    taper(mid, upper, 6.45, 9.46),
  ]));
}

// Portiek en trappen tegen het noordelijke torenfront.
const portico = roofed(rect(-11.14, -1.50, -10.44, 1.77),
  [[0, 0.56, 4.52], [0, -0.56, 4.67]]);
const portalBase = prism(rect(-11.48, -1.30, -10.45, 1.55), base, nap(1.29));
const steps = taper(rect(-12.72, -1.43, -10.51, 1.68), rect(-11.37, -1.35, -10.51, 1.60), groundNap, 1.30);

function roundedArch(width, foot, head) {
  const half = width / 2;
  const onset = head - half;
  return [
    [-half, foot], [half, foot], [half, onset],
    [0.866 * half, onset + 0.5 * half], [0.5 * half, onset + 0.866 * half], [0, head],
    [-0.5 * half, onset + 0.866 * half], [-0.866 * half, onset + 0.5 * half], [-half, onset],
  ];
}

function recess([x, y], [nx, ny], profile, depth) {
  const rim = (d, inset) => profile.map(([s, h], i) => [
    x - ny * s + nx * d,
    y + nx * s + ny * d,
    nap(h - (i < 2 ? 0 : inset)),
  ]);
  return hull([...rim(0.26, -0.34), ...rim(-depth, 1.16 * depth)]);
}

const windows = [];
const archNiche = (p, n, w, low, high, depth = 0.35) =>
  recess(p, n, roundedArch(w, low, high), depth);
for (const [side, wing] of [[-1, -6.50], [1, 6.58]]) {
  for (const [x, shallow] of [[-6.46, true], [-2.18, false], [2.12, false], [6.45, false]]) {
    windows.push(archNiche([x, wing], [0, side], 1.66, 4.35, 8.38, shallow ? 0.22 : 0.38));
  }
  const face = side === -1 ? sideL : sideR;
  for (const x of [-9.38, -6.47]) {
    windows.push(archNiche([x, face], [0, side], 1.36, 12.74, 15.10, 0.44));
  }
  windows.push(archNiche([-9.72, axisY + side * 4.45], [-1, 0], 1.33, 2.94, 8.18, 0.34));
}
for (const y of [-0.98, 1.16]) {
  windows.push(archNiche([back, y], [1, 0], 1.19, 13.12, 15.09, 0.36));
}
for (const y of [-0.63, 0.87]) {
  windows.push(archNiche([front, y], [-1, 0], 1.28, 5.47, 11.31, 0.43));
}
for (const y of [-1.23, -0.33, 0.57, 1.47]) {
  windows.push(archNiche([front, y], [-1, 0], 0.47, 4.50, 5.18, 0.22));
}
windows.push(archNiche([-6.46, 6.58], [0, 1], 1.28, 2.45, 3.19, 0.26));
const clockProfile = circle([0, 13.75], 0.76, 12, Math.PI / 12).map(([s, h]) => [s * 1.18, h]);
const clock = recess([front, 0.14], [-1, 0], clockProfile, 0.22);
const entry = archNiche([-11.14, 0.14], [-1, 0], 1.69, 1.31, 4.14, 0.51);

const church = union([nave, gableShoulders, tower, ...buttresses, cornice, ...cornerPiers,
  spire, portico, portalBase, steps]).subtract(union([...windows, clock, entry]));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'De SamenVaart (Anna Paulowna)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-12, 2], [-9, -7.7], [-8, 8], [-4, -8], [-4, 8],
      [0, -8], [0, 8], [4, -8], [4, 8], [8, -8], [11, -6], [11, 6], [11, 0], [-16, 0]],
    replacesBuildings: ['NL.IMBAG.Pand.0366100000004372'],
    description: 'Voormalige hervormde kerk uit 1856 aan de Molenvaart in Anna Paulowna, met achtzijdige spits, hoog rechthoekig schip, steunberen en neogotisch portiek.',
    realWorld: {
      naveRidgeMetresAboveNap: 13.25, towerParapetMetresAboveNap: 16.02,
      estimatedSpireMetresAboveNap: 23.26, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0366100000004372',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.hollandskroon.nl/wp-content/uploads/2023/07/2019-06-14-Redengevende-omschrijving-Anna-Paulowna-Molenvaart-21.pdf',
      'https://www.hollandskroon.nl/erfgoed/monumenten/monumentenregister/',
      'https://samenvaart.nl/geschiedenis-samengaan/',
      'https://www.kerkjeannapaulowna.nl/geschiedenis-hervormde-kerk-anna-paulowna/',
    ],
  },
});
