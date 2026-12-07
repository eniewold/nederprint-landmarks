import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-maartenskapel-utrecht';
const origin = [137136, 455725];
const angle = 30.70 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.91;
const base = -.67;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0344100000014792';

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, floor, relative(20)));
}

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function frontY(x) {
  return 17.80 + (x + 11.17) * .13 / 23.14;
}

function frame(x0, x1, back, front) {
  return [[x0, back], [x1, back], [x1, front], [x0, front]]
    .map(([x, depth]) => [x, frontY(x) + depth]);
}

function band(x0, x1, projection, sill, top) {
  return hull([
    ...ring3(frame(x0, x1, -.36, -.16), relative(sill)),
    ...ring3(frame(x0, x1, -.32, projection), relative(top - .14)),
    ...ring3(frame(x0, x1, -.32, projection), relative(top)),
  ]);
}

function recess(x, profile, inside, outside) {
  return hull(profile.flatMap(([lateral, nap, header]) => [inside, outside].map(depth => [
    x + lateral, frontY(x + lateral) + depth,
    relative(nap + (header ? 1.24 * depth : 0)),
  ])));
}

function window(x, width, sill, head, depth = .34) {
  const r = width / 2;
  return recess(x, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], -depth, .78);
}

function portal(x, width, sill, spring, tip, inside, outside) {
  const r = width / 2;
  const shoulder = spring + .74 * (tip - spring);
  return recess(x, [[-r, sill], [r, sill], [r, spring, true], [.62*r, shoulder, true],
    [0, tip, true], [-.62*r, shoulder, true], [-r, spring, true]], inside, outside);
}

// Street roof, second parallel gable and lower flat wing.
const streetHouse = roofed([[-11.17, 10.36], [1.01, 10.49], [1.02, 10.85],
  [11.51, 10.85], [11.97, 17.93], [-11.17, 17.80]],
  [[.019, -1.324, 35.006], [-.019, 1.408, -4.029]]);
const roofTerrace = roofed([[8.17, 12.21], [8.62, 10.95], [11.56, 11.06],
  [11.77, 14.53], [7.95, 14.39]], [[-.002, .046, 14.895]]);
const secondGable = roofed([[-11.25, 5.84], [-6.97, 5.84], [-2.26, 6.05],
  [-2.06, 10.72], [-8.68, 10.93], [-11.18, 10.61]],
  [[-.021, -1.164, 23.739], [-.008, 1.185, 3.87], [-1.14, .086, 7.905]]);
const sideWing = roofed([[-11.50, 1.18], [-6.86, .92], [-6.97, 5.98], [-6.69, 7.49],
  [-11.23, 7.56]], [[.023, -.026, 6.17]]);
const raisedGardenWall = roofed([[-11.49, 1.18], [-8.22, 1.0], [-8.20, 1.67], [-11.47, 1.8]],
  [[-.009, -.494, 8.275]]);

// High courtyard block with its two measured lower extensions.
const courtyard = roofed([[-1.11, -1.45], [5.67, -1.55], [5.92, 6.79],
  [11.37, 6.78], [11.67, 13.01], [-.94, 12.35]],
  [[-.037, 0, 13.352], [1.669, -.019, 12.302], [.002, 1.516, 12.594]]);
const courtyardEastSlope = roofed([[3.80, -1.42], [6.02, -1.63],
  [5.92, 7.16], [3.73, 8.05]], [[-.037, 0, 13.352], [-1.658, -.033, 19.886]]);
const courtyardSouthSlope = roofed([[3.76, 6.75], [11.41, 6.78], [11.42, 8.05], [3.72, 8.07]],
  [[-.037, 0, 13.352], [.004, 3.017, -10.62]]);
const terrace = roofed([[5.74, -1.66], [10.83, -1.73], [11.37, 7.07],
  [5.74, 7.08]], [[-.011, -.001, 10.001]]);
const smallTerrace = roofed([[5.85, 5.35], [9.18, 5.42], [9.18, 7.10], [5.85, 7.08]],
  [[.027, .275, 8.552]]);
const rearLink = roofed([[-.95, -12.34], [.42, -12.32], [3.42, -15.29], [9.75, -15.29],
  [10.89, -.75], [-1.06, -1.18]], [[.004, .001, 6.47]]);
const foldedExtension = roofed([[1.98, -10.28], [5.14, -9.72], [9.68, -4.24],
  [9.67, -1.62], [8.44, -1.39]], [[.193, -.204, 5.676]]);
const rearNorthRoof = roofed([[-.94, -12.29], [.38, -12.29], [.39, -17.51], [7.64, -17.55],
  [7.76, -16.93], [9.66, -16.98], [9.56, -15.25], [5.67, -12.75],
  [4.93, -9.61], [1.99, -10.23], [-.94, -10.84]], [[-.016, -.088, 7.858]]);
const rearSouthRoof = roofed([[.39, -16.76], [.45, -23.84], [7.59, -23.82], [7.76, -16.93],
  [9.66, -16.98], [9.71, -16.68]],
  [[-.003, .109, 11.552], [-.007, 1.816, 50.601]]);
const rearUpright = roofed([[.38, -17.59], [2.18, -17.41], [2.10, -13.27], [.38, -13.20]],
  [[.015, -.018, 11.152]]);

// Street dormers and three peaks confirmed in the AHN.
const chimneys = [
  [-10.54, 14.23, 17.57], [-.21, 14.25, 17.56], [11.25, 14.34, 17.55],
].map(([x, y, top]) => prism(rectangle(x - .42, x + .42, y - .49, y + .49), relative(14.55), relative(top)));
const dormers = [-8.20, .87, 7.22].map(x =>
  roofed(rectangle(x - .64, x + .64, 15.18, 16.23), [[.006, -.125, 17.32]], relative(12.55)));

const mainCornice = band(-11.13, 2.94, .30, 10.34, 11.03);
const brickCornice = band(4.49, 11.92, .21, 10.57, 11.16);
const pilasters = [-11.02, -8.51, -5.88, -3.25, -.59, 2.07].map(x =>
  prism(frame(x - .30, x + .30, -.19, .23), base, relative(10.55)));
const portalBlock = roofed([[2.96, 17.66], [4.49, 17.67], [4.45, 18.34], [2.98, 18.31]],
  [[0, -1.324, 35.25]]);
const portalCap = band(3.04, 4.38, .56, 6.19, 7.83);
const neighbouringOriel = band(7.099, 9.161, .60, 6.15, 7.44);
const orielBody = prism(frame(7.139, 9.121, -.18, .52), relative(7.33), relative(9.98));
const orielTop = band(7.108, 9.152, .57, 9.15, 10.29);

const entry = -7.19;
const gates = [
  portal(3.72, .89, 2.94, 5.67, 6.09, -.12, .96),
  portal(3.72, .81, 6.32, 7.12, 7.46, .06, .94),
  window(entry, 1.47, 2.96, 7.05, .50),
  portal(8.13, 1.34, 2.93, 5.45, 5.95, -.33, .85),
];
for (const centre of [-9.82, -7.19, -4.56, -1.93, .74]) {
  if (centre !== entry) gates.push(window(centre, 1.49, 4.09, 7.08));
  gates.push(window(centre, centre === -4.56 ? 1.41 : 1.49, 8.02, 10.18,
    centre === -4.56 ? .16 : .34));
}
for (const centre of [5.65, 10.59]) {
  gates.push(window(centre, 1.36, 4.24, 6.97), portal(centre, 1.31, 8.03, 9.99, 10.44, -.33, .66));
}
gates.push(window(8.13, 1.24, 7.52, 9.73, -.10));

const building = union([streetHouse, roofTerrace, secondGable, sideWing, raisedGardenWall,
  courtyard, courtyardEastSlope, courtyardSouthSlope, terrace, smallTerrace, rearLink,
  foldedExtension, rearNorthRoof, rearSouthRoof, rearUpright, ...chimneys, ...dormers,
  mainCornice, brickCornice, ...pilasters, portalBlock, portalCap, neighbouringOriel,
  orielBody, orielTop]).subtract(union(gates));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kapel', building]], catalog: {
    name: 'Sint Maartenskapel (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-10, 19.1], [-8, 19.1], [-6, 19.1], [-4, 19.1],
      [-2, 19.1], [0, 19.1], [2, 19.1]],
    replacesBuildings: [bag],
    description: 'Kapel in een vroegzeventiende-eeuws huis aan de Herenstraat, met gepleisterde pilastergevel, poort van het voormalige Herenhofje en achterbouwen binnen hetzelfde BAG-pand.',
    realWorld: {
      address: 'Herenstraat 27, Utrecht', monument: 36129, construction: 'omstreeks 1625',
      bagFootprintM2: 593.78, groundNapM: groundNap, mainRidgeNapM: 16.10, highestChimneyNapM: 17.57,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/36129',
      'https://www.openmonumentendag.nl/monument/vrij-katholieke-kerk/',
      'https://www.dbnl.org/tekst/dolf001utre02_01/dolf001utre02_01_0012.php',
      'https://commons.wikimedia.org/wiki/Category:Herenstraat_27,_Utrecht',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000014792',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
