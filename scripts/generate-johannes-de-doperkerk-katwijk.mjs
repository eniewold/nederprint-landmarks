import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'johannes-de-doperkerk-katwijk';
const origin = [88921,468118];
const angle = 36.82 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.09;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0537100000000096';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(58)));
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


// De lengteas loopt van het koor naar de toren aan de Kerkstraat.
const naveRoof = [[.002,1.301,20.421],[-.001,-1.280,24.671]];
const nave = roofed(rectangle(-14.55,19.27,-3.40,6.81),naveRoof);
const choir = roofed([[-14.28,-4.30],[-15.04,-1.41],[-17.85,-1.25],[-18.15,-.43],
  [-17.43,.16],[-17.50,3.20],[-18.51,3.65],[-18.27,4.19],[-17.32,3.83],
  [-15.11,5.91],[-14.61,6.13],[-12.01,5.98],[-11.55,4.10],[-11.62,-3.42]],[
  ...naveRoof,[1.217,.273,37.518],[.867,-.898,34.987],
]);
const choirAnnex = roofed([[-18.18,-7.61],[-14.36,-7.62],[-12.31,-8.04],
  [-11.56,-4.03],[-11.56,-1.11],[-17.95,-.40]],[[.003,.003,7.142]]);

const transept = roofed([[-7.16,-10.65],[-4.67,-12.71],[-3.14,-14.14],
  [-1.67,-14.12],[1.60,-10.66],[1.81,-7.27],[4.46,-7.89],[6.68,-5.64],
  [5.50,-3.21],[5.60,6.65],[6.72,8.94],[4.71,11.27],[1.98,11.20],
  [2.05,13.83],[-.42,16.35],[-1.32,17.38],[-3.98,17.49],
  [-4.78,16.50],[-7.03,14.18],[-7.38,10.94],[-9.08,11.54],
  [-9.14,8.04],[-8.81,5.18],[-8.74,-4.23],[-7.16,-6.12]],[
  [1.302,.004,26.081],[-1.308,-.005,19.016],
  [.758,-1.009,36.451],[-.788,-.976,31.790],[-.06,-1.148,35.432],
  [.886,.884,32.302],[-.769,1.034,29.239],[.12,1.06,29.88],
]);

const northAisle = roofed(rectangle(5.11,18.96,5.95,9.12),[[-.0005,-.584,16.911]]);
const southAisle = roofed(rectangle(4.99,19.05,-5.81,-2.61),[[.002,.605,15.056]]);
const northAisleEnd = roofed([[18.48,5.94],[21.52,5.94],[21.06,8.01],
  [20.44,8.43],[19.85,9.45],[18.55,9.17],[18.16,7.98]],[
  [-.0005,-.584,16.911],[-.795,-.976,33.948],[-1.096,.278,30.582],
]);
const southAisleEnd = roofed([[18.15,-5.85],[19.76,-5.92],[21.10,-4.63],[22.08,-5.00],
  [21.81,-4.38],[21.81,-2.29],[18.23,-2.29]],[
  [.002,.605,15.056],[-.596,1.210,28.065],[-1.166,.252,34.970],
]);
const sideChapels = [
  roofed([[-12.09,5.86],[-8.45,5.82],[-8.05,8.47],[-9.03,11.31],
    [-10.01,11.79],[-12.34,9.04]],[[1.109,-1.194,35.883],[1.56,.259,28.308]]),
  roofed([[-12.50,-7.70],[-10.03,-8.59],[-6.93,-8.78],[-6.95,-3.22],
    [-11.78,-3.23]],[[1.162,1.129,32.045],[-.438,1.634,20.116]]),
  roofed([[1.81,6.16],[5.32,6.30],[6.80,9.02],[4.68,11.34],
    [1.81,11.24]],[[.16,-1.626,28.762],[-1.677,.133,21.039]]),
  roofed([[1.65,-7.36],[4.60,-8.11],[6.73,-5.86],[5.15,-3.98],[2.65,-4.06]],
    [[-1.042,1.107,24.963],[.293,1.646,23.103]]),
];
const sacristy = roofed([[-14.41,-17.82],[-6.62,-17.82],[-6.71,-10.54],
  [-7.43,-7.55],[-14.50,-7.57]],[
  [-1.155,.024,1.273],[1.232,-.004,26.545],[-.038,-1.388,-2.234],
]);
const chapelLink = roofed(rectangle(-7.35,-5.94,-10.92,-9.60),[[0,.20,11.90]]);

// Het lage verbindingslid staat over de gezamenlijke BAG-grens.
const rectoryLink = roofed([[14.03,-5.63],[18.91,-5.64],[18.81,-13.21],
  [11.49,-13.22],[11.49,-10.57],[14.50,-10.58],[14.50,-6.84]],[[0,-.005,7.305]]);
const rectoryRear = roofed(rectangle(11.48,22.94,-20.03,-13.05),[
  [1.891,.006,-12.154],[-1.716,.005,48.476],[-.005,.004,12.193],
]);
const rectoryFront = roofed(rectangle(11.07,24.59,-24.69,-19.29),[
  [-.003,-1.636,-19.043],[-.001,1.642,53.634],
]);
const chimney = roofed(rectangle(11.86,12.87,-22.62,-21.59),[[0,0,18.35]],height(15.74));

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const lowerTower = hull([
  ...ring3(rectangle(18.46,23.81,-.96,4.39),base),
  ...ring3(rectangle(18.50,23.73,-.99,4.32),height(23.03)),
  ...ring3(rectangle(18.63,23.58,-.87,4.19),height(27.27)),
]);
const belfry = hull([
  ...ring3(rectangle(18.68,23.55,-.84,4.14),height(26.67)),
  ...ring3(rectangle(18.59,23.62,-.89,4.21),height(32.96)),
]);
function moulding(x0,x1,y0,y1,nap) {
  return hull([
    ...ring3(rectangle(x0+.31,x1-.31,y0+.31,y1-.31),height(nap-.46)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap-.08)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.05)),
    ...ring3(rectangle(x0+.07,x1-.07,y0+.07,y1-.07),height(nap+.18)),
  ]);
}
const towerCourses = [
  moulding(18.40,23.81,-1.03,4.29,27.15),
  moulding(18.38,23.82,-1.13,4.40,33.18),
];
const spire = hull([
  ...ring3(rectangle(18.49,23.68,-1.02,4.27),height(33.18)),
  ...ring3(octagon(21.072,1.612,1.93,.79),height(35.90)),
  ...ring3(octagon(21.068,1.613,1.05,.435),height(41.38)),
  ...ring3(octagon(21.077,1.615,.53,.215),height(46.43)),
  [21.081,1.615,height(53.72)],
]);

// De dakkapellen vormen één geheel met de leien torenkap.
const clockTapers = [];
for (const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const centre = [21.071,1.613];
  const point = (r,t,z) => [centre[0]+r*dx-t*dy,centre[1]+r*dy+t*dx,height(z)];
  clockTapers.push(hull([
    point(2.46,-.69,33.20),point(2.46,.69,33.20),point(1.05,-.69,33.20),point(1.05,.69,33.20),
    point(2.31,-.57,35.15),point(2.31,.57,35.15),point(2.04,0,36.58),point(1.28,0,36.76),
  ]));
}

const ribModels = [];
for (const [x0,x1,y0,y1,edge,tilt,capNap] of [
  [9.84,10.59,8.77,10.23,'y',-1,11.38],[14.09,14.78,8.91,10.36,'y',-1,11.38],
  [9.90,10.63,-6.92,-5.62,'y',1,11.13],[14.06,14.77,-6.93,-5.67,'y',1,11.14],
  [-4.99,-4.23,16.11,17.70,'y',-1,15.32],[-.96,-.24,16.10,17.48,'y',-1,15.28],
  [-4.98,-4.24,-14.05,-12.78,'y',1,15.50],[-1.00,-.27,-13.80,-12.55,'y',1,15.50],
  [23.67,24.26,-.98,-.10,'x',-1,17.70],[23.59,24.15,3.51,4.25,'x',-1,17.90],
]) {
  const pivot = edge === 'x' ? (x0+x1)/2 : (y0+y1)/2;
  const plane = edge === 'x' ? [tilt,0,capNap-tilt*pivot] : [0,tilt,capNap-tilt*pivot];
  ribModels.push(roofed(rectangle(x0,x1,y0,y1),[plane]));
}
const dormers = [];
for (const x of [3.65,7.69,11.75,15.75]) {
  for (const [y,side,baseNap] of [[-1.39,-1,18.44],[4.75,1,18.6]]) {
    dormers.push(hull([
      [x-.52,y,height(baseNap-.75)],[x+.52,y,height(baseNap-.75)],
      [x-.51,y-.89*side,height(baseNap-.75)],[x+.51,y-.89*side,height(baseNap-.75)],
      [x,y+.03*side,height(baseNap+1.31)],[x,y-.78*side,height(baseNap+1.55)],
    ]));
  }
}

const hollows = [];
const faces = [
  [facade([18.59,4.23],[18.59,-.98]),2.60],
  [facade([23.63,-.99],[23.63,4.25]),2.63],
  [facade([23.62,4.21],[18.57,4.21]),2.50],
  [facade([18.58,-.91],[23.63,-.91]),2.53],
];
for (const [face,mid] of faces) {
  for (const shift of [-.99,.99]) hollows.push(pointed(face,mid+shift,1.38,27.58,31.10,32.30,.53));
  for (const shift of [-1.42,0,1.42]) hollows.push(pointed(face,mid+shift,.96,22.30,25.69,26.64,.42));
}
const portal = facade([23.80,-.97],[23.80,4.39]);
hollows.push(pointed(portal,2.60,2.47,4.34,7.64,9.37,.64));

const clerestoryNorth = facade([18.83,6.81],[5.36,6.81]);
const clerestorySouth = facade([5.20,-3.40],[18.92,-3.40]);
const aisleNorth = facade([18.63,9.12],[5.32,9.12]);
const aisleSouth = facade([5.34,-5.81],[18.63,-5.81]);
for (const [north,south] of [[clerestoryNorth,clerestorySouth],[aisleNorth,aisleSouth]]) {
  const upper = north === clerestoryNorth;
  const level = upper ? [12.13,14.18,15.26] : [6.41,8.57,9.73];
  for (const face of [north,south]) {
    for (const c of [2.04,6.38,10.80]) {
      hollows.push(pointed(face,c,1.13,...level,.49));
      for (const step of [-1.23,1.23]) {
        hollows.push(pointed(face,c+step,.79,level[0],level[1]-.66,level[2]-.87,.36));
      }
    }
  }
}

for (const [start,end] of [
  [[-.43,16.34],[-3.91,17.50]],[[-4.78,16.51],[-7.04,14.18]],
  [[1.63,-10.67],[-1.63,-14.13]],[[-4.64,-12.70],[-1.64,-14.15]],
  [[-18.16,-.45],[-17.43,.16]],[[-17.32,3.83],[-15.13,5.91]],
]) {
  const span = Math.hypot(end[0]-start[0],end[1]-start[1]);
  if (span>1.3) hollows.push(pointed(facade(start,end),span*.50,1.36,8.14,12.77,14.57,.46));
}
const houseFront = facade([11.07,-24.69],[24.59,-24.69]);
for (const pos of [2.34,5.18,8.32,11.13]) {
  hollows.push(lintel(houseFront,pos,.96,5.54,8.17,.30));
  hollows.push(lintel(houseFront,pos,1.04,9.04,11.69,.32));
}
hollows.push(pointed(houseFront,6.70,1.24,4.30,6.1,6.66,.35));

const building = union([nave,choir,choirAnnex,transept,northAisle,southAisle,
  northAisleEnd,southAisleEnd,...sideChapels,sacristy,chapelLink,
  rectoryLink,rectoryRear,rectoryFront,chimney,lowerTower,belfry,...towerCourses,
  spire,...clockTapers,...ribModels,...dormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Johannes de Doperkerk (Katwijk)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-20.2,-6.2],[-20.2,-3.7],[-20.35,1.40],[-19.8,5.79],[-17.12,7.34],
      [-13.89,9.38],[-12.34,13.46],[-9.84,14.60],[-7.41,17.48],[-5.47,18.50],
      [-2.16,19.49],[.67,17.82],[2.55,15.57],[4.13,12.82],[6.41,11.74],[9.16,11.84],
      [12.84,11.45],[16.77,11.69],[20.97,11.12],[23.27,8.57],[25.31,5.68],[25.90,2.86],
      [25.95,-.44],[24.59,-4.58],[24.85,-8.25],[24.52,-12.22],[25.04,-16.76],
      [26.11,-20.86],[26.24,-25.23],[22.41,-26.17],[17.71,-26.22],[13.17,-26.17],
      [9.48,-25.97],[9.42,-20.77],[9.91,-16.29],[9.88,-12.02],[7.62,-8.21],
      [2.88,-12.70],[1.11,-15.31],[-3.24,-15.72],[-5.21,-17.84],[-8.19,-19.41],
      [-11.66,-19.48],[-15.96,-19.18],[-16.07,-15.51],[-16.29,-10.52],[-19.63,-8.49]],
    replacesBuildings: [bag,'NL.IMBAG.Pand.0537100000003477'],
    description: 'Neogotische driebeukige kruiskerk met achtzijdige naaldspits, veelhoekige koorafsluiting, zijbeuken en aangebouwde pastorie.',
    realWorld: {
      address: 'Kerkstraat 72, Katwijk aan den Rijn', bagRegisteredYear: 1910,
      bagChurchFootprintM2: 842.52, bagRectoryFootprintM2: 177.30,
      groundNapM: groundNap, ridgeNapM: 22.65, spireBaseNapM: 33.25,
      nearSpirePeakAhn5NapM: 53.707, spirePeakNapM: 53.72,
    },
    sources: ['https://extra.katwijk.nl/fileadmin/user_upload/20230525_Kerkenvisie_Katwijk.pdf#page=56',
      'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Katwijk)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000096',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000003477',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
