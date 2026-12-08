import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-machutuskerk-monster';
const origin = [71961,448816];
const angle = -86.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.16;
const base = -.62;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.1783100000039221';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(35)));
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

const naveRoof = [[-.003,.966,15.267],[-.002,-.964,13.856]];
const nave = roofed([[-22.39,-6.02],[2.67,-6.21],[10.23,-6.03],[12.68,-6.10],
  [12.69,4.83],[-22.40,4.85]],naveRoof);
const choir = roofed([[11.64,-6.10],[14.43,-6.09],[14.43,-4.95],[18.45,-4.95],
  [18.46,2.38],[15.05,2.38],[15.05,4.82],[11.68,4.83]],naveRoof);

const transept = roofed([[2.26,-9.04],[2.91,-8.81],[11.88,-8.57],
  [12.16,-6.59],[12.15,7.63],[2.22,7.62],[2.20,6.93],[2.15,6.90]],[
  [1.207,-.011,6.701],[-1.243,.002,22.504],
]);
const transeptLip = roofed([[2.64,-9.06],[10.78,-9.05],[11.88,-8.49],[2.32,-8.32]],[
  [1.213,-.022,6.685],[-1.240,-.037,22.572],
]);
const rearGableCap = roofed(rectangle(18.12,18.45,-1.14,-.27),[[0,0,15.26]],height(13.28));
const transeptGableCap = roofed(rectangle(6.10,6.91,-9.05,-8.72),[[0,0,15.15]],height(13.28));

const westNorth = roofed([[-19.36,4.66],[-17.13,4.64],[-14.28,4.58],
  [-2.84,4.57],[2.40,4.62],[2.40,7.67],[-6.96,7.67],[-6.96,11.70],
  [-14.91,11.57],[-14.92,7.90],[-19.37,7.90]],[[-.006,-.025,4.747]]);
const oldConnection = roofed(rectangle(-19.33,-16.54,4.73,7.70),[[-.002,.038,4.917]]);

const westSouth = roofed([[-19.31,-8.98],[2.90,-9.07],[2.89,-10.73],[5.86,-10.76],
  [5.87,-8.24],[3.32,-7.41],[2.32,-6.09],[-19.29,-6.03]],[
  [-.002,.038,4.916],
]);
const sidePorch = roofed(rectangle(-19.30,-16.52,-9.03,-5.88),[
  [1.604,-.030,35.321],[-.017,1.544,17.959],[-1.732,-.078,-24.629],[.022,-1.61,-4.54],
]);
const southeastFlat = roofed(rectangle(5.83,18.46,-13.30,-8.34),[[-.001,.002,3.840]]);
const southeastPitch = roofed([[11.85,-9.46],[16.29,-9.47],[18.46,-8.67],[18.45,-4.88],
  [15.76,-4.72],[13.02,-4.89],[11.84,-5.80]],[
  [-.035,.712,11.284],[-.091,-.577,3.908],[-.793,-.007,18.864],
]);
const eastFlat = roofed([[2.36,7.58],[11.92,7.59],[11.95,2.18],[15.05,2.14],
  [18.41,1.36],[22.38,1.43],[22.38,9.40],[2.38,9.40]],[
  [-.003,-.004,4.521],
]);
const shortPorch = roofed([[17.15,-.79],[18.45,-.66],[19.10,1.37],[22.38,1.43],
  [22.38,2.34],[17.31,2.35]],[[-.181,-2.126,13.647],[-.06,.23,5.32]]);
const chimney = roofed(rectangle(12.81,13.93,-6.31,-5.17),[[0,0,15.66]]);

// De terugliggende galmverdieping staat op de vierkante halfingebouwde schacht.
const towerBase = hull([
  ...ring3(rectangle(-23.42,-19.58,-2.65,1.42),base),
  ...ring3(rectangle(-23.41,-19.59,-2.64,1.41),height(10.03)),
  ...ring3(rectangle(-23.26,-19.69,-2.53,1.27),height(15.43)),
]);
const belfry = hull([
  ...ring3(rectangle(-23.13,-19.81,-2.41,1.11),height(15.16)),
  ...ring3(rectangle(-23.13,-19.82,-2.43,1.12),height(19.89)),
]);
function rectangleCourse(x0,x1,y0,y1,nap,bevel) {
  return hull([
    ...ring3(rectangle(x0+bevel,x1-bevel,y0+bevel,y1-bevel),height(nap-bevel-.08)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.12)),
    ...ring3(rectangle(x0+.08,x1-.08,y0+.08,y1-.08),height(nap+.22)),
  ]);
}
const towerCourses = [
  rectangleCourse(-23.52,-19.48,-2.76,1.54,9.81,.20),
  rectangleCourse(-23.58,-19.41,-2.79,1.55,15.50,.38),
  rectangleCourse(-23.61,-19.39,-2.81,1.55,19.96,.51),
];
const frontCourses = [
  rectangleCourse(-22.50,-21.89,-5.97,4.81,5.87,.15),
  rectangleCourse(-22.50,-21.86,-5.98,4.81,9.44,.15),
];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(rectangle(-23.51,-19.50,-2.71,1.48),height(20.08)),
  ...ring3(octagon(-21.620,-.650,1.424,.589),height(21.54)),
  ...ring3(octagon(-21.689,-.656,.802,.332),height(24.58)),
  ...ring3(octagon(-21.766,-.658,.402,.163),height(27.30)),
  [-21.817,-.651,height(29.79)],
]);

const portalBody = roofed(rectangle(-23.62,-22.95,-1.82,.52),[[0,0,6.36]]);
const portalPediment = hull([
  ...ring3(rectangle(-23.59,-22.96,-1.77,.50),height(6.17)),
  ...ring3(rectangle(-23.73,-22.92,-1.84,.58),height(6.43)),
  [-23.70,-.64,height(6.97)],[-22.90,-.64,height(6.97)],
]);
const dormers = [];
for (const x of [-14.93,-5.27]) {
  for (const [y,side,nap] of [[-3.57,-1,11.86],[2.21,1,11.74]]) {
    dormers.push(hull([
      [x-.49,y+.26*side,height(nap-1.10)],[x+.49,y+.26*side,height(nap-1.10)],
      [x-.47,y-1.11*side,height(nap-1.10)],[x+.47,y-1.11*side,height(nap-1.10)],
      [x,y+.29*side,height(nap+1.50)],[x,y-1.08*side,height(nap+1.53)],
    ]));
  }
}

const hollows = [];
const front = facade([-22.39,4.82],[-22.39,-6.01]);
for (const u of [2.41,8.35]) {
  hollows.push(roundArch(front,u,1.44,6.12,8.51,.64,.41),lintel(front,u,1.48,2.06,5.03,.22));
}
hollows.push(lintel(facade([-23.62,.52],[-23.62,-1.82]),1.095,1.58,1.62,5.82,.47));
const middleFace = facade([-23.35,1.37],[-23.35,-2.61]);
hollows.push(roundArch(middleFace,2.01,1.25,10.43,12.58,.65,.59));
const towerFaces = [
  [facade([-23.13,1.11],[-23.13,-2.42]),1.75],
  [facade([-19.81,-2.43],[-19.81,1.11]),1.76],
  [facade([-19.82,1.12],[-23.13,1.11]),1.66],
  [facade([-23.13,-2.43],[-19.82,-2.43]),1.65],
];
for (const [face,u] of towerFaces) hollows.push(roundArch(face,u,1.22,16.05,18.22,.71,.50));
const south = facade([-22.38,-6.01],[2.62,-6.20]);
const north = facade([2.62,4.85],[-22.39,4.85]);
for (const [face,positions] of [[south,[3.55,7.38,11.50,15.47,19.46,23.13]],
  [north,[2.24,6.01,10.05,14.01,18.12,22.11]]]) {
  for (const u of positions) hollows.push(roundArch(face,u,1.72,5.03,7.98,.83,.57));
}
const transeptS = facade([2.65,-9.06],[10.78,-9.05]);
const transeptN = facade([12.14,7.63],[2.43,7.62]);
hollows.push(roundArch(transeptS,3.86,2.92,7.11,9.84,1.25,.72),
  roundArch(transeptN,5.62,2.72,6.58,9.99,1.22,.65));
const cemeteryAisle = facade([-16.50,-9.06],[2.86,-9.07]);
for (const mid of [1.32,4.14,7.23,10.39,13.43,16.58]) {
  for (const shift of [-.54,.54]) hollows.push(roundArch(cemeteryAisle,mid+shift,.71,2.13,3.31,.30,.25));
}
const southAnnexWall = facade([5.83,-13.30],[18.46,-13.30]);
for (const u of [2.12,5.02,8.67,11.23]) hollows.push(lintel(southAnnexWall,u,1.08,1.93,3.24,.23));

const building = union([nave,choir,transept,transeptLip,rearGableCap,transeptGableCap,westNorth,
  oldConnection,westSouth,sidePorch,southeastFlat,southeastPitch,eastFlat,
  shortPorch,chimney,towerBase,belfry,...towerCourses,...frontCourses,spire,
  portalBody,portalPediment,...dormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint Machutuskerk (Monster)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-25.10,-4.77],[-25.12,-2.11],[-25.09,.35],[-25.01,2.82],
      [-24.18,5.89],[-21.70,6.12],[-20.56,8.79],[-16.75,9.17],[-16.17,10.66],
      [-5.62,12.38],[-4.03,9.27],[-1.08,9.21],[1.08,10.61],[4.32,10.85],[8.02,10.83],
      [11.11,10.86],[14.94,10.91],[18.32,10.99],[21.60,10.88],[23.74,9.36],
      [23.84,6.29],[23.82,3.81],[23.77,.94],[21.21,.04],[19.87,-2.35],
      [19.97,-7.92],[19.89,-11.68],[19.37,-14.37],[16.42,-14.78],[13.31,-14.81],
      [10.26,-14.75],[6.88,-14.82],[4.15,-13.83],[4.22,-12.24],[1.21,-10.62],
      [-1.96,-10.74],[-5.49,-10.63],[-8.75,-10.65],[-12.38,-10.58],
      [-15.89,-10.58],[-19.59,-10.27],[-20.83,-8.71],[-21.65,-7.12],[-23.77,-7.07]],
    replacesBuildings: [bag],
    description: 'Eenbeukige neoclassicistische kruiskerk met vierkante geveltoren, leien naaldspits, rechthoekig koor en lage aanbouwen.',
    realWorld: {
      address: 'Choorstraat 103, Monster', monumentNumber: 30042, builtFrom: 1828,
      builtTo: 1831, extensionYear: 1859, bagRegisteredYear: 1910, bagFootprintM2: 820.52,
      groundNapM: groundNap, ridgeNapM: 14.82, spireBaseNapM: 20.08,
      topAhn5NapM: 30.816, topAhn4NapM: 28.218, modelSpireTopNapM: 29.79,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/30042',
      'https://www.monumentaalwestland.nl/monumenten/r-k-kerk-h-machutus/',
      'https://commons.wikimedia.org/wiki/Category:Machuteskerk,_Monster',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000039221',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
