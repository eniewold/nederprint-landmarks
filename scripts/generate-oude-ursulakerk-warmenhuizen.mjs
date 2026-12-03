import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'oude-ursulakerk-warmenhuizen';
const groundNap = 0.86;
const base = -0.62;
const ridgeNap = 18.64;
const elevation = nap => nap - groundNap;
const roofCut = (solid, [a, b, height]) => {
  const magnitude = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / magnitude, b / magnitude, -1 / magnitude], -elevation(height) / magnitude);
};
const roofed = (footprint, planes) => planes.reduce(roofCut, prism(footprint, base, 35));
const northAisle = [0.005, -1.113, 15.712];
const northChoir = [0.054, -1.519, 15.761];
const south = [0, 1.405, 20.428];
const choirEnd = [
  [-0.593, -1.386, 27.768],
  [-1.501, -0.107, 47.217],
  [-0.989, 1.152, 39.156],
];
const naveFootprint = [
  [-20.72, -0.83], [-16.10, -5.02], [-16.10, -7.33], [8.98, -7.33], [9.18, 7.24], [-20.65, 7.22],
];
const choirFootprint = [
  [8.49, -7.28], [18.79, -6.73], [22.10, -5.92], [24.19, -3.49],
  [24.16, -0.14], [22.35, 2.37], [19.62, 3.60], [8.74, 3.58],
];

function towerRing(cx, cy, width, length = width) {
  return rect(cx - length / 2, cy - width / 2, cx + length / 2, cy + width / 2);
}

function bevelPrism(x, y, bottom, top, lower, upper) {
  return hull([...ring3(towerRing(x, y, lower), bottom), ...ring3(towerRing(x, y, upper), top)]);
}

function supportPier({ x, y, angle, height, width = 1.05, reach = 1.02 }) {
  const footing = rect(-width / 2, -0.44, width / 2, reach);
  const shoulder = rect(-width / 2, -0.44, width / 2, reach * 0.50);
  return hull([
    ...ring3(footing, base),
    ...ring3(footing, height * 0.44),
    ...ring3(shoulder, height * 0.71),
    ...ring3(rect(-width / 2, -0.44, width / 2, 0.16), height),
  ]).rotate([0, 0, angle]).translate([x, y, 0]);
}

function recess({ x, y, angle, lower, width, height, depth = 0.38, pointed = true }) {
  const half = width / 2;
  const spring = height - (pointed ? half * 1.26 : half);
  const polygon = [
    [-half, 0], [half, 0], [half, spring],
    [half * 0.62, height - half * 0.37], [0, height],
    [-half * 0.62, height - half * 0.37], [-half, spring],
  ];
  const front = polygon.map(([u, v]) => [u, v, -0.25]);
  const back = polygon.map(([u, v]) => [u * 0.9, Math.max(0, v - (depth + 0.25) * 1.16), depth]);
  return hull([...front, ...back]).rotate([90, 0, angle]).translate([x, y, lower]);
}

const volumes = [
  roofed(naveFootprint, [northAisle, south]),
  roofed(choirFootprint, [northChoir, south, ...choirEnd]),
  roofed([[-20.66, -4.72], [-15.53, -4.72], [-15.48, -0.96], [-20.64, -0.54]], [northAisle, south]),
];

// De drie metselgeledingen en de slanke spits staan ter plaatse van de westtoren.
const tx = -17.48;
const ty = -1.81;
const towerFoot = [[-20.40, -4.79], [-14.45, -4.77], [-14.44, 1.38], [-20.44, 1.33]];
volumes.push(
  prism(towerFoot, base, elevation(11.25)),
  box(tx - 2.90, ty - 2.95, elevation(11.1), tx + 2.93, ty + 2.92, elevation(16.06)),
  bevelPrism(tx, ty, elevation(15.96), elevation(16.25), 5.78, 5.71),
  box(tx - 2.865, ty - 2.855, elevation(16.12), tx + 2.865, ty + 2.855, elevation(21.83)),
  bevelPrism(tx, ty, elevation(21.61), elevation(22.25), 5.68, 6.05),
  bevelPrism(tx, ty, elevation(22.20), elevation(22.75), 6.00, 5.78),
);
const tip = [-17.32, -1.61, elevation(30.70)];
const spireCentre = [-17.42, -1.67];
const oct = (center, width) => {
  const radius = width / (2 * Math.cos(Math.PI / 8));
  return Array.from({ length: 8 }, (_, index) => {
    const angle = Math.PI / 8 + index * Math.PI / 4;
    return [center[0] + radius * Math.cos(angle), center[1] + radius * Math.sin(angle)];
  });
};
volumes.push(
  hull([...ring3(oct(spireCentre, 4.18), elevation(22.52)),
    ...ring3(oct(spireCentre, 3.77), elevation(23.63))]),
  hull([...ring3(oct(spireCentre, 3.79), elevation(23.52)), tip]),
);

for (const x of [-15.22, -9.73, -5.12, -0.45, 4.38, 8.67]) {
  volumes.push(supportPier({ x, y: -7.31, angle: 180, height: 7.18 }));
}
for (const x of [-20.55, -15.24, -10.42, -5.52, -0.75, 4.06, 9.02]) {
  volumes.push(supportPier({ x, y: 7.21, angle: 0, height: 5.52, reach: 0.85 }));
}
for (const pier of [
  { x: 12.49, y: -7.10, angle: 180 },
  { x: 15.98, y: -6.90, angle: 180 },
  { x: 19.28, y: -6.69, angle: 180 },
  { x: 22.33, y: -5.72, angle: 218 },
  { x: 24.14, y: -3.05, angle: -90 },
  { x: 24.11, y: 0.37, angle: -90 },
  { x: 22.20, y: 2.55, angle: -44 },
  { x: 19.14, y: 3.59, angle: 0 },
  { x: 15.58, y: 3.65, angle: 0 },
  { x: 12.06, y: 3.61, angle: 0 },
]) {
  volumes.push(supportPier({ ...pier, height: 8.44, reach: 1.12 }));
}

const openings = [
  { x: -20.41, y: -2.13, angle: 90, lower: 0.33, width: 1.22, height: 3.55 },
  { x: -20.64, y: 3.19, angle: 90, lower: 1.58, width: 2.09, height: 4.46 },
  { x: -17.89, y: -4.80, angle: 180, lower: 5.38, width: 1.22, height: 4.78 },
];
for (const x of [-12.64, -7.43, -2.83, 2.00, 6.32]) {
  openings.push(
    { x, y: -7.33, angle: 180, lower: 2.52, width: 1.74, height: 5.13, depth: 0.52 },
    { x, y: 7.22, angle: 0, lower: 2.01, width: 1.82, height: 4.46, depth: 0.33 },
  );
}
for (const [x, y, angle] of [
  [10.47,-7.21,180], [14.10,-7.01,180], [17.42,-6.84,180],
  [20.71,-6.29,-156], [23.19,-4.71,-129], [24.15,-1.47,-90],
  [23.29,1.10,-54], [20.95,2.95,-22],
  [17.17,3.60,0], [13.85,3.60,0], [10.38,3.59,0],
]) {
  openings.push({ x, y, angle, lower: 2.80, width: 1.46, height: 5.90, depth: 0.45 });
}

for (const position of [-0.88, 0.88]) {
  for (const [x, y, angle] of [
    [tx - 2.87, ty + position, 90],
    [tx + 2.87, ty + position, -90],
    [tx + position, ty + 2.85, 0],
    [tx + position, ty - 2.88, 180],
  ]) {
    openings.push({ x, y, angle, lower: elevation(18.14), width: 0.94,
      height: 2.35, depth: 0.37, pointed: false });
  }
}
let church = union(volumes);
for (const opening of openings) church = church.subtract(recess(opening));

console.log('Overhang', downFaces(church, base));
if (church.decompose().length !== 1) throw new Error('Kerk bestaat uit losse delen');

const angle = -6.03 * Math.PI / 180;
await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Oude Ursulakerk (Warmenhuizen)',
    origin: [111240, 526605],
    xAxis: [Math.cos(angle), Math.sin(angle)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-23.2, -3.8], [-22.7, 7.2], [-11.2, -9.4], [-8.7, 9.3],
      [3.4, -9.55], [5.8, 9.25], [13.9, 5.65], [16.4, -9.0], [25.97, -2.1], [22.9, 4.93]],
    replacesBuildings: ['NL.IMBAG.Pand.0395100000010310'],
    description: 'Laatgotische tweebeukige kerk met doorlopende noordelijke zijbeuk, vijfzijdig koor, getrapte steunberen en westtoren met achtzijdige spits.',
    realWorld: {
      dedication: 1508,
      nationalMonuments: [38275, 38276],
      bagFootprintM2: 588.787,
      groundNapM: groundNap,
      mainRidgeNapM: ridgeNap,
      highestAhnReturnNapM: 30.232,
      modelledSpireTipNapM: 30.70,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38275',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/38276',
      'https://culturawarmenhuizen.nl/geschiedenis-van-de-oude-ursulakerk/',
      'https://www.dbnl.org/tekst/_jaa030199001_01/_jaa030199001_01_0008.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000010310',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
