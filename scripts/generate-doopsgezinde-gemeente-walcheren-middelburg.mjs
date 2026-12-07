import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-gemeente-walcheren-middelburg';
const origin = [31712,391703];
const angle = -28.95 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.93;
const base = -.94;
const bag = 'NL.IMBAG.Pand.0687100000028368';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(20)));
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

function arch(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  const shoulder = spring + .74 * (tip - spring);
  return opening(face, centre, [[-r, sill], [r, sill], [r, spring, true], [.62*r, shoulder, true],
    [0, tip, true], [-.62*r, shoulder, true], [-r, spring, true]], depth);
}

function band(face, from, to, sill, head, projection) {
  const strip = (inside, outside) => [face(from, inside), face(to, inside),
    face(to, outside), face(from, outside)];
  return hull([
    ...ring3(strip(-.40, -.10), height(sill)),
    ...ring3(strip(-.36, projection), height(head - .12)),
    ...ring3(strip(-.36, projection), height(head)),
  ]);
}

function oculus(face, centre, nap, radius, depth) {
  const profile = Array.from({length: 12}, (_, i) => {
    const angle = 2 * Math.PI * i / 12;
    return [radius * Math.cos(angle),nap + radius * Math.sin(angle),true];
  });
  return opening(face,centre,profile,depth);
}

const hall = roofed([[-16.73,-7.88],[-.67,-8.19],[3.36,-4.42],[3.22,-1.18],
  [3.89,-.46],[2.89,1.83],[1.67,1.86],[.70,2.75],[.71,4.47],[-15.21,4.47]],
  [[-.003,.005,16.568],[0,1.746,26.616],[-.044,-1.652,19.721],
    [-1.664,.011,17.718],[-1.191,-1.177,17.006],[-1.136,1.18,21.436],[1.68,-.228,39.52]]);
const frontRoof = roofed([[-16.42,-3.69],[-13.28,-3.69],[-13.04,.94],[-15.64,.94]],
  [[-.094,1.744,18.545],[-.303,-1.614,9.601],[-.003,.005,16.584]]);
const consistory = roofed([[-.28,3.54],[.74,2.63],[1.67,1.86],[2.81,.65],[4.03,-1.18],
  [17.49,-.83],[17.47,-4.10],[18.34,-4.07],[18.38,-3.49],[17.98,-3.58],
  [18.05,4.46],[.71,4.47],[-.22,4.36]], [[.008,.007,6.964]]);

const street = facade([-15.21,4.47],[-16.73,-7.88]);
const risalit = facade(street(0,.35),street(12.443,.35));
const north = facade([.71,4.47],[-15.21,4.47]);
const east = facade([3.36,-4.42],[3.89,-.46]);
const rearNorthFace = facade([2.89,1.83],[.70,2.75]);
const annexNorth = facade([18.05,4.46],[.71,4.47]);

function faceStrip(face, lo, hi, inside, outside) {
  return [face(lo,inside),face(hi,inside),face(hi,outside),face(lo,outside)];
}
function gablePanel(face, points, inside, outside) {
  return hull(points.flatMap(([u, nap]) => [inside,outside].map(d =>
    [...face(u,d), nap === null ? base : height(nap)])));
}
const middleGable = gablePanel(street,[[4.06,null],[8.37,null],[8.37,13.43],[8.01,13.58],
  [6.74,16.51],[6.56,16.78],[5.87,16.76],[5.67,16.49],[4.37,13.58],[4.06,13.43]],
  -.70,.35);
const gableCap = gablePanel(street,[[5.92,16.14],[6.52,16.14],[6.48,17.26],[5.96,17.26]],
  -.43,.29);

function pilaster(face, centre, width, nap, depth) {
  return prism(faceStrip(face,centre-width/2,centre+width/2,-.18,depth),base,height(nap));
}
const pilasters = [
  pilaster(street,.36,.78,12.77,.16),pilaster(street,12.06,.78,12.79,.16),
  ...[.71,4.30,8.19,12.00,15.46].map(u => pilaster(north,u,.81,12.58,.23)),
];

const dormers = [];
for (const centre of [2.12,10.36]) {
  const foot = faceStrip(street,centre-.58,centre+.58,-2.16,-.95);
  const lip = faceStrip(street,centre-.62,centre+.62,-2.21,-.90);
  dormers.push(hull([
    ...ring3(foot,height(13.16)),...ring3(foot,height(14.20)),
    ...ring3(lip,height(14.50)),[...street(centre,-1.62),height(15.68)],
  ]));
}
const vents = [
  [-9.35,-1.92,1.10,17.16],[-7.32,-1.80,.94,17.54],[-3.38,-1.92,.94,17.47],
].map(([x,y,w,top]) => prism(rectangle(x-w/2,x+w/2,y-.46,y+.46),height(16.40),height(top)));

const cuts = [
  arch(risalit,6.22,2.23,3.08,5.57,6.12,.63),
  arch(risalit,6.22,2.71,6.97,10.49,11.67,.59),
  oculus(risalit,6.22,14.95,.62,.48),
  arch(street,2.12,1.80,6.97,9.71,10.66,.47),
  arch(street,10.38,1.80,6.97,9.71,10.66,.47),
  arch(east,2.30,1.54,6.94,9.64,10.52,.46),
  arch(rearNorthFace,1.20,1.44,6.92,9.63,10.47,.40),
];
for (const centre of [1.50,2.77,9.70,11.01]) {
  cuts.push(arch(street,centre,.93,4.11,5.29,5.54,.30));
}
for (const centre of [4.57,5.67,6.77,7.88]) {
  cuts.push(arch(risalit,centre,.86,12.10,12.58,13.04,.37));
}
for (const centre of [1.04,2.11,3.18,9.30,10.37,11.44]) {
  cuts.push(arch(street,centre,.83,11.13,11.61,12.04,.33));
}
for (const centre of [2.36,6.24,10.01,13.74]) {
  cuts.push(arch(north,centre,1.82,6.91,9.76,10.77,.44));
  for (const shift of [-.65,.65]) {
    cuts.push(arch(north,centre+shift,.91,4.26,5.37,5.61,.32));
  }
  for (const shift of [-.95,0,.95]) {
    cuts.push(arch(north,centre+shift,.78,11.15,11.59,12.01,.26));
  }
}
for (const centre of [1.75,4.65,7.67,10.60]) {
  cuts.push(arch(annexNorth,centre,1.65,3.64,5.27,5.83,.41));
}
cuts.push(arch(annexNorth,13.86,1.48,2.50,5.32,5.84,.49),
  arch(annexNorth,15.65,.92,3.71,5.10,5.50,.35));

const ledges = [
  band(street,.14,4.07,6.53,7.02,.18),band(street,8.36,12.23,6.53,7.02,.18),
  band(risalit,4.14,8.28,6.53,7.04,.18),
  band(street,.29,4.12,12.51,13.20,.26),band(street,8.30,12.10,12.52,13.17,.26),
  band(north,.43,15.62,6.50,6.98,.16),band(north,1.63,15.59,12.03,12.77,.24),
  band(annexNorth,.34,16.87,6.44,7.18,.24),
];

const building = union([hall,frontRoof,consistory,middleGable,gableCap,
  ...pilasters,...dormers,...vents,...ledges]).subtract(union(cuts));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Doopsgezinde gemeente Walcheren (Middelburg)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-18,-7.3],[-17.7,-5],[-17.4,-3],[-17.1,-.8],[-16.8,1.3],[-16.6,3.8]],
    replacesBuildings: [bag],
    description: 'Neorenaissancistische zaalkerk van Klaas Stoffels met een risalerende topgevel, rondboogvensters, afgeplat schilddak en de lage consistorie uit 1908.',
    realWorld: {
      address: 'Lange Noordstraat 62, Middelburg', monument: 508332, construction: '1889',
      consistoryYear: 1908, bagFootprintM2: 316.23, groundNapM: groundNap,
      mainRoofNapM: 16.60, apseRoofNapM: 16.56, highestRoofVentNapM: 17.54,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/508332',
      'https://dgwalcheren.nl/gebouw/',
      'https://commons.wikimedia.org/wiki/Category:Doopsgezinde_Kerk,_Middelburg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028368',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
