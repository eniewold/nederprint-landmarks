// Dorpskerk Uitgeest. Maten in RD/werkelijke meters, hoogten ten opzichte van NAP.
// Het schip en koor delen een doorlopende nok. De gemetselde westspits
// trekt vanuit de vierkante torenschouder in naar een achtkant.
// Voetafdruk: PDOK BAG. Hoogten: AHN DSM/DTM (PDOK), 3DBAG LoD2.2.
// Bouwdetails: Rijksdienst voor het Cultureel Erfgoed en Kerkfotografie Nederland.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-uitgeest';
const origin = [109174.5, 504868];
const angle = -5.50 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.80;
const base = -0.42;
const z = (nap) => nap - groundNap;

const ridgeY = 1.06;
const ridgeHeight = 17.48;
const choirHipX = 19.23;
const roofed = (footprint, planes) => planes.reduce((solid, [a, b, c]) => {
  const size = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / size, b / size, -1 / size], -z(c) / size);
}, prism(footprint, base, 20));

const longRoof = [
  [0, -1.378, ridgeHeight + 1.378 * ridgeY],
  [0, 1.388, ridgeHeight - 1.388 * ridgeY],
];
const nave = roofed(rect(-18.33, -5.81, 7.65, 8.22), longRoof);
const choir = roofed([
  [7.03, -4.22], [19.25, -4.22], [22.45, -1.55],
  [22.45, 3.48], [19.24, 6.62], [7.03, 6.62],
], [
  ...longRoof,
  [-1.32, 1.30, ridgeHeight + 1.32 * choirHipX - 1.30 * ridgeY],
  [-2.08, -0.08, ridgeHeight + 2.08 * choirHipX + 0.08 * ridgeY],
  [-1.29, -1.34, ridgeHeight + 1.29 * choirHipX + 1.34 * ridgeY],
]);

// De portaalnok staat haaks op het schip. Volle treden dragen elke laag
// metselwerk van de trapgevel aan de zijde van het kerkhof.
const portalRidgeX = -3.93;
const portalRidge = 7.92;
const portal = roofed(rect(-5.36, -9.28, -2.41, -5.41), [
  [-1.70, 0, portalRidge + 1.70 * portalRidgeX],
  [1.70, 0, portalRidge - 1.70 * portalRidgeX],
]);
const portalGable = union([
  box(-5.36, -9.33, base, -2.41, -8.42, z(6.43)),
  box(-4.89, -9.33, z(6.32), -2.94, -8.42, z(7.43)),
  box(-4.38, -9.33, z(7.31), -3.44, -8.42, z(8.43)),
]);

function face(x, y, nx, ny) {
  return (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
}
function support(at, width, reach, knee, head) {
  return hull([
    ...ring3([at(-width / 2, -.24), at(width / 2, -.24), at(width / 2, reach), at(-width / 2, reach)], base),
    ...ring3([at(-width / 2, reach), at(width / 2, reach)], z(knee)),
    ...ring3([at(-width / 2, -.24), at(width / 2, -.24)], z(head)),
  ]);
}

const northNave = [-17.92, -12.14, -7.10, -1.72, 3.65, 7.20].map((x) =>
  support(face(x, 8.22, 0, 1), 0.98, x === -17.92 ? 0.98 : 0.87, 6.66, 8.12));
const southNave = [-17.82, -12.68, -7.02, -1.45, 3.89].map((x) =>
  support(face(x, -5.81, 0, -1), 0.98, 0.88, 6.82, 8.35));
const choirSupports = [
  support(face(11.45, -4.22, 0, -1), 0.95, 0.91, 8.60, 10.04),
  support(face(15.38, -4.22, 0, -1), 0.95, 0.94, 8.61, 10.02),
  support(face(11.42, 6.62, 0, 1), 0.95, 0.92, 8.38, 9.81),
  support(face(15.44, 6.62, 0, 1), 0.95, 0.90, 8.39, 9.83),
  support(face(19.25, -4.20, Math.SQRT1_2, -Math.SQRT1_2), 1.01, 1.14, 8.55, 10.24),
  support(face(22.40, -1.52, 1, 0), 0.99, 1.15, 8.58, 10.34),
  support(face(22.38, 3.48, Math.SQRT1_2, Math.SQRT1_2), 0.99, 1.12, 8.54, 10.26),
  support(face(19.22, 6.60, 0, 1), 0.99, 1.07, 8.28, 9.80),
];

const towerX = -21.36;
const towerY = 1.17;
const towerR = 3.10;
const towerShoulder = 26.28;
const spireTop = 41.06;
function section(cx, cy, halfWidth, chamfer, nap) {
  const t = halfWidth - chamfer;
  const r = halfWidth;
  return ring3([[-t, -r], [t, -r], [r, -t], [r, t], [t, r], [-t, r], [-r, t], [-r, -t]]
    .map(([x, y]) => [cx + x, cy + y]), z(nap));
}
const towerSquare = (r) => rect(towerX - r, towerY - r, towerX + r, towerY + r);
const tower = prism(towerSquare(towerR), base, z(towerShoulder + .12));
const westBase = [-1.55, 3.83].map((y) =>
  support(face(towerX - towerR, y, -1, 0), 0.99, 1.30, 2.8, 6.73));

// Omgaande baksteenlijsten markeren de vijf geledingen. Elke lijst groeit
// schuin uit de schacht zodat de onderzijde zonder ondersteuning kan printen.
const towerBands = [6.25, 11.30, 16.63, 21.41, 25.90].map((nap) => hull([
  ...ring3(towerSquare(towerR - .08), z(nap - .41)),
  ...ring3(towerSquare(towerR + .22), z(nap - .02)),
  ...ring3(towerSquare(towerR + .22), z(nap + .16)),
  ...ring3(towerSquare(towerR - .08), z(nap + .29)),
]));

const spireSkirt = hull([
  ...section(towerX, towerY, 3.08, .07, towerShoulder - .08),
  ...section(-21.31, 1.18, 2.02, .72, 30.39),
]);
const spireNeedle = hull([
  ...section(-21.31, 1.18, 2.02, .72, 30.33),
  ...section(-21.25, 1.22, .45, .16, 38.90),
  [-21.23, 1.24, z(spireTop)],
]);

// De achterzijde van een blinde nis heeft een lagere kruin. De diepte is
// veel kleiner dan de breedte en de kroon blijft ten minste 50 graden.
function niche(at, width, sill, shoulder, head, depth = .38) {
  const edge = width / 2;
  const profile = [
    [-edge, sill], [edge, sill], [edge, shoulder], [.59 * edge, head - .30 * (head - shoulder)],
    [0, head], [-.59 * edge, head - .30 * (head - shoulder)], [-edge, shoulder],
  ];
  const sectionAt = (offset, raise) =>
    profile.map(([u, nap], i) => [...at(u, offset), z(nap + (i >= 2 ? raise : 0))]);
  return hull([...sectionAt(-depth, -.42), ...sectionAt(.37, .49)]);
}

function disc(at, radius, center, depth = .32) {
  const sectionAt = (offset, change) => Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6;
    const dy = radius * Math.sin(a);
    return [...at(radius * Math.cos(a), offset), z(center + dy + change * Math.max(0, Math.sin(a)))];
  });
  return hull([...sectionAt(-depth, -.36), ...sectionAt(.34, .41)]);
}

const windows = [
  ...[-15.04, -9.67, -4.42, 1.02, 5.51].map((x) => niche(face(x, 8.22, 0, 1), 1.48, 3.53, 5.74, 7.57)),
  ...[-15.35, -9.85, .91, 5.40].map((x) => niche(face(x, -5.81, 0, -1), 1.49, 3.60, 5.91, 7.83)),
  ...[9.57, 13.41, 17.40].map((x) => niche(face(x, 6.62, 0, 1), 1.74, 3.55, 7.20, 9.23)),
  ...[9.65, 13.44, 17.39].map((x) => niche(face(x, -4.22, 0, -1), 1.73, 3.56, 7.32, 9.46)),
  niche(face(20.85, -2.89, .641, -.767), 1.63, 3.60, 7.29, 9.45),
  niche(face(22.45, .97, 1, 0), 1.89, 3.66, 7.61, 9.67),
  niche(face(20.84, 5.05, Math.SQRT1_2, Math.SQRT1_2), 1.74, 3.66, 7.24, 9.48),
  disc(face(-18.33, -3.94, -1, 0), .80, 8.51),
  niche(face(-3.90, -9.33, 0, -1), 1.44, 1.81, 4.82, 5.75, .40),
  niche(face(towerX - towerR, towerY, -1, 0), 1.83, 1.79, 3.60, 4.49, .43),
];
const towerFaces = [
  face(towerX - towerR, towerY, -1, 0),
  face(towerX, towerY - towerR, 0, -1),
  face(towerX, towerY + towerR, 0, 1),
  face(towerX + towerR, towerY, 1, 0),
];
for (const at of towerFaces.slice(0, 3)) {
  windows.push(niche(at, 0.91, 7.62, 8.64, 9.24), niche(at, 0.91, 12.26, 13.36, 13.97));
}
for (const at of towerFaces) {
  windows.push(niche(at, 0.92, 18.37, 19.92, 20.48), niche(at, 1.43, 22.01, 22.83, 23.55, .44),
    disc(at, .86, 24.67, .30));
  // Twee ondiepe blinde boogvelden flankeren de middelste schietspleet.
  for (const side of [-.98, .98]) {
    const flank = (u, depth) => at(u + side, depth);
    windows.push(niche(flank, .91, 17.97, 20.02, 20.70, .31));
  }
}

const church = union([
  nave, choir, portal, portalGable, ...northNave, ...southNave, ...choirSupports,
  tower, ...westBase, ...towerBands, spireSkirt, spireNeedle,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('De kerk moet één gesloten geheel zonder doorboringen zijn');
}
const steepFaces = downFaces(church, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Dorpskerk (Uitgeest)', origin, xAxis, groundOffsetMetres: -.08,
    groundHeight: groundNap,
    groundSamplePoints: [[-23,-3.3],[-15,-8],[-9,-7.2],[-2,-7],[-1,-10],[6,-6.8],[8,-5.7],
      [14,-5.2],[21,-6],[24,1],[21,7],[15,7.8],[7,8.5],[2,9.3],[-5,9.4],[-10,9.3],[-17,10.3]],
    replacesBuildings: ['NL.IMBAG.Pand.0450100000000564'],
    description: 'Middeleeuwse Dorpskerk met een brede langskap, driezijdig koor, zuidportaal met trapgevel en gemetselde westtorenspits.',
    realWorld: {
      nationalMonuments: [35847, 35848], groundNapM: groundNap,
      naveRidgeNapM: ridgeHeight, towerShoulderNapM: towerShoulder, spireTopNapM: spireTop,
      spireTopMeasuredNapM: 40.34, portalRidgeNapM: portalRidge,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/35847',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/35848',
      'https://www.kerkuitgeestakersloot.nl/kerkgebouwen',
      'https://kerkfotografie.nl/dorpskerk-uitgeest/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Uitgeest',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0450100000000564',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
