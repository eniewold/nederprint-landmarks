import { box, circle, dome, downFaces, gableRoof, hull, prism, rect, ring3, spire, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hartebrugkerk-leiden';
const origin = [93666.25, 463963.25];
const angle = 15.1 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.15;
const base = -0.55;
const z = nap => nap - groundNap;

const block = (x0, y0, x1, y1, top, bottom = base) =>
  box(x0, y0, bottom, x1, y1, z(top));

function bevel(lower, lowNap, upper, highNap) {
  return hull([...ring3(lower, z(lowNap)), ...ring3(upper, z(highNap))]);
}

// De langskap ligt tussen het hoge straatfront en de rechte kopgevel.
const naveWalls = prism([
  [-9.18, -3.8], [9.18, -3.8], [9.18, 35.1], [8.55, 39.55],
  [7.62, 43.12], [-9.18, 43.12],
], base, z(16.55));
const naveRoof = gableRoof(43.1, 18.4, z(16.4), z(26.0))
  .rotate([0, 0, 90]).translate([0, 21.48, 0]);
const roofOutline = [
  [-9.18, -0.1], [9.18, -0.1], [9.18, 35.0], [8.55, 39.3],
  [7.62, 43.08], [-9.18, 43.08],
];
const roof = naveRoof.intersect(prism(roofOutline, base, z(30)));

// Apsis van het koor uit 1896–1897, met halfronde sluiting en lage kap.
const apseCentre = [0, 46.18];
const apsePlan = [[-5.73, 42.64], [5.73, 42.64],
  ...Array.from({ length: 17 }, (_, index) => {
    const theta = index * Math.PI / 16;
    return [5.73 * Math.cos(theta), apseCentre[1] + 5.73 * Math.sin(theta)];
  }),
];
const apse = union([
  prism(apsePlan, base, z(12.25)),
  hull([...ring3(apsePlan, z(12.10)), [-0.05, 42.68, z(16.5)], [0, 46.18, z(16.1)]]),
]);

// In de BAG-contour zitten ook de lagere kerkruimten langs de Spijkerboorsteeg.
const westRooms = [
  [[[-17.18, 1.04], [-9.9, -3.58], [-8.85, -3.58], [-8.85, 23.45],
    [-10.79, 23.4], [-13.62, 13.48]], 5.85],
  [[[-15.04, 24.72], [-10.6, 23.18], [-8.85, 23.35], [-8.85, 36.6],
    [-12.30, 36.56], [-12.32, 35.70], [-14.91, 27.5]], 6.05],
  [[[-13.78, 35.9], [-8.85, 36.0], [-8.85, 40.3], [-13.85, 41.9]], 6.2],
  [[[-14.8, 41.94], [-12.5, 41.18], [-8.85, 39.54], [-5.4, 42.72],
    [-5.4, 47.78], [-9.68, 47.78], [-9.73, 46.68], [-13.88, 46.66]], 10.1],
].map(([outline, top]) => prism(outline, base, z(top)));

const frontWall = block(-10.14, -4.08, 10.14, 5.25, 19.85);
const podium = block(-6.01, -7.11, 6.21, -3.85, 6.54);
const topStep = block(-6.11, -7.31, 6.31, -3.8, 1.75);
const cornerPilasters = [-9.68, 9.68].map(x =>
  block(x - 0.52, -4.35, x + 0.52, -3.76, 19.11));
const columns = [-5.07, -1.68, 1.71, 5.10].map(x => {
  const centre = [x, -5.95];
  const shaft = bevel(circle(centre, 0.66, 16), 6.44, circle(centre, 0.54, 16), 14.95);
  return union([
    shaft, block(x - 0.48, -5.96, x + 0.48, -3.95, 14.85, z(6.43)),
    bevel(circle(centre, 0.53, 16), 14.02,
      circle(centre, 0.71, 16), 14.95),
  ]);
});
const entablature = bevel(rect(-6.04, -4.06, 6.18, -3.75), 11.6,
  rect(-6.24, -6.52, 6.34, -3.75), 15.07);
const pediment = hull([
  ...ring3(rect(-6.24, -6.52, 6.34, -3.75), z(15.07)),
  [0.05, -6.50, z(18.47)], [0.05, -3.75, z(18.47)],
]);

// Vierkante torenschacht en de latere achthoekige lantaarn met koepel.
const towerCentre = [0.24, -0.18];
const towerFoot = rect(-4.18, -4.07, 4.52, 4.36);
const towerNeck = rect(-3.77, -3.85, 4.15, 3.81);
const towerCornice = rect(-4.13, -4.18, 4.48, 4.14);
const octagon = radius => circle(towerCentre, radius, 8, Math.PI / 8);
const tower = union([
  prism(towerFoot, z(19.5), z(24.4)),
  bevel(towerFoot, 24.36, towerNeck, 28.61),
  bevel(towerNeck, 28.59, towerCornice, 29.32),
  bevel(towerCornice, 29.32, octagon(3.30), 31.0),
  prism(octagon(3.15), z(30.65), z(36.75)),
  dome(towerCentre, [[2.86, z(36.5)], [2.80, z(37.25)], [2.48, z(38.1)],
    [1.73, z(38.83)], [0.86, z(39.30)], [0.47, z(39.40)]], 24),
]);
// Zwaar vereenvoudigd kruis, met schuine onderkanten voor de dwarsarmen.
const [tx, ty] = towerCentre;
const cross = union([
  block(tx - 0.46, ty - 0.46, tx + 0.46, ty + 0.46, 41.76, z(39.30)),
  hull([
    ...ring3(rect(tx - 0.45, ty - 0.46, tx + 0.45, ty + 0.46), z(39.5)),
    ...ring3(rect(tx - 1.12, ty - 0.46, tx + 1.12, ty + 0.46), z(40.39)),
    ...ring3(rect(tx - 1.12, ty - 0.46, tx + 1.12, ty + 0.46), z(41.26)),
  ]),
]);

// Ondiepe rondboognissen. De bovenkant van de uitsparing stijgt naar buiten,
// zodat de bovenzijde als boogreliëf zonder steun kan worden geprint.
function niche([x, y], [nx, ny], width, sill, spring, depth) {
  const r = width / 2;
  const outline = [[-r, sill], [r, sill],
    ...Array.from({ length: 9 }, (_, i) => {
      const t = i * Math.PI / 8;
      return [r * Math.cos(t), spring + r * Math.sin(t)];
    }),
  ];
  const section = (offset, raise) => outline.map(([along, nap]) => [
    x + nx * offset - ny * along, y + ny * offset + nx * along,
    z(nap >= spring ? nap + raise : nap),
  ]);
  return hull([...section(-depth, 0), ...section(0.26, depth + 0.48)]);
}

const buttresses = [];
const cuts = [];
for (const y of [10.45, 15.62, 21.82, 28.00, 34.44, 38.96]) {
  const x = y < 35.1 ? 9.18 : 8.52;
  buttresses.push(bevel(rect(x - 0.42, y - 0.55, x + 0.69, y + 0.55), groundNap + base,
    rect(x - 0.42, y - 0.49, x + 0.37, y + 0.49), 15.85));
}
for (const y of [7.4, 13.0, 18.64, 24.9, 31.1]) {
  cuts.push(niche([9.18, y], [1, 0], 1.95, 6.15, 12.26, 0.43));
  cuts.push(niche([-9.18, y], [-1, 0], 1.95, 6.4, 12.3, 0.38));
}
for (const x of [-3.61, 0, 3.61]) cuts.push(niche([x, -7.11], [0, -1], 2.26, 1.75, 4.14, 0.51));
for (const x of [-8.02, -3.52, 0, 3.52, 8.02]) cuts.push(niche([x, -4.08], [0, -1], 1.85, 7.1, 12.05, 0.43));
for (const t of [Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4]) {
  const nx = Math.cos(t), ny = Math.sin(t);
  cuts.push(niche([5.7 * nx, 46.18 + 5.7 * ny], [nx, ny], 1.37, 5.0, 9.8, 0.36));
}
for (const normal of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
  const [nx, ny] = normal;
  cuts.push(niche([tx + 2.91 * nx, ty + 2.91 * ny], normal, 1.45, 31.8, 34.0, 0.40));
}
const rearPinnacles = [-8.1, 6.92].map(x => union([
  prism(circle([x, 42.47], 0.63, 8), z(15.7), z(18.46)),
  spire([x, 42.47], 0.56, z(18.44), z(20.3)),
]));
const church = union([
  naveWalls, roof, apse, ...westRooms, frontWall, podium, topStep, ...cornerPilasters,
  ...columns, entablature, pediment, tower, cross, ...buttresses, ...rearPinnacles,
]).subtract(union(cuts)).simplify(0.00015);
const unsupported = downFaces(church, base).filter(group => group.area > 0.01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({ status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => part.boundingBox()), unsupported }));
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Hartebrugkerk (Leiden)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-9.5, -8.7], [-4.5, -9.0], [0, -9.3], [4.5, -9.0], [9.5, -8.6]],
    replacesBuildings: ['NL.IMBAG.Pand.0546100000059225'],
    description: 'Classicistische zaalkerk aan de Haarlemmerstraat met ionisch zuilenportiek, achthoekige torenlantaarn en ronde koorsluiting.',
    realWorld: { address: 'Haarlemmerstraat 110, Leiden', buildYear: 1836, monumentNumber: 24717,
      groundNapM: groundNap, naveRidgeNapM: 26.0, highestDsmNapM: 41.763 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/24717',
      'https://commons.wikimedia.org/wiki/Category:Hartebrugkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000059225',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
