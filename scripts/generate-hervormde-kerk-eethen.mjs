import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-eethen';
const origin = [131813, 415771];
const angle = 22.7 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.90;
const base = -.5;
const z = nap => nap - groundNap;

// Hoogten in NAP. Dakvlakken gecontroleerd tussen het AHN-DSM en 3D BAG
// (TU Delft/3DGI, CC BY 4.0), omtrek uit PDOK BAG en de actuele ortho.
function roofed(outline, planes) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(35)));
}

function gable(outline, centre, ridge, pitch, alongX) {
  const below = ridge - pitch * centre;
  const above = ridge + pitch * centre;
  return roofed(outline, alongX
    ? [[0, pitch, below], [0, -pitch, above]]
    : [[pitch, 0, below], [-pitch, 0, above]]);
}

function loft(low, high, bottom, top) {
  return hull([...ring3(low, z(bottom)), ...ring3(high, z(top))]);
}

const axis = .34;
const naveRidge = 13.76;
const choirRidge = 17.48;
const westBay = gable(rect(-8.66, -4.86, -5.00, 5.44), axis, naveRidge, .735, true);
const nave = gable(rect(-5.03, -4.81, 10.18, 5.43), axis, naveRidge, .735, true);
const choir = gable(rect(9.92, -4.70, 19.65, 5.46), axis, choirRidge, 1.325, true);
const choirGable = gable(rect(9.76, -4.68, 10.25, 5.44), axis, choirRidge + .43, 1.38, true);
const apsePlan = [[19.18, -4.68], [20.35, -4.68], [23.49, -1.73],
  [23.63, 2.14], [20.51, 5.39], [19.18, 5.44]];
const apse = union([
  prism(apsePlan, base, z(10.73)),
  hull([...ring3(apsePlan, z(10.67)), [19.15, axis, z(choirRidge)],
    [19.63, axis, z(choirRidge)]]),
]);
const southChapel = gable(rect(10.59, -11.40, 15.80, -4.46), 13.19, 10.35, 1.235, false);
const chapelGable = gable(rect(10.56, -11.42, 15.83, -11.08), 13.19, 10.61, 1.32, false);

// Vierkante torenschacht en ingesnoerde naaldspits. Het grote verschil met
// LoD2.2 is de AHN-top boven +30 m, die in de reconstructie ontbreekt.
const lowerTower = rect(-13.57, -2.93, -8.54, 3.28);
const upperTower = rect(-13.47, -2.87, -8.57, 3.22);
const crown = rect(-13.66, -3.08, -8.40, 3.43);
const centre = [-10.99, .18];
function clippedSquare(halfX, halfY, clip, [x, y] = centre) {
  return [[-halfX + clip, -halfY], [halfX - clip, -halfY],
    [halfX, -halfY + clip], [halfX, halfY - clip], [halfX - clip, halfY],
    [-halfX + clip, halfY], [-halfX, halfY - clip], [-halfX, -halfY + clip]]
    .map(([u, v]) => [x + u, y + v]);
}
const squareEave = rect(-13.57, -2.99, -8.46, 3.34);
const shoulder = clippedSquare(1.70, 1.94, .88, [-10.94, .20]);
const needle = clippedSquare(.66, .72, .35, [-10.72, .15]);
const tower = union([
  prism(lowerTower, base, z(12.05)),
  loft(lowerTower, upperTower, 11.92, 12.52),
  prism(upperTower, z(12.44), z(19.15)),
  loft(upperTower, crown, 18.91, 19.36),
  prism(rect(-13.65, -3.07, -8.41, 3.42), z(19.35), z(19.56)),
  loft(squareEave, shoulder, 19.49, 21.63),
  loft(shoulder, needle, 21.61, 27.05),
  hull([...ring3(needle, z(27.03)), [-10.54, .12, z(30.88)]]),
]);

function pilaster([x, y], [nx, ny], width, out, high, tip) {
  const edge = (depth, height) => [-width / 2, width / 2].map(s =>
    [x + nx * depth - ny * s, y + ny * depth + nx * s, z(height)]);
  return hull([
    ...edge(-.23, groundNap + base), ...edge(out, groundNap + base),
    ...edge(out, high), ...edge(-.23, tip),
  ]);
}

// De tufstenen langsgevel heeft een regelmatig romaans ritme, het koor
// grotere gotische steunberen en hogere vensters.
const relief = [];
for (const x of [-4.47, -2.14, .28, 2.72, 5.17, 7.59, 9.22]) {
  relief.push(pilaster([x, -4.81], [0, -1], .45, .27, 8.68, 9.24));
  relief.push(pilaster([x, 5.43], [0, 1], .44, .25, 8.70, 9.28));
}
for (const [at, normal, width, reach] of [
  [[10.14, 5.46], [0, 1], .99, .72], [[14.90, 5.46], [0, 1], .94, .74],
  [[20.58, 5.33], [.37, .93], .97, .87], [[23.61, 2.10], [.92, .39], .95, .80],
  [[23.51, -1.70], [.94, -.34], .97, .83], [[20.42, -4.62], [.38, -.93], 1.02, .87],
  [[18.29, -4.70], [0, -1], .99, .73],
]) relief.push(pilaster(at, normal, width, reach, 8.98, 10.25));

function recess([x,y], [nx,ny], profile, depth) {
  const ring = (dist, lift) => profile.map(([s,h]) =>
    [x + nx * dist - ny * s, y + ny * dist + nx * s, z(h + lift)]);
  return hull([...ring(-depth, 0), ...ring(.38, depth + .45)]);
}

function arch(at, normal, width, sill, spring, tip, depth, round) {
  const r = width / 2;
  const sweep = round
    ? [[r * .80, spring + .60 * (tip - spring)], [r * .46, spring + .87 * (tip - spring)],
      [0, tip], [-r * .46, spring + .87 * (tip - spring)], [-r * .80, spring + .60 * (tip - spring)]]
    : [[0, tip]];
  return recess(at, normal, [[-r,sill],[r,sill],[r,spring],...sweep,[-r,spring]], depth);
}

const openings = [
  arch([-13.57,.14], [-1,0], 1.52, 3.14, 5.39, 6.01, .39, true),
  arch([1.54,-4.81], [0,-1], 1.27, 3.35, 5.16, 5.59, .40, true),
  arch([13.25,-11.42], [0,-1], 1.22, 3.07, 5.27, 5.71, .35, true),
  arch([13.25,-11.42], [0,-1], 1.00, 6.78, 7.67, 8.03, .31, true),
  arch([12.86,5.46], [0,1], 1.57, 5.52, 8.89, 10.25, .39, false),
  arch([17.38,5.46], [0,1], 1.55, 5.42, 8.90, 10.21, .39, false),
  arch([17.04,-4.70], [0,-1], 1.51, 5.47, 8.96, 10.24, .39, false),
  arch([22.06,-3.03], [.685,-.728], 1.59, 5.36, 8.87, 10.23, .42, false),
  arch([23.55,.18], [.999,-.035], 1.65, 5.51, 8.96, 10.33, .42, false),
  arch([22.12,3.83], [.72,.69], 1.55, 5.43, 8.87, 10.21, .42, false),
];
for (const x of [-6.71, -3.26, -.94, 1.50, 3.94, 6.37, 8.42]) {
  openings.push(
    arch([x,-4.82], [0,-1], .92, 7.11, 8.16, 8.74, .31, true),
    arch([x,5.43], [0,1], .91, 7.09, 8.13, 8.71, .31, true),
  );
}
for (const [[cx,cy], [nx,ny]] of [
  [[-13.47,.17],[-1,0]], [[-8.57,.17],[1,0]],
  [[-11.02,-2.87],[0,-1]], [[-11.02,3.22],[0,1]],
]) {
  for (const shift of [-.84,.84]) openings.push(
    arch([cx - ny * shift, cy + nx * shift], [nx,ny], 1.06, 16.35, 17.68, 18.19, .40, true),
  );
}

const church = union([westBay,nave,choir,choirGable,apse,southChapel,chapelGable,tower,...relief])
  .subtract(union(openings)).simplify(.00015);
const unsupported = downFaces(church,base).filter(face => face.area > .01);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({
    status: church.status(), genus: church.genus(),
    parts: church.decompose().map(part => part.boundingBox()), unsupported,
  }));
}
await writeLandmark({
  slug, base, nodes: [['building:kerk-en-westtoren', church]],
  catalog: {
    name: 'Hervormde Kerk (Eethen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-14,0],[-8,7],[-8,-8],[0,7],[4,-10],[21,7],[24.6,0],[22,-7]],
    replacesBuildings: ['NL.IMBAG.Pand.0738100000008975','NL.IMBAG.Pand.0738100000008976'],
    description: 'Romaans tufstenen schip met rondboogvelden, westtravee en vierkante toren met ingesnoerde spits, hoger laatgotisch koor en zuidportaal.',
    realWorld: {
      address: 'C. Branderhorststraat 5, Eethen', monumentNumber: 6815, groundNapM: groundNap,
      naveRidgeNapM: naveRidge, choirRidgeNapM: choirRidge, towerPeakNapM: 30.88,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/6815',
      'https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=27',
      'https://commons.wikimedia.org/wiki/File:Eethen_Hervormde_Kerk_(PKN)_(foto_25-11-2017).1_(f2).jpg',
      'https://commons.wikimedia.org/wiki/File:Exterieur_vanuit_het_noord-oosten_-_Eethen_-_20067853_-_RCE.jpg',
      'https://www.openstreetmap.org/way/55651194',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000008975',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000008976',
    ],
  },
});
