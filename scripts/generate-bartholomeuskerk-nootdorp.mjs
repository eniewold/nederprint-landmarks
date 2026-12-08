import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'bartholomeuskerk-nootdorp';
const origin = [86764,451780];
const angle = -50.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.79;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.1926100000493866';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(60)));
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

const naveRoof = [[.008,.948,18.739],[-.009,-.946,16.248]];
const nave = roofed(rectangle(-17.88,10.06,-5.69,3.01),naveRoof);
const choir = roofed([[9.84,-5.67],[22.3,-5.55],[24.03,-3.72],[23.98,-.78],
  [22.15,1.59],[20.71,1.88],[20.68,3.01],[9.84,3.01]],[
  [.008,.948,18.739],[-.022,-.950,16.512],[-.875,-.329,33.929],[-.63,.562,30.313],
]);
const northAisle = roofed([[-18.08,2.77],[5.86,2.77],[5.86,10.22],
  [-13.84,10.26],[-13.86,8.52],[-18.08,8.52]],[[-.005,-.639,11.548]]);
const southAisle = roofed([[-18.22,-12.29],[-14,-12.34],[-13.93,-10.32],
  [5.94,-10.66],[5.94,-4.29],[-18.22,-4.29]],[[.005,.635,13.231]]);
const westChapels = [
  roofed([[-18.08,7.37],[-14.91,7.39],[-13.66,8.36],[-13.62,9.3],
    [-15.06,10.56],[-16.52,10.55],[-18.12,9.51]],[
    [.793,-.214,20.862],[-.704,-.288,-2.39],[-.005,-.639,11.548]]),
  roofed([[-18.22,-12.49],[-16.99,-13.91],[-15.31,-13.97],[-13.84,-12.87],
    [-13.94,-10.19],[-18.23,-10.01]],[[.852,.183,22.15],[-.849,.275,-3.84],
    [.005,.635,13.231],[-.033,.879,17.13]]),
];
const northTransept = roofed([[5.16,-1.7],[14.20,-1.7],[13.84,6.51],[13.47,12.9],
  [8.2,13.14],[5.99,10.12]],[
  [.959,-.012,8.301],[-.951,-.026,26.825],[-.024,-.833,24.442],
  [.478,-.501,16.343],[-.52,-.577,26.915],
]);
const southTransept = roofed([[5.16,-1.6],[14.18,-1.6],[13.83,-14.24],
  [11.98,-16.01],[8.15,-15.95],[6.05,-13.94]],[
  [.968,.007,8.265],[-.964,.022,27.052],[.218,.862,24.923],[-.55,.597,29.201],
]);
const choirChapels = [
  roofed([[13.56,2.59],[20.37,2.59],[20.70,3.72],[20.63,6.69],[13.56,6.94]],[
    [-.048,-1.285,16.844],[-1.061,-.159,29.329],[-.012,1.364,3.608]]),
  roofed([[13.47,-10.42],[19.02,-10.75],[20.68,-9.13],[20.67,-5.71],[13.45,-5.71]],[
    [-.056,1.171,19.616],[-.799,.032,23.524],[.017,-1.285,-.085]]),
];
const sacristy = roofed([[13.69,-16.71],[19.38,-16.84],[19.39,-10.68],[13.49,-10.18]],
  [[-1.016,-.016,22.916],[1.169,-.027,-12.163]]);
const sacristyFlat = roofed([[19.17,-16.83],[22.6,-16.90],[23.46,-16.06],[23.43,-11.52],
  [22.63,-10.83],[19.17,-10.73]],[[-.008,-.002,1.77]]);

const houseWest = roofed(rectangle(-6.98,6.09,-25.89,-19.55),
  [[-.006,1.302,43.256],[-.035,-1.356,-17.535]]);
const houseEast = roofed(rectangle(-6.97,6.07,-19.62,-12.96),
  [[-.017,1.358,35.27],[-.008,-1.304,-7.663]]);
const houseHippedRoof = roofed(rectangle(-6.96,6.08,-22.84,-16.27),[
  [.560,.004,13.73],[-.578,-.002,13.209],[0,1.48,47.26],[0,-1.38,-9.04],
]);
const houseEntry = roofed(rectangle(-7.75,-6.74,-20.91,-18.62),[[.545,.007,5.492]]);
const houseLinks = [
  roofed(rectangle(-6.46,-.09,-13.35,-10.42),[[-.026,-.014,1.676]]),
  roofed(rectangle(-.19,5.27,-13.43,-10.05),[[-.006,-.577,-2.918]]),
  roofed(rectangle(4.99,6.10,-14.40,-10.51),[[0,0,2.31]]),
];
const houseChimneys = [
  roofed(rectangle(-4.18,-3.35,-23.32,-22.49),[[0,0,14.61]],height(10.80)),
  roofed(rectangle(5.03,5.79,-15.68,-14.90),[[0,0,11.98]],height(9.30)),
];

const octaaf = [
  roofed([[-14.2,17.03],[-9.49,17.03],[-9.49,27.04],[-13.82,27.04]],
    [[.007,1.173,-19.274],[.029,-.098,8.594],[.043,-1.244,34.865],[-.002,-1.657,44.45]]),
  roofed(rectangle(-9.51,4.67,17.03,27.04),
    [[-.089,1.365,-22.789],[.043,-1.244,34.865],[-.002,-1.657,44.45]]),
  roofed([[-13.37,8.65],[-2.31,9.35],[-2.56,13.19],[-13.37,12.72]],
    [[-.013,.157,.637]]),
  roofed([[-12.49,12.10],[-3.03,12.69],[-3.11,18.32],[-12.36,18.32]],
    [[.001,-.004,1.517]]),
  roofed(rectangle(-3.23,.41,7.39,10.15),[[0,-.015,2.91]]),
  roofed([[.37,7.49],[5.84,7.55],[5.98,13.19],[.35,13.41]],[[.015,-.043,3.033]]),
];

const centre = [-17.03,-1.24];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const clockRing = (r,z) => ring3(octagon(...centre,r),height(z));
const tower = hull([
  ...ring3(rectangle(-21.61,-13.73,-4.47,2.05),base),
  ...ring3(rectangle(-21.59,-13.71,-4.46,2.04),height(19.05)),
  ...ring3(rectangle(-20.32,-14.18,-4.18,1.70),height(22.0)),
]);
const clockStage = hull([...clockRing(3.21,18.78),...clockRing(3.03,29.31)]);
const cornice = hull([...clockRing(3.00,27.91),...clockRing(3.25,28.31),
  ...clockRing(3.24,28.53),...clockRing(3.04,28.80)]);
const spire = hull([...clockRing(3.02,29.08),
  ...ring3(octagon(-17.047,-1.18,2.34),height(32.61)),
  ...ring3(octagon(-17.08,-1.11,1.62),height(37.09)),
  ...ring3(octagon(-17.01,-1.01,.92),height(43.55)),
  ...ring3(octagon(-16.99,-.95,.49),height(48.97)),
  [-16.96,-.91,height(52.75)],
]);
function round(x,y,r) {
  return Array.from({length: 12},(_,i) => [x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]);
}
const pinTurrets = [];
for (const [x,y,z] of [[-19.96,-4.16,30.05],[-19.93,1.72,29.89],
  [-14.16,-4.18,29.78],[-14.18,1.58,29.84]]) {
  const xi = x+(centre[0]-x)*.11;
  const yi = y+(centre[1]-y)*.11;
  pinTurrets.push(hull([
    ...ring3(round(xi,yi,.49),height(14.55)),
    ...ring3(round(x,y,.94),height(18.91)),
    ...ring3(round(x,y,.88),height(z-2.17)),[x,y,height(z)],
  ]));
}
const towerPiers = [];
for (const y of [-4.06,1.48]) {
  const outline = rectangle(-22.00,-20.30,y-.56,y+.57);
  towerPiers.push(hull([...ring3(outline,base),...ring3(outline,height(7.32)),
    ...ring3(rectangle(-21.72,-20.31,y-.45,y+.42),height(17.92)),
  ]));
}
const stair = roofed(rectangle(-20.96,-18.06,-5.88,-4.20),[[0,1.714,26.697],[0,-1.27,15.11]]);
const towerGables = [];
const caplets = [];
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const dx=Math.cos(a);
  const dy=Math.sin(a);
  const point=(r,t,z)=>[centre[0]+r*dx-t*dy,centre[1]+r*dy+t*dx,height(z)];
  const r=i%2 ? 3.04 : 3.18;
  towerGables.push(hull([
    point(r-.24,-1.02,27.81),point(r-.24,1.02,27.81),
    point(2.40,-1.01,27.81),point(2.40,1.01,27.81),
    point(r,-1.02,28.94),point(r,1.02,28.94),point(r-.16,0,32.69),
    point(1.86,0,32.88),
  ]));
  if (i%2===0) {
    caplets.push(hull([
      point(1.18,-.34,39.12),point(1.18,.34,39.12),
      point(.94,-.33,39.13),point(.94,.33,39.13),
      point(1.50,-.34,40.31),point(1.50,.34,40.31),
      point(1.32,0,42.55),point(.66,0,42.47),
    ]));
  }
}
const portal = hull([
  ...ring3(rectangle(-21.88,-21.50,-2.87,.39),base),
  ...ring3(rectangle(-21.88,-21.50,-2.87,.39),height(3.45)),
  [-21.79,-1.24,height(5.83)],[-21.45,-1.24,height(5.99)],
]);
const wallPiers = [];
for (const x of [-12.80,-9.10,-5.48,-1.91,1.78,5.34]) {
  wallPiers.push(roofed(rectangle(x-.28,x+.28,-10.88,-10.27),[[.005,.65,13.23]]));
  if (x>-3.0) wallPiers.push(roofed(rectangle(x-.28,x+.28,9.90,10.51),[[-.005,-.64,11.57]]));
}
for (const [x,y] of [[24.00,-3.73],[23.96,-.79],[22.15,1.59],[22.29,-5.54],
  [8.16,-15.93],[11.96,-15.98],[8.18,12.92],[13.47,12.57]]) {
  wallPiers.push(hull([...ring3(rectangle(x-.35,x+.34,y-.35,y+.35),base),
    ...ring3(rectangle(x-.27,x+.28,y-.27,y+.28),height(10.46)),
    [x-.11,y+.08,height(12.32)],
  ]));
}
const aisleDormers = [];
for (const x of [-11.11,-1.51]) {
  for (const [y,d] of [[6.94,1],[-8.75,-1]]) {
    aisleDormers.push(hull([
      [x-.51,y-.63*d,height(6.54)],[x+.54,y-.63*d,height(6.54)],
      [x-.50,y+.67*d,height(6.13)],[x+.55,y+.67*d,height(6.13)],
      [x,y-.68*d,height(8.47)],[x+.025,y+.58*d,height(8.09)],
    ]));
  }
}

const hollows = [];
const front = facade([-21.59,1.96],[-21.59,-4.35]);
hollows.push(pointed(facade([-21.88,.39],[-21.88,-2.87]),1.62,2.12,.04,2.44,4.39,.59));
hollows.push(oculus(front,3.20,7.34,1.06,.53));
for (const m of [1.73,3.14,4.58]) {
  hollows.push(pointed(front,m,1.11,9.10,13.27,15.00-(m===3.14 ? 0 : .97),.53));
}
const shaftFaces = [
  facade([-21.59,1.95],[-21.59,-4.45]),facade([-13.74,-4.45],[-13.74,1.95]),
  facade([-13.73,2.05],[-21.59,2.05]),facade([-21.59,-4.47],[-13.73,-4.47]),
];
for (const [i,face] of shaftFaces.entries()) {
  const m = i < 2 ? 3.22 : 3.98;
  if (i>1) hollows.push(pointed(face,m-.49,.78,11.27,13.65,14.85,.42),
    pointed(face,m+.51,.77,11.27,13.65,14.85,.42));
  hollows.push(pointed(face,m,1.55,15.89,17.65,19.48,.57));
}
const clock = octagon(...centre,3.07);
for (let i=0;i<8;i++) {
  const a=clock[i];
  const b=clock[(i+1)%clock.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face=facade(a,b);
  if (i%2===1) hollows.push(oculus(face,mid,26.30,.65,.40));
  for (const delta of [-.40,.41]) hollows.push(pointed(face,mid+delta,.60,22.19,24.31,24.99,.53));
}
const highNorth=facade([5.11,3.01],[-17.85,3.01]);
const highSouth=facade([-17.84,-5.69],[5.12,-5.69]);
for (const [face,positions] of [[highNorth,[2.25,7.19,12.40,17.15]],
  [highSouth,[4.27,9.25,14.37,19.35]]]) {
  for (const m of positions) hollows.push(oculus(face,m,11.36,.66,.42));
}
const lowNorth=facade([5.85,10.22],[-13.81,10.26]);
const lowSouth=facade([-13.91,-10.32],[5.87,-10.66]);
for (const [face,positions] of [[lowNorth,[2.4,6.41,10.90,15.68]],
  [lowSouth,[2.64,6.40,10.25,14.03]]]) {
  for (const m of positions) {
    hollows.push(pointed(face,m,2.37,2.22,4.18,5.52,.40));
    hollows.push(pointed(face,m,.69,2.17,4.55,5.41,.63),
      pointed(face,m-.74,.63,2.15,4.11,4.90,.57),
      pointed(face,m+.75,.63,2.15,4.11,4.90,.57));
  }
}
for (const [a,b] of [[[22.30,-5.55],[24.03,-3.72]],[[24.03,-3.72],[23.98,-.78]],
  [[23.98,-.78],[22.15,1.59]],[[13.47,12.90],[8.20,13.14]],[[8.20,13.14],[5.99,10.12]],
  [[13.84,6.51],[13.47,12.90]],[[6.05,-13.94],[8.15,-15.95]],
  [[8.15,-15.95],[11.98,-16.01]],[[11.98,-16.01],[13.83,-14.24]]]) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  hollows.push(pointed(facade(a,b),length/2,Math.min(length*.53,2.17),4.37,9.10,10.63,.56));
}
for (const [a,b,positions] of [
  [[-6.98,-12.96],[-6.98,-25.89],[1.31,3.19,5.07,8.03,9.93,11.77]],
  [[-6.98,-25.89],[6.09,-25.89],[1.96,4.93,7.97,11.14]],
  [[6.09,-25.89],[6.09,-12.96],[1.54,3.37,5.11,7.95,9.70,11.42]],
]) {
  const face=facade(a,b);
  for (const m of positions) {
    hollows.push(lintel(face,m,.89,.53,2.54,.34),lintel(face,m,.93,3.30,5.16,.41),
      lintel(face,m,.87,6.09,7.91,.37));
  }
}
const houseFront=facade([-6.98,-12.96],[-6.98,-25.89]);
for (const m of [3.4,9.76]) hollows.push(oculus(houseFront,m,10.65,.53,.39));

const building = union([nave,choir,northAisle,southAisle,...westChapels,northTransept,southTransept,
  ...choirChapels,sacristy,sacristyFlat,houseWest,houseEast,houseHippedRoof,houseEntry,
  ...houseLinks,...houseChimneys,...octaaf,tower,clockStage,cornice,spire,...pinTurrets,
  ...towerPiers,stair,...towerGables,...caplets,portal,...wallPiers,...aisleDormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Bartholomeuskerk (Nootdorp)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-23.53,-5.59],[-23.44,2.65],[-20.73,4.94],[-19.37,9.38],
      [-15.62,12.01],[-15.53,18.76],[-15.3,25.60],[-13.76,28.33],[-6.20,28.34],
      [.74,28.34],[6.21,28.24],[6.18,23.56],[6.16,18.15],[5.31,15.00],
      [10.47,14.38],[14.85,14.35],[15.11,8.38],[19.91,8.10],[22.25,5.84],
      [24.47,2.27],[25.49,-2.39],[23.59,-6.97],[24.94,-12.08],[24.94,-17.03],
      [21.85,-18.33],[16.19,-18.21],[10.78,-17.50],[7.40,-18.19],[7.63,-23.18],
      [7.28,-27.07],[1.19,-27.42],[-6.98,-27.43],[-8.37,-23.59],[-9.2,-19.47],
      [-8.19,-15.94],[-9.08,-12.51],[-12.47,-12.13],[-14.62,-15.40],
      [-18.02,-15.53],[-19.72,-12.44],[-19.82,-7.37],[-22.44,-7.24]],
    replacesBuildings: [bag],
    description: 'Neogotische kruisbasiliek met fronttoren, naaldspits, veelhoekig koor, aangebouwde pastorie en het noordelijke Octaaf.',
    realWorld: {
      address: 'Veenweg 36, Nootdorp', bagRegisteredYear: 1871, openedYear: 1871,
      bagFootprintM2: 1417.86, groundNapM: groundNap, ridgeNapM: 17.60,
      rectoryRidgeNapM: 13.72, topAhn5NapM: 54.937, modelSpireTopNapM: 52.75,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/516024',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/516025',
      'https://commons.wikimedia.org/wiki/Category:Bartholome%C3%BCskerk_(Nootdorp)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1926100000493866',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
