import {
  circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'dorpskerk-zunderdorp';
const origin = [126399, 491095];
const angle = -5.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.14;
const base = Math.fround(-0.74);
const z = (nap) => nap - groundNap;

// BAG walls in the longitudinal ridge system.
const footprint = prism([
  [12.81, 5.34], [12.82, 5.84], [12.38, 5.84], [12.38, 5.18], [8.33, 5.18],
  [8.33, 5.84], [7.89, 5.84], [7.88, 5.18], [3.88, 5.17], [3.88, 5.83],
  [3.43, 5.83], [3.43, 5.17], [-0.62, 5.17], [-0.62, 5.83], [-1.06, 5.83],
  [-1.07, 5.17], [-5.12, 5.17], [-5.12, 5.83], [-5.57, 5.82], [-5.58, 3.81],
  [-12.22, 3.82], [-12.27, 1.45], [-12.32, -0.38], [-12.38, -2.92],
  [-5.79, -3.05], [-5.77, -5.06], [-5.29, -5.06], [-5.30, -4.39],
  [-2.35, -4.35], [-1.25, -4.34], [-1.24, -5.01], [-0.77, -5.00], [-0.78, -4.34],
  [3.24, -4.26], [3.26, -4.96], [3.73, -4.95], [3.72, -4.25], [7.75, -4.18],
  [7.72, -4.89], [7.97, -4.91], [8.04, -13.42], [12.55, -13.41], [12.57, -5.07],
  [12.58, -4.69],
], base, z(35));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const normal = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / normal, b / normal, -1 / normal], -z(height) / normal);
  }, prism(outline, base, z(35))).intersect(footprint);
}

const nave = roofed(rect(-5.96, -5.10, 12.90, 5.88), [
  [0.022, -1.280, 14.222], [-0.027, 1.297, 13.390],
]);
const vestry = roofed(rect(7.93, -13.49, 12.64, -4.16), [
  [-1.354, -0.006, 20.384], [1.376, 0.006, -7.815],
  [-0.009, 1.301, 20.852], [-0.016, -1.295, -3.062],
]);

function taper(lower, bottom, upper, top) {
  return hull([...ring3(lower, bottom), ...ring3(upper, top)]);
}

const shaftFoot = [[-12.38, -2.92], [-5.53, -3.07], [-5.48, 3.80], [-12.22, 3.82]];
const firstShaft = rect(-12.15, -2.83, -5.67, 3.64);
const middleShaft = rect(-11.98, -2.64, -5.84, 3.49);
const upperShaft = rect(-11.81, -2.49, -5.97, 3.34);
const cornice = rect(-11.99, -2.67, -5.79, 3.52);
const tower = [
  taper(shaftFoot, base, firstShaft, z(8.13)),
  taper(rect(-12.14, -2.82, -5.68, 3.63), z(8.10), middleShaft, z(14.55)),
  taper(rect(-11.97, -2.63, -5.85, 3.48), z(14.52), upperShaft, z(21.79)),
  taper(upperShaft, z(21.65), cornice, z(22.40)),
  hull([
    ...ring3(rect(-11.98, -2.66, -5.80, 3.51), z(22.38)),
    [-8.80, -0.15, z(32.69)],
  ]),
];

function facePoints([x, y], [nx, ny], shape, depth) {
  return shape.map(([u, nap]) => [x - u * ny + depth * nx, y + u * nx + depth * ny, z(nap)]);
}

function cut(point, normal, shape, sill, depth) {
  return hull([
    ...facePoints(point, normal, shape.map(([u, h]) => [u, h > sill + 0.02 ? h - 1.45 * depth : h]), -depth),
    ...facePoints(point, normal, shape, 0),
    ...facePoints(point, normal, shape.map(([u, h]) => [u, h > sill + 0.02 ? h + 0.76 : h]), 0.55),
  ]);
}

function arch(point, normal, width, sill, spring, tip, depth = 0.37) {
  const w = width / 2;
  const shape = [
    [-w, sill], [w, sill], [w, spring], [0.74 * w, spring + 0.53 * (tip - spring)],
    [0, tip], [-0.74 * w, spring + 0.53 * (tip - spring)], [-w, spring],
  ];
  return cut(point, normal, shape, sill, depth);
}

function band(point, normal, width, lower, upper, depth) {
  const w = width / 2;
  return hull([
    ...facePoints(point, normal, rect(-w, lower, w, upper), -0.11),
    ...facePoints(point, normal, rect(-w, lower + (depth + 0.11) * 1.50, w, upper), depth),
  ]);
}

const facade = [];
const recesses = [];
for (const [direction, y, windowXs] of [
  [1, 5.18, [-3.02, 1.39, 5.92, 10.37]], [-1, -4.31, [-3.05, 1.40, 5.95]],
]) {
  for (const x of windowXs) {
    recesses.push(arch([x, y], [0, direction], 1.38, 1.34, 4.65, 5.53, 0.38));
  }
}

for (const [p, normal] of [
  [[-11.90, 0.32], [-1, 0]], [[-8.94, -2.55], [0, -1]],
  [[-8.94, 3.41], [0, 1]], [[-5.90, 0.32], [1, 0]],
]) {
  const [nx, ny] = normal;
  for (const offset of [-1.15, 0, 1.15]) {
    const q = [p[0] - offset * ny, p[1] + offset * nx];
    recesses.push(arch(q, normal, 0.82, 15.20, 20.20, 21.22, 0.52));
    if (nx !== 1) recesses.push(arch(q, normal, 0.70, 8.28, 12.57, 13.28, 0.30));
  }
  facade.push(band(p, normal, 5.12, 14.18, 14.48, 0.12));
}

const clockFace = circle([0, 18.37], 0.56, 20);
recesses.push(cut([-8.91, -2.53], [0, -1], clockFace, 17.79, 0.31));
recesses.push(arch([-12.29, 0.47], [-1, 0], 1.45, -0.04, 2.25, 2.85, 0.49));
recesses.push(arch([10.23, -13.39], [0, -1], 0.91, -0.07, 1.78, 2.18, 0.39));
// The archaeological report shows two rectangular windows in the east annex wall.
for (const y of [-11.48, -8.28]) {
  recesses.push(cut([12.57, y], [1, 0], rect(-0.49, 0.92, 0.49, 2.52), 0.92, 0.34));
}

const church = union([nave, vestry, ...tower, ...facade])
  .subtract(union(recesses)).simplify(0.0015);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte volumes: ' + JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()])));
}
const unsupported = downFaces(church, base).filter(({ area }) => area > 0.02);
if (unsupported.length) throw new Error('Steunvlakken boven het maaiveld: ' + JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Dorpskerk (Zunderdorp)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13.5, -2.8], [-13.5, 3.6], [-8.6, 4.7], [-4.3, 6.7], [0.2, 6.7],
      [4.5, 6.7], [9.5, 6.7], [13.7, 5.4], [13.7, -3.9], [13.7, -10.0],
      [10.5, -14.4], [6.9, -9.1], [4.3, -5.8], [-1.5, -5.9], [-6.6, -4.0]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012161733'],
    description: 'Rechtgesloten zaalkerk, lage achteraanbouw en laatmiddeleeuwse westtoren met drie geledingen en vierzijdige piramidale spits. De lokale x-as volgt de nok van west naar oost.',
    realWorld: {
      address: 'Achterlaan 12, 1027 AK Zunderdorp', monuments: [6789, 6790],
      towerConstruction: '15e eeuw', naveConstruction: '1711; mogelijke herbouw 1854',
      spireConstruction: 1927, bagRecordedYear: 1975, groundNapM: groundNap,
      naveRidgeNapM: 13.81, highestAHNNapM: 32.97, estimatedSpireTipNapM: 32.69,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6789',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6790',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0197.php',
      'https://openresearch.amsterdam/image/2020/4/21/ra_aar68zun3_10.pdf#page=13',
      'https://www.kerkzunderdorp.nl/contact/',
      'https://www.burgy.nl/nieuws/groot-onderhoud-aan-de-kerktoren-van-zunderdorp',
      'https://protestantsekerk.nl/verdieping/protestantse-gemeente-zunderdorp-vervangt-oudere-kerkenraadsleden-door-jongere-mensen/',
      'https://www.openstreetmap.org/way/280861397',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012161733',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});

