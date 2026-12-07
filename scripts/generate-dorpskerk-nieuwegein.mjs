import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-nieuwegein';
const origin = [134884, 446207];
const angle = -15.6 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 5.439;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0356100000072101';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(25)));
}

function arch(x, y, angle, width, bottom, spring, depth) {
  const rad = angle * Math.PI / 180;
  const outward = [Math.cos(rad), Math.sin(rad)];
  const along = [-outward[1], outward[0]];
  const r = width / 2;
  const head = [[-r, bottom], [r, bottom], [r, spring], [.55 * r, spring + .61 * r],
    [0, spring + 1.25 * r], [-.55 * r, spring + .61 * r], [-r, spring]];
  return hull(head.flatMap(([lateral, nap]) => [-depth, .44].map(d => [
    x + lateral * along[0] + d * outward[0], y + lateral * along[1] + d * outward[1], relative(nap),
  ])));
}

function buttress(x, y, angle, reach, width) {
  // Twee schuine bovenvlakken volgen het naar buiten toe verbredende metselwerk.
  const profile = [[-.69, base], [reach, base], [reach, relative(6.11)],
    [.63 * reach, relative(6.85)], [.25 * reach, relative(7.85)], [.12, relative(9.42)],
    [-.70, relative(9.48)]];
  return prism(profile, -width / 2, width / 2)
    .rotate([90, 0, 0])
    .rotate([0, 0, angle]).translate([x, y, 0]);
}

const eastWest = roofed([[-10.29, -4.59], [9.97, -4.61], [10.13, 4.70], [-10.30, 4.75]],
  [[.015, 1.455, 19.26], [-.015, -1.450, 19.565], [1.422, -.004, 27.480], [-1.442, .015, 26.855]]);
const northSouth = roofed([[-4.91, -9.98], [4.67, -9.95], [4.68, 10.15], [-4.80, 10.13]],
  [[1.472, -.001, 19.90], [-1.435, .005, 18.99], [-.006, -1.438, 27.354], [.020, 1.442, 27.055]]);
const annex = roofed([[4.53, -7.56], [8.39, -7.47], [8.33, -4.47], [4.53, -4.47]],
  [[-.013, .448, 10.427]]);

const corners = [
  [-10.19, 4.63, 135, 1.20, .92], [-10.18, -4.50, -135, 1.22, .92],
  [9.95, 4.60, 45, 1.08, .92], [9.89, -4.51, -45, 1.27, .92],
  [-4.74, 10.04, 135, 1.22, .92], [4.56, 10.06, 45, 1.18, .92],
  [-4.82, -9.84, -135, 1.15, .95], [4.58, -9.82, -45, 1.15, .95],
].map(entry => buttress(...entry));

const centre = [-.31, .17];
const oct = (radius, offset = 0) => circle(centre, radius, 8, Math.PI / 8 + offset);
const spireTopNap = 30.10;
const lanternFoot = hull([...ring3(oct(1.82, -.016), relative(16.88)), ...ring3(oct(1.24, -.016), relative(21.28))]);
const belfry = prism(oct(1.32), relative(19.2), relative(23.05));
const eaves = hull([...ring3(oct(1.21, .018), relative(22.53)),
  ...ring3(oct(1.48, .018), relative(23.14)), ...ring3(oct(1.47, .018), relative(23.33))]);
const spireSkirt = hull([...ring3(oct(1.39, .027), relative(23.27)), ...ring3(oct(.70, .027), relative(25.26))]);
const spire = hull([...ring3(oct(.77, .035), relative(24.97)), [...centre, relative(spireTopNap)]]);

const heads = [
  arch(-10.30, .05, 180, 1.88, 8.44, 10.03, .41),
  arch(10.03, .06, 0, 1.98, 8.18, 9.91, .43),
  arch(-.30, 10.14, 90, 1.97, 8.27, 9.95, .43),
  arch(-.22, -9.96, -90, 1.87, 8.15, 9.90, .43),
  arch(-7.36, 4.74, 90, 1.54, 7.64, 10.01, .37),
  arch(7.14, 4.70, 90, 1.62, 7.66, 10.01, .38),
  arch(-7.42, -4.59, -90, 1.55, 7.63, 10.01, .39),
  arch(-4.84, 7.45, 180, 1.55, 7.62, 10.02, .38),
  arch(4.67, 7.56, 0, 1.53, 7.64, 10.03, .38),
  arch(-4.92, -7.26, 180, 1.60, 7.66, 10.04, .39),
  arch(4.67, -7.79, 0, 1.42, 8.57, 10.09, .38),
  arch(-.31, 10.40, 90, 1.58, 5.22, 6.72, .58),
  arch(10.03, -.09, 0, 1.66, 5.13, 6.44, .42),
];
for (const azimuth of [0, 90, 180, 270]) {
  const rad = azimuth * Math.PI / 180;
  const distance = 1.32 * Math.cos(Math.PI / 8);
  heads.push(arch(centre[0] + Math.cos(rad) * distance, centre[1] + Math.sin(rad) * distance,
    azimuth, .90, 21.48, 22.02, .27));
}

const portal = hull([...ring3(rect(-1.32, 9.89, .71, 10.45), base),
  ...ring3(rect(-1.32, 9.89, .71, 10.45), relative(7.40)),
  ...ring3(rect(-1.27, 9.95, .66, 10.38), relative(7.62))]);
const building = union([eastWest, northSouth, annex, ...corners, portal, lanternFoot, belfry, eaves, spireSkirt, spire])
  .subtract(union(heads));
const overhangs = downFaces(building, base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk', building]], catalog: {
    name: 'Dorpskerk (Nieuwegein)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13.2,-4.8],[-13.0,-2],[-13.0,2],[-13.1,5],[-10,7.2],[-7.2,7.3],
      [-7.1,10.3],[-5.1,12.5],[-2,12.4],[2,12.4],[5.3,12.4],[7.3,10],[7.1,7.5],[10.5,7.1],
      [12.4,5.1],[12.6,2],[12.5,-2],[12.6,-4.9],[10.2,-7.0],[8.2,-9.6],[6.5,-10.9],
      [5.1,-12.1],[1.8,-12.4],[-2.0,-12.5],[-5.2,-12.7],[-7.0,-10.8],[-7.2,-7.3],[-10.0,-7.0]],
    replacesBuildings: [bag],
    description: 'Zeventiende-eeuwse Dorpskerk in Vreeswijk met een Grieks kruis van vier schilddaken, diagonale steunberen en een centrale achtkante dakruiter.',
    realWorld: {
      address: 'Dorpsstraat 53, Nieuwegein', monument: 30429, bagRegisteredYear: 1682,
      bagFootprintM2: 311.55, groundNapM: groundNap, ridgeNapM: 19.45,
      spireModelTopNapM: spireTopNap, highestAhn5ReturnNapM: 30.429,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/30429',
      'https://www.hervormdvreeswijk.nl/geschiedenis/',
      'https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Vreeswijk)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0356100000072101',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
