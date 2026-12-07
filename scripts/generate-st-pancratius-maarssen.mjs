import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-pancratius-maarssen';
const origin = [131424, 461162];
const angle = 2.62 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.935;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0333100000018737';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(28)));
}

function arch(x, y, along, inside, width, bottom, top, depth) {
  const r = width / 2;
  const outline = [[-r, bottom], [r, bottom], [r, top - 1.18 * r], [0, top],
    [-r, top - 1.18 * r]];
  return hull(outline.flatMap(([lateral, nap]) => [-.52, depth].map(d => [
    x + lateral * along[0] + d * inside[0], y + lateral * along[1] + d * inside[1], relative(nap),
  ])));
}

function buttress(x, y, heading, projection, width, top) {
  const foot = rect(-.42, -width / 2, projection, width / 2);
  const mid = rect(-.42, -width * .48, projection * .78, width * .48);
  const head = rect(-.40, -width * .45, projection * .20, width * .45);
  return hull([...ring3(foot, base), ...ring3(foot, relative(4.0)),
    ...ring3(mid, relative(top - .92)), ...ring3(head, relative(top))])
    .rotate([0, 0, heading]).translate([x, y, 0]);
}

const nave = roofed([[-15.46, -4.43], [4.52, -4.56], [4.52, 4.57], [-15.46, 4.73]],
  [[-.007, 1.397, 16.476], [-.015, -1.408, 16.072]]);
const crossing = roofed([[-.05, -11.46], [8.90, -11.67], [8.98, 11.59], [-.05, 11.71]],
  [[1.462, -.003, 10.116], [-1.378, .020, 22.4]]);
const choir = roofed([[4.12, -4.56], [17.90, -4.57], [18.73, -4.20], [20.60, -2.38],
  [20.83, -1.44], [20.87, 1.01], [20.48, 2.00], [18.72, 3.79], [17.70, 4.38],
  [4.12, 4.56]], [[-.005, 1.441, 16.885], [-.006, -1.364, 16.139],
  [-1.229, .764, 36.767], [-1.071, -.877, 33.667]]);
const northVestibule = roofed([[-20.50, 2.55], [-15.05, 2.53], [-15.15, 6.43], [-20.25, 6.50]],
  [[-.005, -1.309, 16.724]]);
const southVestibule = roofed([[-20.51, -5.95], [-15.17, -5.85], [-15.04, -2.55], [-20.46, -2.55]],
  [[-.005, 1.441, 16.883]]);

const shaft = rect(-20.46, -2.84, -14.77, 2.84);
const crown = rect(-20.66, -3.04, -14.58, 3.04);
const tower = union([
  prism(shaft, base, relative(16.55)),
  hull([...ring3(rect(-20.36, -2.75, -14.87, 2.76), relative(16.18)), ...ring3(crown, relative(16.80)),
    ...ring3(crown, relative(17.06))]),
  hull([...ring3(rect(-20.41, -2.75, -14.84, 2.85), relative(17.02)),
    [-17.77, .06, relative(26.45)]]),
]);

const graveChapel = roofed(rect(-8.04, -9.12, -3.44, -4.38), [
  [-.924, .040, 5.313], [-.001, .978, 17.164], [.966, -.027, 15.736], [.017, -1.0, 3.607],
]);
const southWestAnnex = roofed([[-11.60, -7.18], [-10.80, -7.22], [-10.89, -9.40],
  [-8.81, -9.39], [-8.91, -7.20], [-7.93, -7.20], [-7.93, -4.38], [-11.60, -4.43]],
  [[-.029, .067, 4.507]]);
const southEastAnnex = roofed([[-3.52, -7.30], [-2.60, -7.30], [-2.70, -9.38], [-.62, -9.37],
  [-.72, -7.45], [.22, -7.45], [.22, -4.40], [-3.52, -4.40]], [[.003, .089, 4.851]]);
const northEntry = roofed([[-1.59, 8.92], [-.03, 7.16], [.40, 7.14], [.40, 11.81],
  [-.30, 11.65], [-.06, 10.24], [-1.04, 8.90]], [[.434, -.322, 9.001]]);
const sacristy = roofed([[8.76, 4.15], [13.75, 4.12], [13.64, 10.22], [8.86, 10.14]],
  [[-1.154, -.021, 23.331], [1.425, -.082, -4.66]]);
const eastAnnex = roofed([[13.60, 4.12], [18.73, 3.75], [19.10, 4.81], [18.32, 5.14],
  [17.52, 6.53], [17.18, 6.04], [16.17, 6.06], [15.84, 6.55], [15.08, 5.33], [13.60, 5.30]],
  [[-.029, -.200, 7.303]]);

const buttresses = [
  [-20.28, 6.44, 135, 1.06, .82, 7.35], [-15.20, 6.40, 45, 1.05, .86, 7.35],
  [-20.36, -5.78, -135, .80, .90, 8.02], [-15.22, -5.78, -45, .90, .90, 8.0],
  [-11.65, 4.64, 90, 1.10, 1.00, 9.67], [-7.60, 4.62, 90, 1.08, 1.00, 9.68],
  [-3.63, 4.59, 90, 1.07, 1.00, 9.69], [-11.83, -4.50, -90, 1.14, .88, 8.85],
  [.05, -11.45, -135, .69, .85, 9.5], [8.86, -11.57, -45, .84, .89, 9.50],
  [.03, 11.61, 135, .91, .90, 9.58], [8.90, 11.59, 45, .87, .97, 9.61],
  [11.64, -4.54, -90, 1.03, .92, 9.66], [15.04, -4.54, -90, 1.08, .92, 9.72],
  [18.46, -4.34, -73, 1.09, .90, 9.76], [20.63, -1.91, -25, 1.20, .92, 9.68],
  [20.64, 1.49, 26, 1.22, .97, 9.67], [18.70, 3.81, 65, 1.14, .93, 9.65],
].map(entry => buttress(...entry));

const recesses = [
  arch(-20.46, .06, [0, 1], [1, 0], 1.37, 1.90, 4.37, .33),
  arch(-20.48, -4.25, [0, 1], [1, 0], 1.08, 4.85, 8.64, .29),
  arch(-20.43, 4.36, [0, 1], [1, 0], 1.12, 4.88, 8.69, .29),
  arch(4.42, -11.56, [1, 0], [0, 1], 2.48, 4.38, 13.45, .39),
  arch(5.15, 11.65, [1, 0], [0, -1], 2.40, 4.44, 13.49, .43),
  arch(10.98, 10.18, [1, 0], [0, -1], 1.77, 3.34, 7.75, .36),
  arch(-5.77, -9.12, [1, 0], [0, 1], 1.17, 4.21, 7.23, .36),
  arch(20.85, -.22, [0, 1], [-1, 0], 1.29, 4.15, 10.12, .38),
  arch(19.62, -3.34, [.715, .699], [-.699, .715], 1.48, 4.06, 9.71, .35),
  arch(19.61, 2.89, [.701, -.713], [-.713, -.701], 1.43, 4.06, 9.73, .37),
];
for (const x of [-13.48, -9.56, -5.57, -1.83]) {
  recesses.push(arch(x, 4.64, [1, 0], [0, -1], 1.53, 3.63, 9.66, .40));
  recesses.push(arch(x, -4.50, [1, 0], [0, 1], 1.54, 4.67, 9.61, .38));
}
for (const x of [10.08, 13.30, 16.79]) {
  recesses.push(arch(x, -4.57, [1, 0], [0, 1], 1.54, 3.80, 9.50, .37));
}
for (const [x, y, axis, inward] of [
  [-20.46, .0, [0, 1], [1, 0]], [-14.77, .0, [0, 1], [-1, 0]],
  [-17.65, 2.84, [1, 0], [0, -1]], [-17.65, -2.84, [1, 0], [0, 1]],
]) {
  for (const shift of [-.67, .67]) {
    recesses.push(arch(x + shift * axis[0], y + shift * axis[1], axis, inward, .98, 13.62, 15.94, .36));
  }
}
const building = union([nave, crossing, choir, northVestibule, southVestibule, tower,
  graveChapel, southWestAnnex, southEastAnnex, northEntry, sacristy, eastAnnex, ...buttresses])
  .subtract(union(recesses));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'St Pancratius (Maarssen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-23,-6],[-23,-2],[-23,2],[-23,6],[-20,8.5],[-16,9],[-12,8],
      [-8,8],[-4,8],[-3,11],[-1,14],[3,14],[7,14],[11,13],[15,11],[16,8],[20,6],
      [23,3],[24,0],[23,-3],[20,-7],[16,-7],[13,-7],[11,-8],[11,-12],[9,-14],
      [5,-14],[1,-14],[-4,-11],[-8,-11],[-12,-11],[-14,-8],[-18,-8]],
    replacesBuildings: [bag],
    description: 'Dorpskerk van Maarssen, een laatgotische kruiskerk met veelzijdig koor, grafkapel en romaanse westtoren met stenen galmverdieping en vierzijdige spits.',
    realWorld: {
      address: 'Kerkweg 19, Maarssen', monuments: [26381, 26382], bagRegisteredYear: 1520,
      bagFootprintM2: 608.89, groundNapM: groundNap, naveRidgeNapM: 16.44, crossingRidgeNapM: 16.54,
      towerCorniceNapM: 17.06, towerRoofModelTopNapM: 26.45, highestAhnReturnNapM: 26.027,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/26381',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/26382',
      'https://www.ichthus-gemeente.nl/gebouwen/dorpskerk/',
      'https://commons.wikimedia.org/wiki/Category:Kruiskerk,_Maarssen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0333100000018737',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
  },
});
