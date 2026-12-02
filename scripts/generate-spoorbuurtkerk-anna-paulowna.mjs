import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'spoorbuurtkerk-anna-paulowna';
const origin = [116435, 542331];
const angle = -30.6 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.93;
const base = -0.76;
const nap = height => height - groundNap;

const outline = [
  [16.44, 7.70], [13.21, 7.71], [13.22, 10.83], [7.79, 10.84],
  [7.80, 12.05], [2.66, 12.05], [2.66, 10.84], [0.35, 10.85],
  [0.35, 8.82], [-19.73, 8.77], [-19.70, -1.16], [0.97, -1.17],
  [0.97, -3.96], [-4.88, -3.95], [-4.88, -13.36], [-1.22, -13.36],
  [-1.22, -17.63], [4.49, -17.64], [4.49, -10.42], [10.24, -10.42],
  [10.24, -5.69], [16.17, -5.70], [16.15, -0.06], [16.48, -0.06],
];
const envelope = prism(outline, base, 16);

function roof(bounds, planes) {
  const [x0, y0, x1, y1] = bounds;
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -nap(c) / n);
  }, envelope.intersect(box(x0, y0, base - .1, x1, y1, 16)));
}

const nave = roof([-20, -1.20, 10.30, 8.87], [
  [0.001, 0.975, 7.61], [0.001, -0.971, 14.99],
]);
const transept = roof([0.24, -3.40, 10.45, 10.88], [
  [0.972, 0, 6.05], [-0.958, 0, 16.44],
]);
const choir = roof([10.20, -.10, 16.61, 7.79], [
  [0, .967, 6.40], [0, -.976, 13.82], [-1.18, 0, 28.19],
]);
const sacristy = roof([9.90, -5.74, 16.24, .20], [
  [0, .96, 8.81], [0, -.84, 3.34], [.89, 0, -4.25], [-.85, 0, 17.45],
]);
const northStore = roof([2.62, 10.57, 7.93, 12.14], [[0, -1, 15.06]]);
const northLowWing = roof([9.83, 7.60, 13.34, 10.92], [[-1.02, 0, 16.91]]);
const pastorie = roof([-4.93, -13.48, 4.12, -3.22], [
  [.94, 0, 11.46], [-.95, 0, 10.35], [0, .95, 19.74], [0, -.95, 3.13], [0, 0, 10.01],
]);
const connector = roof([3.44, -10.50, 10.42, -3.00], [[-.026, .012, 3.44]]);
const store = roof([-1.26, -17.72, 4.53, -13.22], [[-.008, .015, 2.73]]);

function taper(lower, upper, z0, z1) {
  return hull([...ring3(lower, nap(z0)), ...ring3(upper, nap(z1))]);
}

const axisY = 3.80;
const towerX = -18.78;
const stage = rect(-19.89, 2.83, -17.60, 4.77);
const cornice = rect(-19.98, 2.72, -17.48, 4.88);
const belfry = rect(-19.76, 2.99, -17.78, 4.61);
const tower = union([
  hull([...ring3(rect(-19.68, 2.83, -17.60, 4.77), nap(8.67)),
    ...ring3(stage, nap(8.93)), ...ring3(stage, nap(9.12))]),
  prism(stage, nap(8.95), nap(12.54)),
  taper(stage, cornice, 12.38, 12.58),
  taper(cornice, belfry, 12.58, 12.96),
  prism(belfry, nap(12.83), nap(14.55)),
  taper(belfry, rect(-19.86, 2.91, -17.69, 4.69), 14.39, 14.58),
  taper(rect(-19.86, 2.91, -17.69, 4.69), belfry, 14.58, 14.75),
  taper(belfry, rect(-18.91, 3.67, -18.65, 3.93), 14.65, 19.87),
]);
const frontals = [
  hull([[-19.82, 2.99, nap(14.28)], [-19.82, 4.61, nap(14.28)],
    [-19.82, 3.8, nap(15.06)], [-19.48, 3.8, nap(14.90)]]),
  ...[-1, 1].map(side => hull([
    [-19.65, axisY + side * .83, nap(14.28)], [-17.89, axisY + side * .83, nap(14.28)],
    [towerX, axisY + side * .83, nap(15.05)], [towerX, axisY + side * .42, nap(14.95)],
  ])),
];

function recess(width, sill, head, rise, depth, project) {
  const w = width / 2;
  const path = [[-w, sill], [w, sill], ...Array.from({ length: 11 }, (_, i) => {
    const theta = Math.PI * i / 10;
    return [w * Math.cos(theta), head - rise + rise * Math.sin(theta)];
  })];
  const face = (d, drop) => path.map(([u, z]) => [...project(u, d), nap(z === sill ? z : z - drop)]);
  return hull([...face(.54, -.73), ...face(-depth, depth + .13)]);
}

const front = (y, d) => [-19.71 - d, y];
const facadeOpenings = [
  recess(2.06, -.06, 3.28, .96, .54, (u,d) => front(axisY + u,d)),
  recess(1.48, 4.04, 7.75, .74, .40, (u,d) => front(axisY + u,d)),
  ...[-1,1].flatMap(side => [
    recess(1.00, 1.56, 3.76, .52, .26, (u,d) => front(axisY + side * 2.73 + u,d)),
    ...[1.65, 2.45, 3.23, 3.99].map((dy, i) =>
      recess(.60, 6.17 - i * .38, 8.87 - i * .58, .26, .21, (u,d) => front(axisY + side * dy + u,d))),
  ]),
];
function frontMedallion(y, z, radius, depth) {
  const ring = (d, shift) => circle([y,z],radius,16)
    .map(([u,h]) => [-19.71-d, u, nap(h + shift)]);
  return hull([...ring(.51,.68),...ring(-depth,-depth)]);
}
facadeOpenings.push(frontMedallion(1.07,5.25,.56,.25), frontMedallion(6.53,5.25,.56,.25));
const bellOpenings = [
  recess(1.04, 13.02, 14.31, .45, .26, (u, d) => [-19.76 - d, axisY + u]),
  ...[-1,1].map(side=>recess(1.02,13.02,14.31,.45,.25,(u,d)=>
    [towerX + u, axisY + side*(.81+d)])),
];
const clockFace = hull([
  ...circle([axisY,11.38],.58,18).map(([y,z]) => [-19.93,y,nap(z+.39)]),
  ...circle([axisY,11.38],.58,18).map(([y,z]) => [-19.61,y,nap(z)]),
]);
const sideOpenings = [-17.45,-13.87,-10.26,-6.59,-2.98].flatMap(x => [
  recess(1.30, 1.72, 5.85, .67, .30, (u,d) => [x+u, 8.78+d]),
  recess(1.30, 1.72, 5.85, .67, .30, (u,d) => [x+u, -1.16-d]),
]);
const crossOpenings = [
  recess(1.62, 3.93, 8.84, .83, .31, (u,d) => [5.26+u,10.84+d]),
  recess(1.62, 3.93, 8.84, .83, .31, (u,d) => [5.52+u,-3.31-d]),
];
const choirOpenings = [1.71, 3.81, 5.91].map(y =>
  recess(.98, 3.86, 6.96, .51, .28, (u,d) => [16.43+d,y+u]));
const pastorieOpenings = [-11.74,-8.60,-5.51].flatMap(y =>
  [[1.05,3.04],[4.07,6.17]].map(([low,high]) =>
    recess(1.15,low,high,.10,.25,(u,d)=>[-4.88-d,y+u])));
const veranda = hull([
  ...ring3(rect(-4.56,-9.56,-4.45,-7.52),nap(1.00)),
  ...ring3(rect(-6.19,-9.62,-4.49,-7.45),nap(2.75)),
  ...ring3(rect(-5.96,-9.49,-4.49,-7.60),nap(2.94)),
]);
const step = taper(rect(-21.75,2.43,-19.49,5.17),rect(-20.67,2.58,-19.49,5.02),groundNap + base,-.04);
const baseBody = envelope.intersect(box(-20,-18,base-.12,17,12.20,nap(2.19)));

const church = union([baseBody, nave, transept, choir, sacristy, northStore, northLowWing,
  pastorie, connector, store, tower, ...frontals, clockFace, step])
  .subtract(union([...facadeOpenings, ...bellOpenings, ...sideOpenings,
    ...crossOpenings, ...choirOpenings, ...pastorieOpenings])).add(veranda);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden kerkvolume');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Spoorbuurtkerk (Onze Lieve Vrouw Praesentatie)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23,-2],[-23,3.8],[-23,10],[-12,-3],[-12,10.1],[-5,10.1],
      [7,13.4],[15,11.4],[18,6],[18,-6],[5,-19.0],[-6,-15.0]],
    replacesBuildings: ['NL.IMBAG.Pand.0366100000006436'],
    description: 'Kerk aan de Nieuweweg met gevelspits en lage pastorie, met de uitbreiding rond het dwarsschip. De lokale +X-as wijst van de voorgevel naar het koor.',
    realWorld: {
      naveRidgeMetresAboveNap: 11.29,
      estimatedSpireMetresAboveNap: 19.87,
      referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0366100000006436',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.hollandskroon.nl/wp-content/uploads/2023/07/Kerkenvisie-Hollands-Kroon_maart-2022.pdf#page=62',
      'https://www.arsacal.nl/?id=2171&p=contentitem',
      'https://www.brantjes.nl/woning/nieuweweg-13-anna-paulowna/',
      'https://commons.wikimedia.org/wiki/File:Spoorbuurtkerk_(Anna_Paulowna)-1.jpg',
    ],
  },
});
