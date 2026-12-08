import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hh-jacobus-en-martinus-schiedam';
const origin = [86235, 439961];
const angle = 72.57 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.0;
const base = -.72;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0606100000017067';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(46)));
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

// De vier dwarskappen liggen tegen de geschrankte lessenaarsdaken van de zijbeuken.
const nave = roofed([[-15.68,-4.50],[16.91,-4.54],[17.02,6.73],[-15.62,6.75]],[
  [-.001,.997,15.90],[-.003,-1.006,18.18],
]);
const choir = roofed([[16.07,-2.61],[22.96,-2.99],[23.10,4.90],[16.30,5.08]],[
  [.011,.993,14.648],[-.012,-1.015,17.328],
]);
const eastAisle = roofed([[-14.48,-7.51],[16.95,-7.51],[17.87,-6.97],[17.88,-4.13],[-14.47,-4.30]],[
  [.001,.636,9.12],
]);
const westAisle = roofed([[-11.11,6.38],[16.86,6.38],[17.66,8.48],[17.62,9.41],
  [16.48,9.82],[-11.12,9.87]],[[0,-.644,10.62]]);
const gableEnds = [
  [[[-4.65,-7.90],[.86,-7.90],[1.23,-4.31],[-5.00,-4.32]],[[.853,.005,11.962],[-.821,-.0,8.851]]],
  [[[5.66,-7.86],[11.20,-7.90],[11.58,-4.31],[5.28,-4.33]],[[.814,.027,3.611],[-.83,-.003,17.334]]],
  [[[-4.72,6.50],[.96,6.48],[.86,10.27],[-4.72,10.24]],[[.849,-.020,12.11],[-.866,-.014,8.986]]],
  [[[5.54,6.48],[11.37,6.47],[11.12,10.23],[5.66,10.23]],[[.84,-.007,3.345],[-.881,-.009,17.976]]],
];
const transepts = gableEnds.map(([outline,planes]) => roofed(outline,planes));
const confession = roofed(rectangle(-3.92,.17,9.91,12.58),[[-.001,0,1.71]]);

function cap(outline,eave,apex) {
  return hull([...ring3(outline,base),...ring3(outline,height(eave)),
    [apex[0],apex[1],height(apex[2])]]);
}
const southShape = [[-15.31,-1.91],[-16.69,-1.63],[-17.77,-.94],[-18.39,.06],
  [-18.60,1.21],[-18.43,2.24],[-17.72,3.35],[-16.71,4.03],[-15.32,4.27]];
const northShape = [[22.54,-2.44],[23.72,-2.38],[24.84,-1.92],[25.70,-1.15],
  [26.23,-.33],[26.49,1.12],[26.16,2.65],[25.22,3.91],[24.02,4.58],[22.55,5.00]];
const eastShape = [[16.68,-2.20],[16.71,-4.27],[17.49,-5.29],[18.51,-5.72],[19.71,-5.81],
  [20.90,-5.57],[21.98,-4.92],[22.89,-3.83],[22.91,-2.43]];
const westShape = [[16.82,4.51],[22.72,4.47],[22.91,5.26],[22.80,6.77],[21.99,7.77],
  [20.77,8.28],[19.57,8.13],[18.38,7.66],[17.38,6.96],[16.58,5.65]];
const apses = [
  cap(southShape,10.81,[-15.59,1.16,13.66]),
  cap(northShape,8.94,[22.91,1.25,11.48]),
  cap(eastShape,8.76,[19.54,-2.60,11.23]),
  cap(westShape,8.27,[19.70,4.61,11.24]),
];
const sacristyEast = roofed([[17.79,-10.94],[22.96,-11.05],[23.01,-4.82],[17.76,-4.84]],[
  [1.094,.003,-15.978],[-1.101,-.008,28.945],[.008,-1.015,-2.134],[-.011,1.044,15.302],
]);
const sacristyConnection = roofed(rectangle(16.88,22.70,6.25,8.75),[[0,0,3.98]]);
const sacristyWest = cap([[17.52,7.55],[22.92,7.59],[23.05,13.61],[22.84,14.61],
  [21.86,15.79],[20.56,16.23],[19.44,16.08],[18.15,15.09],[17.67,13.63]],3.62,[20.49,10.41,6.52]);

// De pastorie, de rotonde en de verbindingsgang vallen binnen hetzelfde BAG-pand.
const residence = roofed([[-36.67,9.01],[-30.83,8.96],[-30.82,9.96],[-24.92,9.93],
  [-24.89,13.63],[-23.74,14.18],[-22.98,15.28],[-23.34,17.18],[-24.82,17.60],
  [-24.82,22.70],[-30.72,22.86],[-30.79,23.77],[-36.55,23.82],[-36.57,22.67],[-36.58,15.52]],
  [[1.059,-.01,47.359],[-1.081,.007,-18.378],[-.02,1.055,-2.622],[-.01,-1.07,32.587],[-.012,-.007,11.579]]);
const residenceWing = roofed(rectangle(-39.96,-36.41,15.58,22.66),[[.017,0,3.98]]);
const southHip = roofed(rectangle(-36.65,-30.82,8.97,13.92),[
  [-.003,1.424,-4.347],[1.04,-.01,46.47],[-.987,.085,-22.607],[-.014,-.15,13.02],
]);
const northHip = roofed(rectangle(-36.56,-30.78,19.65,23.80),[
  [-.019,-1.387,40.952],[1.051,-.01,47.04],[-.997,-.032,-21.249],[-.012,.05,10.41],
]);
const corridor = roofed([[-25.05,17.09],[-22.95,17.08],[-22.90,15.11],[-15.05,15.11],
  [-13.18,14.53],[-12.18,13.68],[-11.0,12.88],[-9.51,12.90],[-9.60,13.51],[-10.37,14.93],
  [-11.07,15.97],[-13.50,17.30],[-17.24,17.52],[-17.28,22.70],[-25.00,22.73]],[[0,.054,2.45]]);
const retreat = roofed([[-13.65,6.65],[-12.98,6.11],[-11.34,6.23],[-9.82,6.40],
  [-9.57,12.96],[-10.39,14.51],[-12.05,13.47],[-11.62,11.87],[-11.77,7.75],
  [-12.74,7.93],[-13.39,7.60]],[[0,.025,2.97]]);

function polygon(x,y,r,segments,rotation=0) {
  return Array.from({length:segments},(_,i) => {
    const t = rotation + i*2*Math.PI/segments;
    return [x+r*Math.cos(t),y+r*Math.sin(t)];
  });
}
function turret(x,y,r,casing,lantern,peak) {
  const shaft = prism(polygon(x,y,r,16,Math.PI/16),base,height(casing+.03));
  const top = hull([
    ...ring3(polygon(x,y,r*.95,8,Math.PI/8),height(casing-.18)),
    ...ring3(polygon(x,y,r*1.04,8,Math.PI/8),height(casing+.30)),
    ...ring3(polygon(x,y,r*.78,8,Math.PI/8),height(lantern)),
    [x,y,height(peak)],
  ]);
  return [shaft,top];
}
const stair = turret(-12.52,6.19,1.73,11.70,13.68,17.12);
const residenceTower = turret(-24.77,15.42,1.76,10.93,11.92,16.20);

// Acht gemetselde zijden en een achthoekige leien spits.
const centre = [-12.66,-6.55];
const shaftFoot = [[-15.95,-7.86],[-14.08,-9.82],[-11.33,-9.78],[-9.45,-7.86],
  [-9.36,-5.14],[-11.27,-3.19],[-14.05,-3.16],[-15.95,-5.09]];
const tower = hull([...ring3(shaftFoot,base),...ring3(shaftFoot,height(2.07)),
  ...ring3(polygon(...centre,3.15,8,Math.PI/8),height(23.95))]);
const collar = hull([
  ...ring3(polygon(...centre,3.04,8,Math.PI/8),height(23.61)),
  ...ring3(polygon(...centre,3.31,8,Math.PI/8),height(24.26)),
  ...ring3(polygon(...centre,3.26,8,Math.PI/8),height(24.61)),
]);
const steeple = hull([
  ...ring3(polygon(...centre,3.20,8,Math.PI/8),height(24.55)),
  ...ring3(polygon(...centre,2.57,8,Math.PI/8),height(26.56)),
  ...ring3(polygon(...centre,.78,8,Math.PI/8),height(37.04)),[-12.51,-6.50,height(43.06)],
]);

function dormer(u,v,sign,nap) {
  return hull([
    [u-.59,v+.26*sign,height(nap-2.27)],[u+.59,v+.26*sign,height(nap-2.27)],
    [u-.48,v-.98*sign,height(nap-2.27)],[u+.48,v-.98*sign,height(nap-2.27)],
    [u,v+.25*sign,height(nap+1.06)],[u,v-.97*sign,height(nap+.97)],
  ]);
}
const dormers = [-5.47,5.07].flatMap(u => [dormer(u,-2.49,-1,14.28),dormer(u,4.73,1,14.25)]);
const ridgeBell = roofed(rectangle(15.57,16.73,.63,1.59),[[0,1.18,17.03],[0,-1.18,19.66]],
  height(16.24));
const chimney = roofed(rectangle(22.78,23.68,4.36,5.27),[[0,0,14.48]]);

function oculus(face,mid,nap,r,depth) {
  return opening(face,mid,Array.from({length:10},(_,i) => {
    const t = i*Math.PI/5; return [r*Math.cos(t),nap+r*Math.sin(t)];
  }),depth);
}
const details = [];
for (const [a,b] of [[[-4.65,-7.90],[.86,-7.90]],[[5.66,-7.86],[11.20,-7.90]],
  [[.86,10.27],[-4.72,10.24]],[[11.12,10.23],[5.66,10.23]]]) {
  const face = facade(a,b);
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for (const shift of [-.66,.66]) details.push(roundArch(face,mid+shift,.88,2.06,5.74,.53,.46));
  details.push(oculus(face,mid,7.23,.56,.47),roundArch(face,mid,.58,8.61,9.28,.31,.36));
}
for (const [a,b,positions] of [[[-9.42,-7.51],[16.90,-7.51],[1.41,2.96,12.83,14.19,22.45,24.03]],
  [[16.48,9.82],[-10.78,9.87],[1.52,3.18,12.47,14.05,22.22,23.93]]]) {
  const face = facade(a,b);
  for (const u of positions) details.push(oculus(face,u,2.87,.57,.45));
}
for (const [a,b,positions] of [[[-9.81,-4.50],[16.82,-4.54],[3.32,12.88,23.22]],
  [[16.72,6.74],[-10.35,6.75],[3.18,13.30,23.79]]]) {
  const face = facade(a,b);
  for (const u of positions) for (const shift of [-.44,.44]) {
    details.push(roundArch(face,u+shift,.63,7.84,9.79,.43,.42));
  }
}
function arcWindows(outline,indices,sill,spring,width=.72) {
  for (const i of indices) {
    const a=outline[i], b=outline[i+1];
    const mid=Math.hypot(a[0]-b[0],a[1]-b[1])/2;
    details.push(roundArch(facade(a,b),mid,width,sill,spring,.36,.38));
  }
}
// De rondboogvensters volgen de afzonderlijke vlakken van de apsissen.
arcWindows([...southShape].reverse(),[2,4,6],3.23,7.12);
arcWindows(northShape,[2,4,6],3.70,7.11);
arcWindows(eastShape,[2,4,6],3.05,7.21);
arcWindows(westShape,[2,4,6],3.10,6.92);

const outerTower = polygon(...centre,3.153,8,Math.PI/8);
for (const [i,a] of outerTower.entries()) {
  const b = outerTower[(i+1)%outerTower.length];
  const face = facade(a,b);
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for (const shift of [-.37,.37]) details.push(roundArch(face,mid+shift,.58,19.70,21.82,.38,.43));
  if (i%2===0) details.push(oculus(face,mid,16.88,.70,.47));
  details.push(roundArch(face,mid,.56,12.31,14.23,.35,.40));
}
for (const [a,b] of [[shaftFoot[0],shaftFoot[1]],[shaftFoot[1],shaftFoot[2]]]) {
  const face=facade(a,b), mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  details.push(roundArch(face,mid,1.59,-.60,2.12,.87,.60),
    roundArch(face,mid,.60,6.03,7.58,.42,.46));
}
const houseFront = facade([-36.57,22.67],[-36.67,9.01]);
for (const mid of [2.4,5.25,8.22,11.2]) {
  details.push(roundArch(houseFront,mid,.91,.76,3.38,.29,.45),
    roundArch(houseFront,mid,1.05,4.92,6.63,.32,.44));
}
const houseSouth = facade([-36.66,9.00],[-30.86,8.96]);
for (const u of [1.47,4.26]) details.push(lintel(houseSouth,u,1.15,1.21,3.43,.39),
  lintel(houseSouth,u,1.15,4.73,7.03,.39));

const solid = union([nave,choir,eastAisle,westAisle,...transepts,confession,...apses,sacristyEast,
  sacristyWest,sacristyConnection,residence,residenceWing,southHip,northHip,corridor,retreat,...stair,...residenceTower,
  tower,collar,steeple,...dormers,ridgeBell,chimney]);
const building = solid.subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer kerk en pastorie, steunvrije vensters en aansluitingen');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'H.H. Jacobus en Martinus (Schiedam)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-37.40,6.95],[-33.83,6.99],[-28.33,7.62],[-25.06,7.62],[-19.42,5.83],
      [-19.86,1.05],[-18.69,-4.27],[-16.98,-8.70],[-13.84,-11.00],[-9.78,-10.20],[-6.65,-9.32],
      [-2.57,-9.30],[2.12,-9.27],[6.62,-9.27],[12.35,-9.32],[15.65,-9.08],[16.50,-11.75],
      [20.27,-12.63],[24.10,-11.82],[24.39,-6.99],[26.23,-3.05],[27.58,.81],[26.03,5.83],
      [24.32,11.46],[23.80,15.76],[22.18,17.44],[19.63,17.53],[16.34,14.64],[12.44,11.32],
      [7.28,11.85],[2.11,11.62],[-2.03,13.93],[-7.24,11.32],[-15.36,19.21],[-32.32,25.27]],
    replacesBuildings: [bag],
    description: 'Neoromaanse basiliek van A.C. Bleijs uit 1888–1890 met achthoekige klokkentoren, vier dwarskappen, ronde apsissen en aangebouwde pastorie.',
    realWorld: {
      address: 'Kerkweg 53, Schiedam-Kethel', bagRegisteredYear: 1890, openedYear: 1890,
      monumentNumber: 525389, rectoryMonumentNumber: 525388, monumentComplexNumber: 525387,
      bagFootprintM2: 1041.66, groundNapM: groundNap, ridgeNapM: 17.07,
      topAhn5NapM: 42.998, topAhn4NapM: 41.811, modelTopNapM: 43.06,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/525389',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/525388',
      'https://monumentenregister.cultureelerfgoed.nl/complexen/525387',
      'https://goedeherderparochie.nl/parochie/gemeenschappen/jacobuskerk/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Jacobuskerk_(Kethel)',
      'https://ditistwee.nl/nieuws/23448/open-monumentendagen-94-locaties-te-bezoeken-inclusief-landelijke-schijnwerpers-voor-schiedam',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000017067',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
