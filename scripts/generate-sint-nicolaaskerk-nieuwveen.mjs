import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-nicolaaskerk-nieuwveen';
const origin = [112027,468159];
const angle = -32.73 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.91;
const base = -.62;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0569100000004063';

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

const naveRoof = [[.002,.858,9.297],[.003,-.872,17.933]];
const nave = roofed([[-14.67,-2.36],[12.52,-2.31],[12.56,12.19],
  [-13.69,12.18],[-13.70,8.35],[-14.64,8.34]],naveRoof);
const choir = roofed([[-20.11,3.57],[-18.39,1.35],[-16.44,.95],[-14.41,.83],
  [-14.04,8.50],[-18.08,8.51],[-20.11,6.55]],[
  ...naveRoof,[.651,.391,22.20],[.616,-.379,25.343],
]);
const sacristy = roofed([[-18.39,-3.21],[-13.19,-3.21],[-13.20,-2.36],[-11.97,-2.24],
  [-12.02,.64],[-15.17,1.48],[-18.39,1.35]],[
  [.290,.123,9.697],[-.017,.425,5.279],
]);
const southAisleEntry = roofed([[-4.50,-3.66],[-1.16,-3.66],[-1.16,-6.69],[.90,-6.69],
  [.90,-5.51],[7.83,-5.57],[7.82,-3.41],[10.42,-3.41],[10.42,-2.31],
  [-4.47,-2.29]],[[.006,.025,2.826]]);
const cloakroom = roofed(rectangle(-1.16,.94,-6.69,-3.36),[[-.005,-.020,2.192]]);
const rectory = roofed([[.89,-16.45],[1.47,-16.45],[1.47,-16.51],[8.49,-16.46],
  [8.49,-16.28],[11.85,-16.28],[11.85,-5.59],[.90,-5.59]],[
  [.543,0,7.441],[-.539,.009,14.526],[-.001,-.809,3.527],[-.001,.785,20.835],
]);
const rectoryAnnex = roofed(rectangle(1.47,8.48,-19.93,-16.23),[[0,.427,11.512]]);
const rectoryChimneys = [
  roofed(rectangle(10.47,11.37,-14.53,-13.57),[[0,0,11.91]],height(8.17)),
  roofed(rectangle(10.41,11.30,-8.33,-7.42),[[0,0,11.77]],height(8.11)),
];

const westPiers = [];
for (const x of [-13.22,-9.39,-5.55,-1.69,2.29,6.12,10.06]) {
  westPiers.push(roofed(rectangle(x-.36,x+.35,11.86,12.48),[[0,-.92,18.48]]));
}
for (const x of [-12.74,-8.90,-5.09,-1.29,2.52,6.32,10.14]) {
  westPiers.push(roofed(rectangle(x-.35,x+.34,-2.60,-2.03),[[0,.91,9.21]]));
}

const towerCentre = [13.776,4.918];
const lowerShaft = hull([
  ...ring3(rectangle(11.04,16.09,2.55,7.28),base),
  ...ring3(rectangle(11.13,16.10,2.56,7.28),height(11.87)),
  ...ring3(rectangle(11.23,16.06,2.59,7.26),height(17.37)),
]);
const upperShaft = hull([
  ...ring3(rectangle(11.26,16.08,2.62,7.21),height(16.70)),
  ...ring3(rectangle(11.37,16.00,2.68,7.15),height(23.95)),
]);
function rectangleCourse(x0,x1,y0,y1,nap,bevel) {
  return hull([
    ...ring3(rectangle(x0+bevel,x1-bevel,y0+bevel,y1-bevel),height(nap-bevel-.09)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.105)),
    ...ring3(rectangle(x0+.06,x1-.06,y0+.06,y1-.06),height(nap+.22)),
  ]);
}
const towerCourses = [
  rectangleCourse(10.99,16.18,2.48,7.36,5.17,.23),
  rectangleCourse(11.09,16.21,2.50,7.35,16.64,.27),
];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const clockCentre = [13.688,4.928];
const clockRing = (r,z) => ring3(octagon(...clockCentre,r),height(z));
const clockStage = hull([
  ...clockRing(1.62,23.58),...clockRing(1.70,25.17),...clockRing(1.60,30.18),
]);
const clockCornice = hull([
  ...clockRing(1.54,29.52),...clockRing(1.78,29.94),...clockRing(1.85,30.28),
  ...clockRing(1.84,30.46),...clockRing(1.68,30.68),
]);
const spire = hull([
  ...clockRing(1.68,30.30),...ring3(octagon(13.661,4.937,1.35),height(33.18)),
  ...ring3(octagon(13.628,4.969,.89),height(36.75)),
  ...ring3(octagon(13.578,4.991,.47),height(40.44)),
  ...ring3(octagon(13.532,5.014,.21),height(43.27)),[13.494,5.029,height(45.89)],
]);

const gables = [];
const caplets = [];
for (const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const point = (r,t,z) => [towerCentre[0]+r*dx-t*dy,towerCentre[1]+r*dy+t*dx,height(z)];
  gables.push(hull([
    point(2.20,-1.23,22.30),point(2.20,1.23,22.30),point(1.41,-1.22,22.31),
    point(1.41,1.22,22.31),point(2.27,-1.19,23.82),point(2.27,1.19,23.82),
    point(2.20,0,26.21),point(1.4,0,26.20),
  ]));
  const capPoint = (r,t,z) => [clockCentre[0]+r*dx-t*dy,clockCentre[1]+r*dy+t*dx,height(z)];
  caplets.push(hull([
    capPoint(1.53,-.42,30.63),capPoint(1.53,.42,30.63),capPoint(.98,-.40,30.60),
    capPoint(.98,.40,30.60),capPoint(1.65,-.42,31.42),capPoint(1.65,.42,31.42),
    capPoint(1.23,0,33.20),capPoint(.90,0,32.89),
  ]));
}
const pinnacles = [];
for (const [x,y,z] of [[15.88,2.76,27.18],[15.87,7.08,27.31],[11.58,2.84,27.12],
  [11.58,6.98,27.20]]) {
  const footX = x+(towerCentre[0]-x)*.12;
  const footY = y+(towerCentre[1]-y)*.12;
  pinnacles.push(hull([
    ...ring3(rectangle(footX-.19,footX+.19,footY-.19,footY+.19),height(15.13)),
    ...ring3(rectangle(x-.44,x+.43,y-.41,y+.40),height(18.43)),
    ...ring3(rectangle(x-.39,x+.39,y-.36,y+.37),height(z-2.40)),
    [x,y,height(z)],
  ]));
}
for (const y of [-1.94,11.80]) {
  pinnacles.push(hull([
    ...ring3(rectangle(11.88,12.60,y-.38,y+.41),base),
    ...ring3(rectangle(11.97,12.57,y-.34,y+.35),height(12.74)),
    [12.26,y,height(14.98)],
  ]));
}

const mainPortal = hull([
  ...ring3(rectangle(15.90,16.24,3.53,6.32),base),
  ...ring3(rectangle(15.90,16.24,3.53,6.32),height(3.13)),
  [16.22,4.92,height(5.05)],[15.87,4.92,height(5.08)],
]);
const dormers = [];
for (const [x,y,v,nap] of [[-6.12,-.40,-1,8.40],[2.92,-.40,-1,8.44],
  [-5.91,10.22,1,8.55],[4.32,10.27,1,8.53]]) {
  dormers.push(hull([
    [x-.55,y+.15*v,height(nap-1.10)],[x+.54,y+.15*v,height(nap-1.10)],
    [x-.51,y-1.10*v,height(nap-1.10)],[x+.50,y-1.10*v,height(nap-1.10)],
    [x,y+.20*v,height(nap+1.50)],[x,y-1.09*v,height(nap+1.62)],
  ]));
}

const hollows = [];
const portalFace = facade([16.24,3.54],[16.24,6.32]);
hollows.push(pointed(portalFace,1.43,1.61,.14,2.39,3.20,.56));
const front = facade([16.07,2.63],[16.07,7.21]);
hollows.push(pointed(front,2.29,1.10,3.94,5.14,5.83,.41),
  pointed(front,2.29,1.79,6.43,10.57,12.73,.65));
for (const face of [facade([12.53,-2.29],[12.53,2.54]),facade([12.55,7.30],[12.55,12.17])]) {
  hollows.push(pointed(face,2.40,1.81,3.86,7.14,8.98,.49));
}
const upper = [
  [facade([16.02,2.65],[16.02,7.18]),2.26],
  [facade([11.32,7.17],[11.32,2.65]),2.26],
  [facade([16.00,7.17],[11.35,7.17]),2.31],
  [facade([11.33,2.67],[16.01,2.67]),2.34],
];
for (const [face,mid] of upper) {
  hollows.push(pointed(face,mid,2.44,17.81,22.37,24.32,.61));
}
const clockFaces = octagon(...clockCentre,1.635);
for (let i=0;i<clockFaces.length;i+=2) {
  const a=clockFaces[i];const b=clockFaces[(i+1)%clockFaces.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(oculus(facade(a,b),mid,28.32,.63,.36));
}
const naveNorth = facade([12.52,12.19],[-13.68,12.18]);
const naveSouth = facade([-13.16,-2.36],[12.52,-2.31]);
for (const face of [naveNorth,naveSouth]) {
  for (const mid of [2.77,6.58,10.42,14.34,18.35,22.33]) {
    hollows.push(pointed(face,mid,1.97,2.39,6.02,7.67,.51));
  }
}
for (const [a,b] of [[[-18.39,1.35],[-20.11,3.57]],
  [[-20.11,3.57],[-20.11,6.55]],[[-20.11,6.55],[-18.08,8.51]]]) {
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(pointed(facade(a,b),mid,1.36,3.00,7.18,9.09,.49));
}
const houseFront = facade([11.85,-16.26],[11.85,-5.60]);
for (const mid of [1.32,3.38,5.43,7.62,9.62]) {
  hollows.push(lintel(houseFront,mid,1.12,4.14,6.97,.31),
    lintel(houseFront,mid,1.09,mid===5.43 ? -.60 : .55,3.35,.35));
}

const building = union([nave,choir,sacristy,southAisleEntry,cloakroom,rectory,rectoryAnnex,
  ...rectoryChimneys,...westPiers,lowerShaft,upperShaft,...towerCourses,clockStage,
  clockCornice,spire,...gables,...caplets,...pinnacles,mainPortal,...dormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint-Nicolaaskerk (Nieuwveen)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-21.75,4.01],[-21.74,6.81],[-20.85,9.16],[-18.50,9.98],[-15.15,10.22],
      [-15.18,12.74],[-12.87,13.50],[-9.77,13.68],[-6.56,13.66],[-3.29,13.69],
      [.35,13.70],[3.85,13.67],[7.36,13.65],[10.32,13.65],[13.84,12.55],
      [14.08,10.24],[14.43,8.57],[17.71,7.81],[17.66,5.25],[17.61,2.33],
      [15.15,1.01],[14.01,-1.66],[13.53,-4.40],[13.45,-7.20],[13.46,-10.51],
      [13.45,-13.73],[13.27,-16.66],[10.06,-17.55],[9.90,-20.47],[7.54,-21.38],
      [4.57,-21.39],[1.15,-21.41],[-.04,-19.85],[-.64,-16.58],[-.66,-13.25],
      [-.71,-9.87],[-1.71,-7.87],[-2.63,-5.43],[-5.28,-4.87],[-8.37,-3.96],
      [-11.20,-3.94],[-14.08,-4.62],[-17.01,-4.65],[-19.64,-3.73],[-20.21,-.20]],
    replacesBuildings: [bag],
    description: 'Driebeukige neogotische kerk van Theo Asseler met fronttoren, achtkante klokgeleding, naaldspits, veelhoekig koor en verbonden pastorie.',
    realWorld: {
      address: 'Dorpsstraat 41–43, Nieuwveen', bagRegisteredYear: 1866, openedYear: 1867, towerYear: 1887,
      bagFootprintM2: 643.46, groundNapM: groundNap, ridgeNapM: 13.61,
      rectoryRidgeNapM: 10.96, topAhn5NapM: 46.173, modelSpireTopNapM: 45.89,
    },
    sources: ['https://www.openmonumentendag.nl/monument/rk-heilige-nicolaaskerk/',
      'https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Nieuwveen)',
      'https://www.rkgroenehart.nl/parochiekernen/geschiedenis-nieuwveen/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000004063',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
