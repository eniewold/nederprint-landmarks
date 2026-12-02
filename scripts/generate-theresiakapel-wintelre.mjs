// Theresiakapel, Wintelre. Lokale +X naar het noordnoordwesten.
import { downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'theresiakapel-wintelre';
const origin = [151781, 383788];
const angle = 110.41 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 21.49;
const base = -.45;
const z = nap => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, z(30));
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }
  return solid;
}

// Muren en vier schildvlakken in het gemeten dwarsprofiel.
const chapel = roofed([
  [-3.37, 3.02], [-3.39, -3.06], [3.44, -3.06], [3.45, 3.01],
], [
  [1.24, 0, 29.262], [-.011, -1.077, 28.894],
  [.006, 1.074, 29.245], [-1.257, -.002, 30.170],
]);

// De driehoekige daklichten staan op de gefotografeerde schilden.
const southwestDormer = roofed(rect(.16, .40, 1.71, 1.72), [
  [1.41, 0, 27.477], [-1.41, 0, 30.114],
], z(25.70));
const northeastDormer = roofed(rect(.63, -2.13, 2.08, -.87), [
  [1.30, 0, 26.699], [-1.30, 0, 30.222],
], z(25.70));
const northDormer = roofed(rect(1.70, -1.08, 2.89, .22), [
  [0, 1.41, 28.983], [0, -1.41, 27.770],
], z(25.70));

// Ondiepe nissen met een schuine retour boven de bovendorpel.
function recess([x, y], [nx, ny], width, sill, spring, tip, depth) {
  const half = width / 2;
  const outline = [
    [-half, sill], [half, sill], [half, spring],
    [.62 * half, spring + .58 * (tip - spring)], [0, tip],
    [-.62 * half, spring + .58 * (tip - spring)], [-half, spring],
  ];
  const section = (offset, drop) => outline.map(([cross, height], i) => [
    x + nx * offset - ny * cross,
    y + ny * offset + nx * cross,
    z(height - (i < 2 ? 0 : drop)),
  ]);
  return hull([...section(.25, 0), ...section(-depth, 1.55 * (.25 + depth))]);
}

const relief = [
  recess([.84, 3.02], [0, 1], 1.67, 21.49, 23.88, 24.62, .34),
  ...[-1.88, -.01, 1.83].map(y =>
    recess([-3.38, y], [-1, 0], .96, 22.56, 23.89, 24.50, .26)),
  ...[-1.73, .04, 1.81].map(x =>
    recess([x, -3.06], [0, -1], .91, 22.56, 23.82, 24.44, .23)),
  recess([.93, 1.72], [0, 1], .90, 27.14, 27.42, 28.21, .22),
];
const model = union([chapel, southwestDormer, northeastDormer, northDormer])
  .subtract(union(relief));
if (model.status() !== 'NoError' || model.decompose().length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten kapelvolume');
}
const overhangs = downFaces(model, base);
if (overhangs.length) throw new Error('Steile neerwaartse vlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk', model]],
  catalog: {
    name: 'Theresiakapel Wintelre',
    origin, xAxis,
    groundSamplePoints: [[-4,-2],[0,-4],[0,4],[4,-2],[4,2]],
    replacesBuildings: ['NL.IMBAG.Pand.0770100000009728'],
    description: 'Herbouwde bakstenen kapel met schildkap, driehoekige daklichten en spitsboognissen.',
    category: 'kerk',
  },
});
