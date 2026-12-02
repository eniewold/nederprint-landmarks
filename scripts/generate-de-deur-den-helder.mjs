// Voormalige Evangelisch-Lutherse Kerk in de Wezenstraat, Den Helder.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-deur-den-helder';
const origin = [113138, 552514];
const angle = Math.atan2(0.82, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.36;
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

// De rechthoekige zaal, de plat afgedekte achterbouw en het lagere tussenstuk.
const hallOutline = [[-12.61, -9.086], [-9.55, -9.096], [-9.67, -10.776], [-9.02, -10.737],
  [-9.045, -10.055], [-1.579, -10.055], [-1.563, -9.729], [8.888, -9.658],
  [8.79, 0.49], [6.60, 2.651], [4.34, 1.605], [-9.65, 1.553], [-12.63, -0.164]];
const hall = roofed(hallOutline, [[0.003, 1.103, 19.805], [-0.001, -1.093, 10.448]]);
const rear = roofed([[-13.934, -9.086], [-12.473, -9.089], [-12.49, -0.20], [-13.916, 0.243]],
  [[0.093, -0.001, 8.50]]);
const vestry = roofed([[-13.917, 0.194], [-12.49, -0.262], [-9.65, 1.553],
  [-5.45, 4.151], [-5.498, 8.461], [-13.9, 8.46]], [[-0.005, 0.004, 8.703]]);
const passage = roofed([[-9.83, 1.27], [4.67, 1.32], [4.803, 3.045], [-4.568, 2.958],
  [-5.451, 3.842], [-5.543, 4.24]], [[0.002, -0.023, 3.419]]);

// De aangebouwde kosterswoning met dwarskap en de lagere ruimten erachter.
const house = roofed([[8.08, 1.363], [11.638, 1.36], [11.70, 8.294], [11.81, 8.408],
  [7.71, 8.424], [7.82, 5.94], [8.16, 5.88]],
  [[0.012, 0.738, 1.734], [0.029, -0.738, 10.393]]);
const sideRoof = roofed([[4.14, 3.027], [5.06, 1.59], [8.22, 1.60], [8.22, 8.407],
  [3.742, 8.42], [0.542, 8.498], [0.446, 7.397], [1.575, 7.433], [1.630, 6.134],
  [4.64, 6.10], [4.81, 3.015]], [[0.820, -0.006, -0.158], [-0.700, 0.086, 11.452]]);
const sideBay = roofed([[4.90, -0.26], [8.155, -0.28], [8.157, 2.634], [4.92, 2.608]],
  [[1.628, 0.009, 1.006], [-1.423, 0.008, 21.17]]);
const porch = roofed(rect(7.85, -0.28, 8.817, 1.43), [[0.012, 0.738, 1.76], [-1.00, 0, 10.70]]);

const details = [];
// Aan weerszijden van het roosvenster staan gevelpijlers met stenen bekroningen.
for (const [y, high] of [[-7.45, 12.22], [-1.00, 11.91]]) {
  const foot = rect(8.43, y - 0.38, 9.40, y + 0.38);
  const pier = rect(8.46, y - 0.33, 9.17, y + 0.33);
  details.push(prism(foot, base, nap(5.96)),
    taper(foot, pier, 5.74, 6.35),
    prism(pier, nap(6.21), nap(high)),
    taper(pier, rect(8.68, y - 0.26, 9.07, y + 0.27), high - 0.13, high + 0.51),
    taper(rect(8.77, y - 0.22, 9.02, y + 0.21), rect(8.81, y - 0.17, 8.99, y + 0.15),
      high + 0.38, high + 0.91));
}
const front = 8.894;
const steppedProfile = [
  [-7.64, groundNap], [-0.78, groundNap], [-0.78, 11.84], [-1.34, 11.84], [-1.34, 12.43],
  [-1.86, 12.43], [-1.86, 12.98], [-2.40, 12.98], [-2.40, 13.52], [-2.95, 13.52],
  [-2.95, 14.13], [-3.47, 14.13], [-3.47, 14.66], [-3.88, 14.66], [-3.88, 15.58],
  [-4.62, 15.58], [-4.62, 14.68], [-5.07, 14.68], [-5.07, 14.12], [-5.58, 14.12],
  [-5.58, 13.56], [-6.10, 13.56], [-6.10, 13.02], [-6.66, 13.02], [-6.66, 12.46],
  [-7.17, 12.46], [-7.17, 11.88], [-7.64, 11.88],
];
details.push(prism(steppedProfile.map(([y, z]) => [y, nap(z)]), 0, 0.78)
  .transform([0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, front - 0.78, 0, 0, 1]));

// De zuidtoren staat links van de voorgevel, met vier galmgaten per zijde.
const towerFoot = rect(4.79, -9.666, 7.87, -6.614);
const towerTop = rect(4.68, -9.78, 7.98, -6.50);
const towerMaxNap = 21.02;
const peak = [6.51, -8.47];
const crown = r => circle(peak, r, 8, Math.PI / 8);
details.push(prism(towerFoot, base, nap(17.39)),
  hull([...ring3(towerFoot, nap(17.01)), ...ring3(towerTop, nap(17.38)),
    ...ring3(towerTop, nap(17.53))]),
  taper(towerTop, crown(0.74), 17.50, 19.99),
  taper(crown(0.72), crown(0.17), 19.96, towerMaxNap),
  roofed(rect(7.57, -9.666, 8.901, -7.71), [[-0.810, 0, 11.30]]),
  roofed(rect(7.39, -9.661, 8.888, -7.11), [[-1.42, 0, 25.07]]),
  taper(rect(8.42, -7.24, 9.27, -1.06), rect(8.44, -7.21, 9.03, -1.07),
    groundNap, 0.76));
details.push(prism(rect(10.27, 4.38, 11.06, 5.21), nap(5.02), nap(7.39)));

function cutter([x, y], [nx, ny], width, foot, head, depth, crownHeight) {
  const r = width / 2;
  const outline = [[-r, foot], [r, foot]];
  if (crownHeight === 0) {
    outline.push([r, head], [-r, head]);
  } else {
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * i / 8;
      outline.push([r * Math.cos(t), head - crownHeight + crownHeight * Math.sin(t)]);
    }
  }
  const rim = (distance, drop) => outline.map(([side, z]) => [
    x + nx * distance - ny * side, y + ny * distance + nx * side,
    nap(z - (z > foot ? drop : 0)),
  ]);
  return hull([...rim(0.58, -0.75), ...rim(-depth, 1.31 * depth)]);
}

function disc([x, y], [nx, ny], radius, z, depth, start = 0.58) {
  const rim = (d, shift) => circle([0, z], radius, 24, Math.PI / 24).map(([v, h]) => [
    x + nx * d - ny * v, y + ny * d + nx * v, nap(h + shift),
  ]);
  return hull([...rim(start, 1.36 * start), ...rim(-depth, -1.36 * depth)]);
}

const windows = [
  disc([front, -4.255], [1, 0], 2.20, 9.74, 0.20),
  disc([front, -4.255], [1, 0], 0.97, 9.74, 0.44),
  disc([front, -4.255], [1, 0], 0.46, 5.49, 0.19),
  cutter([8.89, -8.19], [1, 0], 0.93, 8.62, 12.16, 0.46, 0.56),
  cutter([8.899, -8.73], [1, 0], 1.31, 0.60, 3.51, 0.42, 0.62),
  cutter([8.794, 0.17], [1, 0], 1.11, 0.53, 3.17, 0.42, 0.61),
  cutter([11.653, 2.31], [1, 0], 1.27, 0.63, 2.74, 0.33, 0.50),
  disc([8.155, 1.57], [1, 0], 0.47, 7.18, 0.31),
];
for (let i = 0; i < 8; i++) {
  const t = Math.PI * i / 4;
  windows.push(disc([front, -4.255 + 1.47 * Math.cos(t)], [1, 0], 0.48,
    9.74 + 1.47 * Math.sin(t), 0.42));
}
for (const y of [-5.88, -2.63]) {
  windows.push(cutter([front, y], [1, 0], 2.48, 0.69, 4.93, 0.48, 1.21));
}
for (const y of [-4.57, -3.98]) {
  windows.push(cutter([front, y], [1, 0], 0.27, 13.10, 14.35, 0.30, 0));
}
for (const y of [-6.77, -6.20, -5.63, -5.06, -4.49, -3.92, -3.35, -2.78, -2.21, -1.64]) {
  windows.push(cutter([front, y], [1, 0], 0.42, 6.22, 7.30, 0.23, 0.21));
}
for (const y of [-8.65, -7.98]) {
  windows.push(cutter([8.89, y], [1, 0], 0.39, 5.06, 7.14, 0.29, 0.21));
}
for (const [p, normal] of [[[7.87, -8.14], [1, 0]], [[4.79, -8.14], [-1, 0]],
  [[6.33, -9.666], [0, -1]], [[6.33, -6.614], [0, 1]]]) {
  for (const v of [-1.02, -0.34, 0.34, 1.02]) {
    windows.push(cutter([p[0] - normal[1] * v, p[1] + normal[0] * v],
      normal, 0.49, 14.18, 16.68, 0.22, 0.29));
  }
}
for (const y of [5.14, 5.99, 6.84]) {
  windows.push(cutter([11.691, y], [1, 0], 0.63, 4.08, 5.51, 0.30, 0),
    cutter([11.691, y], [1, 0], 0.63, 1.20, 2.98, 0.31, 0));
}
for (const x of [-10.54, -7.64, -4.74, -1.85, 1.03, 3.96]) {
  const wallY = x < -9.06 ? -9.08 : x < -1.57 ? -10.05 : -9.70;
  windows.push(cutter([x, wallY], [0, -1], 1.37, 3.90, 8.18, 0.34, 0.65));
}
for (const x of [-2.87, 0.22, 3.32]) {
  windows.push(cutter([x, 1.56], [0, 1], 1.34, 3.66, 7.82, 0.35, 0.64));
}
for (const x of [-12.0, -9.56, -7.18]) {
  windows.push(cutter([x, 8.46], [0, 1], 0.98, 4.95, 7.27, 0.29, 0));
}

const westPassageJoint = roofed([[-10.03, 1.28], [-7.21, 1.38], [-7.23, 3.11], [-10.03, 1.83]],
  [[0.002, -0.023, 3.419]]);
const eastPassageJoint = roofed(rect(4.59, 1.45, 5.18, 3.059), [[0.002, -0.023, 3.419]]);
const church = union([westPassageJoint, eastPassageJoint, hall, rear, vestry, passage, house, sideRoof, sideBay, porch, ...details])
  .subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume, gevonden ' + church.decompose().length +
    ' delen en genus ' + church.genus());
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-kosterswoning', church]],
  catalog: {
    name: 'Voormalige Evangelisch-Lutherse Kerk (Den Helder)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[13,-9],[13,-7],[12,-4],[12,0],[13,2],[13,5],[13,8],
      [-4,-10.8],[-8,-11.2],[-8,9]],
    replacesBuildings: ['NL.IMBAG.Pand.0400100000028524'],
    description: 'Voormalige Lutherse kerk aan de Wezenstraat uit 1913–1914, met roosvenster, trapgevel, zijtoren en aangebouwde kosterswoning.',
    realWorld: {
      naveRidgeMetresAboveNap: 15.11, estimatedTowerRoofMetresAboveNap: towerMaxNap,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0400100000028524',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.denhelder.nl/dsresource?objectid=f4e40c13-f4fb-4e40-accd-270c8ec45071&type=pdf#page=45',
      'https://www.kerkgeschiedenisdenhelder.nl/lutherse-kerk',
      'https://www.dedeurdenhelder.nl/contact',
      'https://www.funda.nl/detail/koop/den-helder/huis-wezenstraat-68/43305120/',
    ],
  },
});
