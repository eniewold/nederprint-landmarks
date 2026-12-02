// BAG-omtrek, AHN6 en bronfoto’s van de Posthoornkerk, Haarlemmerstraat 124–126.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'posthoornkerk-amsterdam';
const origin = [121187, 488273];
const angle = Math.atan2(0.74, 0.67);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.25;
const base = 0;
const nap = z => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 67);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function taper(lower, upper, low, high) {
  return hull([...ring3(lower, nap(low)), ...ring3(upper, nap(high))]);
}

function curvedRoof(outline, centre, ridge, pitch) {
  const planes = outline.map(([x, y], i) => {
    const [ex, ey] = outline[(i + 1) % outline.length];
    const length = Math.hypot(ex - x, ey - y);
    const a = pitch * (y - ey) / length;
    const b = pitch * (ex - x) / length;
    return [a, b, ridge - a * centre[0] - b * centre[1]];
  });
  return roofed(outline, planes);
}

const centralRidge = 28.95;
const nave = roofed([[-20.6, -4.46], [14.5, -4.94], [14.5, 3.78], [-20.6, 4.27]],
  [[0.0216, 1.49, 28.52], [-0.0216, -1.49, 29.38]]);
const leftAisle = roofed([[-18.8, 3.82], [10.33, 3.68], [10.34, 8.53], [-18.8, 8.91]],
  [[-0.007, -0.46, 20.50]]);
const rightAisle = roofed([[-18.9, -7.76], [10.45, -8.63], [10.45, -4.03], [-18.9, -3.76]],
  [[-0.016, 0.42, 20.64]]);

// Het hoge westtransept en de lagere westelijke zijkapellen.
const westCross = roofed(rect(-17.7, -7.72, -10.58, 8.78),
  [[1.50, 0, 50.95], [-1.50, 0, 7.45]]);
const leftWestChapel = roofed([[-10.26, 7.02], [-2.7, 7.18], [-2.73, 8.72],
  [-1.45, 9.91], [-1.40, 11.15], [-2.72, 11.91], [-2.73, 12.77], [-10.26, 12.77]],
  [[0.91, 0, 24.7], [-0.91, 0, 12.95], [0, -0.55, 24.12]]);
const rightWestChapel = roofed([[-10.58, -12.34], [-10.56, -12.80], [-3.02, -13.01],
  [-3.03, -12.53], [-2.41, -12.31], [-1.90, -11.92], [-1.50, -11.98],
  [-1.46, -7.49], [-10.58, -7.55]],
  [[0.88, 0, 24.09], [-0.88, 0, 12.62], [0, 0.61, 25.15]]);
const southAnnex = roofed([[-1.49, -13.26], [13.13, -13.62], [13.13, -8.08],
  [-1.48, -7.74]], [[0, 0.014, 5.34]]);
const southEastAnnex = roofed([[13.02, -13.56], [21.93, -13.68], [21.98, -9.50],
  [23.38, -8.90], [23.42, -7.31], [13.02, -7.24]],
  [[-0.030, 0.51, 16.65], [-0.69, -0.54, 18.46]]);

// De drie grotere veelhoekige lobben aan de viering.
// De binnenste dakvoet overlapt de achtzijdige viering, zodat de aansluiting één doorlopende kap vormt.
const northArm = curvedRoof([[9.25, 3.32], [17.90, 3.13], [18.62, 9.51],
  [16.53, 11.85], [10.61, 11.94], [10.34, 11.61], [10.35, 10.48],
  [9.25, 10.51]], [14.50, 7.42], 28.78, 1.34);
const southArm = curvedRoof([[10.43, -9.45], [12.10, -12.10], [14.94, -12.12],
  [17.57, -10.62], [18.94, -8.91], [18.81, -4.49], [10.34, -4.33]],
  [14.76, -8.05], 28.83, 1.35);
const eastChoir = curvedRoof([[16.30, -4.31], [23.84, -4.45], [24.70, -4.15],
  [26.13, -2.35], [26.30, 0.42], [26.19, 0.86], [24.87, 2.66], [23.96, 3.26],
  [16.47, 3.63]], [21.00, -0.65], centralRidge, 1.24);
const eastChapelNorth = curvedRoof([[18.48, 3.28], [23.94, 3.07], [24.78, 4.28],
  [24.78, 6.13], [24.06, 7.14], [18.48, 7.21]], [20.33, 5.02], 16.09, 0.64);
const eastChapelSouth = curvedRoof([[19.32, -9.56], [21.99, -9.52], [23.50, -8.84],
  [24.57, -7.50], [24.64, -6.01], [23.79, -4.52], [19.25, -4.33]],
  [21.36, -6.65], 15.26, 0.67);

const crossingCore = roofed(rect(9.70, -4.65, 18.20, 4.12),
  [[0, 0.41, 24.00], [0, -0.49, 23.66]]);
const sacristyJoin = roofed(rect(17.80, -8.13, 21.63, -4.02),
  [[0.08, 0.26, 13.95]]);
const crossingX = 14.47;
const crossingY = -0.75;
const crossingRing = radius => circle([crossingX, crossingY], radius, 8, Math.PI / 8);
const crossing = union([
  taper(crossingRing(4.79), crossingRing(4.75), groundNap, 35.32),
  taper(crossingRing(4.70), crossingRing(4.87), 35.02, 35.44),
  taper(crossingRing(4.87), crossingRing(4.87), 35.44, 35.68),
  taper(crossingRing(4.80), crossingRing(0.44), 35.58, 54.38),
  taper(crossingRing(0.44), crossingRing(0.23), 54.37, 56.0),
]);
const octagon = (x, y, radius) => circle([x, y], radius, 8, Math.PI / 8);
const staircase = (x, y, r, shoulder, peak) => union([
  taper(octagon(x, y, r), octagon(x, y, r), groundNap, shoulder),
  taper(octagon(x, y, r - 0.05), octagon(x, y, r + 0.12), shoulder - 0.25, shoulder),
  taper(octagon(x, y, r + 0.12), octagon(x, y, 0.12), shoulder, peak),
]);

const entrance = roofed([[-25.38, -2.81], [-24.30, -2.86], [-24.43, -2.95],
  [-18.82, -3.46], [-18.82, 4.01], [-24.11, 3.77], [-25.22, 3.75]],
  [[0, 1.49, 27.93], [0, -1.49, 29.17]]);
function tower(x, y, west, east, south, north) {
  const foot = rect(west, south, east, north);
  const drum = octagon(x, y, 1.39);
  const finial = octagon(x, y, 0.43);
  const body = prism(foot, base, nap(38.08));
  const gables = [
    roofed(rect(west + 0.01, south + 0.08, west + 1.32, north - 0.08),
      [[0, 1.26, 41.07 - 1.26 * y], [0, -1.26, 41.07 + 1.26 * y]], nap(36.0)),
    roofed(rect(east - 1.32, south + 0.08, east - 0.01, north - 0.08),
      [[0, 1.26, 41.07 - 1.26 * y], [0, -1.26, 41.07 + 1.26 * y]], nap(36.0)),
  ];
  return union([
    body, ...gables,
    taper(foot, drum, 37.84, 52.96),
    taper(drum, octagon(x, y, 1.55), 52.80, 53.42),
    taper(octagon(x, y, 1.55), octagon(x, y, 1.54), 53.42, 54.27),
    taper(octagon(x, y, 1.54), finial, 54.27, 63.53),
    taper(finial, octagon(x, y, 0.22), 63.53, 66.90),
  ]);
}
const towers = [
  tower(-21.05, 6.16, -24.21, -17.48, 2.62, 8.96),
  tower(-21.20, -5.40, -24.47, -17.52, -7.69, -2.17),
];

// De lage entree-uitbouw en het gemetselde fronton boven het portaal.
const porch = roofed(rect(-25.64, -1.30, -24.90, 2.15),
  [[0, 1.15, 11.83], [0, -1.15, 12.81]]);
const entranceGable = roofed(rect(-25.49, -2.97, -24.98, 3.88),
  [[0, 1.37, 27.50], [0, -1.37, 28.72]]);

function recess(point, normal, width, foot, head, depth, crown = 0.80) {
  const tangent = [-normal[1], normal[0]];
  return hull([-depth, 0.22].flatMap(d => [
    [-width / 2, foot + Math.min(width / 2, 0.44)], [0, foot],
    [width / 2, foot + Math.min(width / 2, 0.44)], [width / 2, head - crown],
    [0, head], [-width / 2, head - crown],
  ].map(([s, h]) => [point[0] + normal[0] * d + tangent[0] * s,
    point[1] + normal[1] * d + tangent[1] * s, nap(h)])));
}

function band(west, east, south, north, low, radius) {
  const inner = rect(west + 0.05, south + 0.05, east - 0.05, north - 0.05);
  const outer = rect(west - radius, south - radius, east + radius, north + radius);
  return union([taper(inner, outer, low, low + radius + 0.08),
    taper(outer, outer, low + radius + 0.08, low + radius + 0.25)]);
}

const mouldings = [[-24.21, -17.48, 2.62, 8.96], [-24.47, -17.52, -7.69, -2.17]]
  .flatMap(edges => [19.9, 29.10, 36.87].map(z => band(...edges, z, 0.23)));

const recesses = [
  ...[-1.58, 0.45, 2.48].map((y, i) => recess([-25.49, y],
    [-1, 0], 1.34, 11.25, i === 1 ? 21.3 : 18.65, 0.48, 1.11)),
  recess([-25.64, 0.43], [-1, 0], 1.55, 3.03, 9.55, 0.49, 1.40),
];
for (const [west, y, south, north] of [[-24.21, 5.78, 2.62, 8.96], [-24.47, -4.93, -7.69, -2.17]]) {
  recesses.push(
    recess([west, y], [-1, 0], 2.4, 5.45, 18.12, 0.62, 1.70),
    recess([west, y], [-1, 0], 1.72, 21.30, 28.04, 0.49, 1.13),
    ...[-1.30, 0, 1.30].map(d => recess([west, y + d], [-1, 0], 0.84, 30.15, 36.13, 0.50, 0.85)),
    ...[-0.65, 0.65].map(d => recess([west, y + d], [-1, 0], 0.56, 38.05, 39.98, 0.28, 0.53)),
  );
  for (const [edge, side] of [[south, -1], [north, 1]]) {
    recesses.push(recess([-21.0, edge], [0, side], 1.82, 21.08, 27.73, 0.48, 1.21),
      ...[-1.19, 0, 1.19].map(d => recess([-21.0 + d, edge], [0, side],
        0.73, 30.02, 35.89, 0.50, 0.74)));
  }
}

const buttresses = [];
for (const side of [-1, 1]) {
  const naveFace = x => side > 0 ? 4.03 - 0.014 * x : -4.73 - 0.014 * x;
  const aisleFace = x => side > 0 ? 8.68 - 0.011 * x : -8.31 - 0.027 * x;
  for (const x of [-7.72, -2.08, 3.57, 8.97]) {
    const y = naveFace(x);
    const aw = aisleFace(x);
    const rim = (width, low, high) => {
      const coords = [side * low, side * high].sort((a, b) => a - b);
      return rect(x - width / 2, coords[0], x + width / 2, coords[1]);
    };
    buttresses.push(taper(rim(0.80, Math.abs(y) - 0.45, Math.abs(aw) - 0.19),
      rim(0.65, Math.abs(y) - 0.30, Math.abs(y) + 0.28), 16.29, 22.14));
  }
  for (const x of [-5.87, -0.24, 5.52]) {
    const n = [0, side];
    for (const [dx, width, top] of [[-1.10, 0.74, 21.23], [0, 1.01, 22.08], [1.10, 0.74, 21.23]]) {
      recesses.push(recess([x + dx, naveFace(x + dx)], n, width, 18.55, top, 0.38, 0.65));
    }
  }
  for (const x of [-0.24, 5.52]) {
    recesses.push(recess([x, aisleFace(x)], [0, side], 2.48, 6.35, 14.75, 0.62, 1.47));
  }
}

function polygonRecesses(outline, edges, foot, head, width) {
  for (const i of edges) {
    const [x, y] = outline[i];
    const [ex, ey] = outline[(i + 1) % outline.length];
    const length = Math.hypot(ex - x, ey - y);
    recesses.push(recess([(x + ex) / 2, (y + ey) / 2],
      [(ey - y) / length, (x - ex) / length], width, foot, head, 0.55, 1.18));
  }
}

polygonRecesses([[23.84, -4.45], [24.70, -4.15], [26.13, -2.35],
  [26.30, 0.42], [26.19, 0.86], [24.87, 2.66], [23.96, 3.26]], [1, 2, 4], 6.95, 22.43, 1.49);
polygonRecesses([[17.90, 3.55], [18.62, 9.51], [16.53, 11.85],
  [10.61, 11.94], [10.34, 11.61]], [1, 2], 8.36, 20.83, 1.40);
polygonRecesses([[10.43, -9.45], [12.10, -12.10], [14.94, -12.12],
  [17.57, -10.62], [18.94, -8.91]], [1, 2, 3], 8.24, 20.51, 1.38);
polygonRecesses(crossingRing(4.75), [0, 1, 2, 3, 4, 5, 6, 7], 30.52, 34.58, 1.26);

// Kleine gemetselde dakkapellen aan drie traveeën per dakhelft.
const dormers = [-5.47, 0.28, 6.12].flatMap(x => [-1, 1].map(side => {
  const [y1, y2] = side < 0 ? [-3.41, -1.34] : [1.33, 3.23];
  return roofed(rect(x - 0.57, y1, x + 0.57, y2),
    [[0.91, 0.55 * side, 26.94 - 0.91 * x], [-0.91, 0.55 * side, 26.94 + 0.91 * x]],
    nap(23.01));
}));

const church = union([nave, leftAisle, rightAisle, westCross, leftWestChapel,
  rightWestChapel, southAnnex, southEastAnnex, northArm, southArm, eastChoir,
  eastChapelNorth, eastChapelSouth, crossingCore, sacristyJoin, crossing, staircase(10.43, -9.03, 1.31, 21.36, 25.0),
  staircase(10.0, 8.51, 1.08, 19.90, 22.18), entrance, porch, entranceGable,
  ...towers, ...mouldings, ...buttresses, ...dormers]).subtract(union(recesses));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten verbonden gebouw');
}
const overhangs = downFaces(church, base);
if (overhangs.length) throw new Error('Neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Posthoornkerk (Amsterdam)',
    origin, xAxis, groundOffsetMetres: -0.11,
    groundSamplePoints: [[-28, 0], [-27, -3], [-27, 4], [-26, 7], [1, -14],
      [9, 14], [11, -14], [27, 1], [28, -1], [27, -6]],
    replacesBuildings: ['NL.IMBAG.Pand.0363100012167529'],
    description: 'Posthoornkerk van Pierre Cuypers met een dubbel torenfront aan de Haarlemmerstraat en een klaverbladvormige achterpartij onder een achtzijdige vieringtoren.',
    realWorld: {
      naveRidgeMetresAboveNap: 28.70, estimatedFrontSpiresMetresAboveNap: 66.90,
      estimatedCrossingSpireMetresAboveNap: 56.0, referenceGroundMetresAboveNap: groundNap,
    },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167529',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/31822cd6-7de7-5eea-8252-b44069b0bd1d',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/1289',
      'https://stadsherstel.nl/monumenten/de-posthoornkerk/',
      'https://stadsherstel.nl/wp-content/uploads/2020/04/Posthoornkerk-Plattegrond-maten-en-namen.pdf',
      'https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=4006',
      'https://amsterdamopdekaart.nl/1850-1940/Haarlemmerstraat/Posthoornkerk',
    ],
  },
});
