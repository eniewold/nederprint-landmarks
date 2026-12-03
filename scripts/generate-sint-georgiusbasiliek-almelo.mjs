// Sint Georgiusbasiliek, Almelo. De kapvlakken volgen de 3D BAG en het AHN.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-georgiusbasiliek-almelo";
const origin = [242032.71, 486564.90];
const angle = 81.9 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.88;
const base = -0.55;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, prism(outline, bottom, 90));
}

function loft(foot, low, top, high) {
  return hull([...ring3(foot, z(low)), ...ring3(top, z(high))]);
}

// Middenschip en koor liggen onder een doorlopende langskap met een veelhoekige sluiting.
const ridge = 37.76;
const navePlanes = [[-0.017, 1.665, 38.23], [0.010, -1.665, 37.19]];
const apse = [[24.31, -5.15], [26.50, -4.10], [28.43, -1.50], [28.44, 1.37],
  [26.50, 3.92], [24.36, 5.03]];
const nave = roofed([[-25.02, -5.18], ...apse, [-25.02, 4.65]], [
  ...navePlanes, [-1.236, -0.992, 65.818], [-1.161, 1.119, 64.432], [-1.378, 0.093, 68.775],
]);

const aisles = [
  roofed([[-27.98, -10.65], [5.50, -10.64], [6.0, -4.86], [-27.98, -4.86]], [[-0.003, 0.57, 27.378]]),
  roofed([[-27.91, 4.34], [5.25, 4.34], [5.34, 9.84], [-27.91, 9.78]], [[0.004, -0.578, 27.039]]),
];
const aislesAtTower = [
  roofed([[-29.75, -7.31], [-29.15, -8.67], [-27.67, -10.46], [-25.06, -10.58],
    [-24.35, -5.07], [-28.77, -4.96]], [[-0.003, 0.57, 27.378], [0.596, 0.119, 39.557]]),
  roofed([[-30.08, 6.30], [-28.86, 8.64], [-26.50, 10.77], [-24.33, 9.70], [-24.29, 3.94],
    [-28.52, 4.06]], [[0.004, -0.578, 27.039], [0.541, -1.163, 47.954], [-0.488, -1.155, 20.43]]),
];

const transept = [
  roofed([[5.07, -4.99], [5.10, -11.88], [7.31, -13.49], [9.18, -14.89], [12.29, -14.89],
    [14.61, -13.20], [16.59, -11.95], [16.58, -4.92]], [
    [1.609, 0.024, 20.44], [-1.663, 0.004, 55.515], [0.928, 1.346, 40.764], [-0.848, 1.421, 60.63],
  ]),
  roofed([[4.96, 4.38], [16.61, 4.38], [16.63, 11.68], [14.86, 12.77], [12.67, 14.45],
    [9.35, 14.46], [7.03, 12.81], [5.04, 11.70]], [
    [1.607, -0.020, 20.476], [-1.670, -0.016, 55.590], [0.852, -1.408, 41.786], [-0.848, -1.083, 55.754],
  ]),
];

const apsidioles = [];
for (const sign of [-1, 1]) {
  const shape = [[16.22, 4.55], [25.64, 4.70], [25.32, 7.30], [23.38, 10.28], [16.25, 10.47]]
    .map(([x, y]) => [x, sign * y]);
  const first = [[15.97, 4.48], [20.44, 4.48], [20.43, 10.40], [15.99, 10.47]]
    .map(([x, y]) => [x, sign * y]);
  apsidioles.push(
    roofed(first, [[1.50, 0, 1.05], [-1.60, 0, 56.11], [0, -sign * 1.28, 37.55]]),
    roofed(shape, [[0, -sign * 1.25, 37.20], [1.64, 0, -8.18], [-1.10, 0, 52.28],
      [-1.10, -sign * 0.54, 57.42]]),
  );
}
const dayChapel = roofed([[16.67, 9.58], [24.32, 9.58], [24.32, 17.45], [16.67, 17.45]], [
  [0.017, 1.349, 1.398], [0.021, -1.329, 40.878],
]);
const smallAnnexes = [
  roofed([[-4.48, -14.93], [0.69, -14.77], [0.69, -10.41], [-4.47, -10.41]], [[0.005, 0, 17.371]]),
  roofed([[-0.76, -14.76], [3.04, -14.61], [3.04, -10.42], [-0.76, -10.42]], [[-0.016, -0.010, 15.407]]),
  roofed(rect(4.09, -12.91, 6.76, -10.40), [[-0.016, -0.010, 15.407]]),
  roofed(rect(14.55, -12.78, 17.84, -9.98), [[-0.003, 0.001, 15.492]]),
  roofed(rect(4.13, 9.65, 6.89, 12.08), [[0.009, -0.029, 16.524]]),
  roofed(rect(14.50, 9.55, 17.66, 12.32), [[0.008, -0.029, 16.524]]),
];

// De vier dakkapellen aan de westzijde staan laag op het hoge schipdak.
const roofDormers = [-18.69, -15.44, -7.33, -4.18].map(x => hull([
  ...ring3(rect(x - 0.53, 3.36, x + 0.53, 4.31), z(29.48)),
  ...ring3(rect(x - 0.55, 3.46, x + 0.55, 4.31), z(31.35)),
  [x, 3.71, z(33.27)],
]));

const towerCentre = [-26.12, -0.60];
const towerFoot = (hx, hy) => rect(
  towerCentre[0] - hx, towerCentre[1] - hy,
  towerCentre[0] + hx, towerCentre[1] + hy,
);
const towerLower = towerFoot(4.35, 4.60);
const towerMiddle = towerFoot(4.32, 4.56);
const towerUpper = towerFoot(4.22, 4.49);
const spireCentre = [-26.04, -0.75];
const ring = apothem => circle(spireCentre, apothem / Math.cos(Math.PI / 8), 8, Math.PI / 8);
const spireTop = [-26.04, -0.78, z(81.20)];

// Vierkante torengeledingen, korte achtkante klokverdieping en ingesnoerde naaldspits.
const frontTower = union([
  prism(towerLower, base, z(33.05)),
  loft(towerLower, 32.74, towerFoot(4.52, 4.76), 33.06),
  loft(towerFoot(4.52, 4.76), 33.06, towerMiddle, 33.68),
  prism(towerMiddle, z(33.65), z(40.50)),
  loft(towerFoot(4.29, 4.53), 40.35, towerFoot(4.52, 4.72), 40.83),
  loft(towerFoot(4.52, 4.72), 40.83, towerUpper, 41.37),
  prism(towerUpper, z(41.35), z(47.50)),
  loft(towerUpper, 47.49, ring(3.43), 49.16),
  prism(ring(3.43), z(49.15), z(52.14)),
  loft(ring(3.40), 51.88, ring(3.63), 52.28),
  loft(ring(3.63), 52.28, ring(2.77), 57.54),
  loft(ring(2.77), 57.54, ring(1.63), 66.57),
  hull([...ring3(ring(1.63), z(66.57)), spireTop]),
]);

const crossingCentre = [10.64, -0.44];
const crossingRing = radius => circle(crossingCentre, radius, 8, Math.PI / 8);
const crossingSpire = union([
  prism(crossingRing(1.16), z(35.30), z(39.80)),
  loft(crossingRing(1.11), 39.57, crossingRing(1.31), 40.0),
  hull([...ring3(crossingRing(1.31), z(40.0)), [10.59, -0.43, z(51.24)]]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inProfile = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.47 * depth : h]);
  const outProfile = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.25 : h]);
  return hull([...faceProfile(point, normal, inProfile, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outProfile, 0.15)]);
}

function pointedNiche(point, normal, width, sill, head, rise, depth = 0.31) {
  const half = width / 2;
  const spring = head - rise;
  const profile = [
    [-half, sill], [half, sill], [half, spring],
    [0.83 * half, spring + 0.46 * rise], [0.51 * half, spring + 0.76 * rise], [0, head],
    [-0.51 * half, spring + 0.76 * rise], [-0.83 * half, spring + 0.46 * rise], [-half, spring],
  ];
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}
function roundNiche(point, normal, radius, h, depth = 0.28) {
  return cutProfile(point, normal, circle([0, h], radius, 20), depth, () => true);
}

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.26),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head - reach * 1.32], [-half, head - reach * 1.32]], reach),
  ]);
}

const piers = [];
const ribs = [];
const openings = [];

for (const sign of [-1, 1]) {
  const outer = sign > 0 ? 9.82 : -10.68;
  const inner = sign > 0 ? 4.64 : -5.18;
  for (const x of [-21.0, -14.12, -7.28, -0.72]) {
    piers.push(buttress([x, outer], [0, sign], 1.01, 25.10, sign > 0 ? 1.18 : 1.41));
    ribs.push(hull([
      [x - 0.50, outer - sign * 0.72, z(20.64)], [x + 0.50, outer - sign * 0.72, z(20.64)],
      [x - 0.50, inner - sign * 0.33, z(21.33)], [x + 0.50, inner - sign * 0.33, z(21.33)],
      [x - 0.55, inner - sign * 0.37, z(28.67)], [x + 0.55, inner - sign * 0.37, z(28.67)],
      [x - 0.48, outer - sign * 0.48, z(24.63)], [x + 0.48, outer - sign * 0.48, z(24.63)],
    ]));
  }
  for (const x of [-24.43, -17.51, -10.75, -4.04, 2.58]) {
    piers.push(buttress([x, outer], [0, sign], 0.78, 21.46, 0.72));
  }
  for (const x of [-22.89, -19.34, -15.96, -12.54, -9.14, -5.71, -2.40, 0.97]) {
    openings.push(pointedNiche([x, outer], [0, sign], 1.64, 15.15, 20.89, 1.13, 0.51));
  }
  for (const x of [-17.62, -10.79, -4.05, 2.61]) {
    openings.push(pointedNiche([x, inner], [0, sign], 2.55, 25.25, 30.39, 1.62, 0.55));
  }
}

for (const [px, py, nx, ny] of [
  [6.55, -12.80, -0.75, -0.661], [9.42, -14.86, -0.28, -0.960], [12.29, -14.87, 0.36, -0.933], [14.99, -13.03, 0.78, -0.626],
  [6.66, 12.12, -0.72, 0.694], [9.35, 14.44, -0.36, 0.933], [12.54, 14.45, 0.35, 0.937], [15.03, 12.64, 0.72, 0.694],
]) {
  piers.push(buttress([px, py], [nx, ny], 1.08, 29.48, 0.95));
}

for (const [px, py, nx, ny] of [
  [7.88, -13.88, -0.54, -0.843], [10.85, -14.89, 0, -1], [13.55, -14.03, 0.56, -0.828],
  [7.94, 13.47, -0.54, 0.843], [10.93, 14.45, 0, 1], [13.76, 13.63, 0.56, 0.828],
]) {
  openings.push(pointedNiche([px, py], [nx, ny], 2.05, 16.74, 28.88, 1.40, 0.55));
}

for (let i = 0; i < apse.length - 1; i++) {
  const [x0, y0] = apse[i];
  const [x1, y1] = apse[i + 1];
  const dx = x1 - x0, dy = y1 - y0;
  const length = Math.hypot(dx, dy);
  const normal = [dy / length, -dx / length];
  openings.push(pointedNiche([(x0 + x1) / 2, (y0 + y1) / 2], normal, 1.48, 20.04, 29.27, 1.24, 0.50));
  if (i > 0) piers.push(buttress([x0, y0], normal, 0.93, 28.31, 0.78));
}

for (const sign of [-1, 1]) {
  const y = sign > 0 ? 10.41 : -10.41;
  for (const x of [18.25, 21.47, 23.65]) {
    openings.push(pointedNiche([x, y], [0, sign], 1.34, 15.39, 22.22, 0.91, 0.29));
  }
  openings.push(pointedNiche([-27.05, sign > 0 ? 10.23 : -10.32], [0, sign], 1.56, 15.33, 22.24, 1.18, 0.46));
}
for (const x of [18.03, 20.43, 22.87]) {
  openings.push(pointedNiche([x, 17.45], [0, 1], 1.20, 13.36, 16.95, 0.68, 0.37));
}
const s = Math.SQRT1_2;
for (const [x, nx] of [[-30.38, -s], [-21.92, s]]) {
  for (const [y, ny] of [[-5.06, -s], [3.89, s]]) {
    piers.push(buttress([x, y], [nx, ny], 1.18, 33.32, 0.73));
  }
}

for (const [nx, ny, dist] of [[-1, 0, 4.22], [1, 0, 4.22], [0, -1, 4.49], [0, 1, 4.49]]) {
  const upperFace = [towerCentre[0] + nx * dist, towerCentre[1] + ny * dist];
  const middleDist = ny ? 4.56 : 4.32;
  const middleFace = [towerCentre[0] + nx * middleDist, towerCentre[1] + ny * middleDist];
  for (const offset of [-1.47, 1.47]) {
    openings.push(
      pointedNiche([upperFace[0] - ny * offset, upperFace[1] + nx * offset], [nx, ny],
        2.27, 41.10, 47.64, 1.47, 0.65),
      pointedNiche([middleFace[0] - ny * offset, middleFace[1] + nx * offset], [nx, ny],
        1.83, 34.21, 40.05, 1.02, 0.44),
    );
  }
  const clock = [spireCentre[0] + nx * 3.43, spireCentre[1] + ny * 3.43];
  openings.push(roundNiche(clock, [nx, ny], 1.05, 50.07, 0.39));
}

openings.push(pointedNiche([-30.47, -0.60], [-1, 0], 4.65, 19.29, 31.32, 2.73, 0.66));
for (const y of [-1.79, 0.60]) {
  openings.push(pointedNiche([-30.47, y], [-1, 0], 1.95, 12.56, 17.51, 0.70, 0.53));
}
for (const y of [-3.88, 2.68]) {
  openings.push(pointedNiche([-30.47, y], [-1, 0], 1.22, 19.09, 31.40, 1.82, 0.37));
}
for (const sign of [-1, 1]) {
  const y = sign > 0 ? 4.00 : -5.20;
  openings.push(pointedNiche([-26.49, y], [0, sign], 2.94, 25.36, 31.34, 1.35, 0.54));
}

const solid = union([
  nave, ...aisles, ...aislesAtTower, ...transept, ...apsidioles, dayChapel, ...smallAnnexes,
  frontTower, crossingSpire, ...piers, ...ribs, ...roofDormers,
]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid, base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk", solid]],
  catalog: {
    name: "Sint Georgiusbasiliek (Almelo)",
    origin, xAxis, groundHeight: groundNap, groundOffsetMetres: 0,
    groundSamplePoints: [[-31, -7], [-14, -13], [-5, 12], [0, -16], [22, -12], [21, 19], [30, 0]],
    replacesBuildings: ["NL.IMBAG.Pand.0141100000019992"],
    description: "Driebeukige neogotische kruisbasiliek met zuidelijke fronttoren, hoge vieringruiter en veelhoekige koorsluiting.",
    realWorld: { schipnokM: z(ridge), torenspitsM: spireTop[2], vieringruiterM: z(51.24), ahnMaaiveldNAP: groundNap, lidarBekroningNAP: 83.874 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0141100000019992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/507692",
      "https://stjorisparochie.nl/pg08_basiliekbouwkundig/",
      "https://www.aartsbisdom.nl/st-georgiuskerk-almelo-verheven-tot-basiliek/",
      "https://commons.wikimedia.org/wiki/Category:Sint_Georgiusbasiliek,_Almelo",
    ],
  },
});
