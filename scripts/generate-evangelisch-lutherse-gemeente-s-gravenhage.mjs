import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'evangelisch-lutherse-gemeente-s-gravenhage';
const origin = [81106,454628];
const angle = 17.21 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .78;
const base = -.54;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0518100000339346';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(30)));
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

const hall = roofed([[-12.56,-14.38],[25.77,-14.38],[25.26,-9.17],[25.45,-6.84],
  [25.14,-2.91],[24.59,-.60],[24.36,4.64],[21.60,5.22],[.55,5.22],
  [.54,4.82],[-12.38,4.82],[-12.68,-2.42],[-12.64,-9.39]],
  [[-.001,.002,24.283],[0,-1.091,24.347],[-.002,1.049,34.274],
    [1.087,.004,32.603],[-1.084,-.007,45.364]]);

const rearStack = roofed([[-15.04,-6.96],[-14.56,-6.97],[-14.52,-9.53],[-12.44,-9.36],
  [-10.36,-9.14],[-10.35,-8.84],[-11.57,-6.64],[-12.59,-6.60]], [[-.062,-.008,20.588]]);
const rearLink = roofed([[-15.07,-6.97],[-12.63,-6.95],[-12.52,-2.43],[-15.24,-2.53]],
  [[.031,-.009,19.102]]);
const passage = roofed([[-21.70,-4.87],[-15.37,-4.70],[-15.00,-5.24],[-14.88,-2.61],
  [-21.71,-2.63]], [[.025,-.011,5.026]]);
const westGatehouse = roofed([[-32.06,-2.93],[-31.62,-5.06],[-21.18,-5.06],[-21.18,-2.71]],
  [[1.157,.226,46.772],[-.850,-.180,-10.646]]);

const northLink = roofed([[.46,5.06],[10.00,5.09],[10.90,7.36],[11.32,11.06],
  [3.32,10.81],[3.02,11.00],[.48,8.75]], [[-.010,1.13,.185],[-.027,-.997,17.447],
  [.894,-.010,4.031],[-.872,-.048,15.854],[.003,.015,7.63]]);
const northRear = roofed([[-8.45,15.46],[-8.29,8.69],[.66,8.70],[1.68,10.90],[1.32,15.66]],
  [[-.010,1.274,-5.977],[.013,-1.187,24.113],[1.26,.032,17.01],[-1.275,-.023,7.816],
    [.003,.029,7.652]]);
const northFlat = roofed([[.65,8.94],[1.63,9.54],[3.37,10.52],[2.93,15.66],[1.31,15.65]],
  [[-.025,-.019,6.11]]);
const sacristyFlat = roofed([[9.74,5.12],[16.08,5.11],[15.48,8.54],[13.74,8.22],
  [11.11,7.65],[9.90,7.32]], [[.022,.013,9.349]]);
const northInner = roofed([[10.78,7.40],[15.16,7.80],[14.20,11.16],[11.29,11.07]], [[.003,.014,4.422]]);
const sacristy = roofed([[15.76,5.09],[21.75,5.10],[22.08,11.43],[14.14,11.17],
  [14.03,8.05]], [[-.017,-1.236,22.854],[.037,1.504,-.268],[1.805,-.050,-18.288]]);
const kosterij = roofed([[21.61,4.52],[24.33,4.58],[27.14,4.82],[26.63,11.57],[21.91,11.43]],
  [[-.025,-1.065,24.285],[-1.084,-.067,41.156],[.013,.962,6.661]]);

const front = facade([25.77,-14.38],[24.38,4.64]);
const middle = 9.53;
const strip = (face,from,to,inside,outside) =>
  [face(from,inside),face(to,inside),face(to,outside),face(from,outside)];
function ledge(face,from,to,lower,outer,upper,projection,seat=-.06) {
  return hull([
    ...ring3(strip(face,from,to,-.31,seat),height(lower)),
    ...ring3(strip(face,from+.008,to-.008,-.30,projection),height(outer)),
    ...ring3(strip(face,from+.016,to-.016,-.29,projection-.024),height(upper)),
  ]);
}

const facadeWall = roofed(strip(front,.013,19.06,-2.77,.028),[[.004,-.001,19.336]]);
const plinth = ledge(front,.07,19.00,5.56,6.23,6.47,.18);
const mainCornice = ledge(front,.11,18.99,17.42,18.60,19.30,.53);
const crownTrim = ledge(front,.22,18.88,18.86,19.51,19.65,.66,.13);
const entrance = prism(strip(front,middle-2.27,middle+2.27,-.32,.37),base,height(5.96));
const centralFrame = prism(strip(front,middle-2.17,middle+2.17,-.30,.38),height(6.10),height(15.91));
const windowHeader = ledge(front,middle-2.56,middle+2.56,15.10,15.76,16.01,.57);
const plinthSteps = hull([
  ...ring3(strip(front,middle-2.86,middle+2.86,-.13,1.01),base),
  ...ring3(strip(front,middle-2.71,middle+2.71,-.11,.96),height(1.00)),
  ...ring3(strip(front,middle-2.39,middle+2.39,-.10,.64),height(1.40)),
]);

function pediment(centre,halfWidth,floor,apex,faceInset,faceLedge) {
  return hull([
    ...ring3(strip(front,centre-halfWidth,centre+halfWidth,faceInset,faceLedge),height(floor)),
    [...front(centre,faceLedge-.025),height(apex)],
    [...front(centre,faceInset+.10),height(apex-.11)],
  ]);
}
const mainPediment = pediment(middle+.02,4.08,18.81,21.14,-2.28,.38);
const porchPediment = pediment(middle,2.44,5.86,7.17,-.37,.35);
const porchLintel = ledge(front,middle-2.48,middle+2.48,5.36,5.99,6.21,.47,-.047);
const plaque = hull([
  ...ring3(strip(front,middle-1.70,middle+1.70,-.16,.33),height(15.88)),
  ...ring3(strip(front,middle-1.17,middle+1.17,-.15,.317),height(16.88)),
]);

const recesses = [
  lintel(front,middle,2.45,1.23,5.16,.68),
  roundArch(front,middle,2.53,6.48,12.69,1.25,.60),
];
for (const centre of [3.35,15.71]) {
  recesses.push(roundArch(front,centre,2.74,6.47,12.35,1.30,.47));
  recesses.push(lintel(front,centre,2.95,2.02,5.37,.31));
  recesses.push(lintel(front,centre,3.04,14.18,16.70,.22));
}
const north = facade([21.40,5.22],[.65,5.22]);
for (const x of [18.43,12.86,7.22,1.78]) {
  recesses.push(roundArch(north,21.40-x,2.51,9.61,15.49,1.26,.43));
}
const northRearFace = facade([.51,4.82],[-12.35,4.82]);
for (const x of [-3.61,-9.14]) {
  recesses.push(roundArch(northRearFace,.51-x,2.68,9.03,15.49,1.25,.45));
}
const rear = facade([-12.38,4.82],[-12.68,-2.42]);
recesses.push(roundArch(rear,3.48,2.48,8.22,14.28,1.22,.47));

const kosterijFront = facade([27.14,4.82],[26.63,11.57]);
recesses.push(lintel(kosterijFront,1.30,1.31,1.22,3.64,.42));
for (const centre of [1.38,3.56,5.45]) {
  for (const [sill,head] of [[4.29,6.25],[7.54,9.57]]) {
    recesses.push(lintel(kosterijFront,centre,1.12,sill,head,.35));
  }
}
const kosterijDormer = hull([
  ...ring3(rectangle(25.17,26.55,8.87,10.40),height(11.39)),
  [26.50,9.04,height(14.03)],[26.50,10.23,height(14.03)],
  [25.24,9.04,height(14.19)],[25.24,10.23,height(14.19)],
]);
recesses.push(lintel(facade([26.51,9.02],[26.51,10.25]),.615,.81,12.42,13.63,.24));

const smokeStacks = [];
for (const [x,y,z] of [[-7.40,.01,26.94],[-7.40,-9.56,26.96],
  [19.43,-.11,26.96],[19.27,-9.56,27.08]]) {
  smokeStacks.push(roofed(rectangle(x-.55,x+.55,y-.49,y+.49),[[0,0,z]],height(23.22)));
}
const ventilators = [
  roofed([[-5.34,-5.93],[-3.61,-6.00],[-3.28,-3.83],[-5.11,-3.55]],
    [[.001,-.004,25.354]],height(23.81)),
  roofed([[15.47,-5.98],[17.12,-5.81],[16.88,-3.87],[14.94,-4.02]],
    [[.001,-.004,25.351]],height(23.82)),
];
const building = union([hall,rearStack,rearLink,passage,westGatehouse,northLink,northRear,northFlat,
  sacristyFlat,northInner,sacristy,kosterij,facadeWall,plinth,mainCornice,crownTrim,entrance,
  centralFrame,windowHeader,plinthSteps,mainPediment,porchPediment,porchLintel,plaque,kosterijDormer,
  ...smokeStacks,...ventilators]).subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: "Evangelisch Lutherse Gemeente ('s-Gravenhage)", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[27.88,-12.58],[27.65,-9.43],[27.54,-6.36],[27.34,-3.23],
      [27.16,-.77],[26.92,1.77],[26.77,3.63],[28.51,7.43],[28.08,10.81],
      [-13.42,2.21],[-16.49,-1.66],[-23.75,-1.57]],
    replacesBuildings: [bag],
    description: 'Classicistische zaalkerk van Pieter de Swart aan de Lutherse Burgwal, met een afgeplat schilddak, brede kroonlijst met fronton en drie rondboogvensters.',
    realWorld: {
      address: 'Lutherse Burgwal 7–9, Den Haag', architect: 'Pieter de Swart', rijksmonument: 17744,
      construction: '1759–1761', bagRegisteredYear: 1700, bagFootprintM2: 1014.00, groundNapM:groundNap,
      plateauNapM: 24.28, highestAhn5ReturnNapM: 27.045, roofStackTopNapM: 27.08,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/17744',
      'https://www.monumentenzorgdenhaag.nl/monumenten/lutherse-burgwal-9',
      'https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Den_Haag)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000339346',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
