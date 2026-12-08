import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'julianakerk-sassenheim';
const origin = [95587, 471059];
const angle = 41.87 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .63;
const base = -.67;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.1525100000000153';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(32)));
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

// De kruiskap is uit drie afzonderlijke kappen met doorlopende nokvlakken opgebouwd.
const main = roofed([[-17.09,-8.38],[.55,-8.35],[.62,7.87],[-17.18,7.89]], [
  [-.011,-1.296,16.959],[-.007,1.293,17.577],
]);
const cross = roofed([[-6.58,-14.32],[6.05,-14.23],[5.91,-5.95],[5.91,8.35],
  [5.88,13.99],[-6.09,13.91],[-6.06,5.63],[-6.42,-6.30]], [
  [1.29,.002,17.458],[-1.287,.001,17.042],
]);
const shortArm = roofed([[3.80,-6.36],[7.97,-6.12],[8.21,5.61],[7.34,5.66],[6.81,6.79],[4.13,7.39]], [
  [.017,-1.298,16.984],[.022,1.281,17.457],
]);

const flatHall = roofed([[5.12,-13.72],[6.06,-13.72],[6.06,-13.42],[13.53,-13.39],
  [13.39,11.42],[8.12,11.39],[8.12,12.19],[5.54,10.05],[5.10,9.42],[5.12,-6.42]],
  [[.001,-.002,4.90]]);
const eastEntry = roofed([[5.73,9.43],[8.12,11.15],[8.11,13.41],[5.78,13.4]],[[0,-.045,4.231]]);
const northLink = roofed([[-17.19,7.63],[-11.46,7.64],[-11.46,10.0],[-8.37,10.0],[-8.38,12.62],
  [-7.84,12.61],[-7.84,16.31],[-15.35,16.31],[-15.34,10.92],[-17.19,9.04]],[[.004,-.005,3.49]]);
const northWing = roofed([[-17.72,16.11],[-15.62,16.11],[-15.62,15.95],[-7.61,15.95],
  [-7.61,16.1],[-6.55,16.1],[-6.56,20.68],[-17.72,20.65]],[[-.001,.993,-12.165]]);
const southLink = roofed([[-17.09,-7.95],[-11.41,-8.11],[-10.85,-10.51],[-11.51,-11.81],
  [-11.50,-14.32],[-12.18,-14.33],[-17.09,-9.42]],[[.011,.005,3.517]]);
const northShoulder = roofed([[-12.15,7.70],[-5.91,7.71],[-6.09,10.19],[-7.89,10.55],
  [-9.44,10.64],[-11.66,10.27]],[[.001,0,6.83]]);
const southShoulder = roofed([[-12.67,-8.12],[-6.26,-8.14],[-6.45,-10.58],
  [-8.04,-10.61],[-11.60,-10.25]],[[.002,0,6.82]]);
const northPortal = roofed([[-11.80,9.53],[-8.70,9.53],[-7.69,10.57],[-7.80,13.69],
  [-9.64,13.73],[-9.64,14.23],[-10.68,13.72],[-11.44,13.72]], [
  [1.19,.01,23.04],[-1.21,.002,-.04],[0,1.09,-1.28],[0,-1.085,24.53],
]);
const southPortal = roofed([[-11.84,-10.14],[-8.04,-10.33],[-6.52,-10.43],
  [-6.58,-14.30],[-11.80,-14.31]],[
  [1.20,-.01,23.19],[-1.208,0,-.095],[0,1.091,25.15],[0,-1.136,-2.36],
]);

function octagon(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const theta = (i+.5)*Math.PI/4;
    return [x+r*Math.cos(theta),y+r*Math.sin(theta)];
  });
}
const ruiter = [.012,-.286];
const ring = (radius,z) => ring3(octagon(...ruiter,radius),height(z));
const ruiterBase = hull([
  ...ring3(rectangle(-1.37,1.44,-1.66,1.15),height(15.15)),
  ...ring3(rectangle(-1.37,1.44,-1.66,1.15),height(18.64)),
  ...ring3(rectangle(-1.17,1.22,-1.47,.96),height(19.72)),
]);
const ruiterShoulder = hull([...ring(1.21,19.41),...ring(1.50,19.85),
  ...ring(1.38,20.10),...ring(.86,21.32)]);
const ruiterLantern = hull([...ring(.83,21.10),...ring(.84,22.72),
  ...ring(1.04,23.01),...ring(.58,23.26)]);
const ruiterCrown = hull([...ring(.46,23.10),...ring(.63,23.66),...ring(.60,23.94),
  ...ring(.35,24.30)]);
const spire = hull([...ring(.425,23.99),...ring(.39,24.58),...ring(.21,26.88),
  [...ruiter,height(28.74)]]);
const bellFaces = octagon(...ruiter,.839);
const details = bellFaces.map((a,i) => {
  const b = bellFaces[(i+1)%bellFaces.length];
  return roundArch(facade(a,b),.33,.41,21.58,22.32,.19,.13);
});

// Vensters en deuren zijn blinde, steunvrij afgeschuinde nissen.
const westGable = facade([-17.18,7.89],[-17.09,-8.38]);
details.push(roundArch(westGable,8.07,3.85,7.69,11.38,1.91,.54));
for (const x of [3.05,4.45,5.85,10.24,11.64,13.02]) {
  details.push(roundArch(westGable,x,.75,1.48,2.73,.39,.45));
}
for (const x of [5.15,11.05]) details.push(roundArch(westGable,x,.72,8.56,10.26,.43,.42));

const southGable = facade([-6.58,-14.32],[6.05,-14.23]);
const northGable = facade([5.88,13.99],[-6.09,13.91]);
for (const [face,mid] of [[southGable,6.38],[northGable,6.10]]) {
  details.push(roundArch(face,mid,2.81,5.78,12.65,1.32,.58));
  for (const shift of [-2.18,2.18]) details.push(roundArch(face,mid+shift,1.25,5.77,10.53,.68,.43));
  details.push(roundArch(face,mid,.71,14.39,15.47,.34,.42));
}
const eastGable = facade([7.97,-6.12],[8.21,5.61]);
for (const centre of [2.83,5.89,8.97]) details.push(roundArch(eastGable,centre,1.33,5.96,9.36,.71,.46));
details.push(roundArch(eastGable,5.89,1.30,11.10,13.85,.72,.44));

const southSide = facade([-17.09,-8.38],[.55,-8.35]);
const northSide = facade([.62,7.87],[-17.18,7.89]);
for (const n of [1.43,3.00,4.43]) {
  details.push(roundArch(southSide,n,.77,2.02,4.63,.37,.45),
    roundArch(northSide,17.80-n,.77,2.02,4.63,.37,.41));
}
const southDoor = facade([-11.84,-10.14],[-11.80,-14.31]);
const northDoor = facade([-11.44,13.72],[-11.80,9.53]);
const lowerSouthDoor = facade([-17.09,-9.42],[-12.18,-14.33]);
const lowerNorthDoor = facade([-17.19,9.04],[-17.18,7.89]);
details.push(lintel(lowerSouthDoor,2.96,1.94,.65,2.86,.32),
  roundArch(southDoor,2.22,1.17,5.05,6.98,.60,.44),
  lintel(lowerNorthDoor,.58,.82,.65,2.81,.48),
  roundArch(northDoor,2.10,1.15,5.12,6.97,.59,.43));

const eastWall = facade([13.53,-13.39],[13.39,11.42]);
for (const u of [3.07,6.85,10.61,14.48,18.16,22.02]) details.push(lintel(eastWall,u,1.34,1.24,3.56,.43));

const pieces = [main,cross,shortArm,flatHall,eastEntry,northLink,northWing,southLink,
  northShoulder,southShoulder,northPortal,southPortal,ruiterBase,ruiterShoulder,ruiterLantern,ruiterCrown,spire];
const building = union(pieces).subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de bouwdelen, dakruiter en steunvrije gevelopeningen');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Julianakerk (Sassenheim)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-18.65,-4.23],[-18.79,-.60],[-18.73,3.25],[-18.51,7.00],
      [-18.63,10.80],[-14.64,-13.75],[-13.53,-15.08],[-9.61,-15.65],[-5.62,-15.47],
      [-1.23,-15.60],[2.25,-15.51],[6.00,-15.36],[9.91,-14.81],[14.57,-13.08],
      [14.68,-7.83],[14.72,-2.92],[14.63,2.15],[14.59,7.22],[14.05,12.23],
      [8.52,14.72],[4.97,15.31],[.67,15.42],[-3.45,15.43],[-6.96,15.27]],
    replacesBuildings: [bag],
    description: 'Gemeentelijk monument uit 1912 met kruisende zadeldaken, dakruiter en portalen uit de uitbreiding van Berend Tobia Boeyinga in 1926–1927.',
    realWorld: {
      address: 'Julianalaan 6, Sassenheim', bagRegisteredYear: 1911, openedYear: 1912,
      extensionYears: '1926–1927', monumentStatus: 'Gemeentelijk monument',
      currentUse: 'Kerkdiensten Mozaiek071; herbestemming tot zorgappartementen in voorbereiding',
      bagFootprintM2: 890.34, groundNapM: groundNap, ridgeNapM: 17.41, topAhn5NapM: 28.744,
    },
    sources: ['https://www.teylingen.nl/fileadmin/user_upload/Lijst_rijks-_en_gemeentelijke_monumenten_Teylingen_250816__1_.pdf#page=6',
      'https://www.pgsassenheim.nl/laatste_kerkdienst_in_julianakerk/',
      'https://www.pgsassenheim.nl/verkoop_julianakerk/',
      'https://hvg-bv.nl/projecten-julianakerk-sassenheim/',
      'https://071.mozaiek.nl/contact',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000153',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
