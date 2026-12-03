import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'maria-magdalenakerk-zaandam';
const origin = [117170, 498166];
const angle = -65.66 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.33;
const base = -.76;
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

const naveRidge = 16.46;
const crossingRidge = 16.95;
const navePlanes = [[.001,.959,13.844],[.002,-.961,19.059]];
const nave = roofed([[-23.86,-5.85],[.2,-5.95],[16.36,-5.95],
  [18.40,-3.20],[18.80,5.49],[17.02,11.31],[-23.82,11.30]],navePlanes);
const crossPlanes = [[1.066,-.012,8.98],[-1.051,.004,23.866]];
const cross = roofed([[2.46,-6.97],[11.68,-6.69],[11.62,11.34],[2.43,11.34]],crossPlanes);
const crossGables = [
  roofed([[2.43,-7.12],[11.67,-6.93],[11.64,-6.68],[2.49,-6.83]],
    crossPlanes.map(([a,b,c])=>[a,b,c+.15])),
  roofed(rect(2.40,11.20,11.90,11.55),crossPlanes.map(([a,b,c])=>[a,b,c+.17])),
];

const apseFront = [[19.05,-5.02],[22.24,-3.05],[22.23,4.90],[19.67,7.28]];
const apseOutline = [[16.1,-5.02],...apseFront,[16.1,7.28]];
const apse = roofed(apseOutline,[...navePlanes,
  [-.724,-.650,30.973],[-.888,.538,30.988],[-1.425,.002,42.01],
]);

const sideRooms = [
  roofed([[2.52,-6.13],[6.79,-6.13],[6.81,-11.66],[11.61,-11.69],
    [11.63,-5.62],[2.53,-5.67]],[[0,-.001,4.24]]),
  roofed([[16.20,-11.66],[19.79,-11.67],[19.75,-4.95],[22.26,-5.01],
    [22.19,-1.80],[16.07,-1.70]],[[-.027,-.004,4.551]]),
  roofed([[16.06,5.92],[18.36,5.78],[20.01,8.09],[19.85,8.21],
    [19.86,11.11],[17.41,11.00],[17.41,11.33],[16.06,11.34]],[[-.016,-.016,4.468]]),
  roofed(rect(2.56,11.04,11.86,12.46),[[-.003,-.749,13.066]]),
];

// De BAG-contour bevat ook de tegen de kerk gebouwde pastorie.
const rectory = roofed([[5.68,-23.14],[18.05,-23.14],[18.02,-11.42],[5.75,-11.43]],[
  [1.247,-.001,1.673],[-1.258,.007,31.545],[.005,1.291,38.701],[.003,-1.257,-5.54],
  [.325,.006,9.438],[-.305,-.025,16.32],[.007,-.382,6.658],[.013,.407,20.326],
]);
const link = roofed(rect(11.18,-11.80,17.42,-5.51),[
  [.722,-.023,-2.768],[-.734,.002,17.767],
]);
const rectoryDormer = roofed([[16.45,-18.80],[18.02,-18.70],[18.03,-12.71],[16.33,-13.53]],
  [[-.063,-.003,11.608]]);
const rectoryChimneys = [
  box(6.26,-15.08,z(8.42),7.04,-14.21,z(11.42)),
  box(15.17,-22.02,z(10.12),16.01,-21.22,z(12.13)),
];

const chapelGables = [];
for (const [x,side,ridge] of [[-13.74,1,12.41],[-4.39,1,12.40],[-13.89,-1,12.51],[-4.53,-1,12.49]]) {
  const edge = side===1 ? 11.39 : -6.00;
  const inner = edge-side*4.43;
  chapelGables.push(roofed(rect(x-2.53,Math.min(edge,inner),x+2.55,Math.max(edge,inner)),
    [[1.57,-side*.035,ridge-1.57*x+side*.035*edge],[-1.60,-side*.035,ridge+1.60*x+side*.035*edge]]));
}
const dormers = [-18.26,-9.19,-.25].flatMap(x => [1,-1].map(side => {
  const y = side===1 ? 9.91 : -4.35;
  const inner = y-side*1.72;
  const top = 11.19;
  return roofed(rect(x-.59,Math.min(y,inner),x+.59,Math.max(y,inner)),
    [[1.23,0,top-1.23*x],[-1.23,0,top+1.23*x]]);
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

function pier(project,width,reach,shoulder,head) {
  const section = (half,front) => [
    project(-half,-.26),project(half,-.26),project(half,front),project(-half,front),
  ];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.44,.19),head-.62],
    [section(width*.44,-.10),head],
  ]);
}

const tc = [-23.67,2.77];
const towerRect = (hx,hy) => rect(tc[0]-hx,tc[1]-hy,tc[0]+hx,tc[1]+hy);
const oct = half => circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const tower = loft([
  [towerRect(3.00,2.64),floor],
  [towerRect(3.00,2.64),17.81],
  [towerRect(2.83,2.55),18.78],
]);
const belfry = box(-26.50,.22,z(18.64),-20.84,5.32,z(25.89));
const cornice = loft([[towerRect(2.82,2.54),25.41],
  [towerRect(2.91,2.64),25.55],[towerRect(2.91,2.64),25.92]]);
const towerFaces = [face(-26.50,tc[1],-1,0),face(-20.84,tc[1],1,0),
  face(tc[0],.22,0,-1),face(tc[0],5.32,0,1)];
const spire = union([
  loft([[towerRect(2.80,2.52),25.84],[oct(1.84),29.10]]),
  loft([[oct(1.84),29.08],[oct(1.41),34.72],[oct(.52),43.74],[[tc],48.72]]),
]);
const flares = towerFaces.map(project => loft([
  [[project(-1.03,-.05),project(1.03,-.05),project(1.03,-.98),project(-1.03,-.98)],25.85],
  [[project(0,-.35),project(0,-1.63)],30.50],
]));

const piers = [
  ...[.52,5.03].map(y=>pier(face(-26.66,y,-1,0),.81,.39,18.28,24.67)),
  ...[-25.87,-21.36].flatMap(x=>[
    pier(face(x,.13,0,-1),.83,.77,18.13,24.28),
    pier(face(x,5.41,0,1),.83,.79,18.13,24.29),
  ]),
  ...[-23.53,-20.77,-16.06,-11.41,-6.69,-2.01].flatMap(x=>[
    pier(face(x,-5.9,0,-1),.70,.86,6.46,8.37),
    pier(face(x,11.31,0,1),.71,.89,6.45,8.42),
  ]),
  ...[2.64,11.64,16.37].map(x=>pier(face(x,11.34,0,1),.78,
    x<12?1.36:.88,7.48,10.22)),
  pier(face(2.51,-6.94,0,-1),.76,.31,7.33,9.76),
  pier(face(22.19,.67,1,0),.71,.78,8.68,11.59),
  pier(face(22.17,4.82,.81,.58),.72,.88,8.66,11.58),
];

function recess(project,profile,depth) {
  return hull([-depth,.55].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.26*d)])));
}

function arch(project,width,sill,spring,head,depth=.34) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.81*h,spring+.53*r],
    [.49*h,spring+.85*r],[0,head],[-.49*h,spring+.85*r],[-.81*h,spring+.53*r],[-h,spring]],depth);
}

const offset = (project,u0) => (u,d)=>project(u+u0,d);
const entrance = face(-26.67,tc[1],-1,0);
const entranceStep = box(-27.06,1.48,base,-26.48,4.06,z(.14));
const cuts = [
  arch(entrance,2.39,.14,3.83,5.25,.57),
  recess(entrance,circle([0,10.59],1.22,16),.24),
  recess(entrance,circle([0,10.59],.52,12),.47),
  ...[-1.14,-.38,.38,1.14].map(u=>arch(offset(entrance,u),.48,6.27,8.25,8.77,.35)),
  arch(entrance,1.06,13.06,16.43,17.26,.34),
  ...towerFaces.flatMap(project=>[
    ...[-.88,0,.88].map(u=>arch(offset(project,u),.62,19.23,21.43,22.26,.48)),
    recess(project,circle([0,24.18],.72,14),.35),
  ]),
];
for (const side of [-1,1]) {
  const wallY = side===1?11.31:-5.91;
  for (const [x,w,top,project] of [
    [-22.41,1.12,6.60,0],[-18.41,1.67,6.76,0],[-13.81,2.92,10.99,.08],
    [-9.09,1.68,6.83,0],[-4.47,2.86,10.96,.08],[.26,1.72,6.76,0],
  ]) {
    const wall = face(x,wallY+side*project,0,side);
    cuts.push(arch(wall,w,2.17,top-1.1,top,.43));
    if (w>2) cuts.push(recess(wall,circle([0,top+1.02],.34,9),.29));
  }
  const crossWall = face(7.10,side===1?11.53:-7.02,0,side);
  cuts.push(arch(crossWall,3.90,4.46,10.56,12.37,.60),
    recess(crossWall,circle([0,11.62],1.23,14),.46),
    arch(crossWall,.56,13.91,14.48,14.98,.30));
}
for (const [a,b] of apseFront.slice(0,-1).map((a,i)=>[a,apseFront[i+1]])) {
  const wall = edgeFace(a,b);
  if (Math.hypot(b[0]-a[0],b[1]-a[1])>5) {
    for (const u of [-2.18,1.75]) cuts.push(arch(offset(wall,u),1.3,1.87,8.18,9.29,.43));
  } else {
    cuts.push(arch(wall,1.22,2.45,8.10,9.10,.40));
  }
}
for (const [x,y,nx,ny] of [
  [5.72,-17.24,-1,0],[11.88,-23.14,0,-1],[18.04,-17.13,1,0],
]) {
  const wall = face(x,y,nx,ny);
  for (const u of [-3.34,0,3.34]) {
    const window = offset(wall,u);
    cuts.push(arch(window,1.13,1.17,3.37,3.75,.34),
      arch(window,1.15,4.79,7.37,7.74,.35));
  }
}

const silhouette = union([nave,cross,...crossGables,apse,...sideRooms,rectory,link,
  rectoryDormer,...rectoryChimneys,...chapelGables,...dormers,tower,belfry,cornice,
  spire,...flares,...piers,entranceStep]);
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
    name:'Maria Magdalenakerk (Zaandam)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-28.13,.46],[-28.16,4.65],[-26.44,7.58],[-25.63,10.33],
      [-24.81,13.00],[-20.96,13.06],[-16.11,13.17],[-11.41,13.20],[-6.72,13.24],
      [-1.97,13.29],[2.67,13.65],[7.08,13.56],[11.81,13.53],[16.48,13.12],
      [20.69,11.76],[21.21,8.54],[24.03,5.58],[24.02,1.06],[23.25,-3.49],
      [21.05,-6.76],[21.10,-11.62],[19.25,-14.77],[19.20,-18.90],[19.15,-23.95],
      [15.15,-24.12],[10.78,-24.14],[4.67,-23.95],[4.53,-19.81],[4.58,-15.54],
      [4.67,-11.18],[1.27,-8.84],[-3.97,-7.80],[-8.75,-7.78],[-13.12,-7.79],
      [-17.79,-7.72],[-22.50,-7.77],[-25.75,-5.81],[-25.69,-2.04],[-26.00,-1.72]],
    replacesBuildings:['NL.IMBAG.Pand.0479100000000780'],
    description:'Neogotische Kalverkerk met hoge naaldspits, twee gepaarde zijtopgevels, driezijdig gesloten koor en aangebouwde pastorie.',
    realWorld:{
      address:'Kalf 162, Zaandam',construction:'1885–1887',architect:'Evert Margry',
      monumentStatus:'gemeentelijk monument WN110',bagFootprintM2:1034.17,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,transeptRidgeNapM:crossingRidge,rectoryRidgeNapM:13.17,
      spireTipNapM:48.72,ahnHighestTowerReturnNapM:48.75,
    },
    sources:[
      'https://zaanskatholiek.nl/',
      'https://bisdomhaarlem-amsterdam.nl/index.php?id=5478&p=news',
      'https://www.openmonumentendag.nl/monument/h-maria-magdalenakerk-t-kalf/',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0191.php',
      'https://www.ditisdezaanstreek.nl/luchtfoto-zaanstreek/2022/12/27/luchtfoto-h-maria-magdalena-kalverkerk-t-kalf/',
      'https://commons.wikimedia.org/wiki/Category:Maria_Magdalenakerk_(%27t_Kalf)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000780',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
