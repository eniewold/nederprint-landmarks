import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-tholen';
const origin = [74199,394256];
const angle = 29.04 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.55;
const base = -.67;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0716100000178369';

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(16)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

const hall = roofed([[-6.22,-5.43],[.79,-5.74],[.79,13.58],[-.95,13.56],[-6.25,13.57]],
  [[.773,.005,12.387],[-.778,.012,8.282]]);
const flatRear = roofed([[-6.18,-10.93],[1.56,-10.74],[1.17,-9.09],[.77,-9.09],[.77,-5.69],
  [-2.64,-5.58],[-4.74,-5.49],[-6.20,-5.28]], [[-.013,-.005,8.607]]);
const consistory = roofed([[1.22,-10.76],[7.81,-10.59],[7.81,-.11],
  [2.29,-.11],[2.30,-9.10],[1.12,-9.08]], [[.002,.001,6.353]]);

const courtyard = facade([.79,-5.62],[.79,13.56]);
const consistoryFront = facade([7.81,-.11],[2.29,-.11]);
const linkFront = facade([2.30,-9.10],[1.14,-9.10]);
const recesses = [
  lintel(courtyard,17.42,1.51,3.54,6.83,.46),
  lintel(consistoryFront,1.83,2.77,4.52,5.87,.37),
  lintel(consistoryFront,3.83,.91,4.52,5.87,.37),
  lintel(linkFront,.54,.67,3.58,5.82,.31),
];
for (const centre of [2.98,5.12,7.27,9.42,11.58,13.74]) {
  recesses.push(lintel(courtyard,centre,1.41,4.66,6.76,.39));
}

const eave = hull([
  ...ring3(rectangle(.61,.74,-5.46,13.53),height(7.36)),
  [.94,-5.44,height(7.58)],[.94,13.53,height(7.80)],
  [.65,-5.44,height(7.68)],[.65,13.53,height(7.90)],
]);
const building = union([hall,flatRear,consistory,eave]).subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Christelijke Gereformeerde Kerk (Tholen)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[1.8,.85],[3.3,.96],[5.16,1.24],[1.76,3.12],[3.77,4.27],
      [1.71,6.01],[3.38,6.14],[1.76,8.85],[3.64,9.12],[1.61,11.50],[3.17,11.20],[5.53,7.67]],
    replacesBuildings: [bag],
    description: 'Voormalige sociëteitszaal van de Thoolse handboogschutterij, sinds 1929 kerk. Een lang zadeldak, een reeks pleinvensters en een lage consistorie.',
    realWorld: {
      address: 'Visstraat 14, Tholen', constructionYear: 1870, bagRegisteredYear: 1800,
      churchUseSince: 1929, cgkSince: 1946, bagFootprintM2: 231.74,
      groundNapM: groundNap, ridgeNapM: 10.46, highestAhn5ReturnNapM: 10.483,
      rearRoofNapM: 8.74, consistoryRoofNapM: 6.37,
    },
    sources: ['https://cgktholen.nl/geschiedenis/',
      'https://reliwiki.nl/index.php/Tholen,_Visstraat_14_-_Christelijke_Gereformeerde_Kerk',
      'https://www.rd.nl/artikel/ooit-een-danszaal-inmiddels-75-jaar-cgk-tholen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000178369',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
