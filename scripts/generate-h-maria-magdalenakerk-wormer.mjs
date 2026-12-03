import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'h-maria-magdalenakerk-wormer';
const origin = [117253, 501647];
const angle = 89.95 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.53;
const base = -.78;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap]) => ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

const naveRidge = 13.43;
const naveY = -.73;
const navePlanes = [[0,.852,naveRidge-.852*naveY],[0,-.851,naveRidge+.851*naveY]];
const nave = roofed([[-25.22,-5.80],[-22.20,-5.80],[-21.45,-6.76],
  [9.58,-6.84],[9.54,5.63],[-25.20,5.61]],navePlanes);
const frontGable = roofed(rect(-25.43,-5.80,-24.95,5.62),
  navePlanes.map(([a,b,c])=>[a,b,c+.17]));

const crossRidge = 13.58;
const crossX = 9.34;
const crossPlanes = [[.861,0,crossRidge-.861*crossX],[-.853,0,crossRidge+.853*crossX]];
const transept = roofed([[3.55,-13.43],[15.11,-13.33],[15.17,12.58],[3.52,12.52]],crossPlanes);
const crossGables = [
  roofed(rect(3.57,-13.56,15.10,-13.20),crossPlanes.map(([a,b,c])=>[a,b,c+.20])),
  roofed(rect(3.51,12.31,15.13,12.57),crossPlanes.map(([a,b,c])=>[a,b,c+.20])),
];

// Schip en transept hebben kilgoten. Aan de achterzijde sluit de
// afzonderlijke schildkap op de halfronde apsis aan.
const choirPlanes = [[.026,.866,13.83],[.026,-.864,12.55]];
const choir = roofed([[8.92,-6.86],[17.31,-6.83],[17.22,5.55],[8.93,5.71]],choirPlanes);
const apseOutline = [[16.77,-4.88],[19.63,-4.88],[21.37,-3.28],[22.08,-2.27],
  [22.49,-.75],[22.41,.65],[22.07,1.73],[20.52,3.62],[19.23,4.12],[16.77,4.44]];
const apse = union([
  prism(apseOutline,base,z(8.13)),
  hull([...ring3(apseOutline,z(8.11)),[17.11,-.52,z(12.81)]]),
]);

const sideRooms = [
  roofed([[-22.24,-6.62],[-21.49,-7.95],[-14.03,-7.87],[-13.98,-9.24],
    [1.14,-9.34],[1.20,-6.47],[-22.25,-6.41]],[[.001,.041,2.96]]),
  roofed([[-17.77,5.41],[-17.61,6.80],[-19.03,7.97],[-20.84,7.94],
    [-21.66,6.92],[-21.76,5.43]],[[-.036,-.554,6.05]]),
  roofed([[-17.59,5.49],[-10.83,5.51],[-10.84,9.68],[-11.78,9.68],[-11.80,12.39],
    [1.47,12.45],[1.46,5.49]],[[.009,-.010,2.81]]),
  roofed([[.23,4.96],[3.67,4.96],[3.77,12.53],[.30,12.45]],[[.628,-.010,3.10]]),
  roofed([[-3.23,5.32],[2.43,5.31],[2.39,10.80],[-3.00,10.75]],[
    [-.002,1.010,-3.156],[.024,-.926,12.706],
  ]),
  roofed([[1.08,-13.40],[3.84,-13.40],[3.80,-6.79],[1.10,-6.77]],[[.564,.008,3.22]]),
  roofed([[15.06,5.25],[17.97,4.80],[17.97,9.79],[15.16,9.85]],[
    [-.705,-.019,16.55],[0,-.745,11.50],
  ]),
  roofed([[15.10,7.36],[17.80,7.30],[17.84,9.75],[15.19,12.07]],[
    [-.033,-.773,11.93],
  ]),
];

const rearWing = roofed([[14.99,-13.30],[24.76,-13.11],[24.68,-12.56],
  [24.32,-5.05],[19.45,-4.89],[16.32,-4.76],[15.03,-6.29]],[
  [-.043,-.403,2.85],[-.015,.458,10.45],[-.408,.032,13.97],
]);
const rearHall = roofed([[22.88,-13.10],[24.66,-13.10],[24.65,-12.62],
  [27.54,-12.54],[27.47,-5.01],[22.88,-4.97]],[[-.026,0,3.078]]);
const chimney = loft([
  [rect(16.99,-5.17,17.92,-4.23),floor],
  [rect(16.99,-5.17,17.92,-4.23),12.12],
  [rect(16.93,-5.22,17.98,-4.18),12.30],
]);

// Drie dakkapellen aan elke kant zijn op de schuine foto's zichtbaar.
const dormers = [-16.11,-8.51,-.85].flatMap(x => [2.50,-3.95].map(y => {
  const uphill = Math.sign(naveY-y);
  const a = y-uphill*.47;
  const b = y+uphill*1.50;
  const top = 11.42+(y>0?.05:0);
  return roofed(rect(x-.65,Math.min(a,b),x+.65,Math.max(a,b)),[
    [1.28,0,top-1.28*x],[-1.28,0,top+1.28*x],
  ]);
}));

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx = b[0]-a[0];
  const dy = b[1]-a[1];
  const len = Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/len,-dx/len);
}

const tc = [-23.58,-.76];
const towerRect = (hx,hy) => rect(tc[0]-hx,tc[1]-hy,tc[0]+hx,tc[1]+hy);
const oct = half => circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const lowerTower = loft([[towerRect(2.15,2.09),floor],[towerRect(2.15,2.09),13.56],
  [towerRect(1.94,1.90),14.33]]);
const upperTower = box(-25.51,-2.66,z(14.20),-21.65,1.14,z(20.64));
const towerFaces = [
  face(-25.51,tc[1],-1,0),face(-21.65,tc[1],1,0),
  face(tc[0],-2.66,0,-1),face(tc[0],1.14,0,1),
];

function fronton(project) {
  const section = (half,front) => [
    project(-half,-.52),project(half,-.52),project(half,front),project(-half,front),
  ];
  return loft([
    [section(1.69,-.04),20.01],
    [section(1.73,.02),20.38],
    [[project(0,.02),project(0,-.56)],22.47],
  ]);
}

const frontons = towerFaces.map(fronton);
const spire = union([
  loft([[oct(1.86),20.42],[oct(1.15),23.62]]),
  loft([[oct(1.15),23.60],[oct(.68),27.80]]),
  loft([[oct(.68),27.78],[oct(.29),31.88],[[tc],34.42]]),
]);

function pier(project,width,reach,shoulder,head) {
  const section = (half,front) => [
    project(-half,-.27),project(half,-.27),project(half,front),project(-half,front),
  ];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.43,.21),head-.61],
    [section(width*.43,-.09),head],
  ]);
}

const piers = [
  ...[-2.08,.88].map(y=>pier(face(-25.62,y,-1,0),.96,.68,11.86,14.01)),
  ...[-5.20,4.91].map(y=>pier(face(-25.37,y,-1,0),.95,.49,5.68,8.52)),
  ...[-20.09,-16.17,-12.22,-8.27,-4.24,-.31].flatMap(x=>[
    pier(face(x,5.62,0,1),.90,.32,6.91,8.45),
    pier(face(x,-6.78,0,-1),.90,.34,6.34,7.85),
  ]),
  ...[3.85,14.90].flatMap(x=>[
    pier(face(x,12.58,0,1),.94,.37,7.29,9.26),
    pier(face(x,-13.51,0,-1),.94,.73,7.31,9.28),
  ]),
];

function recess(project,profile,depth) {
  return hull([-depth,.58].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}

function arch(project,width,sill,spring,head,depth=.34) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.84*h,spring+.52*r],
    [.50*h,spring+.85*r],[0,head],[-.50*h,spring+.85*r],[-.84*h,spring+.52*r],[-h,spring]],depth);
}

const offset = (project,u0) => (u,d)=>project(u+u0,d);
const entrance = face(-25.73,tc[1],-1,0);
const entranceStep = box(-26.48,-2.04,base,-25.39,.51,z(-.17));
const cuts = [
  arch(entrance,2.74,-.08,2.92,4.13,.53),
  recess(entrance,circle([0,10.54],1.18,16),.23),
  recess(entrance,circle([0,10.54],.41,12),.52),
  ...circle([0,10.54],.58,6,Math.PI/6).map(center =>
    recess(entrance,circle(center,.44,12),.52)),
  ...[-.74,.74].map(u=>arch(offset(entrance,u),.97,5.36,8.22,8.94,.45)),
  arch(entrance,.99,12.64,14.29,14.98,.40),
  ...towerFaces.flatMap(project=>[
    ...[-.74,.74].map(u=>arch(offset(project,u),.96,16.30,19.16,19.98,.42)),
    recess(project,circle([0,21.10],.61,12),.34),
  ]),
];
for (const y of [-4.26,3.26]) {
  const project = face(-25.42,y,-1,0);
  cuts.push(recess(project,circle([0,8.35],.65,10,Math.PI/10),.35));
  cuts.push(arch(offset(project,-.46),.90,4.09,5.24,5.73,.34));
  cuts.push(arch(offset(project,.46),.90,4.09,5.24,5.73,.34));
  cuts.push(arch(project,.95,1.42,2.47,2.85,.30));
}
for (const x of [-18.16,-14.27,-10.31,-6.30,-2.31,1.72]) {
  cuts.push(arch(face(x,5.63,0,1),1.68,3.09,6.56,7.43,.37));
  cuts.push(arch(face(x,-6.80,0,-1),1.57,3.16,6.12,6.98,.38));
}
for (const y of [12.56,-13.56]) {
  for (const [x,w,top] of [[6.55,1.52,8.36],[9.34,2.13,9.61],[12.10,1.52,8.36]]) {
    cuts.push(arch(face(x,y,0,Math.sign(y)),w,2.72,top-.81,top,.45));
  }
  cuts.push(recess(face(9.34,y,0,Math.sign(y)),circle([0,11.11],.66,12),.35));
}
for (const [a,b] of [
  [[19.63,-4.88],[21.37,-3.28]],[[21.37,-3.28],[22.08,-2.27]],
  [[22.49,-.75],[22.41,.65]],[[22.07,1.73],[20.52,3.62]],
  [[20.52,3.62],[19.23,4.12]],
]) {
  cuts.push(arch(edgeFace(a,b),1.07,3.38,6.35,7.16,.33));
}
for (const x of [-9.63,-7.84,-5.91,-3.80]) {
  cuts.push(arch(face(x,12.43,0,1),1.02,.58,1.98,2.27,.31));
}
for (const y of [-10.91,-9.14,-7.42]) {
  cuts.push(arch(face(27.50,y,1,0),.96,.22,1.61,1.96,.28));
}
for (const [x,y] of [[-19.91,7.94],[-3.08,10.64]]) {
  cuts.push(arch(face(x,y,0,1),.96,.64,2.04,2.42,.30));
}

const silhouette = union([nave,frontGable,transept,...crossGables,choir,apse,
  ...sideRooms,rearWing,rearHall,chimney,...dormers,lowerTower,upperTower,
  ...frontons,spire,...piers,entranceStep]);
const landmark = silhouette.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'H. Maria Magdalenakerk (Wormer)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-27.46,-5.32],[-27.42,-.75],[-27.39,4.43],[-26.53,7.44],
      [-23.63,7.63],[-21.95,9.42],[-18.71,9.20],[-13.83,7.04],[-12.28,11.80],
      [-8.39,13.55],[-3.14,13.56],[2.45,13.78],[5.58,13.95],[10.49,13.95],
      [15.32,14.00],[18.88,10.80],[20.58,6.38],[23.36,3.91],[24.42,-1.23],
      [25.32,-3.81],[28.68,-4.79],[28.72,-9.67],[28.60,-13.68],[23.91,-14.22],
      [19.10,-14.25],[15.36,-15.40],[11.62,-14.87],[7.12,-14.87],[2.62,-14.91],
      [.11,-10.58],[-5.64,-9.95],[-11.04,-9.94],[-15.17,-8.99],[-21.81,-8.88],
      [-24.78,-7.58]],
    replacesBuildings:['NL.IMBAG.Pand.0880100000005066'],
    description:'Neoromaanse kruiskerk met fronttoren, naaldspits, brede kruisbeuken, halfronde apsis en lage parochiële aanbouwen.',
    realWorld:{
      address:'Dorpsstraat 351, Wormer',construction:'1868–1869',architect:'H.J. van den Brink',
      expansion:'eind jaren twintig van de twintigste eeuw',monumentStatus:'gemeentelijk monument',
      bagFootprintM2:1005.69,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      transeptRidgeNapM:crossRidge,spireTipNapM:34.42,ahnHighestTowerReturnNapM:34.34,
    },
    sources:[
      'https://katholiekzaanstreek.nl/gemeenschappen/maria-magdalena-wormer/',
      'https://lokaleregelgeving.overheid.nl/CVDR673094',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0188.php',
      'https://wormerland.nl/open-monumentendagen',
      'https://www.zaans.nl/nl/locaties/244215706/maria-magdalenakerk',
      'https://genootschapwormer.nl/wp-content/uploads/2018/05/Torenklanken_15-2009.pdf',
      'https://commons.wikimedia.org/wiki/File:Maria_Magdalenakerk_-_Wormer_-_20217394_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0880100000005066',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
