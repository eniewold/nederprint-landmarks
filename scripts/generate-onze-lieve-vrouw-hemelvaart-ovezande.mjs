import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-hemelvaart-ovezande';
const origin = [46090,383470];
const angle = 25.215 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.59;
const base = -.53;
const bag = 'NL.IMBAG.Pand.0654100000038992';
const height = nap => nap - groundNap;

function rectangle(x0, x1, y0, y1) {
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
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

function pointed(face, centre, width, sill, spring, tip, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r,sill],[r,sill],[r,spring,true],
    [0,tip,true],[-r,spring,true]], depth);
}

function oculus(face, centre, nap, radius, depth) {
  const profile = Array.from({length: 12}, (_, i) => {
    const angle = 2 * Math.PI * i / 12;
    return [radius * Math.cos(angle), nap + radius * Math.sin(angle), i > 0 && i < 6];
  });
  return opening(face, centre, profile, depth);
}

function octagon(cx, cy, r, k = r * .46) {
  return [[cx-r,cy-k],[cx-k,cy-r],[cx+k,cy-r],[cx+r,cy-k],
    [cx+r,cy+k],[cx+k,cy+r],[cx-k,cy+r],[cx-r,cy+k]];
}

const nave = roofed([[-18.97,-5.13],[13.31,-5.17],[13.49,-1.44],
  [13.66,3.83],[13.69,7.10],[-18.97,7.06]], [[-.001,1.122,13.737],[-.001,-1.13,16.552]]);
const choir = roofed([[13.14,-1.45],[17.84,-.96],[17.73,1.25],[17.62,3.68],[13.30,3.89]],
  [[-.001,1.051,13.172],[.009,-1.046,15.622]]);
const choirGable = roofed([[17.54,-.95],[17.99,-.92],[17.80,3.45],[17.48,3.61]],
  [[-.001,1.05,13.60],[.009,-1.04,16.07]]);
const southSacristy = roofed([[13.16,-5.18],[19.75,-5.21],[19.75,-.91],
  [20.46,-.89],[20.46,-.64],[13.35,-1.20]], [[-.001,.961,11.542],[.017,-1.224,4.664]]);
const northSacristy = roofed([[13.37,3.43],[17.67,3.41],[17.59,6.17],
  [17.61,7.24],[13.61,7.24]], [[.004,-1.095,13.888],[-.011,1.292,1.357]]);
const eastAnnex = roofed([[17.48,-1.07],[20.83,-.90],[20.83,6.16],[17.51,6.16],
  [17.51,7.04],[17.31,7.04]], [[-.020,-.003,4.545]]);
const northAnnex = roofed([[9.14,6.89],[12.11,6.89],[13.67,7.04],[13.67,7.24],
  [11.61,7.24],[11.61,7.95],[9.14,7.95]], [[-.019,-.042,4.951]]);

const towerX = -17.32;
const towerY = 1.10;
const shaft = prism(rectangle(-19.13,-15.71,-.67,2.88),base,height(16.08));
const gallery = prism(rectangle(-18.53,-16.13,-.10,2.30),height(15.91),height(18.64));
const spire = hull([
  ...ring3(rectangle(-18.49,-16.17,-.065,2.265),height(18.01)),
  ...ring3(rectangle(-18.76,-15.89,-.34,2.53),height(18.44)),
  ...ring3(rectangle(-18.75,-15.88,-.34,2.52),height(18.65)),
  ...ring3(octagon(towerX+.008,towerY-.009,1.017,.44),height(19.09)),
  [towerX,towerY,height(25.28)],
]);

const ySouth = -5.13;
const yNorth = 7.06;
const recesses = [
  pointed(facade([-19.13,2.88],[-19.13,-.67]),1.79,2.12,1.33,4.90,6.51,.64),
  pointed(facade([-19.13,2.88],[-19.13,-.67]),1.79,1.36,8.06,10.43,11.52,.42),
  pointed(facade([-19.13,2.88],[-19.13,-.67]),1.79,1.68,13.38,14.62,15.43,.30),
  pointed(facade([-18.97,7.06],[-18.97,2.83]),2.00,1.89,4.60,7.75,8.87,.55),
  pointed(facade([-18.97,-.66],[-18.97,-5.13]),2.20,1.90,4.57,7.73,8.87,.55),
  pointed(facade([13.65,3.87],[13.69,7.10]),1.55,1.31,8.43,9.42,10.62,.49),
  pointed(facade([13.31,-5.17],[13.49,-1.44]),1.67,1.27,8.31,9.44,10.55,.47),
  oculus(facade([17.94,.04],[17.84,2.30]),1.13,13.21,.43,.35),
];
const galleryFaces = [
  facade([-18.53,2.30],[-18.53,-.10]),facade([-16.13,-.10],[-16.13,2.30]),
  facade([-18.53,-.10],[-16.13,-.10]),facade([-16.13,2.30],[-18.53,2.30]),
];
for (const face of galleryFaces) {
  for (const centre of [.68,1.72]) {
    recesses.push(pointed(face,centre,.72,16.31,17.74,18.19,.25));
  }
}

const buttresses = [];
const bayCentres = [-15.84,-10.65,-5.45,-.19,5.02,10.23];
for (const [wall,side] of [[ySouth,-1],[yNorth,1]]) {
  for (const x of bayCentres) {
    if (side === -1 && x > 9) continue;
    const face = side === 1 ? facade([x+1.6,wall],[x-1.6,wall])
      : facade([x-1.6,wall-.02],[x+1.6,wall-.02]);
    recesses.push(pointed(face,1.6,1.72,3.76,6.72,7.86,.52));
  }
  for (const x of [-13.30,-8.12,-2.91,2.39,7.65,12.76]) {
    buttresses.push(roofed(rectangle(x-.34,x+.34,wall-.39,wall+.41),
      [[0,-.78*side,8.15+.78*side*wall]]));
  }
}

const frontPiers = [];
for (const [y,z,x] of [[-4.81,10.30,-18.80],[6.76,10.48,-18.80],
  [-.60,15.36,-18.82],[2.82,15.36,-18.82]]) {
  const section = rectangle(x-.36,x+.62,y-.38,y+.38);
  frontPiers.push(hull([
    ...ring3(section,base),
    ...ring3(section,height(z-.95)),
    ...ring3(rectangle(x-.26,x+.43,y-.27,y+.28),height(z-.64)),
    [x+.095,y+.01,height(z+.52)],
  ]));
}
const portalPilasters = hull([
  ...ring3(rectangle(-19.09,-18.87,-.71,2.94),height(7.31)),
  ...ring3(rectangle(-19.31,-18.87,-.70,2.95),height(7.61)),
  ...ring3(rectangle(-19.31,-18.87,-.70,2.95),height(7.72)),
]);
const entryFrame = roofed(rectangle(-19.29,-18.92,-.17,2.30),
  [[0,1.52,5.27],[0,-1.52,8.54]]);
const building = union([nave,choir,choirGable,southSacristy,northSacristy,eastAnnex,northAnnex,
  shaft,gallery,spire,entryFrame,portalPilasters,...buttresses,...frontPiers]).subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Onze Lieve Vrouw Hemelvaart (Ovezande)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20.1,-4.82],[-20.3,1.6],[-20.13,6.9],[-14.2,8.27],[-7.1,8.34],
      [.17,8.35],[9.08,8.91],[16.4,8.56],[21.52,5.8],[22.08,1.42],[3.07,-6.10],[-9.01,-6.21]],
    replacesBuildings: [bag],
    description: 'Vroege neogotische zaalkerk van W.J. Vogelpoel, met een smalle vooruitspringende geveltoren, een spits boven een vierkante klokkenlantaarn en een lager koor.',
    realWorld: {
      address: 'Hoofdstraat 60, Ovezande', municipalMonument: true, architect: 'W.J. Vogelpoel',
      constructionYear: 1859, enlargement: '1906–1907', bagFootprintM2: 481.46,
      groundNapM: groundNap, ridgeNapM: 15.15, nearSpirePeakAhn5NapM: 24.82, spirePeakNapM: 25.28,
    },
    sources: ['https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=69',
      'https://www.rkovezande.nl/geschiedenis/',
      'https://kerkfotografie.nl/onze-lieve-vrouwe-hemelvaart-ovezande/',
      'https://www.openmonumentendag.nl/monument/rk-kerk-van-parochie-olv-hemelvaart/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000038992',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
