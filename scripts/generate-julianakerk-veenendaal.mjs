import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'julianakerk-veenendaal';
const origin = [166916, 449020];
const angle = -.55 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 7.01;
const base = -.54;
const bag = 'NL.IMBAG.Pand.0345100001999971';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, base, height(46)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function arch(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  const shoulder = spring + .74 * (tip - spring);
  return opening(face, centre, [[-r, sill], [r, sill], [r, spring, true], [.62*r, shoulder, true],
    [0, tip, true], [-.62*r, shoulder, true], [-r, spring, true]], depth);
}

function band(face, from, to, sill, head, projection) {
  const strip = (inside, outside) => [face(from, inside), face(to, inside),
    face(to, outside), face(from, outside)];
  return hull([
    ...ring3(strip(-.40, -.10), height(sill)),
    ...ring3(strip(-.36, projection), height(head - .12)),
    ...ring3(strip(-.36, projection), height(head)),
  ]);
}

const nave = roofed([[-15.72, -6.68], [-15.01, -6.67], [-14.95, -8.13],
  [5.02, -8.15], [9.225, -8.08], [9.11, 6.58], [4.97, 6.62],
  [4.95, 7.13], [-14.83, 6.72], [-15.71, 6.73]],
  [[-.002, 1.950, 29.565], [-.005, -1.951, 26.985]]);
const transept = roofed([[-10.79, -13.55], [4.38, -13.50], [4.45, 7.45], [4.41, 12.11],
  [-10.36, 12.13], [-10.38, 7.12]],
  [[1.965, -.001, 33.868], [-1.943, -.002, 22.776]]);
const eastAnnex = roofed([[8.97, -6.76], [18.11, -6.74], [18.10, 5.24], [8.98, 5.24]],
  [[.008, 1.943, 24.678], [.012, -1.946, 21.959]]);
const westPortal = roofed([[-18.32, -6.73], [-15.57, -6.69], [-15.58, 5.45], [-18.26, 5.4]],
  [[-.008, 1.928, 24.605], [.015, -1.948, 22.487]]);
const southVestibule = roofed([[-14.99, -6.57], [-14.68, -12.49], [-10.66, -12.51], [-10.24, -6.64]],
  [[.011, .004, 14.092]]);

// The rebuilt roof has sprung eaves and a much steeper upper spire.
const towerX = -12.23;
const towerY = 8.69;
function square(cx, cy, r) {
  return rectangle(cx - r, cx + r, cy - r, cy + r);
}
function octagon(cx, cy, r) {
  const k = .50 * r;
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}
const tower = prism(square(towerX, towerY, 2.26), base, height(36.75));
const towerPlinth = prism([[-14.76, 6.36], [-10.40, 6.37], [-10.36, 11.09], [-14.76, 11.12]],
  base, height(12.12));
const crown = hull([
  ...ring3(square(towerX + .014, towerY - .008, 2.20), height(36.34)),
  ...ring3(square(towerX + .014, towerY - .008, 2.42), height(36.75)),
  ...ring3(square(towerX + .014, towerY - .008, 2.42), height(36.94)),
]);
const flaredEaves = hull([
  ...ring3(square(towerX, towerY, 2.40), height(36.87)),
  ...ring3(octagon(towerX, towerY, 1.69), height(37.72)),
]);
const spire = hull([
  ...ring3(octagon(towerX, towerY, 1.71), height(37.68)),
  [towerX, towerY, height(43.26)],
]);

const west = facade([-18.26, 5.4], [-18.32, -6.73]);
const east = facade([18.11, -6.74], [18.10, 5.24]);
const north = facade([4.41, 12.11], [-10.36, 12.13]);
const south = facade([-10.79, -13.55], [4.38, -13.50]);
const northReturn = facade([9.11, 6.58], [4.95, 6.62]);
const vestibuleWest = facade([-14.99, -6.57], [-14.68, -12.49]);
const eastNorth = facade([18.10, 5.24], [9.05, 5.24]);
const eastSouth = facade([9.17, -6.76], [18.11, -6.74]);
const vestibuleFace = facade([-14.68, -12.49], [-10.66, -12.51]);
const details = [
  lintel(west, 6.04, 5.18, 7.45, 9.91, .78),
  lintel(east, 6.00, 1.62, 7.40, 9.69, .48),
  lintel(east, 3.64, 2.54, 8.44, 9.73, .37),
  lintel(east, 8.45, 2.67, 8.44, 9.73, .37),
  lintel(vestibuleFace, 2.13, 1.50, 7.49, 9.91, .40),
  lintel(vestibuleWest, 3.17, 1.36, 8.29, 10.27, .38),
];
for (const [face, centre] of [[north, 7.29], [south, 7.89]]) {
  for (const [offset, tip] of [[-2.94, 21.83], [-1.47, 23.65], [0, 24.55], [1.47, 23.65], [2.94, 21.83]]) {
    details.push(lintel(face, centre + offset, .96, 13.82, tip, .47));
  }
  for (const offset of [-4.25, 0, 4.25]) {
    details.push(lintel(face, centre + offset, 3.42, 9.44, 10.62, .40));
  }
}
for (const [face, centre, sill, peak] of [[west, 6.04, 12.03, 19.65], [east, 6.02, 11.99, 20.25]]) {
  for (const [offset, difference] of (face === west ? [[-2.47, 2.36], [-1.23, .95],
    [0, 0], [1.23, .95], [2.47, 2.36]] : [[-1.20, 1.02], [0, 0], [1.20, 1.02]])) {
    details.push(lintel(face, centre + offset, .93, sill, peak - difference, .45));
  }
}
for (const face of [eastNorth, eastSouth]) {
  for (const centre of [2.26, 4.55, 6.82]) {
    details.push(lintel(face, centre, 1.54, 8.69, 10.55, .40));
  }
}
details.push(lintel(northReturn, 1.84, 1.80, 8.55, 12.54, .38));

const w = towerX - 2.26;
const e = towerX + 2.26;
const n = towerY + 2.26;
const s = towerY - 2.26;
const towerWest = facade([w,n], [w,s]);
const towerNorth = facade([e,n], [w,n]);
const towerEast = facade([e,s], [e,n]);
const towerSouth = facade([w,s], [e,s]);
for (const face of [towerWest, towerNorth, towerEast, towerSouth]) {
  for (const centre of [1.35, 3.17]) {
    details.push(arch(face, centre, 1.18, 33.00, 34.54, 35.22, .58));
  }
}
details.push(lintel(towerWest, 2.26, 1.90, 7.44, 10.41, .70));
const clocks = [towerWest, towerNorth].map(face => band(face, 1.44, 3.08, 30.48, 32.23, .23));
const eaves = [
  band(eastNorth, .23, 8.73, 11.40, 12.07, .24),
  band(eastSouth, .21, 8.73, 11.08, 11.79, .24),
  band(vestibuleFace, .12, 3.88, 13.26, 13.92, .23),
  band(northReturn, .22, 3.94, 13.18, 13.86, .23),
];

const building = union([nave, transept, eastAnnex, westPortal, southVestibule,
  tower, towerPlinth, crown, flaredEaves, spire, ...clocks, ...eaves]).subtract(union(details));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Julianakerk (Veenendaal)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20.5, 1.1], [-20.3, -3.4], [-16.5, -12.3], [-11.4, -15.4],
      [-5, -15.6], [2.8, -15.4], [11.8, -9.0], [19.9, -3.9], [19.9, 3.8],
      [-12.1, 13.4], [-16.1, 12.3]],
    replacesBuildings: [bag],
    description: 'Kruiskerk met vier scherpe topgevels, lagere kopbouwen en een na 1945 herbouwde vierkante klokkentoren met ingesnoerde spits.',
    realWorld: {
      address: 'Prins Bernhardlaan 26, Veenendaal', municipalMonument: 'WN089',
      construction: '1927–1928', bagRegisteredYear: 1917, bagFootprintM2: 705.02,
      groundNapM: groundNap, ridgeNapM: 28.3, nearSpirePeakAhn4NapM: 42.59, spirePeakNapM: 43.26,
    },
    sources: ['https://www.julianakerkveenendaal.nl/julianakerk/gebouw',
      'https://www.openmonumentendag.nl/monument/julianakerk-4/',
      'https://reliwiki.nl/index.php/Veenendaal,_Prins_Bernhardlaan_26_-_Julianakerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0345100001999971',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
