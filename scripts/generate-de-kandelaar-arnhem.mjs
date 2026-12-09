import {
  box, downFaces, hull, prism, rect, union, writeLandmark,
} from './efteling-kit.mjs';

const slug = 'de-kandelaar-arnhem';
const origin = [187620, 440980];
const angle = -9.74 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 8.98;
const base = Math.fround(-0.49);
const z = (nap) => nap - groundNap;
const lowRoof = 12.51;
const highRoof = 14.06;

// Connected flat-roofed volumes. Footprints follow BAG, roof breaks follow the orthophoto,
// 3D BAG and AHN. The small central return is where the two roof heights meet.
const westRooms = box(-29.54, -11.69, base, -20.48, 5.03, z(lowRoof));
const entranceWing = prism([
  [-20.50, -12.37], [-11.51, -12.37], [-11.51, -11.78], [-8.99, -11.78],
  [-9.02, -7.30], [-2.36, -7.34], [-2.81, 0.40], [-3.45, 0.40],
  [-3.45, 5.70], [-20.50, 5.70],
], base, z(lowRoof));
const mainHall = prism([
  [-8.91, -17.33], [7.78, -17.32], [7.78, -16.43], [7.81, 0.37], [7.77, 1.23],
  [-2.52, 1.23], [-2.52, 0.37], [-2.96, 0.37], [-2.48, -7.13],
  [-9.24, -7.13], [-9.00, -11.75], [-8.91, -11.78],
], base, z(highRoof));
const eastRooms = box(7.76, -16.45, base, 16.81, 0.35, z(highRoof));

// The entrance is the series of recessed square wall panels along the south forecourt.
function facePoints([x, y], [nx, ny], width, floor, ceiling, depth) {
  return rect(-width / 2, floor, width / 2, ceiling).map(([u, nap]) =>
    [x - u * ny + depth * nx, y + u * nx + depth * ny, z(nap)]);
}

function opening(point, normal, width, floor, ceiling, depth = 0.35) {
  return hull([
    ...facePoints(point, normal, width, floor, ceiling - 1.55 * depth, -depth),
    ...facePoints(point, normal, width, floor, ceiling + 0.713, 0.46),
  ]);
}

const facadeRecesses = [
  opening([-15.8, -12.37], [0, -1], 3.63, 9.02, 11.84, 0.52),
  opening([-18.92, -12.37], [0, -1], 1.35, 9.76, 11.63),
  opening([-12.55, -12.37], [0, -1], 1.31, 9.76, 11.63),
  opening([-24.9, -11.69], [0, -1], 4.53, 9.67, 11.78),
  opening([-29.54, -7.75], [-1, 0], 1.36, 9.34, 11.49),
  opening([-29.54, -2.05], [-1, 0], 3.38, 9.64, 11.72),
  opening([-29.54, 2.62], [-1, 0], 1.61, 9.63, 11.72),
  opening([-24.99, 5.03], [0, 1], 4.96, 10.02, 11.79),
  opening([-17.52, 5.70], [0, 1], 3.60, 10.02, 11.80),
  opening([-11.53, 5.70], [0, 1], 4.18, 10.04, 11.81),
  opening([-5.91, 5.70], [0, 1], 2.30, 10.04, 11.81),
  opening([2.50, 1.23], [0, 1], 4.86, 11.45, 13.41),
  opening([12.40, 0.35], [0, 1], 4.11, 10.01, 11.83),
  opening([16.81, -1.73], [1, 0], 1.41, 9.28, 11.41),
  opening([16.81, -7.88], [1, 0], 1.92, 10.28, 11.93),
  opening([16.81, -12.50], [1, 0], 2.24, 10.31, 11.92),
  opening([2.22, -17.33], [0, -1], 3.21, 10.06, 11.89),
];

const equipment = [
  box(-1.06, -6.65, z(highRoof - 0.05), 0.47, -5.17, z(15.11)),
  box(-7.60, -6.74, z(lowRoof - 0.05), -6.05, -5.34, z(13.16)),
  box(-5.71, -3.58, z(lowRoof - 0.05), -4.69, -2.33, z(13.12)),
  box(-24.51, -4.77, z(lowRoof - 0.05), -23.19, -3.44, z(12.89)),
];

const church = union([westRooms, entranceWing, mainHall, eastRooms, ...equipment])
  .subtract(union(facadeRecesses)).simplify(0.0015);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte volumes: ' + JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()])));
}
const unsupported = downFaces(church, base).filter(({ area }) => area > 0.02);
if (unsupported.length) throw new Error('Steunvlakken boven het maaiveld: ' + JSON.stringify(unsupported));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'De Kandelaar (Arnhem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-31.0, -12.7], [-31.0, 0], [-30.4, 6.1], [-16.1, 6.8],
      [-5.0, 6.8], [-1.4, 2.0], [8.8, 2.2], [18.1, 1.0], [18.0, -8.0],
      [18.0, -17.4], [4.1, -18.4], [-10.2, -17.9], [-15.3, -13.6], [-22.4, -12.8]],
    replacesBuildings: ['NL.IMBAG.Pand.0202100000258953'],
    description: 'Kerkelijk centrum zonder toren. Lagere nevenzalen en toegang aan de zuidzijde zijn verbonden met de hogere kerkzaal en de oostvleugel. Het modelstelsel volgt de lange west-oostgevels.',
    realWorld: {
      address: 'Den Haagweg 1, 6843 LP Arnhem', architect: 'Architectenbureau Rotshuizen',
      firstUse: '1975-12-21', officialHandover: '1976-05-18', extension: 2009,
      currentUse: 'Evangeliegemeente De Deur', groundNapM: groundNap,
      lowerRoofNapM: lowRoof, higherRoofNapM: highRoof,
    },
    sources: [
      'https://www.pgarnhem-zuid.nl/ingebruikname/',
      'https://www.pgarnhem-zuid.nl/gedachtenisplek-2/',
      'https://www.toekomstreligieuserfgoed.nl/site/binaries/site-content/collections/documents/2020/06/22/post-64-gebedshuizen/post%2B65%2Bgebedshuizen%2Bbrochure.pdf#page=51',
      'https://www.inschuytgraaf.nl/evenementen/open-huis-evangeliegemeente-de-deur-arnhem/',
      'https://www.dedeurarnhem.nl/',
      'https://www.openstreetmap.org/way/267078383',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000258953',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});

