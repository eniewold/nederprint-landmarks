import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'vrije-evangelische-gemeente-wemeldinge';
const origin = [58249,393024];
const angle = 11.93 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.12;
const base = -.54;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0678100000007985';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(19)));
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

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const profile = [[-r,sill],[r,sill]];
  for (let i = 0; i <= 8; i++) {
    const theta = i * Math.PI / 8;
    profile.push([r*Math.cos(theta),spring+rise*Math.sin(theta),true]);
  }
  return opening(face,centre,profile,depth);
}

const hall = roofed([[-11.81,-5.11],[11.87,-5.13],[11.87,4.71],[-11.78,4.83]],
  [[0,1.006,10.338],[0,-.996,10.522]]);
const zaaier = roofed([[-3.14,-5.01],[3.91,-5.02],[4.02,-17.30],[3.86,-19.35],
  [2.08,-19.38],[2.00,-17.61],[-3.00,-17.59]], [[.005,.003,4.275]]);
const lanternX = -10.83;
const lanternY = .16;
const lanternSection = (halfX,halfY) =>
  rectangle(lanternX-halfX,lanternX+halfX,lanternY-halfY,lanternY+halfY);
const lanternBase = hull([
  ...ring3(lanternSection(.941,1.03),height(8.81)),
  ...ring3(lanternSection(.941,1.03),height(10.49)),
  ...ring3(lanternSection(.83,.83),height(11.57)),
]);
const gallery = prism(lanternSection(.82,.82),height(11.38),height(13.13));
const capEave = hull([
  ...ring3(lanternSection(.791,.783),height(12.99)),
  ...ring3(lanternSection(.982,.971),height(13.29)),
  ...ring3(lanternSection(.977,.967),height(13.43)),
  ...ring3(lanternSection(.660,.652),height(13.71)),
]);
const bellCap = hull([
  ...ring3(lanternSection(.665,.653),height(13.54)),
  ...ring3(lanternSection(.629,.619),height(13.78)),
  ...ring3(lanternSection(.502,.495),height(14.55)),
  ...ring3(lanternSection(.331,.334),height(15.27)),
  [lanternX,lanternY,height(15.97)],
]);
const chimney = roofed(rectangle(10.92,11.86,-.13,.77), [[0,.013,11.42]],height(9.33));

const front = facade([-11.81,4.81],[-11.81,-5.11]);
const centre = 4.96;
const recesses = [
  roundArch(front,centre,2.25,1.28,4.22,1.02,.52),
  lintel(front,centre-3.23,1.29,2.56,4.76,.36),
  lintel(front,centre+3.23,1.29,2.56,4.76,.36),
  lintel(front,centre-.80,.53,6.32,8.17,.30),
  lintel(front,centre,.57,6.34,8.48,.32),
  lintel(front,centre+.80,.53,6.32,8.17,.30),
];
const galleryOutline = lanternSection(.82,.82);
for (let i = 0; i < galleryOutline.length; i++) {
  const face = facade(galleryOutline[i],galleryOutline[(i+1)%galleryOutline.length]);
  recesses.push(lintel(face,.82,1.12,11.72,12.88,.23));
}

const buttresses = [];
const bays = [-10.03,-7.64,-5.25,-2.87,-.47,1.96,4.40,7.24,10.12];
for (const [wall,side,piers] of [
  [4.76,1,[-11.23,-8.86,-6.42,-3.93,-1.62,.92,3.32,5.75,7.78,10.16,11.40]],
  [-5.12,-1,[-11.30,-8.84,-6.38,-4.04,-1.61,.91,3.34,5.83,9.07,11.41]],
]) {
  const cap = side === 1 ? [0,-.98,10.42] : [0,.98,10.36];
  for (const x of piers) {
    buttresses.push(roofed(rectangle(x-.28,x+.28,
      Math.min(wall-.19,wall+side*.64),Math.max(wall+.18,wall+side*.64)),[cap]));
  }
  for (const x of bays) {
    const y = side === 1 ? Math.min(4.79,4.76-.004*(x+10)) : wall;
    const face = side === 1 ? facade([x+.77,y],[x-.77,y]) : facade([x-.77,y],[x+.77,y]);
    recesses.push(lintel(face,.77,1.01,2.75,4.87,.36));
  }
}

const skylights = [];
for (const x of [-2.10,.04,2.18]) {
  for (const y of [-12.44,-14.78]) {
    const footprint = rectangle(x-.50,x+.50,y-.49,y+.49);
    skylights.push(hull([
      ...ring3(footprint,height(4.11)),
      ...ring3(rectangle(x-.36,x+.36,y-.35,y+.35),height(4.54)),
    ]));
  }
}

const building = union([hall,zaaier,lanternBase,gallery,capEave,bellCap,chimney,...buttresses,...skylights])
  .subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Vrije Evangelische Gemeente Wemeldinge (Wemeldinge)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-13.15,-3.40],[-13.53,-.94],[-13.87,1.3],[-13.19,3.76],[-8.37,6.27],
      [-5.47,6.27],[-1.4,6.41],[3.12,6.45],[7.54,6.22],[12.35,6.24],[13.17,2.13],[13.18,-2.96]],
    replacesBuildings: [bag],
    description: 'Traditionalistische zaalkerk met westelijke dakruiter en platte zuidelijke aanbouw De Zaaier.',
    realWorld: {
      address: 'Noordelijke Achterweg 67, Wemeldinge', constructionYear: 1926, bagRegisteredYear: 1916,
      annexYearAccordingToChurch: 2007, bagFootprintM2: 239.87, groundNapM: groundNap,
      ridgeNapM: 10.43, highestAhn5ReturnNapM: 15.77, turretPeakNapM: 15.97, annexRoofNapM: 4.24,
    },
    sources: ['https://vegwemeldinge.nl/geschiedenis/',
      'https://vegwemeldinge.nl/wp-content/uploads/2022/08/IMG_20220617_143519_resized_20220618_082126919-1.jpg',
      'https://www.kapelle.nl/sites/kapelle/files/2023-12/def.kerkenvisiekapelle.klein_.pdf#page=61',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0678100000007985',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
