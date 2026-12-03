// Comeniuskapel aan de Kloosterstraat in Naarden.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'comeniuskapel-naarden';
const origin = [139805, 478841];
const angle = 25.70 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.45;
const base = -1.60;
const z = nap => nap - groundNap;

// Het BAG-pand omvat het koor en de doorlopende westelijke museumvleugel tot de aansluitnaad.
const footprint = prism([
  [-14.90, 4.77], [-14.89, -4.18], [5.71, -4.70], [5.68, -4.30],
  [13.31, -3.57], [15.98, -1.77], [16.22, -1.01], [15.98, 1.96],
  [13.74, 4.42], [13.27, 4.85], [5.59, 4.38], [5.55, 4.89],
], base, z(21));

function roof(x0, x1, planes) {
  const part = footprint.intersect(box(x0, -6, base - .1, x1, 6, z(22)));
  return planes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, part);
}

// LoD2.2 meet twee langsvlakken en drie dakvlakken boven het koor.
const longPlanes = [[-.007, 1.183, 16.003], [-.006, -1.206, 16.440]];
const choirPlanes = [[-1.222, -.989, 32.10], [-1.602, -.066, 36.87], [-.911, 1.135, 27.633]];
const wing = roof(-15, 5.13, longPlanes);
const chapel = roof(4.89, 17.30, [...longPlanes, ...choirPlanes]);

function band(x0, x1, y0, y1, cap) {
  const part = box(x0, y0, z(8.7), x1, y1, z(cap));
  return longPlanes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c + .27) / length);
  }, part);
}
const dividingGable = band(4.56, 5.28, -4.64, 4.75, 16.6);
const westChimney = box(-14.86, -.20, z(15.15), -14.17, .50, z(17.42));
const dividingChimney = box(4.61, -.24, z(15.35), 5.27, .54, z(17.51));

function facade(x, y, nx, ny) {
  return (u, d) => [x - ny * u + nx * d, y + nx * u + ny * d];
}
function pointedNiche(at, width, sill, shoulder, apex, depth) {
  const half = width / 2;
  const contour = [
    [-half, sill], [half, sill], [half, shoulder],
    [.63 * half, shoulder + .62 * (apex - shoulder)], [0, apex],
    [-.63 * half, shoulder + .62 * (apex - shoulder)], [-half, shoulder],
  ];
  const section = (offset, drop) => contour.map(([u, h], i) => [
    ...at(u, offset), z(h - (i >= 2 ? drop : 0)),
  ]);
  return hull([...section(.36, -.41), ...section(-depth, depth + .10)]);
}
function rectangularNiche(at, width, sill, top, depth) {
  const section = (offset, drop) => [
    [...at(-width / 2, offset), z(sill)], [...at(width / 2, offset), z(sill)],
    [...at(width / 2, offset), z(top - drop)], [...at(-width / 2, offset), z(top - drop)],
  ];
  return hull([...section(.32, -.38), ...section(-depth, depth + .10)]);
}
function buttress(at, width, depth, top) {
  const section = (h, outer, half) => [
    ...[-half, half].flatMap(u => [-.43, outer].map(d => [...at(u, d), z(h)])),
  ];
  return hull([
    ...section(groundNap + base, depth, width / 2),
    ...section(6.7, depth * .95, width / 2),
    ...section(top - .92, depth * .72, width * .46),
    ...section(top, .13, width * .44),
  ]);
}
const supports = [
  buttress(facade(9.49, 4.66, -.070, .998), .75, .68, 10.55),
  buttress(facade(9.70, -3.92, .095, -.995), .88, .75, 10.35),
  buttress(facade(13.45, 4.65, .60, .80), .81, .76, 10.42),
  buttress(facade(13.63, -3.44, .53, -.85), .88, .76, 10.17),
  buttress(facade(16.02, 1.91, .86, .51), .75, .63, 10.04),
  buttress(facade(16.11, -1.39, .87, -.49), .77, .77, 9.95),
];
const choirNiches = [
  [7.54, 4.51, -.070, .998, 1.79, 10.22],
  [11.51, 4.74, -.070, .998, 1.79, 10.17],
  [14.86, 3.19, .74, .67, 1.66, 10.02],
  [16.10, .45, .997, .081, 1.70, 9.88],
  [14.63, -2.69, .56, -.83, 1.72, 10.05],
  [11.58, -3.74, .095, -.995, 1.78, 10.22],
  [7.84, -4.09, .095, -.995, 1.73, 10.21],
].map(([x, y, nx, ny, width, apex]) =>
  pointedNiche(facade(x, y, nx, ny), width, 5.54, 8.67, apex, .34),
);
const wingNiches = [];
for (const x of [-12.7, -9.83, -6.03, -3.16, -.22]) {
  const north = facade(x, 4.77 + (x + 14.90) * .0059, -.0059, 1);
  wingNiches.push(rectangularNiche(north, 1.16, 6.00, 8.38, .32));
  wingNiches.push(rectangularNiche(north, 1.07, 3.19, 4.90, .28));
}
for (const x of [-12.2, -8.67, -4.96, -1.32, 2.10]) {
  const south = facade(x, -4.18 - (x + 14.89) * .02524, -.0252, -1);
  wingNiches.push(rectangularNiche(south, 1.16, 5.96, 8.25, .31));
  wingNiches.push(rectangularNiche(south, 1.06, x === -8.67 ? 2.31 : 3.21, 4.98, .28));
}
const body = union([
  wing, chapel, dividingGable, westChimney, dividingChimney, ...supports,
]).subtract(union([...choirNiches, ...wingNiches]));

const components = body.decompose();
if (body.status() !== 'NoError' || components.length !== 1 || body.genus() !== 0) {
  throw new Error(JSON.stringify({
    genus: body.genus(),
    components: components.map(part => [part.volume(), part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kapel', body]],
  catalog: {
    name: 'Comeniuskapel (Naarden)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13, -7], [-8, -7], [-4, -7], [0, -7], [4, -7], [8, -7],
      [12, -6], [16, -5], [19, -3], [19, 0], [19, 3], [15, 6], [11, 7], [7, 7],
      [3, 7], [-1, 7], [-6, 7], [-11, 7]],
    replacesBuildings: ['NL.IMBAG.Pand.0425100000006063'],
    description: 'Voormalig kloosterkoor met driezijdige sluiting, steunberen en spitsboogramen, met de aansluitende museumvleugel.',
    realWorld: {
      construction: 'vijftiende eeuw, mausoleum geopend in 1937', protection: 'rijksmonument 30214',
      groundNapM: groundNap, ridgeNapM: 16.23, maxHeightNapM: 17.51, bagFootprintM2: 277.05,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30214',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0425100000006063',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://www.vestingnaarden.nl/Comeniusmausoleum/Comeniusmausoleum.html',
      'https://commons.wikimedia.org/wiki/File:20100624_Naarden_Kloosterstraat_29_Kazerne-Comeniuskapel_003.JPG',
      'https://commons.wikimedia.org/wiki/File:20100624_Naarden_Kloosterstraat_29_Kazerne-Comeniuskapel_001.jpg',
      'https://commons.wikimedia.org/wiki/File:Naarden,_2019_(12).jpg',
      'https://www.parkovanir7.cz/news/zimni-prochazka-naardenem/',
    ],
  },
});
