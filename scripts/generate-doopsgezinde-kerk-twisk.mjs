import { box, hull, prism, ring3, rect, union, writeLandmark, downFaces } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-twisk';
const base = -0.56;
const groundNap = -0.40;
const nave = [[-9.04, -4.43], [7.28, -4.49], [7.24, 4.36], [-9.02, 4.40]];
const sacristy = [[7.10, -3.34], [10.96, -3.36], [12.84, -1.42],
  [12.89, 1.29], [10.97, 3.21], [7.10, 3.20]];
const naveEaves = 7.53;
const naveRidge = 11.22;
const sacristyEaves = 4.55;
const forwardRafter = [-9.04, -0.03, naveRidge];
const rearRafter = [7.28, -0.07, naveRidge];

function roof(footprint, eaves, ridge) {
  return hull([...ring3(footprint, eaves - 0.08), ...ridge]);
}

function slopedCap(x, y, lowerWidth, upperWidth, bottom, top) {
  const ring = width => rect(x - width / 2, y - width / 2, x + width / 2, y + width / 2);
  return hull([...ring3(ring(lowerWidth), bottom), ...ring3(ring(upperWidth), top)]);
}

function archRecess({ x, y, bottom, width, height, bearing, depth = 0.30 }) {
  const half = width / 2;
  const spring = height - half;
  const opening = [[-half, 0], [half, 0], [half, spring],
    [half * 0.67, height - half * 0.33], [0, height],
    [-half * 0.67, height - half * 0.33], [-half, spring]];
  const front = opening.map(([u, v]) => [u, v, -0.22]);
  const back = opening.map(([u, v]) => [u * 0.92, Math.max(0, v - (depth + 0.22) * 1.18), depth]);
  return hull([...front, ...back]).rotate([90, 0, bearing]).translate([x, y, bottom]);
}

const volumes = [
  prism(nave, base, naveEaves),
  roof(nave, naveEaves, [forwardRafter, rearRafter]),
  prism(sacristy, base, sacristyEaves),
  roof(sacristy, sacristyEaves, [[7.10, -0.04, 7.45], [9.70, -0.04, 7.23]]),
  box(6.43, -0.52, 6.18, 7.48, 0.49, 11.65),
  box(-9.24, -1.04, base, -8.51, 1.04, 8.53),
  roof(rect(-9.24, -1.04, -8.51, 1.04), 8.42, [[-9.24, 0, 9.57], [-8.51, 0, 9.57]]),
];
for (const y of [-3.99, 3.95]) {
  volumes.push(
    box(-9.35, y - 0.49, base, -8.36, y + 0.49, 8.35),
    slopedCap(-8.86, y, 0.98, 0.12, 8.30, 8.97),
  );
}

// De dicht gemodelleerde galmkamer houdt voldoende materiaaldikte achter de vier nissen.
const bellX = -7.96;
const bellY = 0.04;
const chamberWidth = 1.72;
volumes.push(
  slopedCap(bellX, bellY, 1.92, chamberWidth, 10.15, 11.64),
  box(bellX - 0.86, bellY - 0.86, 11.56, bellX + 0.86, bellY + 0.86, 13.03),
  slopedCap(bellX, bellY, chamberWidth, 1.85, 12.89, 13.11),
  slopedCap(bellX, bellY, 1.832, 1.21, 13.09, 13.46),
  slopedCap(bellX, bellY, 1.21, 0.70, 13.44, 13.84),
  slopedCap(bellX, bellY, 0.70, 0.08, 13.82, 15.18),
);

let church = union(volumes);
const openings = [
  { x: -9.24, y: 0, bottom: 0.48, width: 1.37, height: 3.14, bearing: 90 },
  { x: -9.24, y: 0, bottom: 4.64, width: 1.49, height: 3.64, bearing: 90 },
  { x: -9.04, y: -2.37, bottom: 2.94, width: 1.46, height: 3.94, bearing: 90 },
  { x: -9.02, y: 2.37, bottom: 2.94, width: 1.46, height: 3.94, bearing: 90 },
  { x: 7.27, y: 0.02, bottom: 8.13, width: 1.05, height: 1.16, bearing: -90, depth: 0.23 },
  { x: 12.87, y: -0.02, bottom: 1.44, width: 0.92, height: 2.17, bearing: -90 },
  { x: 11.91, y: 2.25, bottom: 1.44, width: 0.92, height: 2.17, bearing: -44 },
  { x: 11.90, y: -2.39, bottom: 1.44, width: 0.92, height: 2.17, bearing: -136 },
];
for (const x of [-6.19, -2.72, 0.80, 4.35]) {
  openings.push(
    { x, y: 4.40 - (x + 9.02) * 0.04 / 16.26, bottom: 2.62, width: 1.41, height: 3.85, bearing: 0 },
    { x, y: -4.43 - (x + 9.04) * 0.06 / 16.32, bottom: 2.62, width: 1.41, height: 3.85, bearing: 180 },
  );
}
for (const opening of [
  { x: bellX - .86, y: bellY, bearing: 90 },
  { x: bellX + .86, y: bellY, bearing: -90 },
  { x: bellX, y: bellY + .86, bearing: 0 },
  { x: bellX, y: bellY - .86, bearing: 180 },
]) {
  openings.push({ ...opening, bottom: 11.68, width: .93, height: 1.27, depth: .35 });
}
for (const opening of openings) church = church.subtract(archRecess(opening));

console.log('Overhang', downFaces(church, base));
if (church.decompose().length !== 1) throw new Error('Kerk bestaat uit losse delen');

const angle = 117.23 * Math.PI / 180;
await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Doopsgezinde kerk (Twisk)',
    origin: [133066, 528683],
    xAxis: [Math.cos(angle), Math.sin(angle)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-10.4, -4.8], [-9.5, 5.2], [-3.8, -5.3], [2.4, 5.3],
      [7.3, -5.2], [6.8, 5.2], [11.6, -4.1], [13.7, 0.1], [11.7, 4.0]],
    replacesBuildings: ['NL.IMBAG.Pand.0420100000013790'],
    description: 'Eenbeukige vermaning met hoge rondboogvensters, vierkante klokkenstoel op de voorste nok en vijfzijdige consistorie.',
    realWorld: {
      construction: '1867–1868',
      monumentStatus: 'Rijksmonument 510893',
      bagFootprintM2: 177.27,
      groundNapM: groundNap,
      mainRidgeNapM: 10.82,
      highestAhnReturnNapM: 14.43,
      modelledSpireTipNapM: 14.78,
    },
    sources: [
      'https://www.monumenten.nl/monument/510893',
      'https://twiskervermaning.nl/kerk/',
      'https://kennis.cultureelerfgoed.nl/index.php/Bestand:Twisk,_Doopsgezinde_Kerk.JPG',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0161.php',
      'https://www.openmonumentendag.nl/wp-content/uploads/2019/01/Open-Monumenten-Medemblik-2019.pdf#page=4',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000013790',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
