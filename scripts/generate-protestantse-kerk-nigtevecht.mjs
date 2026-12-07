import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-nigtevecht';
const origin = [130552, 476149];
const angle = .584 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .812;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0329100000005514';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(25)));
}

function recess(x, y, angle, profile, depth) {
  const rad = angle * Math.PI / 180;
  const outward = [Math.cos(rad), Math.sin(rad)];
  const tangent = [-outward[1], outward[0]];
  return hull(profile.flatMap(([lateral, nap, header]) => [-depth, .52].map(d => [
    x + lateral * tangent[0] + d * outward[0], y + lateral * tangent[1] + d * outward[1],
    relative(nap + (header ? 1.24 * d : 0)),
  ])));
}

function arched(x, y, angle, width, sill, spring, rise, depth) {
  const r = width / 2;
  const outline = [[-r, sill], [r, sill], [r, spring, true], [.62 * r, spring + .63 * rise, true],
    [0, spring + rise, true], [-.62 * r, spring + .63 * rise, true], [-r, spring, true]];
  return recess(x, y, angle, outline, depth);
}

function dial(x, y, angle) {
  const outline = Array.from({ length: 10 }, (_, i) => {
    const phi = i * Math.PI / 5;
    return [.66 * Math.cos(phi), 16.91 + .66 * Math.sin(phi), Math.sin(phi) > .2];
  });
  return recess(x, y, angle, outline, .24);
}

function pilaster(x, y, heading, projection, width, nap) {
  const foot = rect(-.42, -width / 2, projection, width / 2);
  const mid = rect(-.38, -width * .43, .73 * projection, width * .43);
  const head = rect(-.35, -width * .39, .13 * projection, width * .39);
  return hull([...ring3(foot, base), ...ring3(foot, relative(2.45)),
    ...ring3(mid, relative(nap - .55)), ...ring3(head, relative(nap))])
    .rotate([0, 0, heading]).translate([x, y, 0]);
}

const gable = [[0, 1.218, 14.078], [-.009, -1.228, 12.006]];
const nave = roofed([[-9.68, -5.87], [4.08, -5.87], [4.11, 3.84], [-9.63, 3.67]], gable);
const choir = roofed([[3.80, -4.81], [11.07, -4.81], [14.45, -2.97], [14.45, 1.11], [11.36, 3.06],
  [7.28, 3.23], [3.80, 3.82]], [...gable, [-1.253, .047, 26.379], [-.580, 1.107, 20.017],
  [-.545, -1.069, 17.505]]);
const westAnnex = roofed([[-12.55, .91], [-9.31, .87], [-9.40, 3.31], [-12.55, 3.31]],
  [[-.116, -1.037, 6.552]]);
const sacristy = roofed([[3.62, 3.26], [7.58, 2.98], [7.58, 6.02], [3.62, 6.02]],
  [[1.333, .018, .089], [-1.362, .151, 14.614]]);

const shaft = rect(-13.89, -3.74, -9.05, 1.11);
const rim = rect(-14.04, -3.89, -8.90, 1.26);
const stone = union([
  prism(shaft, base, relative(14.20)),
  hull([...ring3(rect(-13.815, -3.64, -9.13, 1.066), relative(13.78)),
    ...ring3(rim, relative(14.30)), ...ring3(rim, relative(14.47))]),
  hull([...ring3(rect(-13.97, -3.82, -8.96, 1.20), relative(14.37)),
    ...ring3(rect(-13.02, -2.89, -9.76, .43), relative(15.47))]),
]);
const upperWalls = rect(-13.07, -2.92, -9.74, .48);
const lantern = prism(upperWalls, relative(14.90), relative(19.25));
const gallery = hull([...ring3(rect(-13.0, -2.85, -9.81, .40), relative(18.86)),
  ...ring3(rect(-13.23, -3.10, -9.57, .65), relative(19.26)),
  ...ring3(rect(-13.21, -3.08, -9.59, .63), relative(19.44))]);
const spireTopNap = 25.82;
const spire = hull([...ring3(rect(-12.35, -2.11, -10.52, -.36), relative(19.40)),
  [-11.44, -1.24, relative(spireTopNap)]]);

const buttresses = [
  [-9.28,-5.75,-95,.27,.95,6.42],[3.82,-5.77,-85,.28,.96,6.58],
  [6.68,-4.76,-90,.32,.93,6.81],[10.98,-4.76,-71,.32,1.02,7.56],
  [14.23,-2.82,-25,.29,.94,7.83],[14.25,.99,27,.29,.95,7.88],
  [11.32,3.04,66,.31,.93,7.62],[8.93,3.11,86,.31,.92,6.86],
].map(entry => pilaster(...entry));

const details = [
  arched(-12.55, 2.07, 180, 1.12, .72, 2.29, .45, .32),
  arched(5.58, 6.02, 90, 1.24, 2.17, 4.65, .88, .37),
  arched(-13.89, -1.32, 180, 1.29, .71, 2.54, .62, .39),
  arched(-13.89, -1.24, 180, .93, 7.07, 8.67, .42, .34),
  arched(-11.45, -3.74, -90, 1.07, 7.80, 9.02, .38, .32),
  arched(-11.45, 1.11, 90, 1.01, 7.78, 9.01, .38, .31),
  arched(12.80, -3.87, -61, 1.39, 2.79, 6.47, 1.05, .37),
  arched(12.79, 2.16, 57, 1.39, 2.80, 6.48, 1.04, .38),
  arched(14.45, -.88, 0, 1.42, 2.79, 6.53, 1.03, .41),
  arched(5.77, -4.81, -90, 1.38, 2.85, 6.3, .96, .40),
  arched(8.97, -4.81, -90, 1.40, 2.83, 6.31, .99, .42),
  arched(9.93, 3.12, 87.6, 1.42, 2.82, 6.31, .97, .43),
];
for (const x of [-7.75, -4.34, -.66, 2.25]) {
  details.push(arched(x, -5.87, -90, 1.37, 2.68, 5.34, .57, .37));
  details.push(arched(x, 3.75, 90, 1.32, 2.67, 5.38, .55, .40));
}
for (const [x, y, azimuth] of [[-13.89, -1.27, 180], [-11.46, -3.74, -90], [-11.46, 1.11, 90]]) {
  const rad = azimuth * Math.PI / 180;
  for (const shift of [-.68, .68]) {
    details.push(arched(x - Math.sin(rad) * shift, y + Math.cos(rad) * shift, azimuth, .87,
      11.57, 12.73, .37, .28));
  }
}
for (const [x, y, azimuth] of [[-13.07,-1.23,180],[-9.74,-1.23,0],[-11.41,-2.92,-90],[-11.41,.48,90]]) {
  details.push(dial(x, y, azimuth));
  details.push(arched(x, y, azimuth, 1.63, 17.89, 18.39, .18, .24));
}

const building = union([nave, choir, westAnnex, sacristy, ...buttresses, stone, lantern, gallery, spire])
  .subtract(union(details));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Protestantse kerk Nigtevecht (Nigtevecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-16,-5],[-16,-2],[-16,1],[-15,4],[-12.5,5.1],[-10,5.7],
      [-7,6],[-4,6],[-1,6],[1.8,6.5],[3.1,7.6],[5.3,7.8],[7.6,7.8],[9,6.8],[11.3,5.2],
      [13.7,4.2],[15.4,2.5],[16.4,.4],[16.3,-1.7],[15.9,-3.6],[14,-5],[11.8,-6.5],
      [9,-6.7],[6,-7.2],[3,-7.5],[0,-7.5],[-3,-7.5],[-6,-7.5],[-9,-7.5],[-11,-6.7],[-13.8,-5.8]],
    replacesBuildings: [bag],
    description: 'Middeleeuwse dorpskerk aan de Vecht, herbouwd na 1673, met een driezijdig koor en westtoren met vierkante houten uurwerkopbouw en slanke spits.',
    realWorld: {
      address: 'Dorpsstraat 45, Nigtevecht', monument: 30624, bagRegisteredYear: 1400,
      bagFootprintM2: 245.61, groundNapM: groundNap, ridgeNapM: 13.09,
      galleryModelNapM: 19.44, spireModelTopNapM: spireTopNap, highestAhn5ReturnNapM: 25.889,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/30624',
      'https://kerknigtevecht.nl/kerkgebouw/geschiedenis/geschiedenis-hervormde-kerk/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Nigtevecht)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0329100000005514',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
