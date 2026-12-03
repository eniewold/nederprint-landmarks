import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-olst';
const origin = [204496, 483555];
const angle = -3.25 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.95;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap]) => ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const naveRidge = 24.79;
const navePlanes = [[.002,1.455,24.99],[-.001,-1.438,24.60]];
const nave = roofed(rect(-11.16,-6.62,6.53,6.66),navePlanes);
const gable = roofed(rect(6.11,-6.68,6.76,6.72),
  navePlanes.map(([a,b,c]) => [a,b,c+.27]));
const gableTop = loft([
  [rect(6.11,-.44,6.56,.12),23.78],
  [rect(5.94,-.59,6.85,.30),25.18],
  [rect(5.94,-.59,6.85,.30),25.59],
  [rect(6.19,-.38,6.58,.12),25.72],
]);

const choirRidge = 19.86;
const choirPlanes = [[.005,1.454,20.18],[-.021,-1.438,19.70],
  [-2.552,-1.420,60.94],[-2.465,1.645,59.94]];
const choir = roofed([[6.34,-5.00],[15.94,-5.00],[18.38,-1.96],
  [18.38,1.62],[16.53,4.52],[6.36,4.60]],choirPlanes);
const southAnnex = roofed(rect(6.41,-8.45,12.48,-4.75),[[.004,1.325,19.82]]);
const northAnnex = roofed(rect(6.45,4.40,13.50,8.06),[[-.071,-1.386,20.90]]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function pier(project,width,reach,shoulder,head) {
  const section = (half,front) => [project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.47,.31),head-.62],
    [section(width*.46,-.08),head],
  ]);
}

const s = Math.SQRT1_2;
const navePiers = [
  ...[-10.33,-4.98,.49,5.87].map((x,i) =>
    pier(face(x,-6.61,0,-1),i===0?1.00:.95,[1.57,1.37,1.55,1.47][i],12.85,15.46)),
  ...[-10.70,-4.87,.44,6.22].map((x,i) =>
    pier(face(x,6.65,0,1),.93,[1.75,1.61,1.80,1.79][i],12.94,15.51)),
];
const choirPiers = [
  pier(face(15.90,-4.97,s,-s),.94,.69,9.41,12.35),
  pier(face(18.34,-2.00,1,0),.91,.54,9.28,12.67),
  pier(face(18.34,1.64,1,0),.91,.54,9.33,12.66),
  pier(face(16.55,4.49,s,s),.95,.62,9.28,12.37),
];

const tc = [-14.04,.42];
const towerRect = (hw,hd) => rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const oct = (hx,hy) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[tc[0]+x*hx,tc[1]+y*hy]);

const lowerTower = loft([[rect(-18.05,-3.31,-10.20,4.14),floor],
  [rect(-18.05,-3.31,-10.20,4.14),15.43],[towerRect(3.83,3.69),17.20]]);
const midTower = box(-17.87,-3.25,z(16.96),-10.22,4.09,z(22.40));
const belfry = box(-17.80,-3.21,z(22.26),-10.25,4.04,z(30.36));
const bands = [
  loft([[towerRect(3.80,3.66),16.63],[towerRect(3.92,3.77),16.81],[towerRect(3.92,3.77),17.11]]),
  loft([[towerRect(3.77,3.65),22.10],[towerRect(3.94,3.79),22.31],[towerRect(3.94,3.79),22.54]]),
  loft([[towerRect(3.71,3.56),29.87],[towerRect(4.01,3.91),30.49],[towerRect(4.01,3.91),30.65]]),
];
const towerPiers = [-2.58,3.42].map(y=>pier(face(-18.02,y,-1,0),1.04,.49,12.08,16.91));
const tip = 48.30;
const spire = union([
  loft([[towerRect(4.00,3.90),30.56],[oct(2.84,2.77),33.92]]),
  loft([[oct(2.84,2.77),33.84],[oct(1.98,1.91),37.30]]),
  loft([[oct(1.98,1.91),37.22],[oct(.66,.65),44.42],[oct(.26,.26),46.92],[[tc],tip]]),
]);

function recess(project,profile,depth) {
  return hull([-depth,.72].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.27*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=false) {
  const h = width/2;
  const r = head-spring;
  const flank = pointed ? .48 : .65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.87*h,spring+flank*r],
    [.50*h,spring+.83*r],[0,head],[-.50*h,spring+.83*r],[-.87*h,spring+flank*r],
    [-h,spring]],depth);
}

const offset = (project,u0) => (u,d) => project(u+u0,d);
const west = face(-18.05,.42,-1,0);
const belfryFaces = [face(-17.80,.42,-1,0),face(-10.25,.42,1,0),
  face(-14.04,-3.21,0,-1),face(-14.04,4.04,0,1)];
// De vier wijzerplaten liggen tegen het onderste dakschild van de toren.
const clockFaces = [
  face(-17.51,.42,-1,0),face(-10.57,.42,1,0),
  face(-14.04,-2.96,0,-1),face(-14.04,3.80,0,1),
];
const clocks = clockFaces.map(project => {
  const outline = circle([0,31.99],.80,16);
  return hull([-.16,.49].flatMap(d=>outline.map(([u,nap])=>
    [...project(u,d-.347*(nap-31.99)),z(nap+1.23*d)])));
});

const cuts = [
  ...clocks,
  arch(west,1.68,4.98,7.23,7.94,.59),
  ...[-1.85,1.85].flatMap(u=>[
    arch(offset(west,u),1.55,8.20,14.61,15.29,.40),
    arch(offset(face(-17.87,.42,-1,0),u),1.55,17.33,20.74,21.46,.46),
    arch(offset(face(-17.87,.42,-1,0),u),.54,18.19,19.55,20.02,.52),
  ]),
  ...[-1,1].flatMap(side=>[-1.72,1.72].map(u=>
    arch(offset(face(-14.04,side*3.67+.42,0,side),u),1.60,17.61,19.41,20.10,.35)
  )),
  ...belfryFaces.flatMap((project,i)=>[
    arch(project,i===0?2.54:2.26,23.05,27.50,29.24,.51,true),
    ...(i===0?[-.71,0,.71]:[-.47,.47]).map(u=>arch(offset(project,u),
      i===0?.55:.70,25.89,27.65,i===0&&u===0?28.96:28.60,1.31,true)),
  ]),
  ...[-7.61,-2.19,3.00].flatMap(x=>[
    arch(face(x,-6.62,0,-1),1.66,6.76,12.61,14.49,.62,true),
    arch(face(x,6.66,0,1),1.63,6.73,12.58,14.50,.62,true),
  ]),
  arch(face(-2.01,-6.62,0,-1),1.35,5.07,6.75,7.49,.43,true),
  arch(face(-7.71,6.66,0,1),1.43,5.30,6.68,7.52,.53,true),
  arch(face(18.38,-.16,1,0),1.52,6.65,10.94,12.23,.56,true),
  arch(face(17.16,-3.48,.78,-.63),1.48,6.65,10.93,12.21,.56,true),
  arch(face(17.46,3.07,.84,.54),1.47,6.63,10.86,12.15,.56,true),
  arch(face(14.20,-5.00,0,-1),1.46,6.87,10.85,12.11,.49,true),
  arch(face(14.90,4.53,0,1),1.46,6.83,10.83,12.18,.49,true),
  arch(face(9.26,-8.45,0,-1),1.38,6.77,7.92,8.32,.42),
  arch(face(9.98,8.06,0,1),1.32,5.03,6.89,7.71,.49),
];

const step = box(-18.38,-.63,base,-17.94,1.43,z(5.21));
const blank = union([nave,gable,gableTop,choir,southAnnex,northAnnex,lowerTower,
  midTower,belfry,...bands,...towerPiers,spire,...navePiers,...choirPiers,step]);
const landmark = blank.subtract(union(cuts));
const parts = landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported = downFaces(landmark,base);
if (unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Dorpskerk (Olst)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-19.38,-3.96],[-19.45,-1.19],[-19.41,1.52],
      [-19.30,4.87],[-16.71,5.18],[-13.43,5.11],[-12.22,7.14],[-11.47,9.19],
      [-8.59,7.54],[-5.21,9.18],[-2.62,7.64],[.58,9.31],[3.95,7.77],[6.93,9.42],
      [10.33,9.41],[13.84,9.14],[14.65,6.85],[16.76,5.55],[19.63,1.37],
      [19.67,-1.23],[18.10,-4.58],[15.92,-6.15],[13.28,-7.16],[12.97,-9.54],
      [9.18,-9.61],[5.01,-9.45],[3.37,-7.74],[.58,-9.19],[-2.73,-7.66],
      [-5.00,-8.98],[-7.72,-7.66],[-10.07,-9.22],[-11.85,-7.96],[-12.26,-4.58],
      [-16.49,-4.51]],
    replacesBuildings:['NL.IMBAG.Pand.1773100000002590'],
    description:'Olster Dorpskerk met breed gotisch schip, lager veelhoekig koor en de romaanse westtoren met gotische verhogingen en een ingesnoerde achtzijdige spits.',
    realWorld:{
      address:'Kerkplein 1, Olst',churchHistory:'Laat-15e-eeuws schip en koor rond 1500',
      towerHistory:'Tufstenen onderbouw rond 1200, gotische verhogingen in de 15e en 16e eeuw',
      monumentStatus:'Rijksmonumenten 31437 en 31438',bagRegisteredYear:1880,
      bagFootprintM2:447.11,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      choirRidgeNapM:choirRidge,highestAhn6ReturnNapM:48.98,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31437',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/31438',
      'https://www.pkn-olst.nl/kerktoren/',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_met_kerktoren_-_Olst_-_20351119_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Olst',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1773100000002590',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
