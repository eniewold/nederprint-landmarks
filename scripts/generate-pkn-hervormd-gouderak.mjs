import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'pkn-hervormd-gouderak';
const origin = [106095,444324];
const angle = 3.39 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.91;
const base = -.68;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0644100002060788';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(34)));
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


const naveRoof = [[.016,1.503,11.472],[-.026,-1.462,19.451]];
const nave = roofed([[-14.125,-2.83],[3.64,-3.04],[3.78,7.88],[-14.123,8.018]],naveRoof);
const choir = roofed([[3.23,-3.75],[8.79,.29],[8.75,5.17],[8.57,5.82],[3.37,7.98],
  [2.77,7.97],[2.67,-2.94]],[
  ...naveRoof,[-.632,-1.327,20.647],[-1.388,-.018,19.982],[-.691,1.393,14.043],
]);
const hall = roofed([[5.74,-8.40],[17.63,-2.00],[15.06,2.72],[9.50,-.22],
  [8.62,.31],[3.37,-3.61]],[[.544,-1.003,-2.30],[-.490,.924,13.861]]);
const porch = roofed([[-17.291,.513],[-16.714,.526],[-16.62,-.80],[-13.83,-.78],
  [-13.84,5.67],[-16.83,5.66],[-16.797,4.23],[-17.385,4.29]],[
  [.420,1.35,9.43],[.420,-1.35,15.87],
]);
const entranceGable = roofed([[-17.284,.53],[-16.60,.53],[-16.62,4.27],[-17.378,4.27]],
  [[.025,1.53,2.53],[.024,-1.53,10.05]]);
const stairs = hull([
  ...ring3(rectangle(-17.72,-16.91,1.25,3.54),base),
  ...ring3(rectangle(-17.57,-16.93,1.29,3.47),height(-.19)),
  ...ring3(rectangle(-17.39,-16.96,1.34,3.41),height(.04)),
]);

const bracing = [];
for (const x of [-13.755,-9.455,-5.375,-.951]) {
  bracing.push(roofed(rectangle(x-.342,x+.341,-3.68,-2.55),[[0,1.18,7.26]]));
}
for (const [x,y,z] of [[-13.77,8.34,7.06],[-9.71,8.37,7.08],[-5.48,8.37,6.98],
  [-1.22,8.35,7.02],[3.00,8.36,6.91],[8.75,5.62,6.98]]) {
  bracing.push(roofed(rectangle(x-.369,x+.364,y-.54,y+.31),[[0,-1.07,z+1.07*y]]));
}
for (const [y,z] of [[-2.59,8.41],[7.48,8.56]]) {
  bracing.push(roofed(rectangle(-14.69,-13.80,y-.37,y+.37),[[.92,0,z+13.8*.92]]));
}
const sidePorch = roofed(rectangle(-9.57,-8.00,7.81,9.508),[[.012,-1.12,12.58]]);

const shaft = hull([
  ...ring3(rectangle(-14.168,-10.26,.604,4.62),base),
  ...ring3(rectangle(-14.123,-10.33,.68,4.54),height(11.04)),
  ...ring3(rectangle(-13.761,-10.48,.99,4.35),height(17.10)),
]);
const lowerCornice = hull([
  ...ring3(rectangle(-13.735,-10.49,1.01,4.32),height(16.74)),
  ...ring3(rectangle(-13.855,-10.363,.877,4.451),height(17.05)),
  ...ring3(rectangle(-13.845,-10.369,.889,4.438),height(17.19)),
]);
const bellStage = prism(rectangle(-13.69,-10.53,1.01,4.328),height(17.03),height(20.96));
const eaves = hull([
  ...ring3(rectangle(-13.65,-10.57,1.05,4.298),height(20.46)),
  ...ring3(rectangle(-13.853,-10.364,.868,4.514),height(20.78)),
  ...ring3(rectangle(-13.841,-10.381,.882,4.497),height(20.966)),
]);
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(rectangle(-13.78,-10.40,.917,4.43),height(20.77)),
  ...ring3(octagon(-12.108,2.686,1.30),height(22.11)),
  ...ring3(octagon(-12.106,2.688,.82),height(25.28)),
  ...ring3(octagon(-12.103,2.692,.47),height(28.08)),
  [-12.108,2.701,height(30.36)],
]);
const dormer = hull([
  ...ring3(rectangle(-12.427,-11.92,1.235,1.82),height(22.13)),
  [-12.447,1.049,height(23.64)],[-11.908,1.051,height(23.64)],
  [-12.157,1.061,height(24.39)],[-12.147,1.64,height(24.37)],
]);

const windows = [
  roundArch(facade([-17.378,4.266],[-17.284,.537]),1.885,1.15,.22,2.02,.52,.52),
  roundArch(facade([-16.608,-.793],[-13.86,-.78]),1.57,.72,1.14,2.47,.40,.31),
  roundArch(facade([-13.86,5.66],[-16.62,5.66]),1.57,.71,1.12,2.47,.39,.30),
  oculus(facade([-13.826,4.27],[-13.826,1.08]),1.57,15.75,.39,.27),
];
const north = facade([3.56,7.963],[-14.122,8.015]);
const south = facade([-14.123,-2.833],[3.29,-3.04]);
for (const pos of [2.49,6.68,10.90,15.14]) {
  windows.push(pointed(north,pos,1.81,1.84,4.16,5.98,.43),
    pointed(south,pos-.16,1.76,1.85,4.14,5.97,.41));
}
const choirEast = facade([8.79,.29],[8.75,5.17]);
windows.push(pointed(choirEast,2.44,2.0,1.81,4.49,6.12,.15));
const clockFaces = [
  [facade([-13.69,4.328],[-13.69,1.01]),1.659],
  [facade([-10.53,1.01],[-10.53,4.328]),1.659],
  [facade([-10.53,4.328],[-13.69,4.328]),1.58],
  [facade([-13.69,1.01],[-10.53,1.01]),1.58],
];
for (const [face,mid] of clockFaces) {
  windows.push(lintel(face,mid,.82,17.64,19.45,.32));
}
for (const [face,mid] of [clockFaces[0],clockFaces[2]]) {
  windows.push(oculus(face,mid,20.11,.50,.23));
}

const building = union([nave,choir,hall,porch,entranceGable,stairs,...bracing,sidePorch,
  shaft,lowerCornice,bellStage,eaves,spire,dormer]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'PKN Hervormd (Gouderak)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-18.7,.92],[-18.72,3.74],[-16.04,6.29],[-14.16,9.53],
      [-11.50,9.52],[-6.74,9.41],[-3.72,9.41],[.36,9.41],[3.73,9.31],
      [6.15,7.88],[9.43,6.95],[11.68,3.97],[16.02,4.39],[18.88,-1.14],
      [12.49,-5.82],[6.68,-9.37],[1.84,-4.18],[-2.8,-4.19],[-6.66,-4.17],[-11.57,-4.17],[-15.46,-3.73]],
    replacesBuildings: [bag],
    description: 'Dorpskerk uit 1658 met driezijdig koor, een westportaal en een op het schip geplaatste vierkante toren met naaldspits.',
    realWorld: {
      address: 'Kerkstraat 3, Gouderak', firstUseYear: 1658, bagRegisteredYear: 1658,
      bagFootprintM2: 339.31, groundNapM: groundNap, ridgeNapM: 15.55,
      nearSpirePeakAhn5NapM: 29.735, spirePeakNapM: 30.36,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/17026',
      'https://gouderaksekerk.nl/kerkgebouw-2/',
      'https://www.openmonumentendag.nl/monument/nh-kerk-gouderak/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_in_Gouderak',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0644100002060788',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
