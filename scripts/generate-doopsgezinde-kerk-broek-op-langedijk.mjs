import { box, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-broek-op-langedijk';
const origin = [115876, 521950];
const angle = -0.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -0.15;
const base = -0.52;
const aboveGround = nap => nap - groundNap;
const outline = [[-8.08, -4.052], [9.499, -4.06], [9.471, 3.389], [-8.08, 3.387]];
const envelope = prism(outline, base, 9);
const northSlope = [-0.008, -0.768, 6.80];
const southSlope = [-0.010, 0.785, 7.23];
function roofBelow(volume, [x, y, z]) {
  const scale = Math.hypot(x, y, 1);
  return volume.trimByPlane([x / scale, y / scale, -1 / scale], -aboveGround(z) / scale);
}
const hall = [northSlope, southSlope].reduce(roofBelow, envelope);

// De entree en drie rondboogvensters liggen aan het zuidelijke pad.
function recess(width, sill, head, rise, depth, project) {
  const w = width / 2;
  const top = rise > 0
    ? Array.from({ length: 11 }, (_, i) => {
        const angle = Math.PI * i / 10;
        return [w * Math.cos(angle), head - rise + rise * Math.sin(angle)];
      })
    : [[w, head], [-w, head]];
  const path = [[-w, sill], [w, sill], ...top];
  const face = (d, drop) => path.map(([u, z]) => [
    ...project(u, d), aboveGround(z === sill ? z : z - drop),
  ]);
  return hull([...face(0.60, -0.72), ...face(-depth, depth + 0.17)]);
}
const west = center => (u, depth) => [-8.08 - depth, center + u];
const south = center => (u, depth) => [center + u, -4.055 - depth];
const north = center => (u, depth) => [center + u, 3.388 + depth];
const frontWindows = [-1.25, -0.34, 0.57]
  .map(y => recess(0.64, 0.72, 4.30, 0, 0.29, west(y)));
const naveWindows = [1.50, 4.62, 7.59].flatMap(x => [
  recess(0.94, 1.08, 3.77, 0.50, 0.27, south(x)),
  recess(0.94, 1.08, 3.77, 0.50, 0.24, north(x)),
]);
const entry = [
  recess(1.05, 0.17, 2.67, 0, 0.29, south(-2.70)),
  recess(0.53, 1.91, 2.87, 0, 0.22, south(-4.46)),
  recess(1.68, 1.91, 2.96, 0, 0.25, south(-6.40)),
];

function frontPlate(profile) {
  return hull(profile.flatMap(([y, z]) => [[-8.23, y, aboveGround(z)], [-7.72, y, aboveGround(z)]]));
}
const frontCap = union([
  frontPlate([[-4.052,4.14],[-4.052,4.74],[-3.35,4.74],[-3.35,4.14]]),
  frontPlate([[-3.35,4.14],[-3.35,4.52],[-0.60,7.11],[-0.08,7.11],[2.67,4.51],[2.67,4.14]]),
  frontPlate([[2.67,4.14],[2.67,4.70],[3.387,4.70],[3.387,4.14]]),
]);
const wallFoot = box(-8.23, -4.052, base, -7.72, 3.387, aboveGround(4.44));
const church = union([hall, frontCap, wallFoot])
  .subtract(union([...frontWindows, ...naveWindows, ...entry]));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten kerkgebouw');
}
const steepFaces = downFaces(church, base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk', church]],
  catalog: {
    name: 'Doopsgezinde Kerk (Broek op Langedijk)',
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-10,-2],[-10,1],[-6,-6],[-2,-6],[2,-6],[6,-6],[10,-5],[11,2],[6,5],[2,5],[-3,5],[-7,5]],
    replacesBuildings: ['NL.IMBAG.Pand.0416100000201509'],
    description: 'Vermaning aan de Dorpsstraat met drie lange vensters in de westelijke bakstenen topgevel en rondboogvensters opzij.',
    realWorld: { naveRidgeMetresAboveNap: 7.04, referenceGroundMetresAboveNap: groundNap },
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0416100000201509',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.openmonumentendag.nl/monument/doopsgezinde-kerk-gemeente-te-broek-op-langedijk-2/',
      'https://www.openmonumentendag.nl/monument/doopsgezinde-kerk-gemeente-te-broek-op-langedijk/',
      'https://dijkenwaard.bestuurlijkeinformatie.nl/Document/View/290b3ab3-8e35-4d88-af79-ff36ef3a9a2a',
    ],
  },
});
