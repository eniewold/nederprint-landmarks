import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-geestkapel-gorinchem';
const origin = [126637,427021];
const angle = -6.15 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.27;
const base = -.58;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0512100000037705';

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


const northWest = [-14.462,5.095];
const southWest = [-13.371,-4.162];
const rearSouth = [13.443,-4.189];
const rearNorth = [13.077,5.229];
const shell = roofed([southWest,rearSouth,rearNorth,northWest],[
  [.019,-1.549,16.580],[-.021,1.385,14.092],
]);

const street = facade(northWest,southWest);
function band(u0,u1,start,end) {
  return [street(u0,start),street(u1,start),street(u1,end),street(u0,end)];
}
const gable = roofed(band(.042,9.279,-1.03,.095),[
  [0,-1.68,19.89],[0,1.68,16.58],[0,0,20.23],
]);
const corners = [
  roofed(band(.014,.83,-.69,.105),[[0,0,10.43]]),
  roofed(band(8.52,9.319,-.69,.108),[[0,0,10.48]]),
];
const frame = hull([
  ...ring3(band(3.43,5.98,-.19,.069),height(2.42)),
  ...ring3(band(3.50,5.90,-.19,.29),height(2.92)),
  ...ring3(band(3.60,5.83,-.19,.27),height(3.04)),
]);

const shaft = hull([
  ...ring3(rectangle(-13.78,-9.36,-.87,2.74),height(11.38)),
  ...ring3(rectangle(-13.58,-9.60,-.65,2.59),height(18.47)),
  ...ring3(rectangle(-13.115,-9.83,-.526,2.481),height(24.23)),
]);
const rim = hull([
  ...ring3(rectangle(-13.105,-9.846,-.498,2.456),height(23.81)),
  ...ring3(rectangle(-13.25,-9.701,-.652,2.595),height(24.09)),
  ...ring3(rectangle(-13.238,-9.711,-.643,2.584),height(24.31)),
]);

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(rectangle(-13.176,-9.741,-.571,2.532),height(24.184)),
  ...ring3(octagon(-11.49,.984,1.36),height(25.67)),
  ...ring3(octagon(-11.48,1.008,1.03),height(29.39)),
  ...ring3(octagon(-11.43,1.021,.52),height(35.64)),
  [-11.432,1.031,height(39.12)],
]);
const dormer = hull([
  ...ring3(rectangle(-12.931,-12.33,.42,1.56),height(24.89)),
  [-13.02,.41,height(25.44)],[-13.02,1.55,height(25.44)],
  [-12.96,.98,height(26.55)],[-12.15,1.02,height(26.31)],
]);

const west = facade([-13.18,2.46],[-13.18,-.51]);
const east = facade([-9.91,-.52],[-9.91,2.438]);
const north = facade([-9.87,2.474],[-13.16,2.474]);
const south = facade([-13.16,-.52],[-9.87,-.52]);
const windows = [
  roundArch(facade(street(0,.097),street(1,.097)),4.71,1.56,2.94,4.46,.63,.40),
  pointed(facade(street(0,.097),street(1,.097)),4.71,2.15,5.14,9.68,11.31,.45),
  pointed(facade(street(0,.097),street(1,.097)),2.00,1.02,5.43,7.79,8.65,.34),
  pointed(facade(street(0,.097),street(1,.097)),7.39,1.04,5.49,7.84,8.67,.35),
  lintel(facade(street(0,.097),street(1,.097)),1.92,1.32,3.54,5.37,.28),
  lintel(facade(street(0,.097),street(1,.097)),7.55,1.30,3.56,5.40,.28),
  oculus(facade(street(0,.097),street(1,.097)),4.66,14.51,.94,.33),
  lintel(facade([13.43,-4.19],[13.07,5.23]),4.41,1.18,3.32,5.27,.28),
];
for (const [face,mid] of [[west,1.49],[east,1.48],[north,1.645],[south,1.645]]) {
  for (const step of [-.89,0,.89]) {
    windows.push(roundArch(face,mid+step,.53,19.04,22.94,.39,.27));
  }
  windows.push(oculus(face,mid,23.33,.63,.17));
}
const building = union([shell,gable,...corners,frame,shaft,rim,spire,dormer]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Heilige Geestkapel (Gorinchem)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-16.12,-4.55],[-16.61,-2.62],[-16.97,-.45],[-17.01,2.18],
      [-17.15,4.45],[-15.72,6.12],[-12.37,6.45],[-8.23,6.56],[-4.82,6.50],
      [-.63,6.51],[3.57,6.50],[8.49,6.37],[12.68,6.50],[14.58,4.08],
      [15.03,1.79],[15.18,-.67],[14.97,-3.50]],
    replacesBuildings: [bag],
    description: 'Bewaarde voorgevel en toren van de middeleeuwse Heilige Geestkapel, met het latere gebouw erachter.',
    realWorld: {
      address: 'Arkelstraat 28, Gorinchem', bagRegisteredYear: 1816,
      bagFootprintM2: 253.64, groundNapM: groundNap, ridgeNapM: 15.28,
      nearSpirePeakAhn5NapM: 38.817, spirePeakNapM: 39.12,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/16551',
      'https://www.archeologiegorinchem.com/geschiedenis-en-monumenten-van-gorinchem/arkelstraat-28-heilige-geestkapel/',
      'https://commons.wikimedia.org/wiki/Category:Heilige_Geestkapel_(Gorinchem)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0512100000037705',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
