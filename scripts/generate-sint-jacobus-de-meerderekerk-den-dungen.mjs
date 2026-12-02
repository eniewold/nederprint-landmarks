import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-jacobus-de-meerderekerk-den-dungen";
const origin = [153705, 408397];
const angle = -2.95 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.56;
const base = -0.42;
const z = (nap) => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, bottom, z(70)));
}

function alongX(ridgeY, ridgeNap, southSlope, northSlope = southSlope) {
  return [[0, southSlope, ridgeNap - southSlope * ridgeY],
    [0, -northSlope, ridgeNap + northSlope * ridgeY]];
}

function alongY(ridgeX, ridgeNap, slope) {
  return [[slope, 0, ridgeNap - slope * ridgeX], [-slope, 0, ridgeNap + slope * ridgeX]];
}

// Een dakvlak langs een afgeschuinde koorzijde loopt van de gootlijn tot het
// uiteinde van de nok. Elk schild heeft zijn eigen doorlopende helling.
function endHips(edges, [rx, ry], eaveNap, ridgeNap) {
  return edges.slice(1).map(([x1, y1], i) => {
    const [x0, y0] = edges[i];
    const nx = y0 - y1, ny = x1 - x0;
    const distance = nx * (rx - x0) + ny * (ry - y0);
    const k = (ridgeNap - eaveNap) / distance;
    return [k * nx, k * ny, eaveNap - k * (nx * x0 + ny * y0)];
  });
}

// De zes traveeën van het schip en de lagere zijbeuken. Beide zijbeuken
// krijgen een eigen schuin afgesneden westgevel en doorlopende lessenaarkap.
const nave = roofed(rect(-23.19, -4.54, 6.29, 5.31), alongX(0.34, 28.02, 1.625, 1.56));
const northAisle = roofed([
  [-23.27, 4.93], [-2.46, 5.19], [-2.38, 9.56], [-20.48, 9.56], [-23.27, 7.12],
], [[0, -0.89, 21.97]]);
const southAisle = roofed([
  [-23.79, -4.21], [-2.46, -4.30], [-2.50, -8.87], [-17.79, -8.79], [-23.79, -4.66],
], [[0, 0.815, 20.86]]);
const baptistry = roofed([
  [-28.43, 3.64], [-22.11, 3.64], [-22.11, 6.88], [-23.32, 7.18], [-28.43, 7.18],
], [...alongX(5.41, 12.59, 1.30), [1.32, 0, 47.96]]);

// De lage transeptarmen eindigen aan weerszijden in een afgeschuind koor.
// Hun nokken sluiten tegen het hogere hoofdschip aan.
const southEnd = [[6.66, -12.56], [4.16, -14.16], [0.20, -14.16], [-2.56, -12.62]];
const northEnd = [[-2.56, 13.95], [0.56, 15.53], [3.65, 15.53], [6.63, 13.57]];
const southTransept = roofed([
  [-2.56, -2.76], [6.66, -2.76], ...southEnd,
], [...alongY(2.15, 23.12, 1.46), ...endHips(southEnd, [2.15, -9.74], 16.02, 23.12)]);
const northTransept = roofed([
  [6.63, 3.78], [-2.56, 3.78], ...northEnd,
], [...alongY(2.15, 23.12, 1.47), ...endHips(northEnd, [2.15, 10.85], 16.45, 23.12)]);

// Het oudere priesterkoor en de twee zijkapellen van Cuypers.
const choirEnd = [[16.71, -4.61], [19.10, -3.72], [21.52, -1.12], [21.52, 3.11], [18.43, 5.29], [16.73, 5.94]];
const choir = roofed([
  [5.87, 5.94], [5.87, -4.61], ...choirEnd,
], [...alongX(0.55, 23.40, 1.45, 1.39), ...endHips(choirEnd, [16.79, 0.55], 15.89, 23.40)]);
const northChapelEnd = [[15.13, 5.77], [17.71, 6.82], [18.56, 8.73], [18.51, 9.60], [17.72, 12.09], [15.02, 13.65]];
const northChapel = roofed([
  [6.44, 13.65], [6.44, 5.77], ...northChapelEnd,
], [...alongX(9.10, 15.99, 1.31, 1.17), ...endHips(northChapelEnd, [15.13, 9.1], 10.72, 15.99)]);

const southChapel = roofed([
  [6.55, -12.92], [16.31, -12.92], [19.59, -9.82],
  [19.71, -6.40], [17.13, -4.37], [6.55, -4.37],
], [...alongX(-8.04, 15.97, 1.08, 1.40), [-1.25, 0, 35.59]]);
const southGables = [8.14, 11.68, 15.13].map((x) =>
  roofed(rect(x - 1.66, -12.92, x + 1.66, -8.67), alongY(x, 13.51, 1.20)));

// De aan het koor verbonden voormalige congregatiekapel vormt de oostelijke
// sacristie. Zij heeft een eigen schildkap, met lagere verbindingsbouw.
const westLink = prism([
  [17.36, -4.31], [20.48, -5.77], [21.14, -5.77], [23.19, -6.38],
  [24.12, -3.14], [23.88, 4.27], [22.03, 3.15], [21.51, 3.63],
  [21.64, 4.58], [18.86, 6.27], [17.17, 5.68],
], base, z(8.57));
const sacristyWest = [[24.41, 4.35], [22.15, 2.88], [22.19, -0.70], [24.11, -3.18]];
const sacristyEast = [[32.13, -3.12], [34.85, -0.62], [34.85, 2.32], [32.86, 4.35]];
const sacristy = roofed([
  ...sacristyWest, ...sacristyEast,
], [...alongX(0.66, 17.02, 1.18, 1.24),
    ...endHips(sacristyWest, [26.65, 0.66], 12.18, 17.02),
    ...endHips(sacristyEast, [30.59, 0.66], 12.23, 17.02)]);
const sideEntrances = [
  roofed([[-7.61, -8.65], [-2.54, -8.65], [-2.54, -12.70], [-5.24, -12.81], [-7.61, -10.52]],
    alongY(-4.84, 11.91, 1.10)),
  roofed([[-7.53, 9.54], [-2.51, 9.54], [-2.50, 14.19], [-5.30, 13.69], [-7.53, 11.89]],
    alongY(-6.20, 12.83, 1.08)),
  roofed(rect(15.96, 7.90, 19.57, 10.79), alongX(9.33, 13.66, 1.30)),
];

const tower = { x: -26.79, y: 0.16 };
function square(x, y, halfX, halfY = halfX) {
  return rect(x - halfX, y - halfY, x + halfX, y + halfY);
}
function octagon(x, y, apothem) {
  const corner = apothem * Math.tan(Math.PI / 8);
  return [[-corner, -apothem], [corner, -apothem], [apothem, -corner], [apothem, corner],
    [corner, apothem], [-corner, apothem], [-apothem, corner], [-apothem, -corner]]
    .map(([u, v]) => [x + u, y + v]);
}
function loft(parts) {
  return hull(parts.flatMap(([ring, height]) => ring3(ring, z(height))));
}
const towerLower = square(tower.x, tower.y + 0.15, 3.69, 3.70);
const towerMid = square(tower.x, tower.y + 0.12, 3.48, 3.50);
const towerBell = square(tower.x, tower.y + 0.08, 3.38, 3.43);
const towerRail = square(tower.x, tower.y + 0.08, 3.65, 3.68);
const towerBody = [
  prism(towerLower, base, z(13.45)),
  prism(towerMid, z(13.38), z(29.72)),
  prism(towerBell, z(29.66), z(39.08)),
  loft([[towerBell, 38.12], [towerRail, 38.48], [towerRail, 39.25]]),
];
const towerSpire = hull([
  ...ring3(octagon(tower.x, tower.y, 3.14), z(39.04)),
  [tower.x, tower.y, z(62.00)],
]);
const squareCornerSpire = (x, y) => union([
  loft([[square(x, y, 0.20), 35.22], [square(x, y, 0.50), 36.31]]),
  prism(square(x, y, 0.48), z(36.28), z(40.49)),
  loft([[square(x, y, 0.45), 39.99], [square(x, y, 0.54), 40.18],
    [square(x, y, 0.54), 40.53]]),
  hull([...ring3(square(x, y, 0.53), z(40.48)), [x, y, z(44.18)]]),
]);
const cornerSpirelets = [-1, 1].flatMap((a) => [-1, 1].map((b) =>
  squareCornerSpire(tower.x + a * 3.06, tower.y + b * 3.03)));

const stairCenter = [tower.x + 0.05, -3.61];
const stairFeet = octagon(...stairCenter, 1.37);
const stairTower = union([
  prism(stairFeet, base, z(25.01)),
  hull([...ring3(stairFeet, z(24.93)), [...stairCenter, z(29.35)]]),
]);

function pier([x, y], direction, width, reach, kneeNap, topNap) {
  const n = Math.hypot(...direction), nx = direction[0] / n, ny = direction[1] / n;
  const edge = [[-0.31, base], [reach, base], [reach, z(kneeNap - 0.52)],
    [reach - 0.27, z(kneeNap)], [reach - 0.27, z(topNap - 0.7)], [-0.31, z(topNap + 0.16)]];
  return hull(edge.flatMap(([depth, h]) => [-width / 2, width / 2].map((s) =>
    [x + nx * depth - ny * s, y + ny * depth + nx * s, h])));
}
const piers = [];
for (const x of [-18.27, -13.49, -8.16, -3.02]) {
  piers.push(pier([x, 9.55], [0, 1], 0.95, 0.48, 9.00, 12.45));
  piers.push(pier([x, -8.81], [0, -1], 0.95, 0.65, 8.85, 12.10));
}
for (const [x, y, nx, ny] of [
  [-2.56, -12.60, -0.86, -0.5], [0.20, -14.16, -0.4, -0.91],
  [4.16, -14.16, 0.4, -0.91], [6.66, -12.57, 0.86, -0.5],
  [-2.56, 13.93, -0.86, 0.5], [0.56, 15.53, -0.4, 0.91],
  [3.65, 15.53, 0.4, 0.91], [6.63, 13.56, 0.86, 0.50],
]) piers.push(pier([x, y], [nx, ny], 1.01, 0.91, 10.47, 15.12));
for (const x of [6.89, 10.14, 13.85]) {
  piers.push(pier([x, 13.63], [0, 1], 0.91, 0.71, 8.63, 10.66));
}
for (const x of [6.58, 9.91, 13.40]) {
  piers.push(pier([x, -12.92], [0, -1], 0.91, 0.62, 8.49, 11.06));
}
piers.push(pier([16.67, -12.58], [0.66, -0.75], 0.91, 0.62, 8.49, 11.06));
piers.push(pier([16.47, 12.82], [0.50, 0.86], 0.91, 0.71, 8.63, 10.66));
for (const x of [26.58, 29.60, 32.60]) {
  piers.push(pier([x, 4.35], [0, 1], 0.93, 0.67, 9.43, 12.03));
  piers.push(pier([x, -3.15], [0, -1], 0.93, 0.62, 9.40, 12.01));
}
for (const [a, b] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
  const cx = tower.x + a * 3.45;
  const cy = tower.y + b * 3.55;
  piers.push(pier([cx, cy], [a, 0], 0.98, 1.07, 15.3, 37.64));
  piers.push(pier([cx, cy], [0, b], 0.98, 0.94, 15.3, 37.64));
}

function recess([x, y], [nx, ny], front, back, depth) {
  const points = (profile, d) => profile.map(([s, nap]) =>
    [x + nx * d - ny * s, y + ny * d + nx * s, z(nap)]);
  return hull([...points(front.map(([s, h]) => [s, h + 0.20]), 0.16), ...points(front, 0), ...points(back, -depth)]);
}
function arch(at, normal, width, low, shoulder, apex, depth = 0.32) {
  const h = width / 2;
  const profile = (drop) => [[-h, low], [h, low], [h, shoulder - drop],
    [h * 0.72, (shoulder + apex) / 2 - drop], [0, apex - drop],
    [-h * 0.72, (shoulder + apex) / 2 - drop], [-h, shoulder - drop]];
  return recess(at, normal, profile(0), profile(1.17 * depth), depth);
}
function dial(at, normal, height, radius, depth) {
  return recess(at, normal, circle([0, height], radius, 20),
    circle([0, height], radius - 1.19 * depth, 20), depth);
}

const cuts = [
  arch([-30.48, 0.31], [-1, 0], 2.61, 5.51, 9.35, 10.92, 0.42),
  arch([-30.48, 0.31], [-1, 0], 3.28, 12.64, 18.42, 21.04, 0.35),
  arch([-28.43, 5.48], [-1, 0], 1.17, 7.37, 9.28, 10.22),
  arch([-4.78, -12.79], [0, -1], 1.34, 5.57, 7.37, 8.94),
  arch([-5.96, 13.22], [-0.69, 0.72], 1.09, 5.60, 7.37, 8.61),
  arch([34.85, 0.82], [1, 0], 1.93, 8.40, 11.00, 12.24),
];
for (const [side, y, facade, low, spring, tip] of [
  [-1, -8.81, -4.54, 8.06, 11.44, 12.91], [1, 9.55, 5.31, 8.06, 11.46, 12.95],
]) {
  for (const x of [-15.89, -11.12, -5.95]) cuts.push(arch([x, y], [0, side], 2.06, low, spring, tip));
  for (const x of [-18.38, -13.88, -9.34, -4.81]) {
    cuts.push(arch([x, facade], [0, side], 1.54, 17.52, 18.63, 19.74, 0.27));
  }
}
for (const t of [-1, 1]) {
  for (const x of [-29.05, -24.44]) {
    cuts.push(arch([x, tower.y + 0.15 + t * 3.70], [0, t], 1.23, 7.80, 11.22, 12.64));
    cuts.push(arch([x, tower.y + 0.12 + t * 3.50], [0, t], 1.18, 14.32, 19.43, 20.98));
    cuts.push(arch([x, tower.y + 0.12 + t * 3.50], [0, t], 1.24, 22.50, 27.29, 28.89));
  }
}
const faceAxes = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const clockGables = [];
const spireDormers = [];
for (const [nx, ny] of faceAxes) {
  const ox = tower.x + nx * 3.38, oy = tower.y + 0.08 + ny * 3.43;
  for (const j of [-1, 0, 1]) {
    const shift = j * 1.73;
    const at = [ox - ny * shift, oy + nx * shift];
    cuts.push(arch(at, [nx, ny], j ? 1.12 : 1.48, 30.48, 35.86, j ? 37.03 : 37.62, 0.44));
  }
  if (nx === -1) {
    for (const j of [-1, 0, 1]) {
      cuts.push(arch([tower.x - 3.48, tower.y + 0.12 - j * 1.81], [-1, 0],
        j ? 1.05 : 1.70, 22.35, 27.37, j ? 28.69 : 29.03, 0.34));
    }
  }
  const ridgePoint = (s, depth, nap) =>
    [tower.x - ny * s + nx * depth, tower.y + nx * s + ny * depth, z(nap)];
  // Vier spitsgeveltjes met diepe klokcirkel, één per zijde van de naald.
  clockGables.push(hull([
    ridgePoint(-1.26, 3.33, 38.08), ridgePoint(1.26, 3.33, 38.08),
    ridgePoint(0, 3.33, 42.64), ridgePoint(0, 1.54, 42.64),
    ridgePoint(-1.30, 1.20, 38.01), ridgePoint(1.30, 1.20, 38.01),
  ]));
  cuts.push(dial([tower.x + nx * 3.33, tower.y + ny * 3.33], [nx, ny], 39.64, 0.84, 0.27));
  // De kleine leien dakkapellen steken aan de voet uit de spits. De oplopende
  // voet blijft in de doorlopende achtzijdige naald verankerd.
  spireDormers.push(hull([
    ridgePoint(-0.49, 2.46, 44.26), ridgePoint(0.49, 2.46, 44.26),
    ridgePoint(-0.49, 2.61, 45.01), ridgePoint(0.49, 2.61, 45.01),
    ridgePoint(0, 2.53, 47.22), ridgePoint(0, 1.32, 47.22),
  ]));
}
for (const [x, y, nx, ny] of [
  [2.16,-14.16,0,-1], [-1.01,-13.48,-0.48,-0.877], [5.39,-13.37,0.54,-0.84],
  [2.08,15.53,0,1], [-1.01,14.74,-0.45,0.893], [5.08,14.58,0.55,0.835],
]) cuts.push(arch([x, y], [nx, ny], 2.08, 8.32, 12.71, 14.97, 0.36));
for (const x of [8.14, 11.68, 15.13]) {
  cuts.push(arch([x, -12.92], [0, -1], 2.13, 7.20, 10.55, 12.42));
}
for (const x of [8.43, 11.96, 14.81]) {
  cuts.push(arch([x, 13.65], [0, 1], 1.80, 7.46, 9.65, 10.66));
}
for (const [x, y, nx, ny] of [[21.52, 0.98, 1, 0], [20.25,-2.41,0.732,-0.681], [19.97,4.22,0.573,0.820]]) {
  cuts.push(arch([x,y], [nx,ny], 1.80, 10.11, 13.35, 15.25, 0.33));
}
for (const x of [25.43, 28.16, 31.25]) {
  cuts.push(arch([x, 4.35], [0, 1], 1.42, 7.47, 10.37, 11.49));
  cuts.push(arch([x, -3.17], [0, -1], 1.42, 7.47, 10.37, 11.49));
}

const church = union([
  nave, northAisle, southAisle, baptistry, southTransept, northTransept, choir,
  northChapel, southChapel, ...southGables, westLink, sacristy, ...sideEntrances,
  ...towerBody, towerSpire, ...cornerSpirelets, stairTower, ...piers, ...clockGables, ...spireDormers,
]).subtract(union(cuts)).simplify(0.003);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0845100000004607";
await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Jacobus de Meerderekerk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-32.4,1],[-28,-5.7],[-13,-10.7],[1,-16.3],[1,17.1],[12,15.2],[22,6.1],[36.4,1.35]],
    replacesBuildings: [bag],
    description: "Laatgotisch schip, lage transeptarmen en koorkapellen met neogotische westtoren. +X loopt van het westportaal naar de oostelijke sacristie.",
    realWorld: { groundNapM: groundNap, naveRidgeNapM: 28.02, choirRidgeNapM: 23.4, spireTipNapM: 62.0 },
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/14191",
      "https://www.heiligemichael.nl/algemene-informatie/geschiedenis/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Jacobus_de_Meerderekerk_(Den_Dungen)",
    ],
  },
});
