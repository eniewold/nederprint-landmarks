import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-diepenheim';
const origin = [234324, 468725];
const angle = -5.34 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 13.93;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const naveRidge = 27.42;
const navePlanes = [[-.002,1.372,27.548],[-.001,-1.346,27.114],[-1.632,.003,45.522]];
const nave = roofed([[-9.66,-4.98],[15.38,-4.94],[15.39,4.76],[-9.45,4.74]],navePlanes);
const vestry = roofed([[-14.83,-6.15],[-8.78,-6.14],[-8.79,-2.62],[-14.83,-2.67]],[
  [.017,1.130,27.089],
]);
const porchPlanes = [[1.155,.010,15.175],[-1.156,.009,22.262]];
const southPorch = roofed([[1.79,-7.43],[4.45,-7.43],[4.44,-4.77],[1.78,-4.77]],porchPlanes);
const porchGable = roofed(rect(1.81,-7.49,4.43,-7.03),
  porchPlanes.map(([a,b,c])=>[a,b,c+.15]));

const tc = [-12.07,-.18];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const oct = (hx,hy) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[tc[0]+x*hx,tc[1]+y*hy]);

const lowerTower = loft([[towerRect(2.78,2.88),floor],
  [towerRect(2.78,2.88),21.33],[towerRect(2.69,2.82),24.27]]);
const clockTower = box(-14.76,-3.00,z(24.07),-9.38,2.64,z(28.60));
const belfry = box(-14.71,-2.97,z(28.47),-9.43,2.61,z(34.56));
const bands = [
  loft([[towerRect(2.69,2.81),20.80],[towerRect(2.79,2.91),20.96],
    [towerRect(2.79,2.91),21.18]]),
  loft([[towerRect(2.68,2.81),24.00],[towerRect(2.77,2.88),24.14],
    [towerRect(2.77,2.88),24.29]]),
  loft([[towerRect(2.68,2.81),28.32],[towerRect(2.78,2.91),28.48],
    [towerRect(2.78,2.91),28.66]]),
  loft([[towerRect(2.64,2.79),34.28],[towerRect(2.81,2.95),34.49],
    [towerRect(2.81,2.95),34.70]]),
];
const tip = 47.18;
const spire = union([
  loft([[towerRect(2.77,2.89),34.64],[oct(1.75,1.78),36.22],[oct(1.40,1.45),37.42]]),
  loft([[oct(1.40,1.45),37.38],[oct(.79,.81),42.48],[oct(.27,.29),45.77],[[tc],tip]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}

function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.44,.20),head-.61],
    [section(width*.44,-.13),head],
  ]);
}

const d = Math.SQRT1_2;
const piers = [
  ...[-4.12,.84,5.55,10.48].map(x=>pier(face(x,4.75,0,1),.70,.85,19.40,20.78)),
  ...[-4.34,.49,5.51,10.45].map(x=>pier(face(x,-4.96,0,-1),.74,.84,19.39,20.77)),
  pier(face(-9.10,4.59,0,1),.83,1.41,19.01,20.64),
  pier(face(-9.00,-5.95,0,-1),.81,.27,18.75,20.20),
  pier(face(15.15,4.55,d,d),.89,.84,19.20,20.66),
  pier(face(15.16,-4.77,d,-d),.90,.92,19.19,20.67),
];

function recess(project,profile,depth) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=false) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.50:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.51*h,spring+.85*r],[0,head],[-.51*h,spring+.85*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const belfryFaces = [face(-14.71,-.18,-1,0),face(-9.43,-.18,1,0),
  face(-12.07,-2.97,0,-1),face(-12.07,2.61,0,1)];
const west = face(-14.85,-.18,-1,0);
const south = face(3.13,-7.49,0,-1);

const cuts = [
  arch(west,1.53,14.01,16.14,16.82,.54),
  recess(west,circle([0,17.57],1,16).map(([x,y])=>[x*.55,17.57+(y-17.57)*.34]),.39),
  arch(west,.63,22.89,24.51,25.11,.40),
  arch(face(-12.16,-3.01,0,-1),.37,23.44,24.34,24.50,.28),
  arch(face(-12.24,2.66,0,1),.39,23.69,24.38,24.60,.28),
  ...belfryFaces.flatMap(project=>[
    arch(project,1.88,29.24,32.43,33.42,.51,true),
    ...[-.44,.44].map(u=>arch(offset(project,u),.68,29.32,31.72,32.51,.91,true)),
  ]),
  recess(offset(belfryFaces[1],-1.82),[[-.52,32.42],[.52,32.42],[.52,33.54],[-.52,33.54]],.24),
  recess(offset(belfryFaces[0],1.77),[[-.50,32.42],[.50,32.42],[.50,33.54],[-.50,33.54]],.24),
  arch(south,1.46,14.10,16.31,16.91,.54),
  arch(face(1.80,-6.27,-1,0),.43,14.91,15.97,16.23,.25),
  arch(face(4.44,-6.27,1,0),.43,14.91,15.97,16.23,.25),
  arch(face(-12.28,-6.15,0,-1),1.03,16.19,18.42,19.09,.39),
];
for (const x of [-6.76,-1.83,3.15,8.05,12.85]) {
  const sill=x===3.15?17.95:16.48;
  cuts.push(arch(face(x,-4.97,0,-1),1.34,sill,19.23,19.92,.52));
}
for (const x of [-6.27,-1.63,3.28,8.15,12.84]) {
  cuts.push(arch(face(x,4.76,0,1),1.32,16.56,19.18,19.88,.50));
}

const entranceStep = box(-15.27,-1.18,base,-14.69,.84,z(14.20));
const porchStep = box(2.15,-7.81,base,4.11,-7.31,z(14.20));
const solid = union([nave,vestry,southPorch,porchGable,lowerTower,clockTower,belfry,
  ...bands,spire,...piers,entranceStep,porchStep]);
const landmark = solid.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Dorpskerk (Diepenheim)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.00,-6.78],[-16.35,-4.51],[-16.44,-1.80],[-16.38,.67],
      [-16.14,3.55],[-14.03,4.18],[-11.87,4.40],[-10.68,6.20],[-8.85,7.00],
      [-6.88,5.78],[-4.26,6.53],[-1.60,5.76],[.82,6.65],[3.23,5.84],
      [5.48,6.73],[8.14,5.83],[10.61,6.78],[13.17,5.88],[15.11,6.27],
      [16.68,5.89],[16.81,2.87],[16.78,.42],[16.79,-2.32],[17.04,-5.70],
      [14.00,-6.04],[10.48,-6.85],[8.00,-5.98],[5.49,-6.83],[4.60,-8.34],
      [2.77,-8.48],[1.17,-8.04],[.52,-6.87],[-1.95,-6.01],[-4.30,-6.83],
      [-7.17,-6.01],[-9.30,-7.25],[-11.86,-7.29],[-14.45,-7.40]],
    replacesBuildings:['NL.IMBAG.Pand.1735100000055462','NL.IMBAG.Pand.1735100000022262'],
    description:'Johanneskerk, een eenbeukige bakstenen zaalkerk met rechte koorsluiting, gerfkamer, zuidportaal en laatmiddeleeuwse westtoren met ingesnoerde spits.',
    realWorld:{
      address:'Grotestraat 1, Diepenheim',construction:1679,towerHistory:'Laatmiddeleeuws, circa 1480',
      monumentStatus:'Rijksmonumenten 12874 en 12875',bagFootprintM2:303.34,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,highestAhn6ReturnNapM:47.267,spireTipNapM:tip,
    },
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/12874',
      'https://www.monumenten.nl/monument/12875',
      'https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0033.php',
      'https://www.visithofvantwente.nl/attracties/religieuze-gebouwen/1693-pkn-johannes-kerk/',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_met_kerktoren_-_Diepenheim_-_20351581_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000055462',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000022262',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
