import { box, circle, downFaces, hull, prism, rect, ring3, spire, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gouwekerk-gouda';
const origin = [108442, 446970];
const angle = -48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.81;
const base = -0.75;
const z = nap => nap - groundNap;

const block = (x0, y0, x1, y1, top) => box(x0, y0, base, x1, y1, z(top));
const level = (outline, low, high) => prism(outline, z(low), z(high));
const transition = (lower, low, upper, high) => hull([...ring3(lower, z(low)), ...ring3(upper, z(high))]);

// De hoofd- en dwarskappen zijn snijdende zadeldaken, met schildvlakken bij de
// vijfzijdige koor- en dwarsbeuksluitingen en lagere zijbeuken.
function underPlanes(outline, planes) {
  return planes.reduce((form, [a, b, height]) => {
    const length = Math.hypot(a, b, 1);
    return form.trimByPlane([a / length, b / length, -1 / length], -z(height) / length);
  }, prism(outline, base, z(84)));
}
const nave = underPlanes([
  [-28.97, -6.73], [24.32, -6.74], [27.9, -5.3], [30.07, -2.52],
  [30.07, 2.55], [27.88, 5.3], [24.25, 6.62], [-28.97, 6.64],
], [[0, 1.49, 30.82], [0, -1.50, 30.82], [-1.46, 0, 63.18]]);
const transept = underPlanes([
  [3.65, -12.64], [4.1, -14.88], [7.6, -17.29], [11.01, -17.32], [14.03, -14.95],
  [14.82, -11.9], [14.61, 14.81], [11.0, 17.12], [7.52, 17.14],
  [4.58, 15.15], [2.28, 12.92], [2.55, -10.42],
], [[1.52, 0, 17.18], [-1.43, 0, 43.20], [0, 1.17, 44.16], [0, -1.22, 46.32]]);
const aisles = [
  underPlanes(rect(-28.03, -11.70, 24.7, -5.83), [[0, 0.77, 20.60]]),
  underPlanes(rect(-28.02, 5.72, 24.6, 11.52), [[0, -0.77, 20.54]]),
  underPlanes([[13.6,-11.93],[20.07,-11.93],[20.2,-12.56],[28.93,-11.52],
    [30.52,-10.17],[30.4,-5.7],[15,-5.7]], [[0,0.70,18.99],[-0.88,0,39.58]]),
  underPlanes([[14.7,7],[30.28,7],[29.92,17.13],[28.48,18.45],[16.08,18.53],[15.9,14.4]],
    [[0,0.83,6.14],[0,-0.83,27.67],[-0.78,0,34.65]]),
];
const outerRooms = [
  underPlanes([[-34.6,12.76],[-27.8,12.57],[-25.05,11.38],[-22.98,11.33],[-22.98,23.43],[-33.58,23.43]],
    [[0,0.7,4.52],[0,-0.67,28.28],[0.83,0,43.58]]),
  underPlanes([[-24.55,10.7],[-18.8,10.7],[-18.8,20.51],[-24.55,20.51]],
    [[0,-0.2,15.95]]),
  underPlanes([[-19.17,10.73],[-4.0,10.73],[-4.0,23.22],[-19.17,22.94]],
    [[0,0.51,5.08],[0,-0.69,23.71]]),
  underPlanes([[-25.35,-11.28],[-23.1,-14.35],[-21.08,-14.43],[-18.93,-12.75],[-18.85,-10.53]],
    [[0,1.02,25.9]]),
];
const front = underPlanes([
  [-29.05,-6.8], [-25.7,-6.8], [-25.7,6.9], [-29.05,6.9],
], [[0,1.54,33.7],[0,-1.54,33.7]]);
const turrets = [-5.91, 5.78].map((y, index) => {
  const centre = [-27.91, y];
  const hexagon = radius => circle(centre, radius, 8, Math.PI / 8);
  const shoulder = index === 0 ? 31.7 : 31.1;
  return union([
    prism(hexagon(1.71), base, z(shoulder - 1.12)),
    transition(hexagon(1.70), shoulder - 1.16, hexagon(1.95), shoulder - 0.55),
    level(hexagon(1.95), shoulder - 0.55, shoulder),
    spire(centre, 1.94, z(shoulder), z(43.6 - index * 0.5), 8),
  ]);
});
const portals = [-7.95, 0, 7.95].map((y, index) => {
  const half = index === 1 ? 2.40 : 1.55;
  const top = index === 1 ? 13.65 : 9.40;
  return underPlanes(rect(-29.5, y - half, -27.1, y + half),
    [[0, 1.6, top - 1.6 * y], [0, -1.6, top + 1.6 * y]]);
});

// De vieringtoren is zeszijdig. AHN meet de schacht en onderkant van de
// lantaarn; twee arcadengeledingen en bovenste spits volgen de foto's.
const crossCentre = [9.18, -0.05];
const hex = radius => circle(crossCentre, radius, 6, Math.PI / 6);
const tower = union([
  prism(hex(5.09), z(20.0), z(43.5)),
  transition(hex(5.08), 43.42, hex(5.56), 44.22),
  transition(hex(5.56), 44.22, hex(4.53), 46.8),
  level(hex(4.52), 46.70, 51.45),
  transition(hex(4.50), 50.97, hex(4.74), 51.68),
  transition(hex(4.74), 51.68, hex(3.95), 53.0),
  level(hex(3.94), 52.95, 57.65),
  transition(hex(3.93), 57.43, hex(4.18), 58.22),
  transition(hex(4.18), 58.22, hex(3.65), 59.72),
  spire(crossCentre, 3.64, z(59.68), z(79.15), 6, Math.PI / 6),
  prism(circle(crossCentre, 0.46, 8), z(76.4), z(80.0)),
]);

function gothicNiche([x, y], [nx, ny], width, sill, spring, tip, depth) {
  const half = width / 2;
  const profile = [[-half,sill],[half,sill],[half,spring],[0.70*half,spring + 0.58*(tip-spring)],
    [0,tip],[-0.70*half,spring + 0.58*(tip-spring)],[-half,spring]];
  const section = (offset, raise) => profile.map(([along, h]) =>
    [x + nx * offset - ny * along, y + ny * offset + nx * along, z(h < spring ? h : h + raise)]);
  return hull([...section(-depth, 0), ...section(0.35, depth + 0.50)]);
}
const cuts = [
  gothicNiche([-29.02,0],[-1,0],4.6,13.8,22.4,27.4,0.75),
  gothicNiche([-29.48,0],[-1,0],2.96,1.05,7.3,10.0,0.49),
  gothicNiche([-29.48,-7.95],[-1,0],1.78,1.06,5.9,7.95,0.46),
  gothicNiche([-29.48,7.95],[-1,0],1.78,1.06,5.9,7.95,0.46),
  gothicNiche([9.34,-17.29],[0,-1],4.2,7.7,17.4,21.2,0.62),
  gothicNiche([9.31,17.13],[0,1],4.2,7.7,17.4,21.2,0.62),
  gothicNiche([30.06,0],[1,0],2.2,8.35,17.0,21.2,0.48),
];
for (const x of [-15.0,-9.0,-3.3]) {
  cuts.push(gothicNiche([x,-11.69],[0,-1],1.86,3.8,8.1,10.36,0.42));
}
cuts.push(gothicNiche([-3.3,11.51],[0,1],1.86,3.8,8.1,10.36,0.42));
const apothem = Math.cos(Math.PI / 6);
for (let face = 0; face < 6; face++) {
  const t = (face + 1) * Math.PI / 3;
  const nx = Math.cos(t), ny = Math.sin(t);
  for (const [radius, sill, spring, tip] of [[4.52,47.05,49.29,50.48],[3.94,53.35,55.55,56.78]]) {
    for (const side of [-0.95, 0.95]) {
      cuts.push(gothicNiche([crossCentre[0] + radius*apothem*nx - ny*side,
        crossCentre[1] + radius*apothem*ny + nx*side], [nx,ny], 1.22, sill, spring, tip, 0.49));
    }
  }
}

const buttresses = [];
const southBays = [-24.5,-18.95,-13.55,-8.02,-2.95,2.4];
for (const x of southBays) {
  buttresses.push(underPlanes(rect(x-0.58,-12.92,x+0.58,-11.47), [[0, 1.15, 27.1]]));
  // Luchtbogen als gesloten schoren, verbonden met zijbeuk en lichtbeuk.
  buttresses.push(hull([
    ...ring3(rect(x-0.50,-11.90,x+0.50,-10.85), z(10.3)),
    ...ring3(rect(x-0.50,-11.86,x+0.50,-10.85), z(14.9)),
    ...ring3(rect(x-0.50,-6.84,x+0.50,-6.38), z(13.6)),
    ...ring3(rect(x-0.50,-6.84,x+0.50,-6.38), z(21.54)),
  ]));
}
for (const side of [-1, 1]) {
  for (const x of [7.25, 11.11]) {
    const c = [x, side * 16.91];
    buttresses.push(prism(circle(c, 0.98, 6), base, z(17.4)),
      spire(c, 0.95, z(17.4), z(22.8), 6, 0));
  }
}
const church = union([nave,transept,...aisles,...outerRooms,front,...turrets,...portals,tower,...buttresses])
  .subtract(union(cuts)).simplify(0.00015);
const unsupported = downFaces(church, base).filter(group => group.area > 0.015);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({status:church.status(), genus:church.genus(),
    parts:church.decompose().map(part => [part.volume(),part.boundingBox()]),unsupported}));
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Gouwekerk (Gouda)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-32.0,-8],[-32,-2],[-32,2],[-32,7]],
    replacesBuildings: ['NL.IMBAG.Pand.0513100011118526'],
    description: 'Neogotische kruisbasiliek met een zeszijdige vieringtoren, hoge naaldspits, twee achtkantige geveltorens en drievoudig portaal.',
    realWorld: { address: 'Hoge Gouwe 41, Gouda', monumentNumber: 16748, groundNapM: groundNap,
      naveRidgeNapM: 30.82, highestValidDsmNapM: 50.8, publishedCrossingTowerHeightM: 80 },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/16748',
      'https://gouwekerk.com/geschiedenis/', 'https://commons.wikimedia.org/wiki/Category:Gouwekerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0513100011118526', 'https://www.ahn.nl/ahn-viewer'],
  },
});
