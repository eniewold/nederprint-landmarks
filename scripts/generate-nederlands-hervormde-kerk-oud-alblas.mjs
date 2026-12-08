import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-oud-alblas';
const origin = [107957,430214];
const angle = 14.46 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.81;
const base = -.58;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0693100000005599';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(49)));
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
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const navePlanes = [[-.007,-1.065,17.463],[-.030,1.105,19.493]];
const nave = roofed([[-7.26,-8.93],[6.79,-8.85],[6.80,7.53],[-12.39,7.38],
  [-12.39,.33],[-7.26,.33]],navePlanes);
const choir = roofed([[6.59,-8.87],[10.63,-7.31],[13.51,-3.94],[13.76,-3.05],
  [13.77,1.43],[13.35,2.24],[11.17,5.26],[10.29,5.85],[6.59,7.79]],[
  ...navePlanes,[-.912,.646,24.03],[-1.062,.012,24.134],[-.854,-.672,22.492],
  [-.342,-1.016,19.172],[-.35,1.08,21.219],
]);
const southWing = roofed(rectangle(-12.39,-7.11,-7.08,.12),[[-.030,1.116,13.535]]);
const lowExtension = roofed(rectangle(-12.39,-7.11,-8.91,-6.90),[[.007,.025,6.263]]);
const northEntry = roofed([[-.79,7.31],[3.23,7.32],[3.22,8.22],[2.51,8.22],
  [2.51,10.49],[.19,10.49],[.18,8.19],[-.79,8.19]],[[-.104,.008,4.955]]);

const shaft = hull([
  ...ring3(rectangle(-12.41,-6.13,-1.63,5.04),base),
  ...ring3(rectangle(-12.39,-6.15,-1.61,5.02),height(11.02)),
  ...ring3(rectangle(-12.37,-6.16,-1.58,4.99),height(22.40)),
]);
function towerBelt(nap, expansion) {
  return hull([
    ...ring3(rectangle(-12.34,-6.19,-1.56,4.93),height(nap-expansion-.14)),
    ...ring3(rectangle(-12.38-expansion,-6.15+expansion,-1.59-expansion,4.99+expansion),height(nap)),
    ...ring3(rectangle(-12.37-expansion,-6.16+expansion,-1.58-expansion,4.98+expansion),height(nap+.14)),
  ]);
}
const towerBelts = [towerBelt(6.26,.09),towerBelt(10.98,.11),towerBelt(15.96,.14),towerBelt(22.38,.19)];
const cap = hull([
  ...ring3(rectangle(-12.32,-6.22,-1.48,4.91),height(22.35)),
  ...ring3(rectangle(-12.67,-6.01,-1.83,5.14),height(22.87)),
  [-9.64,1.48,height(29.72)],
]);

function pier(x0,x1,y0,y1,top) {
  const x = (x0+x1)/2;
  const y = (y0+y1)/2;
  return hull([
    ...ring3(rectangle(x0,x1,y0,y1),base),
    ...ring3(rectangle(x0+.032,x1-.025,y0+.027,y1-.031),height(top-.96)),
    ...ring3(rectangle(x-.33,x+.33,y-.26,y+.27),height(top)),
  ]);
}
const piers = [];
for (const [x0,x1,y0,y1,z] of [
  [-12.42,-11.52,7.15,8.24,8.82],[-9.72,-8.63,7.17,8.26,8.84],
  [-6.95,-6.20,7.18,8.25,8.86],[-3.76,-3.02,7.31,8.32,8.92],
  [-.79,.04,7.30,8.20,8.98],[2.43,3.23,7.32,8.22,8.94],[5.57,6.42,7.24,8.20,8.91],
  [-6.90,-6.16,-9.80,-8.69,8.55],[-3.84,-3.05,-9.84,-8.74,8.73],
  [-.85,.06,-9.81,-8.72,8.63],[2.30,3.23,-9.78,-8.68,8.64],
  [5.28,6.12,-9.75,-8.68,8.61],[10.66,11.39,-7.78,-6.46,8.57],
  [13.44,14.32,-3.98,-2.99,8.53],[13.27,14.45,1.38,2.28,8.68],
  [10.33,11.53,5.18,6.47,8.70],
]) piers.push(pier(x0,x1,y0,y1,z));

const portalFrame = hull([
  ...ring3(rectangle(-12.64,-12.25,.25,3.17),base),
  ...ring3(rectangle(-12.63,-12.23,.25,3.17),height(4.30)),
  [-12.61,1.71,height(5.07)],[-12.24,1.75,height(5.18)],
]);
const hollows = [];
const west = facade([-12.41,5.02],[-12.41,-1.61]);
hollows.push(roundArch(facade([-12.63,3.13],[-12.63,.32]),1.42,1.93,2.24,3.95,.79,.60),
  lintel(west,3.35,.66,7.47,8.31,.31),lintel(west,3.29,.34,12.76,13.86,.24));
const bellFaces = [
  [west,3.33],[facade([-6.15,-1.60],[-6.15,5.01]),3.23],
  [facade([-6.14,4.99],[-12.38,4.99]),3.12],
  [facade([-12.37,-1.59],[-6.16,-1.59]),3.07],
];
for (const [face,mid] of bellFaces) {
  hollows.push(roundArch(face,mid,1.64,16.28,19.03,.82,.60),
    oculus(face,mid,21.13,.77,.34));
  for (const offset of [-2.04,-1.15,1.19,2.08]) {
    hollows.push(roundArch(face,mid+offset,.63,16.43,18.19,.66,.33),
      roundArch(face,mid+offset,.53,20.33,21.56,.60,.28));
  }
}
const north = facade([6.43,7.52],[-12.37,7.38]);
const south = facade([-7.07,-8.93],[6.38,-8.87]);
for (const [face,positions] of [[north,[2.08,4.74,8.39,11.38,14.33,17.16]],
  [south,[1.78,4.62,7.47,10.38,12.71]]]) {
  for (const m of positions) hollows.push(roundArch(face,m,1.40,3.75,6.55,.83,.48));
}
for (const [a,b] of [[[6.58,-8.84],[10.64,-7.31]],[[10.63,-7.31],[13.51,-3.94]],
  [[13.76,-3.05],[13.77,1.43]],[[13.35,2.24],[11.17,5.26]],[[10.29,5.85],[6.59,7.79]]]) {
  const m=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(roundArch(facade(a,b),m,1.43,3.68,6.48,.89,.45));
}
const smallWest=facade([-12.39,-1.66],[-12.39,-8.89]);
for (const m of [2.28,4.67]) hollows.push(lintel(smallWest,m,1.06,2.46,4.53,.39));
hollows.push(lintel(smallWest,2.21,.88,6.17,7.41,.33));
hollows.push(lintel(facade([2.50,10.49],[.21,10.49]),1.11,1.92,3.51,.44));

const building = union([nave,choir,southWing,lowExtension,northEntry,shaft,...towerBelts,
  cap,...piers,portalFrame]).subtract(union(hollows));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Nederlands Hervormde Kerk (Oud-Alblas)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-14.15,-8.97],[-13.83,-5.18],[-13.99,-1.59],[-13.91,2.23],
      [-13.84,5.88],[-13.42,9.21],[-10.43,9.65],[-7.36,9.62],[-4.45,9.70],
      [-1.76,10.38],[-.87,11.74],[1.41,11.79],[3.75,11.46],[4.28,9.67],
      [7.23,9.45],[10.08,8.19],[12.10,7.05],[13.61,4.52],[15.62,2.81],
      [15.56,-.52],[15.67,-4.41],[13.50,-5.85],[12.22,-8.43],[9.94,-9.34],
      [7.00,-10.77],[4.07,-11.06],[1.11,-11.13],[-2.00,-11.18],[-5.20,-11.21],
      [-8.28,-10.51],[-11.26,-10.34]],
    replacesBuildings: [bag],
    description: 'Zaalkerk met vijfzijdig koor, rondboogvensters en een ingebouwde laatmiddeleeuwse bakstenen westtoren met tentdak.',
    realWorld: {
      address: 'Dorpsstraat 50–52, Oud-Alblas', bagRegisteredYear: 1840, naveYear: 1841,
      towerApproximateYear: 1400, bagFootprintM2: 417.20, groundNapM: groundNap,
      ridgeNapM: 18.56, towerEaveNapM: 22.87, topAhn5NapM: 32.053, modelCapTopNapM: 29.72,
    },
    sources: ['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/31890',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31891',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Oud-Alblas)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0693100000005599',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
