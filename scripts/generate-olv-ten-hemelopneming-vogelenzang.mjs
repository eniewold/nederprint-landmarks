// Onze-Lieve-Vrouw ten Hemelopneming, Vogelenzang.
// De hoofdvorm volgt de BAG-contouren, de gemeten dakvlakken en torenomtrek
// uit AHN en de PDOK-luchtfoto. Het gevelreliëf is van buitenfoto's afgelezen.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'olv-ten-hemelopneming-vogelenzang';
const origin = [99617, 481782];
const angle = 158.72 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.17;
const base = -.47;
const z = (nap) => nap - groundNap;

const ridgeY = -2.35;
const ridgeHeight = 25.76;
const crossX = 6.20;
const crossRidge = 25.83;
const roofed = (footprint, planes) => planes.reduce((solid, [a, b, c]) => {
  const size = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / size, b / size, -1 / size], -z(c) / size);
}, prism(footprint, base, 30));
const gableY = (ridge, height, negativeSlope, positiveSlope = negativeSlope) => [
  [0, negativeSlope, height - negativeSlope * ridge],
  [0, -positiveSlope, height + positiveSlope * ridge],
];
const gableX = (ridge, height, slope) => [
  [slope, 0, height - slope * ridge], [-slope, 0, height + slope * ridge],
];

const navePlanes = gableY(ridgeY, ridgeHeight, 1.22, 1.27);
const nave = roofed(rect(-22.07, -8.22, 2.41, 3.53), navePlanes);
const gabledCrossing = roofed([
  [1.01, -13.66], [11.37, -13.60], [11.37, 8.53],
  [0.83, 8.53], [0.83, 3.45], [1.01, 3.45],
], gableX(crossX, crossRidge, 1.44));
const choirHipX = 20.48;
const choir = roofed([
  [10.81, -7.56], [20.42, -7.53], [23.40, -4.67],
  [23.40, .49], [20.40, 3.67], [10.81, 3.67],
], [
  ...gableY(-2.31, 25.65, 1.36, 1.25),
  [-1.37, 1.20, 25.60 + 1.37 * choirHipX + 1.20 * 2.23],
  [-1.43, 0, 25.57 + 1.43 * choirHipX],
  [-1.41, -1.23, 25.54 + 1.41 * choirHipX - 1.23 * 2.23],
]);

// Lage delen volgen elk hun eigen dak. De westelijke vleugel heeft een
// zadeldak, de sacristieën een afgeschuind dak, de drempelgebouwen een plat dak.
const passage = roofed(rect(-27.29, 1.66, -21.89, 13.26), gableX(-24.57, 8.10, .95));
const passagePortal = roofed(rect(-27.48, 4.46, -25.87, 6.62), gableY(5.54, 8.50, 1.21));
const navePorches = [
  box(-7.27, 3.39, base, -4.85, 8.11, z(4.60)),
  box(-5.09, 3.40, base, .06, 8.55, z(5.58)),
];
const northeastPorch = box(4.27, -16.86, base, 8.07, -13.51, z(5.69));
const northeastVestry = roofed([
  [10.97, -13.58], [12.46, -13.58], [12.46, -12.82], [14.63, -12.82],
  [16.33, -11.20], [16.33, -7.36], [10.97, -7.36],
], [[-.305, .376, 17.885]]);
const southwestVestry = roofed([
  [10.66, 3.51], [16.30, 3.51], [16.30, 7.16], [18.88, 7.16],
  [18.88, 9.11], [19.51, 9.11], [19.51, 15.85], [10.66, 15.85],
], gableY(11.57, 11.14, 1.26, 1.20));
const vestryConnection = roofed(rect(10.80, 3.47, 16.30, 9.62), [[-.21, -.47, 15.54], [-.59, -.035, 18.86]]);
const southwestAnnex = roofed(rect(2.94, 8.31, 10.77, 15.85), [[-.006, .145, 5.12]]);
const skylight = roofed(rect(5.45, 11.76, 8.04, 13.38), gableX(6.72, 8.11, .38));

const face = (x, y, nx, ny) =>
  (u, depth) => [x - ny * u + nx * depth, y + nx * u + ny * depth];
function support(at, width, reach, knee, head) {
  return hull([
    ...ring3([at(-width / 2, -.27), at(width / 2, -.27), at(width / 2, reach), at(-width / 2, reach)], base),
    ...ring3([at(-width / 2, reach), at(width / 2, reach)], z(knee)),
    ...ring3([at(-width / 2, -.27), at(width / 2, -.27)], z(head)),
  ]);
}
const navePiers = [-20.94, -15.25, -9.60, -3.98, .83].flatMap((x) => [
  support(face(x, -8.22, 0, -1), 1.18, .83, 15.30, 17.92),
  support(face(x, 3.53, 0, 1), 1.14, .80, 14.67, 17.02),
]);
const choirPiers = [14.12, 19.84].flatMap((x) => [
  support(face(x, -7.53, 0, -1), 1.07, .86, 15.74, 18.27),
  support(face(x, 3.65, 0, 1), 1.07, .85, 15.34, 17.72),
]);
const closingPiers = [
  support(face(23.37, -4.57, .93, -.37), 1.04, .91, 15.29, 18.23),
  support(face(23.37, .49, .92, .39), 1.04, .91, 15.22, 18.14),
];
const crossCorners = [
  [1.29, -13.45, -Math.SQRT1_2, -Math.SQRT1_2],
  [11.07, -13.47, Math.SQRT1_2, -Math.SQRT1_2],
  [1.23, 8.36, -Math.SQRT1_2, Math.SQRT1_2],
  [11.07, 8.36, Math.SQRT1_2, Math.SQRT1_2],
];
const crossPiers = crossCorners.map(([x, y, nx, ny]) =>
  support(face(x, y, nx, ny), 1.22, 1.22, 16.55, 20.22));
const crossFinial = (x, y) => hull([
  ...ring3(rect(x-.47, y-.47, x+.47, y+.47), z(24.98)), [x, y, z(27.30)],
]);

// De vier herkenbare dakkapellen aan de zuidwestzijde hebben een kleine
// zadeldakkap. De voorzijde ligt een fractie buiten het doorgaande dakvlak.
function dormer(x, y, width, roofNap) {
  return roofed(rect(x - width / 2, y - 1.14, x + width / 2, y + .46),
    gableX(x, roofNap, 1.14));
}
const dormers = [-18.09, -12.52, -6.86, -1.30].map((x) => dormer(x, .92, 1.04, 22.69));
dormers.push(dormer(17.92, .85, 1.02, 22.51));

const towerX = -24.76;
const towerY = -2.69;
const towerR = 3.36;
const lanternR = 3.14;
const spireShoulder = 37.46;
const spireTop = 54.45;
function square(cx, cy, r) {
  return rect(cx - r, cy - r, cx + r, cy + r);
}
function octagon(cx, cy, r) {
  const t = r * (Math.SQRT2 - 1);
  return [[-t,-r],[t,-r],[r,-t],[r,t],[t,r],[-t,r],[-r,t],[-r,-t]]
    .map(([x,y]) => [cx+x,cy+y]);
}
const towerSquare = (r) => square(towerX, towerY, r);
const towerOctagon = (r) => octagon(towerX, towerY, r);
const tower = prism(towerSquare(towerR), base, z(27.29));
const towerWings = roofed(rect(-28.1, -8.22, -21.76, 2.16), gableY(ridgeY, 24.62, 1.03, 1.09));
const lantern = prism(towerOctagon(lanternR), z(26.77), z(spireShoulder + .15));
const lanternSkirt = hull([
  ...ring3(towerSquare(towerR), z(26.42)),
  ...ring3(towerOctagon(lanternR), z(28.48)),
]);
const towerPiers = [
  [towerX - 3.11, towerY - 3.16, -Math.SQRT1_2, -Math.SQRT1_2],
  [towerX - 3.11, towerY + 3.16, -Math.SQRT1_2, Math.SQRT1_2],
  [towerX + 3.22, towerY - 3.21, Math.SQRT1_2, -Math.SQRT1_2],
  [towerX + 3.22, towerY + 3.21, Math.SQRT1_2, Math.SQRT1_2],
].map(([x,y,nx,ny]) => support(face(x,y,nx,ny), 1.35, 1.04, 24.22, 28.20));

function belt(profile, radius, nap) {
  return hull([
    ...ring3(profile(radius - .06), z(nap - .52)),
    ...ring3(profile(radius + .22), z(nap)),
    ...ring3(profile(radius + .22), z(nap + .18)),
    ...ring3(profile(radius - .06), z(nap + .39)),
  ]);
}
const stairTurretPlan = Array.from({ length: 8 }, (_, i) => {
  const a = i * Math.PI / 4;
  return [-22.37 + .92 * Math.cos(a), 3.58 + .92 * Math.sin(a)];
});
const stairTurret = union([
  prism(stairTurretPlan, base, z(19.34)),
  hull([...ring3(stairTurretPlan, z(19.27)), [-22.37, 3.58, z(20.20)]]),
]);
const towerBelt = belt(towerSquare, towerR, 26.38);
const lanternBelt = belt(towerOctagon, lanternR, 37.12);
const spireSkirt = hull([
  ...ring3(towerOctagon(3.12), z(spireShoulder - .04)),
  ...ring3(octagon(-24.80, -2.69, 2.24), z(41.47)),
]);
const spireNeedle = hull([
  ...ring3(octagon(-24.80, -2.69, 2.22), z(41.40)),
  [-24.83, -2.66, z(spireTop)],
]);

const spireDormers = [[-1,0],[1,0],[0,-1],[0,1]].map(([nx,ny]) => {
  const at = face(towerX, towerY, nx, ny);
  return hull([
    ...ring3([at(-.48,2.01),at(.48,2.01),at(-.48,2.45),at(.48,2.45)], z(39.72)),
    ...ring3([at(-.48,2.62),at(.48,2.62)], z(40.65)),
    ...ring3([at(-.48,2.59),at(.48,2.59)], z(41.38)),
    ...ring3([at(0,2.57),at(0,2.04)], z(42.08)),
  ]);
});

function niche(at, width, sill, shoulder, head, depth = .38) {
  const edge = width / 2;
  const profile = [
    [-edge, sill], [edge, sill], [edge, shoulder], [.59 * edge, head - .30 * (head - shoulder)],
    [0, head], [-.59 * edge, head - .30 * (head - shoulder)], [-edge, shoulder],
  ];
  const sectionAt = (offset, raise) =>
    profile.map(([u, nap], i) => [...at(u, offset), z(nap + (i >= 2 ? raise : 0))]);
  return hull([...sectionAt(-depth, -.48), ...sectionAt(.37, .51)]);
}
function disc(at, radius, center) {
  const sectionAt = (offset, change) => Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6;
    const dy = radius * Math.sin(a);
    return [...at(radius * Math.cos(a), offset), z(center + dy + change * Math.max(0, Math.sin(a)))];
  });
  return hull([...sectionAt(-.32, -.37), ...sectionAt(.34, .41)]);
}
const windows = [
  ...[-18.09, -12.52, -6.86, -1.55].flatMap((x) => [
    niche(face(x, -8.22, 0, -1), 1.91, 7.21, 14.24, 16.37),
    niche(face(x, 3.53, 0, 1), 1.89, 7.29, 13.82, 16.00),
  ]),
  niche(face(crossX, -13.66, 0, -1), 3.34, 7.63, 16.47, 20.58, .50),
  niche(face(crossX, 8.53, 0, 1), 3.29, 9.02, 16.56, 20.60, .48),
  niche(face(17.47, -7.53, 0, -1), 1.92, 7.32, 14.57, 16.67),
  niche(face(17.47, 3.67, 0, 1), 1.92, 7.32, 14.47, 16.41),
  niche(face(21.86, -6.15, .696, -.718), 1.82, 8.17, 15.25, 17.22),
  niche(face(23.40, -2.11, 1, 0), 2.01, 8.27, 15.67, 17.83),
  niche(face(21.91, 2.07, Math.SQRT1_2, Math.SQRT1_2), 1.81, 8.16, 15.20, 17.09),
  niche(face(-27.48, 5.54, -1, 0), 1.16, 2.21, 4.65, 5.91),
  ...[8.24, 10.37, 12.35].map(y => niche(face(-27.29, y, -1, 0), .90, 3.21, 4.32, 5.07)),
  ...[6.28, 10.42, 14.54, 17.36].map(sill =>
    niche(face(-22.37, 4.5, 0, 1), .90, sill, sill + .55, sill + 1.08, .27)),
  niche(face(6.15, -16.86, 0, -1), 1.41, 2.17, 4.12, 4.97),
  niche(face(-28.12, towerY, -1, 0), 2.23, 2.12, 7.32, 9.48, .55),
  niche(face(-28.12, towerY, -1, 0), 1.40, 12.90, 15.47, 17.08),
  niche(face(-28.12, towerY, -1, 0), 1.53, 20.09, 22.33, 24.08),
  niche(face(towerX, towerY - towerR, 0, -1), 1.19, 20.16, 22.11, 23.72),
  niche(face(towerX, towerY + towerR, 0, 1), 1.19, 20.16, 22.11, 23.72),
];
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4;
  const nx = Math.cos(a), ny = Math.sin(a);
  const at = face(towerX + nx*lanternR, towerY + ny*lanternR, nx, ny);
  windows.push(niche(at, 1.28, 31.32, 34.18, 35.88, .44));
  if (i % 2 === 0) windows.push(disc(at, .70, 29.70));
}

const church = union([
  nave, gabledCrossing, choir, passage, passagePortal, ...navePorches, northeastPorch,
  northeastVestry, southwestVestry, vestryConnection, southwestAnnex, skylight,
  ...navePiers, ...choirPiers, ...closingPiers, ...crossPiers,
  crossFinial(6.2, -13.13), crossFinial(6.2, 8.06), ...dormers,
  tower, towerWings, stairTurret, lanternSkirt, lantern, ...towerPiers, towerBelt, lanternBelt,
  spireSkirt, spireNeedle, ...spireDormers,
]).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({ status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => [part.volume(), part.boundingBox()]) }));
}
const steepFaces = downFaces(church, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'OLV ten Hemelopneming (Vogelenzang)', origin, xAxis, groundOffsetMetres: -.08,
    groundHeight: groundNap,
    groundSamplePoints: [[-29,-4],[-29,0],[-20,5],[-15,4.7],[-10,5],[-6,9],[-2,9.3],
      [-1,-9.6],[3,-14.5],[5,-17.5],[7,-17.5],[10,-14.6],[15,-13.7],[24,1],[21,4.5],[20,13],[11,17],[5,17],[2,12]],
    replacesBuildings: ['NL.IMBAG.Pand.0377100000012050'],
    description: 'Neogotische kruiskerk met dakkapellen en driezijdig koor, een achtzijdige kloklantaarn en een hoge leien spits.',
    realWorld: {
      nationalMonument: 9744, completion: 1861, architect: 'Th. Molkenboer', groundNapM: groundNap,
      naveRidgeNapM: ridgeHeight, transeptRidgeNapM: crossRidge, spireShoulderNapM: spireShoulder,
      spireTopMeasuredNapM: 51.99, spireTopNapM: spireTop, historicalTowerHeightM: 55,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9744',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/9744',
      'https://www.heiligefamilie.nl/olvth-kerkgebouw',
      'https://kerkfotografie.nl/onze-lieve-vrouw-ten-hemelopneming-vogelenzang/',
      'https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_ten_Hemelopnemingkerk,_Vogelenzang',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000012050',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
