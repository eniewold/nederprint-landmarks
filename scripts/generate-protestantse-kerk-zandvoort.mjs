import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-zandvoort';
const origin = [96545, 487434];
const angle = 9.91 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.69;
const base = -.72;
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

const naveRidge = 17.68;
const navePlanes = [[-.001,1.022,19.168],[-.003,-1.025,16.133]];
const choirWalls = [[15.63,-7.42],[18.80,-4.25],[18.80,1.18],[15.74,4.42]];
const nave = roofed([[-17.24,-7.20],...choirWalls,[-17.24,4.22]],[
  ...navePlanes,[-.995,.063,30.519],[-.759,-.563,26.445],[-.694,.695,27.696],
]);
const wingRidge = 15.24;
const southWing = roofed([[5.12,-14.43],[11.86,-14.43],[11.95,-5.51],[5.16,-5.49]],[
  [1.021,.005,6.519],[-1.024,.003,23.983],[.011,1.013,26.285],
]);
const northWing = roofed([[5.28,3.98],[11.99,4.02],[12.10,11.38],[5.36,11.42]],[
  [1.031,-.010,6.461],[-1.024,.003,23.985],[0,-1.015,23.319],
]);

const chapelOutline = [[-6.86,-7.03],[-6.91,-10.85],[-6.07,-11.65],
  [-3.34,-11.67],[-2.47,-10.79],[-2.50,-7.03]];
const chapel = roofed(chapelOutline,[[-.002,-.005,11.262]]);
const chimney = loft([
  [rect(12.49,-1.96,13.43,-1.01),16.20],
  [rect(12.49,-1.96,13.43,-1.01),18.86],
  [rect(12.42,-2.03,13.50,-.94),19.00],
]);

// De schuine steunberen geven de vier geledingen van de toren reliëf.
const towerX = -15.19;
const towerY = -1.42;
const towerCentre = [towerX,towerY];
const towerRect = (hw,hd) => rect(towerX-hw,towerY-hd,towerX+hw,towerY+hd);
const lowerTower = loft([[towerRect(2.43,1.88),floor],
  [towerRect(2.43,1.88),18.24],[towerRect(2.29,1.81),20.31]]);
const belfry = box(-17.48,-3.23,z(20.20),-12.90,.39,z(25.71));
const cornice = loft([[towerRect(2.28,1.80),25.31],
  [towerRect(2.43,1.97),25.62],[towerRect(2.43,1.97),25.94]]);
const oct = (hx,hy) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[towerX+x*hx,towerY+y*hy]);
const spire = union([
  loft([[towerRect(2.34,1.88),25.88],[oct(1.67,1.39),27.53],[oct(1.37,1.17),30.25]]),
  loft([[oct(1.37,1.17),30.22],[oct(.79,.70),36.82],[oct(.30,.27),41.66],[[towerCentre],44.31]]),
]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}

function pier(project,width,reach,shoulder,head) {
  const section = (half,front) => [
    project(-half,-.36),project(half,-.36),project(half,front),project(-half,front),
  ];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.42,.10),head-.62],
    [section(width*.42,-.19),head],
  ]);
}

function eave(a,b,top) {
  const section = (inset,outset,shorten) => {
    const dx=b[0]-a[0];
    const dy=b[1]-a[1];
    const length=Math.hypot(dx,dy);
    const nx=dy/length;
    const ny=-dx/length;
    return [
      [a[0]+nx*inset+dx/length*shorten,a[1]+ny*inset+dy/length*shorten],
      [b[0]+nx*inset-dx/length*shorten,b[1]+ny*inset-dy/length*shorten],
      [b[0]+nx*outset-dx/length*shorten,b[1]+ny*outset-dy/length*shorten],
      [a[0]+nx*outset+dx/length*shorten,a[1]+ny*outset+dy/length*shorten],
    ];
  };
  return loft([
    [section(-.22,-.09,.24),top-.62],
    [section(-.22,.23,.27),top-.23],
    [section(-.22,.23,.27),top],
  ]);
}

const eaves = [
  eave([-17.24,-7.21],choirWalls[0],11.34),
  eave(choirWalls[3],[-17.24,4.23],11.39),
  eave([-17.24,4.23],[-17.24,-7.20],11.42),
  ...choirWalls.slice(0,-1).map((a,i)=>eave(a,choirWalls[i+1],11.33)),
  eave([5.12,-14.43],[11.86,-14.43],11.29),
  eave([11.86,-14.43],[11.95,-7.17],11.42),
  eave([5.15,-7.17],[5.12,-14.43],11.39),
  eave([12.10,11.38],[5.36,11.42],11.36),
  eave([11.99,4.02],[12.10,11.38],11.42),
  eave([5.36,11.42],[5.28,4.02],11.44),
  ...chapelOutline.slice(0,-1).map((a,i)=>eave(a,chapelOutline[i+1],11.30)),
];

const d = Math.SQRT1_2;
const piers = [
  pier(face(-17.39,-3.03,-d,-d),.98,1.45,17.92,20.72),
  pier(face(-17.39,.22,-d,d),.98,1.48,17.92,20.72),
  pier(face(-13.14,-3.03,d,-d),.92,.68,17.80,20.60),
  pier(face(-13.14,.22,d,d),.92,.68,17.80,20.60),
  pier(face(-17.19,-7.16,-1,0),.88,1.00,9.52,11.28),
  pier(face(-17.19,4.17,-1,0),.88,1.00,9.67,11.38),
  ...[-12.28,-7.38,-2.16,2.77].flatMap(x=>[
    pier(face(x,-7.22,0,-1),.76,.28,10.22,11.51),
    pier(face(x,4.23,0,1),.76,.30,10.33,11.56),
  ]),
  pier(face(5.23,-14.31,-d,-d),.82,.81,8.52,11.04),
  pier(face(11.71,-14.33,d,-d),.82,.88,8.53,11.11),
  pier(face(5.45,11.36,-d,d),.83,.81,8.56,11.10),
  pier(face(11.89,11.32,d,d),.84,.85,8.58,11.12),
  ...choirWalls.map(([x,y])=>pier(face(x,y,1,0),.55,.18,10.36,11.65)),
];

const towerFaces = [face(-17.48,towerY,-1,0),face(-12.90,towerY,1,0),
  face(towerX,-3.23,0,-1),face(towerX,.39,0,1)];

function clockPanel(project) {
  const section = (half,front) => [
    project(-half,-.14),project(half,-.14),project(half,front),project(-half,front),
  ];
  return loft([
    [section(.79,-.08),20.55],[section(.79,.12),20.78],[section(.79,.12),22.08],
  ]);
}

function recess(project,profile,depth) {
  return hull([-depth,.55].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.23*d)])));
}

function arch(project,width,sill,spring,head,depth=.34,pointed=false) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.52:.64;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.50*h,spring+.87*r],[0,head],[-.50*h,spring+.87*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const offset = (project,u0) => (u,d)=>project(u+u0,d);
const entrance = face(-17.62,towerY,-1,0);
const entranceStep = box(-18.05,-2.72,base,-17.48,-.10,z(3.84));
const cuts = [
  arch(entrance,2.15,3.83,6.05,6.65,.55),
  arch(entrance,2.09,6.63,8.41,9.85,.34,true),
  arch(entrance,.79,7.40,8.49,8.88,.56,true),
  arch(entrance,.92,12.02,13.43,13.88,.36),
  arch(entrance,1.04,16.56,17.99,18.48,.36),
  ...towerFaces.flatMap(project=>[-.70,.70].map(u =>
    arch(offset(project,u),.92,21.98,23.97,24.77,.57,true))),
];
for (const x of [-14.85,-9.82,-4.79,.25]) {
  cuts.push(arch(face(x,4.23,0,1),1.81,5.29,9.22,10.22,.44));
  if (x!==-4.79) cuts.push(arch(face(x,-7.23,0,-1),1.79,5.28,9.07,10.05,.44));
}
for (const [front,wing,dir] of [[11.42,8.75,1],[-14.43,8.56,-1]]) {
  const project = face(wing,front,0,dir);
  cuts.push(arch(project,2.32,3.78,6.04,6.74,.47),
    arch(project,1.48,7.55,9.09,9.94,.39),
    ...[-2.10,2.10].map(u=>arch(offset(project,u),.72,4.84,6.72,7.12,.33)));
}
for (const [x,y,a] of [[5.28,8.18,-1],[12.05,7.92,1],[5.13,-11.02,-1],[11.90,-10.90,1]]) {
  cuts.push(arch(face(x,y,a,0),1.75,5.21,9.04,10.08,.41));
}
for (let i=0;i<choirWalls.length-1;i++) {
  cuts.push(arch(edgeFace(choirWalls[i],choirWalls[i+1]),2.16,5.19,9.00,10.11,.46));
}
cuts.push(arch(face(-5.09,-11.66,0,-1),1.44,6.04,8.39,9.24,.38));

const silhouette = union([nave,northWing,southWing,chapel,lowerTower,belfry,cornice,
  spire,chimney,...eaves,...piers,...towerFaces.map(clockPanel),entranceStep]);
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
    name:'Protestantse kerk (Zandvoort)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-19.29,-6.59],[-19.34,-3.78],[-19.45,-1.42],[-19.39,1.24],
      [-19.15,4.76],[-16.33,5.25],[-12.09,5.24],[-7.26,5.25],[-2.84,5.23],
      [1.91,5.28],[4.18,7.09],[4.29,11.95],[5.22,12.62],[8.65,12.63],
      [12.49,12.67],[13.07,9.62],[13.36,5.53],[16.36,5.11],[19.17,2.16],
      [19.89,.53],[19.94,-4.60],[17.04,-7.52],[14.93,-8.60],
      [13.02,-11.33],[13.31,-15.08],[9.55,-15.57],[5.12,-15.68],[4.15,-14.54],
      [4.25,-10.40],[3.89,-8.25],[.03,-8.25],[-1.58,-10.65],[-2.87,-12.56],
      [-6.25,-12.62],[-7.90,-10.46],[-8.26,-8.31],[-12.38,-8.23],[-16.63,-8.44]],
    replacesBuildings:['NL.IMBAG.Pand.0473100000005165'],
    description:'Zandvoortse dorpskerk met oudere ingebouwde toren en ingesnoerde naaldspits, driezijdig koor, twee dwarsvleugels en de grafkapel van Paulus Loot.',
    realWorld:{
      address:'Poststraat 1, Zandvoort',construction:'1848–1849',expansion:1890,
      towerHistory:'Oorspronkelijk laatmiddeleeuws, herbouwd in 1618',chapelConstruction:1728,
      monumentStatus:'Rijksmonument 401939',bagFootprintM2:528.36,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      wingRidgeNapM:wingRidge,apseEavesNapM:11.44,spireTipNapM:44.31,ahnHighestTowerReturnNapM:44.281,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/401939',
      'https://kerkzandvoort.nl/het-gebouw',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0193.php',
      'https://www.openmonumentendag.nl/wp-content/uploads/2023/08/Boekje-monumentenroute-web.pdf#page=14',
      'https://visitzandvoort.nl/locaties/protestantse-kerk/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Zandvoort',
      'https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL,_GRAFKAPEL_-_Zandvoort_-_20282700_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Exterieur_OOSTGEVEL_-_Zandvoort_-_20282701_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0473100000005165',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
