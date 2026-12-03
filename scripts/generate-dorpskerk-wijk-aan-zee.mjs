import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'dorpskerk-wijk-aan-zee';
const groundNap = 6.45;
const base = -0.57;
const height = nap => nap - groundNap;
const nave = [[-9.49, -6.27], [7.03, -6.28], [7.29, -5.84], [7.28, 6.71], [6.90, 6.90], [-9.49, 6.79]];
const annex = [[6.94, -5.88], [13.26, -5.88], [13.31, 6.67], [6.95, 6.77]];
const mainRoof = [[0.017, -1.322, 22.518], [-0.002, 1.343, 22.078]];
const annexRoof = [[-0.976, 0.004, 22.713], [-0.018, -0.95, 16.34], [0.001, 0.973, 15.60]];
function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, z]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -height(z) / length);
  }, prism(outline, base, 30));
}
const towerX = -11.93;
const towerY = 0.17;
const towerRing = (length, width) => rect(
  towerX - length / 2, towerY - width / 2, towerX + length / 2, towerY + width / 2
);
function tier(lowerLength, lowerWidth, upperLength, upperWidth, bottom, top) {
  return hull([...ring3(towerRing(lowerLength, lowerWidth), height(bottom)),
    ...ring3(towerRing(upperLength, upperWidth), height(top))]);
}
function pier(x, y, angle, reach, nap) {
  const lower = rect(-0.45, -0.39, 0.45, reach);
  const upper = rect(-0.45, -0.39, 0.45, reach * 0.43);
  return hull([...ring3(lower, base), ...ring3(lower, height(12.1)), ...ring3(upper, height(nap))])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}
function cutOpening({x, y, angle, sill, width, tall, depth, crown = 1.34}) {
  const half = width / 2;
  const spring = tall - half * crown;
  const aperture = [[-half,0], [half,0], [half,spring],
    [half * 0.64,tall-half*0.42], [0,tall], [-half*0.64,tall-half*0.42], [-half,spring]];
  const near = aperture.map(([u, v]) => [u, v, -0.21]);
  const far = aperture.map(([u, v]) => [u * 0.91, Math.max(0, v - (depth + 0.21) * 1.20), depth]);
  return hull([...near, ...far]).rotate([90, 0, angle]).translate([x, y, height(sill)]);
}
const volumes = [
  roofed(nave, mainRoof),
  roofed(annex, annexRoof),
  prism(towerRing(4.90, 5.94), base, height(17.02)),
  tier(4.90, 5.94, 4.83, 5.83, 16.98, 17.30),
  prism(towerRing(4.83, 5.83), height(17.26), height(25.30)),
  tier(4.82, 5.82, 4.76, 5.77, 25.25, 25.59),
  prism(towerRing(4.76, 5.77), height(25.55), height(35.74)),
  tier(4.75, 5.76, 4.94, 5.96, 35.56, 35.99),
  hull([...ring3(towerRing(4.92, 5.94), height(35.97)),
    [-11.78, 0.13, height(39.22)]]),
  box(6.36, -0.30, height(20.31), 7.27, 0.62, height(22.78)),
];
for (const x of [-9.04, -5.16, -1.19, 2.74, 6.70]) {
  volumes.push(
    pier(x, -6.24, 180, 0.93, 13.04),
    pier(x, 6.81 + (x + 9.0) * 0.006, 0, 0.94, 13.13),
  );
}
for (const y of [-5.92,6.42]) {
  volumes.push(pier(-9.45, y, 90, 0.89, 15.18));
}

const apertureData = [
  { x: -14.38, y: 0.06, angle: 90, sill: 6.68, width: 1.48, tall: 2.85, depth: 0.42 },
  { x: -14.38, y: 0.06, angle: 90, sill: 10.82, width: 1.05, tall: 2.60, depth: 0.31 },
];
for (const x of [-7.12,-3.18,0.77,4.71]) {
  apertureData.push(
    { x, y: -6.27, angle: 180, sill: 8.53, width: 1.82, tall: 4.71, depth: 0.48 },
    { x, y: 6.81 + (x + 9) * 0.006, angle: 0, sill: 8.48, width: 1.76, tall: 4.74, depth: 0.46 },
  );
}
for (const y of [-3.61, -.11, 3.32]) {
  apertureData.push({ x: 13.28, y, angle: -90, sill: 7.51, width: 1.20, tall: 2.37, depth: 0.34, crown: 0.63 });
}
for (const x of [8.52,11.44]) {
  apertureData.push(
    { x, y: -5.88, angle: 180, sill: 7.49, width: 1.04, tall: 2.15, depth: 0.31, crown: 0.64 },
    { x, y: 6.70, angle: 0, sill: 7.51, width: 1.04, tall: 2.11, depth: 0.31, crown: 0.64 },
  );
}
for (const [x, y, angle] of [
  [towerX - 2.38, towerY, 90], [towerX + 2.38, towerY, -90],
  [towerX, towerY + 2.885, 0], [towerX, towerY - 2.885, 180],
]) {
  apertureData.push({ x, y, angle, sill: 30.14, width: 1.18, tall: 3.66, depth: 0.57, crown: 0.91 });
}
for (const shift of [-1.23,1.23]) {
  for (const [x, y, angle] of [
    [towerX - 2.38, towerY + shift, 90], [towerX + 2.38, towerY + shift, -90],
    [towerX + shift, towerY + 2.885, 0], [towerX + shift, towerY - 2.885, 180],
  ]) {
    apertureData.push({ x, y, angle, sill: 25.79, width: 0.96, tall: 4.03, depth: 0.23 });
  }
}
let church = union(volumes);
for (const opening of apertureData) church = church.subtract(cutOpening(opening));

console.log('Overhang', downFaces(church, base));
if (church.decompose().length !== 1) throw new Error('Kerk bestaat uit losse delen');

const angle = 4.2237 * Math.PI / 180;
await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Dorpskerk (Wijk aan Zee)',
    origin: [100976, 500779],
    xAxis: [Math.cos(angle), Math.sin(angle)],
    groundHeight: groundNap,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-15.56,-2.16], [-15.64,2.24], [-8.45,-8.32], [-8.01,8.48],
      [-3.41,-8.41], [-2.7,8.7], [5.5,-8.47], [4.6,8.91], [14.5,-5.7], [14.49,5.62]],
    replacesBuildings: ['NL.IMBAG.Pand.0375100000020087'],
    description: 'Laatgotisch schip, hoge westtoren met gedrukt tentdak, steunberen en een lage oostelijke aanbouw.',
    realWorld: {
      originalChurchCirca: 1420,
      restoredNaveAndTower: 1609,
      nationalMonument: 9460,
      bagFootprintM2: 333.35,
      groundNapM: groundNap,
      mainRidgeNapM: 22.36,
      towerRoofNapM: 39.22,
      highestAhnReturnNapM: 39.54,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9460',
      'https://www.vriendendorpskerkwaz.nl/geschiedenis/',
      'https://www.openmonumentendag.nl/monument/dorpskerk-wijk-aan-zee/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000020087',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
