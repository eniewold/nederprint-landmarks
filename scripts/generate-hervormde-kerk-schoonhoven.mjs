import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-schoonhoven';
const origin = [118826, 439730];
const angle = 7.62 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .86;
const base = -.72;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0608100001224375';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(26)));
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
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

const nave = roofed([[-8.91,-4.18],[9.78,-4.15],[9.79,5.36],[-8.86,5.41]],[
  [.004,1.261,11.795],[.007,-1.266,13.847],
]);
const vestry = roofed([[9.31,-4.135],[17.32,-4.14],[17.33,-.13],[15.05,-.12],[15.05,1.24],[9.37,1.25]],[
  [-.017,-1.086,5.293],[-.001,1.245,9.803],
]);

const porch = roofed(rectangle(1.53,4.06,-6.59,-4.01),[
  [ .602,.023,2.38],[-.615,.025,5.84],[0,0,4.02],
]);
const porchSill = hull([
  ...ring3(rectangle(1.48,4.13,-6.91,-6.26),base),
  ...ring3(rectangle(1.53,4.08,-6.83,-6.25),height(.98)),
  ...ring3(rectangle(1.56,4.04,-6.70,-6.19),height(1.18)),
]);
const steepleBody = hull([
  ...ring3([[-14.14,-2.74],[-8.81,-2.75],[-8.80,3.49],[-14.12,3.50]],base),
  ...ring3([[-14.07,-2.64],[-8.75,-2.63],[-8.73,3.42],[-14.07,3.43]],height(12.55)),
]);
const steepleEaves = hull([
  ...ring3(rectangle(-14.02,-8.80,-2.58,3.38),height(12.17)),
  ...ring3(rectangle(-14.19,-8.65,-2.77,3.56),height(12.54)),
  ...ring3(rectangle(-14.17,-8.67,-2.75,3.54),height(12.78)),
]);
// De voet van de vierkante spits is onderaan iets uitgezwenkt.
const steeple = hull([
  ...ring3(rectangle(-14.15,-8.70,-2.72,3.53),height(12.71)),
  ...ring3(rectangle(-13.68,-9.17,-2.24,3.13),height(13.71)),
  ...ring3(rectangle(-12.15,-10.16,-.54,1.60),height(18.14)),
  [-11.17,.57,height(21.54)],
]);
const finial = hull([
  ...ring3(rectangle(-11.24,-11.10,.49,.65),height(20.96)),
  ...ring3(rectangle(-11.34,-11.01,.39,.75),height(21.64)),
  [-11.17,.57,height(22.09)],
]);
const eastGable = roofed(rectangle(9.46,9.776,.37,1.22),[[0,0,13.11]],height(11.79));
const vestryGable = roofed(rectangle(17.02,17.31,-2.43,-1.56),[[0,0,7.53]],height(6.26));

function buttress(x, width, side, wall, outer) {
  const phase = side === 1 ? 5.94 : 5.50;
  const h = side === 1 ? 6.96 : 6.53;
  const rect=(first,last) => rectangle(x-width/2,x+width/2,Math.min(first,last),Math.max(first,last));
  const inside = wall-.19*side;
  return hull([...ring3(rect(inside,outer),base),
    ...ring3(rect(inside,outer-.035*side),height(phase)),
    ...ring3(rect(inside,wall+.045*side),height(h))]);
}
const piers = [
  ...[[-8.19,.74],[-4.14,.86],[.53,.85],[4.90,.82],[8.95,.75]]
    .map(([x,width]) => buttress(x,width,1,5.39,6.17)),
  ...[[-8.19,.74],[-4.11,.90],[.57,.80],[4.88,.84],[9.01,.84]]
    .map(([x,width]) => buttress(x,width,-1,-4.18,-4.94)),
];

function oculus(face,mid,nap,r,depth) {
  return opening(face,mid,Array.from({ length: 10 },(_,i) => {
    const t=i*Math.PI/5; return [r*Math.cos(t),nap+r*Math.sin(t)];
  }),depth);
}
function pointed(face,mid,width,sill,spring,tip,depth) {
  const r=width/2;
  return opening(face,mid,[[-r,sill],[r,sill],[r,spring],
    [.70*r,spring+.53*(tip-spring)],[0,tip],[-.70*r,spring+.53*(tip-spring)],[-r,spring]],depth);
}
const details = [];
const south = facade([-8.91,-4.18],[9.78,-4.15]);
const north = facade([9.79,5.36],[-8.86,5.41]);
for (const [face,positions] of [[south,[2.64,6.98,11.55,15.95]],[north,[2.85,7.03,11.41,16.0]]]) {
  for (const mid of positions) details.push(pointed(face,mid,1.40,2.93,5.35,6.32,.42));
}
const front = facade([-14.14,3.50],[-14.14,-2.74]);
details.push(roundArch(front,3.30,1.45,1.03,3.66,.83,.47));
const upperTower = [
  facade([-14.08,3.43],[-14.08,-2.64]),
  facade([-14.08,-2.64],[-8.75,-2.63]),
  facade([-8.75,-2.63],[-8.73,3.42]),
  facade([-8.73,3.42],[-14.08,3.43]),
];
for (const [i,face] of upperTower.entries()) {
  details.push(roundArch(face,[3.07,2.69,3.04,2.66][i],1.28,9.26,11.13,.77,.49));
  if (i===1 || i===3) for (const u of [1.01,2.53,4.02]) {
    details.push(lintel(face,u,.31,5.44,6.83,.24));
  }
}
const eastAttic = facade([9.795,-4.15],[9.795,5.35]);
details.push(lintel(eastAttic,4.99,1.24,8.52,10.38,.40));
const vestibuleDoor = facade([1.53,-6.59],[4.06,-6.59]);
details.push(lintel(vestibuleDoor,1.25,1.36,1.22,3.08,.46));
details.push(oculus(facade([4.06,-6.59],[4.06,-4.04]),.91,2.98,.25,.24));
const vestrySouth = facade([9.38,-4.135],[17.32,-4.14]);
for (const u of [2.22,4.09]) details.push(lintel(vestrySouth,u,1.06,2.00,3.99,.39));
details.push(lintel(vestrySouth,6.22,1.01,1.22,4.06,.40));
const vestryEast = facade([17.32,-4.14],[17.33,-.13]);
details.push(lintel(vestryEast,.9,.72,2.37,3.69,.34),oculus(vestryEast,2.05,5.95,.34,.29));

const solid = union([nave,vestry,porch,porchSill,steepleBody,steepleEaves,steeple,finial,
  eastGable,vestryGable,...piers]);
const building = solid.subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de bouwdelen, vensters en steunvrije spits');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Kerk Willige Langerak (Schoonhoven)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-15.31,-2.83],[-15.61,.14],[-15.43,3.44],[-13.50,5.08],
      [-9.36,7.23],[-5.71,7.33],[-.08,7.33],[4.57,7.21],[9.26,7.09],[10.98,5.10],
      [12.00,2.85],[15.54,2.79],[18.54,.20],[18.65,-2.34],[18.44,-4.97],[14.20,-5.24],
      [10.78,-5.97],[6.88,-5.98],[3.57,-7.59],[.64,-6.37],[-3.40,-6.16],
      [-7.19,-6.34],[-10.39,-4.29],[-13.92,-4.33]],
    replacesBuildings: [bag],
    description: 'Het Witte Kerkje van Willige Langerak met gepleisterd eenbeukig schip, steunberen, vierkante westtoren en lagere consistorie.',
    realWorld: {
      address: 'De Montignylaan 18, Schoonhoven', bagRegisteredYear: 1650, monumentNumber: 33554,
      currentUse: 'Hervormde Gemeente Willige Langerak', bagFootprintM2: 261.56,
      groundNapM: groundNap, ridgeNapM: 12.87, topAhn5NapM: 24.634, topAhn4NapM: 22.834, modelTopNapM: 22.09,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/33554',
      'https://hgwl.nl/over-de-gemeente/kerkgebouw','https://hgwl.nl/kerkdiensten',
      'https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/willige-langerak/hervormde-kerk-willige-langerak/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Willige_Langerak',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0608100001224375',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
