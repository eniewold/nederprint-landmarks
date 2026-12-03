import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-paasloo';
const origin = [197191,536422];
const angle = -1.25 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.70;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

// De dakhelling neemt af boven de twee zijbeuken. Het koor sluit aan op dezelfde nok.
const naveRidge = 17.22;
const navePlanes = [[.009,1.303,16.14],[.012,-1.391,18.19],
  [.008,1.081,15.46],[.008,-1.166,17.35]];
const nave = roofed(rect(-12.69,-5.52,5.32,5.83),navePlanes);
const westVerge = roofed(rect(-12.78,-5.53,-12.35,5.84),
  navePlanes.map(([a,b,c])=>[a,b,c+.15]));
const choirOutline = [[5.12,-3.15],[10.43,-3.15],[13.05,-.44],[13.05,3.58],
  [10.37,4.80],[5.16,4.80]];
const choirPlanes = [navePlanes[0],navePlanes[1],[-1.661,-.082,33.99],
  [-1.052,1.068,27.18],[-.900,-.977,26.58]];
const choir = roofed(choirOutline,choirPlanes);

const tc = [-11.98,.77];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const stem = loft([[towerRect(.67,.67),15.39],[towerRect(.77,.74),16.81],
  [towerRect(.77,.74),19.43]]);
const sillCourse = loft([[towerRect(.72,.69),16.17],[towerRect(.83,.82),16.47],
  [towerRect(.81,.80),16.74]]);
const bellCornice = loft([[towerRect(.71,.70),19.28],[towerRect(.89,.88),19.52],
  [towerRect(.88,.87),19.70]]);
const tip = 23.69;
const spire = union([
  loft([[towerRect(.87,.86),19.65],[towerOct(.53),20.31]]),
  loft([[towerOct(.53),20.25],[towerOct(.39),21.24],[towerOct(.23),22.45],[[tc],tip]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}

function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.32),project(half,-.32),
    project(half,front),project(-half,front)];
  return loft([[section(width/2,reach),floor],
    [section(width/2,reach),shoulder],[section(width*.50,.24),head-.32],
    [section(width*.49,-.13),head]]);
}

const d = Math.SQRT1_2;
const piers = [
  pier(face(10.43,-3.13,.37,-.929),.91,.37,11.38,12.13),
  pier(face(13.03,-.43,.93,-.368),.91,.38,10.75,11.77),
  pier(face(13.03,3.56,.98,.199),.91,.37,10.78,11.65),
  pier(face(10.37,4.78,.23,.973),.91,.35,11.18,11.86),
  pier(face(8.02,-3.15,0,-1),.92,.34,11.67,12.24),
  pier(face(8.01,4.80,0,1),.92,.33,11.34,11.96),
  pier(face(-12.61,-5.40,-d,-d),.92,.24,9.20,9.62),
  pier(face(-12.58,5.73,-d,d),.92,.23,9.70,10.10),
];

function recess(project,profile,depth) {
  return hull([-depth,.46].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.26*d)])));
}

function opening(project,width,sill,head,depth) {
  const h=width/2;
  return recess(project,[[-h,sill],[h,sill],[h,head],[-h,head]],depth);
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+.58*r],
    [.53*h,spring+.88*r],[0,head],[-.53*h,spring+.88*r],[-.88*h,spring+.58*r],
    [-h,spring]],depth);
}

const towerFaces = [face(-12.75,.77,-1,0),face(-11.21,.77,1,0),
  face(-11.98,.03,0,-1),face(-11.98,1.51,0,1)];
const cuts = [
  ...towerFaces.map(project=>arch(project,.77,17.55,18.39,18.82,.23)),
  ...[-3.97,3.86].map(y=>opening(face(-12.78,y,-1,0),1.08,7.99,9.31,.40)),
  arch(face(-10.74,-5.52,0,-1),1.01,6.70,8.17,8.62,.49),
  ...[-7.45,-4.21,-.78,2.88].map(x=>
    opening(face(x,-5.52,0,-1),.95,7.74,9.14,.36)),
  ...[-10.31,-7.16,-3.92,-.62,2.88].map(x=>
    opening(face(x,5.83,0,1),.93,7.92,9.41,.33)),
  arch(face(6.71,-3.15,0,-1),1.13,8.39,11.44,12.05,.43),
  arch(face(9.27,-3.15,0,-1),1.15,8.40,11.49,12.02,.43),
  arch(face(9.24,4.80,0,1),1.15,8.34,10.81,11.40,.43),
  arch(face(6.77,4.80,0,1),1.14,8.38,10.90,11.47,.43),
  arch(edgeFace(choirOutline[1],choirOutline[2]),1.11,8.54,10.87,11.54,.46),
  arch(edgeFace(choirOutline[2],choirOutline[3]),1.18,8.50,10.86,11.57,.47),
  arch(edgeFace(choirOutline[3],choirOutline[4]),1.05,8.42,10.84,11.42,.43),
  arch(face(5.83,4.80,0,1),.92,6.73,7.64,8.02,.41),
];

const southStep = box(-11.43,-5.85,base,-10.07,-5.41,z(6.84));
const blank = union([nave,westVerge,choir,stem,sillCourse,bellCornice,spire,...piers,southStep]);
const landmark = blank.subtract(union(cuts));
const parts=landmark.decompose();
if(landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(landmark,base);
if(unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Hervormde Kerk (Paasloo)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14.09,-6.27],[-14.21,-3.35],[-14.16,-.31],
      [-14.14,2.67],[-14.04,5.82],[-12.02,6.79],[-9.17,6.83],[-6.33,6.78],
      [-3.23,6.79],[-.29,6.75],[2.43,6.81],[5.62,6.79],[7.71,5.92],
      [10.48,5.94],[12.68,5.18],[14.12,3.91],[14.21,1.39],[14.12,-1.02],
      [12.69,-2.61],[10.73,-4.32],[8.49,-4.28],[6.36,-4.68],[5.26,-6.47],
      [2.26,-6.48],[-.66,-6.42],[-3.66,-6.42],[-6.53,-6.40],[-9.25,-6.41],
      [-11.55,-6.74]],
    replacesBuildings:['NL.IMBAG.Pand.1708100000027883'],
    description:'Driebeukige bakstenen dorpskerk met een geknikt langsdak, houten dakruiter en driezijdig gesloten hoog koor.',
    realWorld:{
      address:'Binnenweg 2, Paasloo',construction:'Begin 16e eeuw, gewijzigd in de 17e eeuw',
      monumentStatus:'Rijksmonument 39905',bagRegisteredYear:1336,bagFootprintM2:260.28,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:21.982,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/39905',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/506467',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Paasloo)',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_-_Paasloo_-_20350494_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Paasloo_-_Hervormde_kerk_-030.JPG',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000027883',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
