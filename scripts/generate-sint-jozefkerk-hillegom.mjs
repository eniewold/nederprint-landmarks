import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-jozefkerk-hillegom';
const origin = [99771,478188];
const angle = 0.78 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .42;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0534100000009332';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(39)));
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


const naveRoof = [[-.006,-1.342,.562],[.005,1.332,32.039]];
const nave = roofed([[-30.37,-17.23],[-26.8,-17.23],[-26.8,-19.40],[3.58,-19.40],
  [3.58,-17.58],[20.01,-17.58],[20.02,-6.18],[3.58,-6.18],[3.58,-3.60],
  [-26.71,-3.59],[-26.71,-5.94],[-30.37,-5.94]],naveRoof);
const transept = roofed([[3.35,-25.61],[3.35,-25.95],[14.60,-25.95],[14.60,-25.49],
  [14.93,-25.47],[14.75,2.44],[2.43,2.44],[2.43,-17.26],[3.26,-17.50]],[
  [1.337,-.005,4.432],[-1.331,.002,28.197],
]);

function gable(x0,x1,y0,y1,ridge,z,slope) {
  return roofed(rectangle(x0,x1,y0,y1),[[slope,0,z-slope*ridge],[-slope,0,z+slope*ridge]]);
}
const aisleGables = [
  gable(-25.72,-16.60,-19.40,-12.22,-21.16,12.25,1.34),
  gable(-15.75,-6.63,-19.40,-12.13,-11.17,12.25,1.33),
  gable(-5.96,3.52,-19.40,-11.98,-1.15,12.24,1.34),
  gable(-25.18,-16.86,-10.54,-3.59,-21.13,12.20,1.33),
  gable(-15.78,-7.12,-10.63,-3.65,-11.17,12.22,1.34),
  gable(-5.76,3.55,-10.83,-4.06,-1.12,12.18,1.32),
];

const upperChoir = roofed(rectangle(19.72,23.41,-15.60,-7.62),[
  [-.025,-1.307,-2.896],[.013,1.321,27.408],
]);
const northSacristy = roofed([[14.49,-4.87],[19.1,-4.87],[19.10,-4.878],[24.95,-4.88],
  [24.95,2.44],[14.49,2.44]],[
  [-.008,-.981,5.98],[.002,.982,8.36],[-.971,.014,27.794],
]);
const northLink = roofed(rectangle(14.20,19.18,-6.31,-3.30),[[-.002,-.002,5.851]]);
const southSacristy = roofed([[14.59,-25.48],[19.85,-25.46],[19.91,-17.13],
  [14.42,-17.13],[14.48,-20.01]],[
  [-.991,-.009,23.162],[-.018,.971,29.029],[-.047,-.948,-13.349],
]);
const southLink = roofed(rectangle(14.21,19.89,-19.87,-17.20),[[0,-.004,5.753]]);
const southPorch = roofed([[-6.26,-25.65],[-2.48,-25.68],[-2.48,-26.91],[.34,-26.91],
  [.34,-25.61],[3.60,-25.61],[3.62,-19.21],[-6.25,-19.22]],[
  [0,1.14,36.13],[0,-1.16,-21.30],[.91,0,13.69],
]);
const walkway = roofed([[-15.46,-5.78],[-7.95,-5.76],[-8.04,4.04],[-3.33,11.03],
  [-6.89,13.82],[-12.76,6.52],[-14.14,1.10]],[[0,.013,4.39]]);
const lowerNorth = roofed([[-8.04,-.11],[-7.96,-4.29],[2.67,-4.29],[2.67,2.44],
  [.67,2.43],[.67,3.95],[-2.62,3.95],[-2.62,2.33],[-6.37,2.32],[-6.37,-.11]],[[-.018,.001,4.45]]);
const lowerWest = roofed(rectangle(-18.75,-13.96,-6.01,3.10),[
  [-.008,-.981,5.98],[.009,.018,8.96],
]);
const baptistery = roofed([[-26.53,-6.19],[-26.57,-3.82],[-27.07,-3.17],[-28.21,-2.82],
  [-29.18,-3.16],[-29.78,-3.96],[-29.99,-4.67],[-29.70,-5.55],[-29.13,-6.23]],[
  [1.26,.012,41.77],[-1.30,0,-30.545],[.005,1.29,11.48],[0,-1.31,1.27],
]);

const westHouse = roofed([[-21.70,12.80],[-11.46,5.90],[-7.18,12.36],[-7.41,16.91],
  [-11.56,20.11],[-13.53,22.26],[-16.82,18.20],[-18.72,17.79],[-21.79,13.23]],[
  [-.637,.424,-1.927],[.618,-.399,26.397],[.425,.615,10.061],[-.4,-.626,17.794],
]);
const eastHouse = roofed([[-14.95,21.03],[-11.57,17.41],[-7.54,10.75],[-3.33,11.03],
  [-5.59,12.55],[-3.87,15.09],[-1.00,13.15],[2.59,18.48],[-10.63,27.38]],[
  [-.427,-.632,21.322],[.589,-.422,25.692],[-.61,.416,1.82],[.004,-.004,11.389],
]);
const houseShoulder = roofed([[-21.79,13.23],[-18.97,11.22],[-13.94,15.58],[-16.82,18.20],[-18.72,17.79]],[
  [.407,-.459,23.95],[-.56,-.39,5.86],[.726,.159,21.659],
]);
const houseConnector = roofed([[-13.76,8.17],[-10.12,5.08],[-5.62,10.14],
  [-8.35,13.69],[-12.00,12.03]],[[0,.015,4.46]]);
const chimneys = [
  roofed(rectangle(-12.72,-11.71,13.69,14.73),[[0,0,13.26]],height(10.27)),
  roofed(rectangle(-8.27,-7.32,21.01,21.94),[[0,0,11.68]],height(9.51)),
];

const shaft = hull([
  ...ring3(rectangle(-18.75,-13.47,-5.54,-.284),base),
  ...ring3(rectangle(-18.73,-13.56,-5.39,-.382),height(11.25)),
  ...ring3(rectangle(-18.631,-13.502,-5.079,.023),height(23.05)),
]);
const rim = hull([
  ...ring3(rectangle(-18.573,-13.573,-5.017,-.057),height(22.40)),
  ...ring3(rectangle(-18.921,-13.243,-5.365,.254),height(22.90)),
  ...ring3(rectangle(-18.903,-13.261,-5.345,.239),height(23.15)),
]);
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(rectangle(-18.79,-13.36,-5.252,.147),height(23.03)),
  ...ring3(octagon(-16.033,-2.508,1.91,.775),height(24.68)),
  ...ring3(octagon(-16.044,-2.469,1.17,.476),height(28.83)),
  ...ring3(octagon(-16.045,-2.43,.625,.267),height(32.78)),
  [-16.052,-2.284,height(36.21)],
]);

const crossingLantern = hull([
  ...ring3(octagon(8.831,-11.65,1.106),height(14.34)),
  ...ring3(octagon(8.837,-11.66,.936),height(17.79)),
  ...ring3(octagon(8.844,-11.68,.928),height(18.47)),
]);
const crossingSpire = hull([
  ...ring3(octagon(8.851,-11.671,.877),height(18.25)),
  ...ring3(octagon(8.858,-11.691,1.050),height(18.58)),
  ...ring3(octagon(8.858,-11.691,1.030),height(18.69)),
  ...ring3(octagon(8.860,-11.693,.586),height(19.42)),
  [8.98,-11.79,height(22.55)],
]);

const front = facade([-30.37,-5.94],[-30.37,-17.23]);
const north = facade([14.75,2.44],[2.43,2.44]);
const south = facade([3.35,-25.95],[14.60,-25.95]);
const windows = [
  oculus(front,5.67,8.48,2.23,.54),
  oculus(north,5.92,8.59,2.17,.52),
  oculus(south,5.50,8.62,2.03,.51),
  lintel(north,5.91,1.10,.59,3.98,.44),
  lintel(south,5.66,1.13,.56,3.77,.44),
];
for (const centre of [2.77,5.66,8.53]) {
  windows.push(pointed(front,centre,2.05,.72,3.45,4.52,.62));
}
for (const [x0,x1,y,side] of [
  [-25.72,-16.60,-19.40,-1],[-15.75,-6.63,-19.40,-1],[-5.96,3.52,-19.40,-1],
  [-25.18,-16.86,-3.59,1],[-15.78,-7.12,-3.65,1],[-5.76,3.55,-4.06,1],
]) {
  const left=[x0,y];
  const right=[x1,y];
  const face=side===1 ? facade(right,left) : facade(left,right);
  const mid=(x1-x0)/2;
  for (const shift of [-1.22,0,1.22]) {
    windows.push(pointed(face,mid+shift,1.05,3.26,6.20,7.89,.38));
  }
}
const towerFaces = [
  [facade([-18.661,-.11],[-18.661,-5.169]),2.52],
  [facade([-13.515,-5.14],[-13.515,-.019]),2.57],
  [facade([-13.52,-.052],[-18.65,-.052]),2.565],
  [facade([-18.65,-5.143],[-13.5,-5.143]),2.58],
];
for (const [face,mid] of towerFaces) {
  windows.push(pointed(face,mid,1.05,19.13,21.14,22.15,.42));
}
const lanternFaces = octagon(8.835,-11.665,.935);
for (const [i,a] of lanternFaces.entries()) {
  const b=lanternFaces[(i+1)%lanternFaces.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  if (i%2===1) windows.push(roundArch(facade(a,b),mid,.54,17.00,17.79,.25,.24));
}

const houseNorth = facade([2.57,18.47],[-10.63,27.38]);
for (const pos of [2.04,5.31,8.45,11.43,14.01]) {
  windows.push(lintel(houseNorth,pos,.98,1.37,3.49,.33),
    lintel(houseNorth,pos,1.00,4.64,6.73,.35));
}
const houseWest = facade([-21.70,12.80],[-11.46,5.90]);
for (const pos of [2.06,5.12,8.46,11.10]) {
  windows.push(lintel(houseWest,pos,1.02,1.49,3.58,.30),
    lintel(houseWest,pos,1.00,4.69,6.67,.31));
}
const bracing = [];
for (const [x,y,z] of [[-26.37,-19.05,5.69],[-16.23,-19.06,5.70],[-6.30,-19.12,5.78],
  [3.39,-25.44,7.52],[14.56,-25.46,7.47],[14.52,2.19,7.40],[3.32,2.02,7.40]]) {
  bracing.push(roofed(rectangle(x-.44,x+.43,y-.46,y+.46),[[0,.71,z-.71*y]]));
}

const building = union([nave,transept,...aisleGables,upperChoir,northSacristy,northLink,
  southSacristy,southLink,southPorch,walkway,lowerNorth,lowerWest,baptistery,
  westHouse,eastHouse,houseShoulder,houseConnector,...chimneys,shaft,rim,spire,
  crossingLantern,crossingSpire,...bracing]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint-Jozefkerk (Hillegom)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-32.83,-17.64],[-33.18,-13.01],[-33.25,-8.10],[-31.95,-3.82],
      [-26.70,.96],[-23.24,2.92],[-20.66,6.66],[-24.64,13.50],[-18.92,21.73],
      [-13.14,28.28],[-8.23,28.72],[-2.08,24.21],[4.67,18.83],[1.87,8.31],
      [6.45,4.32],[15.11,4.34],[22.00,4.39],[26.83,1.02],[27.33,-5.71],
      [31.63,-8.87],[31.86,-13.38],[28.71,-16.39],[24.84,-17.89],
      [22.03,-23.53],[17.71,-27.66],[11.68,-27.84],[4.86,-27.80],
      [-2.64,-28.43],[-8.18,-23.14],[-14.28,-21.62],[-20.71,-21.83],[-26.03,-21.38]],
    replacesBuildings: [bag],
    description: 'Kruiskerk van Jan Stuyt met drie westportalen, torenspits, vieringsruiter, zijkapellen en de aangebouwde pastorie.',
    realWorld: {
      address: 'Mgr. van Leeuwenlaan, Hillegom', bagRegisteredYear: 1920,
      bagFootprintM2: 1574.88, groundNapM: groundNap, ridgeNapM: 16.38,
      nearSpirePeakAhn5NapM: 35.882, spirePeakNapM: 36.21,
      nearCrossingPeakAhn5NapM: 22.272, crossingPeakNapM: 22.55,
    },
    sources: ['https://hillegom.nl/project/jozefkerk/',
      'https://www.2xu.nl/portfolio/alle_projecten/st-jozef/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk_(Hillegom)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0534100000009332',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
