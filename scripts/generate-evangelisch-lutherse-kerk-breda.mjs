// Schuilkerk uit 1784 aan de Veemarktstraat in Breda. BAG-contouren en
// LoD2.2-dakvlakken zijn gecontroleerd tegen het 0,5 m AHN en de PDOK-ortho.
// De zuidgeveldetails zijn ontleend aan de RCE-foto's en hedendaagse foto's.
import { box, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'evangelisch-lutherse-kerk-breda';
const origin = [112725, 400139];
const angle = 11.18 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.03;
const base = 0;
const nap = (z) => z - groundNap;

const hallOutline = [[-10.64, -6.28], [10.23, -6.08], [10.47, 2.72], [-10.70, 3.10]];
const southWall = (x) => -6.28 + (x + 10.64) * 0.20 / 20.87;
const northWall = (x) => 3.10 - (x + 10.70) * 0.38 / 21.17;
const hallRoofs = [
  [ 1.0664,  0.0131, 25.3596],
  [ 0.0001, -1.0295, 16.9114],
  [-1.1086,  0.0301, 25.6054],
  [ 0.0008,  1.0445, 20.4701],
];
const vestibuleRoofs = [[0.329, 0, 7.982], [-0.329, 0, 8.678]];

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 20);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function buttress([x0, x1, outward], wall, side) {
  const x = (x0 + x1) / 2;
  const shaftCap = nap(Math.min(...hallRoofs.map(([a, b, c]) => a * x + b * wall(x) + c))) - 0.65;
  const profile = [
    [-0.13, base], [outward, base], [outward, 2.06], [outward - 0.10, 2.20],
    [outward - 0.10, shaftCap - 0.43], [-0.13, shaftCap],
  ];
  return hull(profile.flatMap(([offset, z]) => [x0, x1]
    .map((u) => [u, wall(u) + side * offset, z])));
}

// Spitsboog als twee ondiepe bogen. Een oplopende dagkant draagt de bovenzijde.
function windowRecess(x, width, foot, head) {
  const half = width / 2;
  const rise = 0.94 * half;
  const spring = head - rise;
  const arch = (drop) => [
    [-half, foot], [half, foot], [half, spring - drop],
    [0.83 * half, spring + 0.43 * rise - drop],
    [0.46 * half, spring + 0.78 * rise - drop], [0, head - drop],
    [-0.46 * half, spring + 0.78 * rise - drop],
    [-0.83 * half, spring + 0.43 * rise - drop], [-half, spring - drop],
  ];
  const rim = (offset, drop) => arch(drop).map(([dx, z]) => [x + dx, southWall(x + dx) + offset, z]);
  return hull([...rim(-0.15, 0), ...rim(0, 0), ...rim(0.35, 0.43)]);
}

const hall = roofed(hallOutline, hallRoofs);
const vestibule = roofed([[-0.36, -8.77], [2.36, -8.73], [2.32, -6.05], [-0.40, -6.04]],
  vestibuleRoofs);
const chimney = box(-9.98, 1.68, nap(13.71), -9.05, 2.61, nap(16.70));

const southButtresses = [
  [-8.35, -7.79, 0.72], [-5.84, -5.29, 0.72], [-3.48, -2.86, 0.70],
  [-0.92, -0.38, 0.72], [2.27, 2.82, 0.70], [4.74, 5.41, 0.63], [7.31, 7.90, 0.64],
].map((span) => buttress(span, southWall, -1));
const northButtresses = [
  [-3.49, -2.91, 0.65], [-0.97, -0.43, 0.68],
].map((span) => buttress(span, northWall, 1));

// De kroonlijst eindigt tegen het metselwerk van de aangrenzende panden.
function cornice(x0, x1, wall, side) {
  const profile = [[-0.09, -0.32], [0.19, 0], [0.19, 0.15], [-0.09, 0.18]];
  return hull(profile.flatMap(([offset, height]) => [x0, x1].map((x) => {
    const y = wall(x);
    const eave = Math.min(...hallRoofs.map(([a,b,c]) => a*x + b*y + c));
    return [x, y + side * offset, nap(eave) + height];
  })));
}
const eaves = [cornice(-10.56, 10.08, southWall, -1), cornice(-10.50, 10.26, northWall, 1)];

// Verdiepte deur en fronton op de lage vestibule. Het fronton ligt in
// het vlak van de gevel. De kap zelf bestaat uit twee doorlopende dakvlakken.
const door = hull([
  [0.04, -8.91, 0.16], [1.95, -8.91, 0.16], [1.95, -8.91, 2.55], [0.04, -8.91, 2.55],
  [0.04, -8.42, 0.16], [1.95, -8.42, 0.16], [1.95, -8.42, 1.98], [0.04, -8.42, 1.98],
]);
const windows = [
  [-9.39, 1.31, 2.02], [-6.84, 1.35, 2.02], [-4.33, 1.32, 2.02],
  [-1.89, 1.34, 2.02], [0.94, 1.40, 3.50], [3.78, 1.34, 2.02],
  [6.36, 1.34, 2.02], [8.98, 1.32, 2.02],
].map(([x, width, foot]) => windowRecess(x, width, foot, 7.61));
const church = union([hall, vestibule, chimney, ...southButtresses, ...northButtresses, ...eaves])
  .subtract(union([door, ...windows]));

if (church.status() !== 'NoError' || church.decompose().length !== 1) {
  throw new Error('De kerk moet uit één gesloten volume bestaan');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Niet-printbare ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Evangelisch Lutherse Kerk',
    origin, xAxis,
    groundOffsetMetres: -0.16,
    groundSamplePoints: [[-1.6, -9.2], [1.2, -9.7], [4.5, -9.4]],
    replacesBuildings: ['NL.IMBAG.Pand.0758100000058186'],
    description: 'Schuilkerk in Breda met schilddak, steunberen, spitsboogvensters en een laag zuidportaal. +X volgt de nok naar het oosten.',
    realWorld: { naveRidgeMetresAboveNap: 18.68, southPortalRidgeMetresAboveNap: 8.33, chimneyTopMetresAboveNap: 16.70 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/10309',
      'https://erfgoed.breda.nl/upload/downloads/veemarktstraat_11_lutherse_kerk_2013.pdf',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000058186',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://commons.wikimedia.org/wiki/File:Exterieur_zijgevel_Veemarktstr._-_Breda_-_20040508_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Zijgevel_-_Breda_-_20040497_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:10309_Lutherse_schuilkerk_aan_de_veemarktstraat_te_Breda_2.jpg',
    ],
  },
});
