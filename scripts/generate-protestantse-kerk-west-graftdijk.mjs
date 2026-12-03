import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-west-graftdijk';
const groundNap = 0.18;
const base = -0.88;
const height = nap => nap - groundNap;
const churchPlan = [[-9.60, -2.40], [-9.23, -6.02], [6.99, -6.29], [9.58, -5.23],
  [11.56, -2.32], [11.73, 1.65], [9.30, 4.01], [6.74, 5.55], [-9.38, 5.76],
  [-9.61, 2.08]];
const roofPlanes = [
  [-0.044, -1.293, 15.238],
  [0.003, 1.357, 16.483],
  [-1.002, -0.983, 21.111],
  [-0.635, 1.126, 19.405],
  [-1.299, 0.309, 23.189],
];
function trimAtRoof(solid, [a, b, z]) {
  const magnitude = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / magnitude, b / magnitude, -1 / magnitude], -height(z) / magnitude);
}
function steppedPier(x, y, angle, reach, top) {
  const lower = rect(-0.45, -0.42, 0.45, reach);
  const upper = rect(-0.47, -0.42, 0.47, reach * 0.66);
  const cap = rect(-0.43, -0.42, 0.43, reach * 0.45);
  return hull([...ring3(lower, base), ...ring3(lower, height(3.05)),
    ...ring3(upper, height(5.40)), ...ring3(cap, height(top))])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}
function aperture({ x, y, bearing, start, width, tall, depth, pointed = true }) {
  const half = width / 2;
  const spring = tall - half * (pointed ? 1.30 : 0.95);
  const profile = [[-half, 0], [half, 0], [half, spring],
    [half * 0.72, tall - half * 0.40], [0, tall],
    [-half * 0.72, tall - half * 0.40], [-half, spring]];
  const front = profile.map(([a, b]) => [a, b, -0.22]);
  const back = profile.map(([a, b]) => [a * 0.90, Math.max(0, b - (0.22 + depth) * 1.18), depth]);
  return hull([...front, ...back]).rotate([90, 0, bearing]).translate([x, y, height(start)]);
}
function roundRecess(x, y, z, bearing, diameter, depth) {
  const radius = diameter / 2;
  const ring = Array.from({ length: 16 }, (_, index) => {
    const angle = index * Math.PI / 8;
    return [radius * Math.cos(angle), radius + radius * Math.sin(angle)];
  });
  const near = ring.map(([u, v]) => [u, v, -0.22]);
  const far = ring.map(([u, v]) => [u * 0.88, Math.max(0, v - (depth + 0.22) * 1.18), depth]);
  return hull([...near, ...far]).rotate([90, 0, bearing]).translate([x, y, height(z)]);
}
const centredRect = ([x, y], width) => rect(x - width / 2, y - width / 2, x + width / 2, y + width / 2);
const belfry = [-8.0, -0.38];
function course(widthBottom, widthTop, bottom, top) {
  return hull([...ring3(centredRect(belfry, widthBottom), height(bottom)),
    ...ring3(centredRect(belfry, widthTop), height(top))]);
}
const squareTower = centredRect(belfry, 3.16);
const octagonalRing = (centre, width) => {
  const radius = width / (2 * Math.cos(Math.PI / 8));
  return Array.from({ length: 8 }, (_, i) => {
    const angle = Math.PI / 8 + i * Math.PI / 4;
    return [centre[0] + radius * Math.cos(angle), centre[1] + radius * Math.sin(angle)];
  });
};

const volumes = [
  roofPlanes.reduce(trimAtRoof, prism(churchPlan, base, 24)),
  box(-9.84, -2.28, base, -9.23, 2.12, height(10.73)),
  course(2.94, 3.18, 12.26, 15.96),
  prism(squareTower, height(15.85), height(19.45)),
  course(3.16, 3.38, 19.37, 19.68),
  hull([...ring3(centredRect(belfry, 3.34), height(19.64)),
    ...ring3(octagonalRing([-7.94, -0.43], 2.18), height(21.54))]),
  hull([...ring3(octagonalRing([-7.94, -0.43], 2.20), height(21.47)),
    ...ring3(octagonalRing([-7.83, -0.53], 1.22), height(24.11))]),
  hull([...ring3(octagonalRing([-7.83, -0.53], 1.24), height(24.02)), [-7.79, -0.56, height(29.20)]]),
];
for (const x of [-9.03, -6.24, -3.08, 0.18, 3.43, 6.63]) {
  volumes.push(
    steppedPier(x, 5.73 - (x + 8.8) * 0.012, 0, 0.69, 6.94),
    steppedPier(x + 0.16, -6.09 - (x + 6.20) * 0.015, 180, 0.67, 7.09),
  );
}
for (const [x, y, angle] of [[9.40,-5.27,-149], [11.58,-1.97,-100], [11.62,1.52,-61], [9.44,3.77,-37]]) {
  volumes.push(steppedPier(x,y,angle,0.68,6.99));
}
volumes.push(steppedPier(-9.60, -1.99, 90, 0.71, 8.67), steppedPier(-9.61, 1.71, 90, 0.71, 8.72));

const openings = [
  { x: -9.84, y: -0.21, bearing: 90, start: 0.44, width: 1.52, tall: 3.84, depth: 0.40 },
];
for (const x of [-4.62, -1.43, 1.79, 5.01]) {
  openings.push(
    { x, y: 5.72 - (x + 8.8) * 0.012, bearing: 0, start: 2.32, width: 1.77, tall: 4.65, depth: 0.41 },
    { x, y: -6.09 - (x + 6.2) * 0.015, bearing: 180, start: 2.35, width: 1.76, tall: 4.82, depth: 0.42 },
  );
}
for (const [x, y, bearing] of [[8.39,-5.79,-157], [10.48,-3.84,-129], [11.67,-0.23,-90], [10.46,2.77,-46], [8.14,4.78,-29]]) {
  openings.push({ x, y, bearing, start: 2.26, width: 1.36, tall: 4.08, depth: 0.42 });
}
for (const side of [-0.64, 0.64]) {
  const [x,y] = belfry;
  for (const [a,b,bearing] of [[x-1.59,y+side,90], [x+1.59,y+side,-90], [x+side,y+1.59,0], [x+side,y-1.59,180]]) {
    openings.push({ x:a, y:b, bearing, start:17.81, width:0.94, tall:1.55, depth:0.34, pointed:false });
  }
}
let church = union(volumes);
for (const opening of openings) church = church.subtract(aperture(opening));
church = church.subtract(roundRecess(-9.84, -0.17, 8.96, 90, 1.08, 0.26));
church = church.subtract(roundRecess(-9.58, -0.38, 16.25, 90, 1.04, 0.21));
church = church.subtract(roundRecess(-8.00, 1.20, 16.25, 0, 1.04, 0.21));
church = church.subtract(roundRecess(-8.00, -1.96, 16.25, 180, 1.04, 0.21));

console.log('Overhang', downFaces(church, base));
if (church.decompose().length !== 1) throw new Error('Kerk bestaat uit losse delen');

const angle = 0.9528 * Math.PI / 180;
await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Protestantse Kerk (West-Graftdijk)',
    origin: [114909, 507650],
    xAxis: [Math.cos(angle), Math.sin(angle)],
    groundHeight: groundNap,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-11.3,-2.70], [-11.4,1.46], [-8.0,-7.7], [-4.5,-7.75],
      [-1.2,-7.77], [2.4,-7.92], [5.1,-7.98], [7.6,-7.26], [-7.6,6.75], [2.6,6.88]],
    replacesBuildings: ['NL.IMBAG.Pand.0365100000000128'],
    description: 'Gotische zaalkerk op een terp met gotische vensters, vijfzijdig koor, steunberen en een houten geveltoren met lange spits.',
    realWorld: {
      construction: 1651,
      majorRebuilding: 1792,
      bagFootprintM2: 243.04,
      southGroundNapM: groundNap,
      mainRidgeNapM: 16.04,
      highestAhnReturnNapM: 29.65,
      modelledSpireTipNapM: 29.20,
    },
    sources: [
      'https://www.erfgoedalkmaar.nl/monumentenkaart/protestantse-kerk-west-graftdijk/',
      'https://www.erfgoedalkmaar.nl/monumenten/fotogalerij-dorpskerk-west-graftdijk/',
      'https://www.openmonumentendag.nl/monument/nederlandse-hervormde-kerk-3/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000000128',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
