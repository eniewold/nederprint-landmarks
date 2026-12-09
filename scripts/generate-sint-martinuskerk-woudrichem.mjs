import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-martinuskerk-woudrichem';
const origin = [128533, 425385];
const angle = 28.0 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.78;
const base = -0.5;
const z = nap => nap - groundNap;

// De nokken van het schip en de dwarsarmen bepalen het lokale stelsel.
// Hoogten en hellingen uit AHN en 3D BAG (TU Delft/3DGI, CC BY 4.0).
function roofed(plan, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(plan, base, z(45)));
}

function gable(plan, ridge, height, pitch, alongX) {
  return roofed(plan, alongX
    ? [[0, pitch, height - pitch * ridge], [0, -pitch, height + pitch * ridge]]
    : [[pitch, 0, height - pitch * ridge], [-pitch, 0, height + pitch * ridge]]);
}

function loft(lower, upper, bottom, top) {
  return hull([...ring3(lower, z(bottom)), ...ring3(upper, z(top))]);
}

const alongRidge = 2.41;
const naveRidge = 21.49;
const nave = gable(rect(-14.55, -2.35, 24.9, 8.15), alongRidge, naveRidge, 1.32, true);
const southAisle = roofed(rect(-24.68, -7.33, 7.7, 0.9),
  [[-0.007, 0.91, 17.36], [0.87, 0.13, 35.36]]);
const northAisle = roofed(rect(-24.58, 4.62, 7.4, 12.62),
  [[0.008, -0.7, 20.25], [0.92, -0.15, 36.3]]);

const southTransept = gable(rect(3.83, -13.49, 11.22, 0.43), 7.50, 17.24, 1.47, false);
const northTransept = gable(rect(4.14, 5.86, 11.60, 19.17), 7.66, 17.28, 1.47, false);

// Het koor heeft één verhoogde nok en vijf vlakken aan de koorsluiting.
const choir = gable(rect(7.5, -2.72, 24.93, 7.62), alongRidge, naveRidge, 1.32, true);
const apsePlan = [[24.16, -2.72], [26.95, -2.38], [29.55, .28],
  [29.64, 3.94], [27.67, 6.55], [24.16, 7.62]];
const apse = union([
  prism(apsePlan, base, z(14.20)),
  hull([...ring3(apsePlan, z(14.12)), [24.17, alongRidge, z(naveRidge)],
    [24.92, alongRidge, z(naveRidge)]]),
]);

// Lagere kapellen/portalen aan de noordkant en bij de dwarsarmen.
const northChapel = gable(rect(17.16, 7.33, 23.00, 13.82), 20.08, 11.90, 1.18, false);
const northEntry = roofed(rect(11.25, 7.64, 14.74, 9.56), [[0.02, -1.02, 16.49]]);
const southEntry = roofed(rect(10.98, -8.25, 13.88, -2.56), [[-0.98, -.02, 19.26]]);
const westEntry = gable(rect(-24.1, 6.07, -20.95, 10.77), -22.52, 18.17, 1.50, false);

const towerBounds = [-24.30, -2.49, -13.38, 7.22];
const towerUpper = [-23.66, -1.94, -13.86, 6.72];
const inset = ([u0, v0, u1, v1], d) => rect(u0 + d, v0 + d, u1 - d, v1 - d);
const lowerTower = prism(rect(...towerBounds), base, z(19.72));
const towerShoulder = loft(rect(...towerBounds), rect(...towerUpper), 19.54, 21.08);
const upperTower = prism(rect(...towerUpper), z(20.96), z(37.51));

// De Mosterdpot: plat dek met doorlopende borstwering, lage hoekposten en een kleine gekapte uitbouw.
const crown = loft(rect(...towerUpper), inset(towerUpper, -0.35), 36.77, 37.64);
const parapet = prism(inset(towerUpper, -0.33), z(37.62), z(39.15))
  .subtract(prism(inset(towerUpper, .76), z(37.66), z(40)));
const cornerPosts = [
  [-23.14, -1.48], [-14.36, -1.48], [-23.14, 6.20], [-14.36, 6.20],
].map(([u, v]) => prism(rect(u - .83, v - .76, u + .83, v + .76), z(37.635), z(39.75)));

// Hoektraptoren aan de straatkant en de kleine leien beëindiging op het hoge dek.
const stairCentre = [-22.55, 7.43];
const stairPlan = circle(stairCentre, 1.52, 8, Math.PI / 8);
const stairTower = union([
  prism(stairPlan, base, z(17.81)),
  hull([...ring3(stairPlan, z(17.70)), [...stairCentre, z(21.79)]]),
]);
const topStair = gable(rect(-16.79, -1.93, -14.10, .05), -1.11, 42.49, 1.69, true)
  .intersect(prism(rect(-16.79, -1.93, -14.10, .05), z(35.9), z(44)))
  .intersect(roofed(rect(-16.79, -1.93, -14.10, .05), [[1.63, 0, 67.23], [-1.6, 0, 18.1]]));

// Gefotografeerde steunberen steken vanaf het maaiveld uit. De top loopt naar de muur.
function buttress([x, y], [nx, ny], width, projection, shoulder, outer) {
  const ring = (dist, w, nap) => [-w / 2, w / 2].map(s =>
    [x + nx * dist - ny * s, y + ny * dist + nx * s, z(nap)]);
  return hull([
    ...ring(-.24, width, groundNap + base), ...ring(projection, width, groundNap + base),
    ...ring(projection, width, outer), ...ring(-.24, width, shoulder),
  ]);
}

const buttresses = [];
for (const x of [-23.2, -18.38, -12.56, -6.50, -1.08]) {
  buttresses.push(buttress([x, -7.31], [0, -1], 0.96, 1.15, 10.92, 9.77));
}
for (const x of [-18.22, -12.22, -6.26, -.86]) {
  buttresses.push(buttress([x, 12.58], [0, 1], 0.94, 1.14, 11.26, 10.12));
}
for (const x of [14.85, 17.56, 20.8, 24.02]) {
  buttresses.push(buttress([x, -2.70], [0, -1], 1.01, 1.26, 14.24, 12.80));
}
for (const x of [15.75, 23.90]) {
  buttresses.push(buttress([x, 7.60], [0, 1], 1.04, 1.21, 14.32, 12.93));
}
for (const [at, normal] of [
  [[26.95, -2.38], [.45, -.89]], [[29.55, .28], [.91, -.42]],
  [[29.64, 3.94], [.93, .37]], [[27.67, 6.55], [.50, .866]], [[24.78, 7.44], [.30, .954]],
]) buttresses.push(buttress(at, normal, 1.04, 1.24, 14.35, 13.08));

for (const [at, normal] of [
  [[3.91, -13.43], [-.7071, -.7071]], [[11.15, -13.43], [.7071, -.7071]],
  [[4.19, 19.10], [-.7071, .7071]], [[11.53, 19.10], [.7071, .7071]],
  [[17.27, 13.72], [-.7071, .7071]], [[22.93, 13.72], [.7071, .7071]],
]) buttresses.push(buttress(at, normal, 1.13, 1.15, 12.23, 10.63));

// Blinde uitsparingen. Het plafond stijgt naar buiten om ook zonder steun te printen.
function recess([x, y], [nx, ny], contour, depth) {
  const ring = (dist, lift) => contour.map(([s, nap]) =>
    [x + nx * dist - ny * s, y + ny * dist + nx * s, z(nap + lift)]);
  return hull([...ring(-depth, 0), ...ring(.65, depth + .73)]);
}

function lancet(at, normal, width, sill, spring, tip, depth = .40) {
  return recess(at, normal, [
    [-width / 2, sill], [width / 2, sill], [width / 2, spring],
    [0, tip], [-width / 2, spring],
  ], depth);
}

const openings = [
  lancet([-24.30, 2.30], [-1, 0], 2.12, 3.34, 6.18, 7.62, .55),
  lancet([-24.30, 2.30], [-1, 0], 2.37, 8.16, 13.24, 15.18, .52),
  lancet([7.48, -13.49], [0, -1], 2.92, 4.53, 12.41, 15.52, .47),
  lancet([7.64, 19.17], [0, 1], 2.78, 4.25, 12.48, 15.50, .47),
  lancet([20.09, 13.82], [0, 1], 1.74, 4.13, 8.32, 9.92, .37),
  lancet([12.52, -8.25], [0, -1], 1.24, 3.18, 4.87, 5.61, .38),
];

for (const x of [-21.2, -15.52, -9.60, -3.72, 1.15]) {
  openings.push(lancet([x, -7.33], [0, -1], 1.76, 4.56, 8.13, 9.72));
}
for (const x of [-21.0, -15.23, -9.16, -3.61, 1.39]) {
  openings.push(lancet([x, 12.62], [0, 1], 1.75, 4.49, 8.42, 9.82));
}
for (const x of [16.19, 19.09, 22.47]) {
  openings.push(lancet([x, -2.72], [0, -1], 1.85, 5.14, 11.40, 13.20));
}
for (const x of [13.72, 16.65]) {
  openings.push(lancet([x, 7.62], [0, 1], 1.84, 5.17, 11.31, 13.18));
}
for (const [at, normal] of [
  [[25.51, -2.55], [.121, -.993]], [[28.25, -1.05], [.715, -.699]],
  [[29.60, 2.12], [1, -.025]], [[28.65, 5.25], [.798, .602]], [[26.12, 7.02], [.294, .956]],
]) openings.push(lancet(at, normal, 1.63, 5.10, 11.32, 13.12));

// Twee galmgaten per zijde, een wijzerplaat en langgerekte spaarvelden op de verdiepingen.
for (const [[cx, cy], [nx, ny]] of [
  [[-23.66, 2.40], [-1, 0]], [[-13.86, 2.40], [1, 0]],
  [[-18.75, -1.94], [0, -1]], [[-18.75, 6.72], [0, 1]],
]) {
  const at = s => [cx - ny * s, cy + nx * s];
  for (const shift of [-1.04, 1.04]) openings.push(lancet(at(shift), [nx, ny], 1.29, 27.1, 31.52, 32.65, .56));
  for (const shift of [-2.46, 0, 2.46]) openings.push(lancet(at(shift), [nx, ny], 1.46, 14.48, 24.74, 26.35, .29));
  openings.push(recess(at(0), [nx, ny], circle([0, 34.12], .95, 12), .24));
}

const silhouette = union([
  nave, southAisle, northAisle, southTransept, northTransept, choir, apse,
  northChapel, northEntry, southEntry, westEntry, lowerTower, towerShoulder,
  upperTower, crown, parapet, ...cornerPosts, stairTower, topStair, ...buttresses,
]);
const church = silhouette.subtract(union(openings)).simplify(.00015);
const unsupported = downFaces(church, base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({
    status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => part.boundingBox()), unsupported,
  }));
}

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-martinustoren', church]],
  catalog: {
    name: 'Sint-Martinuskerk (Woudrichem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-26, 0], [-22, 13], [-13, -12], [0, -18], [22, -10], [22, 18]],
    replacesBuildings: ['NL.IMBAG.Pand.0874100000001505', 'NL.IMBAG.Pand.0874100000001506'],
    description: 'Laatgotische pseudobasiliek met lagere zijbeuken en dwarsschip, vijfzijdig koor, nevenkapellen en een stompe westtoren met borstwering en kleine leien hoekkap.',
    realWorld: {
      address: 'Kerkstraat 35, Woudrichem', monumentNumber: 39576,
      groundNapM: groundNap, ridgeNapM: naveRidge, towerDeckNapM: 37.51, towerRoofNapM: 42.49,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/39576',
      'https://www.kerkwoudrichem.nl/onze-kerk/geschiedenis/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000001505',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000001506',
      'https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Woudrichem)',
      'https://www.destadgorinchem.nl/lokaal/religie/341980/openstelling-martinuskerk-woudrichem-703402',
      'https://www.reisroutes.nl/blog/noord-brabant/bezienswaardigheden-woudrichem/',
    ],
  },
});
