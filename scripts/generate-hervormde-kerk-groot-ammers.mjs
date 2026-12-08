import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-groot-ammers';
const origin = [115826,437361];
const angle = 5.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.17;
const base = -.58;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0694100000000344';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(42)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}



function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}


const naveRoof = [[-.011,1.037,14.851],[.007,-1.075,13.634]];
const nave = roofed([[-13.81,-6.95],[14.88,-6.92],[16.59,-6.88],[17.43,-6.60],
  [19.85,-3.58],[20.21,-2.87],[20.15,1.71],[20.05,2.62],[17.32,4.98],
  [16.64,5.55],[14.93,5.53],[-13.81,5.25]],[
  ...naveRoof,[-1.156,-1.031,33.266],[-1.163,.967,34.293],[-2.001,-.012,48.268],
]);
const northArm = roofed([[6.73,-.93],[15.48,-.965],[15.48,10.02],[6.76,9.82]],[
  [1.34,.011,-1.533],[-1.338,.044,27.187],
]);
const southArm = roofed([[6.89,-11.03],[15.45,-11.01],[15.45,.31],[6.89,.34]],[
  [1.317,.001,-1.297],[-1.335,-.058,27.293],
]);
const northSide = roofed(rectangle(-2.844,8.66,5.20,9.135),[
  [-.028,1.829,-1.576],[.027,-1.72,23.488],
]);
const southSide = roofed(rectangle(-3.241,9.31,-10.126,-6.78),[
  [-.004,1.71,25.802],[.005,-1.774,-3.452],
]);

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const shaft = hull([
  ...ring3(rectangle(-18.69,-13.55,-3.91,2.55),base),
  ...ring3(rectangle(-18.60,-13.56,-3.81,2.48),height(10.03)),
  ...ring3(rectangle(-18.538,-13.638,-3.71,2.41),height(28.23)),
]);
const rim = hull([
  ...ring3(rectangle(-18.500,-13.68,-3.65,2.37),height(27.78)),
  ...ring3(rectangle(-18.965,-13.237,-4.13,2.865),height(28.33)),
  ...ring3(rectangle(-18.948,-13.251,-4.110,2.851),height(28.55)),
]);
const spire = hull([
  ...ring3(octagon(-16.79,-.608,1.71,.713),height(27.93)),
  ...ring3(octagon(-16.79,-.608,2.12,.876),height(28.60)),
  ...ring3(octagon(-16.81,-.618,1.89,.787),height(29.33)),
  ...ring3(octagon(-16.85,-.618,1.29,.53),height(31.87)),
  ...ring3(octagon(-16.87,-.612,.69,.279),height(35.30)),
  [-16.894,-.587,height(39.15)],
]);
function towerPier(x0,x1,y0,y1,tx,ty) {
  const x = (x0+x1)/2;
  const y = (y0+y1)/2;
  return hull([
    ...ring3(rectangle(x0,x1,y0,y1),base),
    ...ring3(rectangle(x0+.018,x1-.014,y0+.022,y1-.017),height(10.14)),
    ...ring3(rectangle(tx-.55,tx+.54,ty-.48,ty+.50),height(18.86)),
    ...ring3(rectangle(tx-.45,tx+.44,ty-.37,ty+.41),height(25.10)),
    [tx+.08*(x-tx),ty+.09*(y-ty),height(26.84)],
  ]);
}
const towerPiers = [
  towerPier(-20.09,-18.34,-3.78,-2.55,-18.73,-3.41),
  towerPier(-20.01,-18.39,1.40,2.56,-18.71,2.12),
  towerPier(-18.69,-17.48,-4.84,-3.48,-18.10,-3.78),
  towerPier(-18.57,-17.50,2.20,3.51,-18.04,2.40),
  towerPier(-14.53,-13.11,-4.04,-3.12,-13.85,-3.52),
  towerPier(-14.27,-13.17,1.91,2.76,-13.86,2.14),
];
function towerBelt(start,top,west,east,south,north) {
  return hull([
    ...ring3(rectangle(west+.26,east-.26,south+.26,north-.26),height(start)),
    ...ring3(rectangle(west,east,south,north),height(top-.10)),
    ...ring3(rectangle(west+.011,east-.013,south+.012,north-.013),height(top)),
  ]);
}
const belts = [
  towerBelt(8.27,8.78,-18.76,-13.48,-3.99,2.63),
  towerBelt(17.28,17.79,-18.71,-13.48,-3.96,2.59),
];
const wallPiers = [];
for (const [x0,x1,y0,y1,z] of [
  [-12.99,-12.15,-7.40,-6.76,6.34],[-9.46,-8.64,-7.34,-6.77,6.58],
  [-7.03,-6.21,5.05,5.67,6.65],[-9.33,-8.52,5.05,5.67,6.82],
  [-13.48,-12.68,5.03,5.67,6.71],[-6.72,-5.90,-7.32,-6.71,6.65],
  [7.28,8.18,-11.54,-10.77,7.53],[14.68,15.54,-11.47,-10.71,7.67],
  [7.11,8.00,9.56,10.31,7.52],[14.69,15.59,9.52,10.26,7.71],
  [19.67,20.68,-3.85,-2.96,7.48],[19.66,20.68,1.83,2.68,7.48],
  [16.82,17.62,4.98,5.88,7.71],[16.79,17.63,-7.37,-6.53,7.54],
]) {
  wallPiers.push(roofed(rectangle(x0,x1,y0,y1),[[0,.44,z-.44*(y0+y1)/2]]));
}

function dormer(x,y,sign,n) {
  return hull([
    ...ring3(rectangle(x-.57,x+.57,y-.74,y+.74),height(n-2.37)),
    [x-.55,y+sign*.71,height(n+.33)],[x+.55,y+sign*.71,height(n+.33)],
    [x,y+sign*.69,height(n+1.24)],[x+.018,y-sign*.63,height(n+1.47)],
  ]);
}
const dormers = [dormer(17.80,1.32,1,11.38),dormer(12.54,-3.19,-1,11.25)];

const west = facade([-18.62,2.50],[-18.62,-3.80]);
const east = facade([-13.61,-3.75],[-13.61,2.44]);
const north = facade([-13.62,2.44],[-18.61,2.44]);
const south = facade([-18.61,-3.74],[-13.62,-3.74]);
const windows = [
  pointed(west,3.15,2.09,1.38,4.38,5.44,.55),
  pointed(west,3.15,2.05,5.55,7.85,9.02,.37),
  roundArch(facade([3.65,5.25],[-13.71,5.25]),15.14,1.32,2.74,5.40,.64,.34),
  roundArch(facade([-13.69,-6.95],[3.60,-6.95]),2.68,1.42,2.61,5.38,.67,.34),
  roundArch(facade([-13.69,-6.95],[3.60,-6.95]),6.95,1.47,2.61,5.38,.67,.35),
  roundArch(facade([-2.84,9.135],[8.65,9.135]),3.89,1.54,2.65,5.54,.70,.34),
  roundArch(facade([-3.24,-10.126],[9.28,-10.126]),4.03,1.62,2.65,5.54,.70,.36),
  oculus(facade([20.21,-2.87],[20.15,1.71]),2.26,6.17,.82,.39),
];
for (const [a,b] of [
  [[6.76,9.82],[15.48,10.02]],[[6.89,-11.03],[15.45,-11.01]],
]) {
  const face = a[1] > 0 ? facade(b,a) : facade(a,b);
  windows.push(roundArch(face,4.29,1.60,1.25,4.70,.69,.36));
  for (const pos of [2.28,6.11]) {
    windows.push(roundArch(face,pos,1.28,4.34,6.76,.71,.37));
  }
}
for (const [face,mid] of [[west,3.15],[east,3.12],[north,2.50],[south,2.50]]) {
  for (const offset of [-.90,.90]) {
    windows.push(pointed(face,mid+offset,1.19,19.27,23.49,24.49,.50),
      pointed(face,mid+offset,.93,10.10,15.76,16.79,.25));
  }
  windows.push(oculus(face,mid,26.99,.68,.24));
}

const building = union([nave,northArm,southArm,northSide,southSide,shaft,rim,spire,
  ...towerPiers,...belts,...wallPiers,...dormers]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Kerk (Groot-Ammers)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-21.42,-3.88],[-21.45,-1.30],[-21.51,1.70],[-19.56,4.49],
      [-15.84,5.75],[-13.35,6.81],[-9.74,6.91],[-5.48,6.62],[-3.90,9.25],
      [-1.25,10.30],[3.51,10.31],[7.76,11.31],[11.52,11.25],[16.40,10.35],
      [17.02,7.02],[20.41,5.03],[21.83,1.86],[22.08,-1.52],[20.75,-4.80],
      [17.91,-8.24],[16.71,-11.87],[10.61,-12.31],[6.49,-11.50],
      [2.33,-11.49],[-3.81,-11.25],[-6.63,-8.47],[-10.67,-8.40],[-15.17,-6.25]],
    replacesBuildings: [bag],
    description: 'Kruiskerk met een rijk gelede laatgotische westtoren, twee transeptarmen en een driezijdig koor.',
    realWorld: {
      address: 'Kerkstraat 4, Groot-Ammers', bagRegisteredYear: 1591, naveYear: 1857,
      transeptYear: 1898, towerApproximateYear: 1500, bagFootprintM2: 589.92,
      groundNapM: groundNap, ridgeNapM: 14.28, nearSpirePeakAhn5NapM: 38.801, spirePeakNapM: 39.15,
    },
    sources: ['https://www.hervormdgrootammers.nl/historie-kerkgebouw/',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/18766',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0050.php',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Groot-Ammers)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000000344',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
