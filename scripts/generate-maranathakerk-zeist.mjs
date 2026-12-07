import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'maranathakerk-zeist';
const origin = [144848, 455859];
const angle = 38 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.53;
const base = -.54;
const bag = 'NL.IMBAG.Pand.0355100000723379';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(17)));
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

function octagon(cx, cy, r) {
  const corner = r * .51;
  return [[cx-r,cy-corner],[cx-corner,cy-r],[cx+corner,cy-r],[cx+r,cy-corner],
    [cx+r,cy+corner],[cx+corner,cy+r],[cx-corner,cy+r],[cx-r,cy+corner]];
}

// Ruled surfaces join the outlines of the flared porch and rounded bell cap.
function loft(sections) {
  return union(sections.slice(1).map(([z1, upper], i) => {
    const [z0, lower] = sections[i];
    return hull([...ring3(lower,height(z0)),...ring3(upper,height(z1))]);
  }));
}

const hall = roofed([[-16.06,-5.75],[4.70,-5.77],[4.47,3.03],[-2.50,3.03],
  [-2.50,2.93],[-15.99,2.87]], [[-.001,-.002,11.064]]);
const annex = roofed([[-2.53,2.92],[-2.53,6.38],[15.13,6.39],[15.16,-5.78],
  [4.24,-5.77],[3.85,-5.57],[-2.32,-5.58]], [[-.001,0,9.319]]);
const vestibule = roofed([[-18.62,-3.05],[-16.07,-3.13],[-15.87,-2.61],
  [-15.96,.28],[-18.62,.28]], [[.011,0,8.691]]);

const towerX = -15.96;
const towerY = -1.38;
const porchRoof = loft([
  [8.17,rectangle(-18.53,-15.76,-3.02,.16)],
  [8.68,rectangle(-18.79,-15.65,-3.27,.48)],
  [8.88,rectangle(-18.38,-15.68,-3.12,.33)],
  [9.56,rectangle(-17.27,-15.63,-2.61,-.11)],
  [10.33,rectangle(-16.58,-15.35,-2.18,-.56)],
]);
const shoulder = roofed(rectangle(-16.241,-15.49,-3.23,.47),
  [[0,.375,12.88],[0,-.394,11.82],[0,0,12.01]]);
const towerShaft = prism(octagon(towerX,towerY,.824),base,height(12.05));
const lanternFoot = loft([
  [11.77,octagon(towerX-.008,towerY+.003,.77)],
  [12.03,octagon(towerX-.008,towerY+.003,.90)],
  [12.16,octagon(towerX-.008,towerY+.003,.85)],
]);
const lantern = prism(octagon(towerX+.008,towerY-.008,.814),height(12.07),height(13.45));
const lanternCap = loft([
  [13.17,octagon(towerX-.004,towerY-.005,.75)],
  [13.43,octagon(towerX-.004,towerY-.005,.917)],
  [13.63,octagon(towerX+.004,towerY+.006,.71)],
  [13.94,octagon(towerX+.004,towerY+.006,.66)],
  [14.30,octagon(towerX,towerY,.56)],
  [14.60,octagon(towerX,towerY,.34)],
  [14.78,[[towerX,towerY]]],
]);

const west = facade([-15.99,2.87],[-16.06,-5.75]);
const south = facade([-16.06,-5.75],[4.70,-5.77]);
const north = facade([-2.50,2.93],[-15.99,2.87]);
const east = facade([15.16,-5.78],[15.13,6.39]);
const annexSouth = facade([4.70,-5.77],[15.16,-5.78]);
const annexNorth = facade([15.13,6.39],[-2.53,6.38]);
const annexWest = facade([-2.53,6.38],[-2.53,3.03]);
const portal = facade([-18.62,.28],[-18.62,-3.05]);
const cuts = [
  arch(portal,1.66,1.94,5.63,7.37,8.05,.56),
  arch(west,1.43,1.56,7.05,9.34,10.05,.43),
  arch(west,7.16,1.56,7.05,9.34,10.05,.43),
  lintel(annexSouth,2.31,1.72,5.68,8.15,.42),
];
for (const centre of [2.67,7.80,12.78,17.92]) {
  cuts.push(arch(south,centre,1.53,7.05,9.34,10.08,.40));
}
for (const centre of [1.71,6.52,11.06]) {
  cuts.push(arch(north,centre,1.43,7.02,9.31,10.04,.39));
}

const lanternRadius = .814;
const lanternHalfFace = .51 * lanternRadius;
const xl = towerX+.008-lanternRadius;
const xr = towerX+.008+lanternRadius;
const yl = towerY-.008-lanternRadius;
const yr = towerY-.008+lanternRadius;
const mx = towerX+.008;
const my = towerY-.008;
const lanternFaces = [
  facade([xl,my+lanternHalfFace],[xl,my-lanternHalfFace]),
  facade([xr,my-lanternHalfFace],[xr,my+lanternHalfFace]),
  facade([mx+lanternHalfFace,yr],[mx-lanternHalfFace,yr]),
  facade([mx-lanternHalfFace,yl],[mx+lanternHalfFace,yl]),
];
for (const face of lanternFaces) {
  cuts.push(arch(face,lanternHalfFace,.64,12.21,12.86,13.13,.185));
}

function pilaster(face, centre, width, end) {
  const w = width / 2;
  return prism([face(centre-w,-.21),face(centre+w,-.21),
    face(centre+w,.19),face(centre-w,.19)],base,height(end));
}
const pilasters = [
  ...[.28,5.14,10.22,15.33,20.44].map(u => pilaster(south,u,.76,10.96)),
  ...[.49,4.14,8.68,13.12].map(u => pilaster(north,u,.71,10.98)),
  pilaster(west,.34,.70,11.01),pilaster(west,8.23,.71,11.01),
];
const bands = [
  band(south,.16,20.44,10.57,11.16,.22),band(north,.20,13.23,10.57,11.15,.22),
  band(west,.09,2.35,10.56,11.16,.22),band(west,6.24,8.46,10.56,11.16,.22),
  band(east,.22,11.91,8.95,9.41,.10),
  band(annexSouth,.69,10.12,8.93,9.43,.13),band(annexNorth,.37,17.31,8.92,9.41,.13),
  band(annexWest,.15,3.18,8.91,9.41,.12),
];
for (const u of [2.67,7.80,12.78,17.92]) {
  bands.push(band(south,u-.88,u+.88,6.73,7.09,.13));
}
for (const u of [1.43,7.16]) {
  bands.push(band(west,u-.90,u+.90,6.73,7.11,.12));
}

const building = union([hall,annex,vestibule,porchRoof,shoulder,towerShaft,
  lanternFoot,lantern,lanternCap,...pilasters,...bands]).subtract(union(cuts));
const overhangs = downFaces(building, base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Maranathakerk (Zeist)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,-1.37],[-20,-3.30],[-20,.70],[-14,-7],[-10,-7],[-6,-7],
      [-2,-7],[-7,4.0],[-12,4.1],[8,-7],[12,-7]],
    replacesBuildings: [bag],
    description: 'Eclectische zaalkerk met rondboogvensters, uitgebogen portaaldak en een kleine klokkenstoel onder een koperen klokvormige koepel.',
    realWorld: {
      address: 'Jan Pieter Heijelaan 2, Zeist', construction: '1913',
      bagRegisteredYear: 1913, bagFootprintM2: 340.38, groundNapM: groundNap,
      mainRoofNapM: 11.06, annexRoofNapM: 9.31, nearDomePeakAhn5NapM: 14.72, domePeakNapM: 14.78,
    },
    sources: ['https://zeist.debatrijk.nl/documents/9/3303/documents/45196/RIB25_076%20Bijlage%201%20-%20Visiedocument%20Toekomstperspectief%20religieus%20erfgoed%20Zeist.pdf#page=24',
      'https://reliwiki.nl/index.php/Zeist,_Jan_Pieter_Heijelaan_2_-_Maranathakerk',
      'https://commons.wikimedia.org/wiki/File:Zeist_Maranathakerk.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000723379',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
