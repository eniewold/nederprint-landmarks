import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-nicolaas-lettele';
const origin = [215334,476906];
const angle = 7.49 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.86;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(51)));
}

const naveRidge = 27.15;
const navePlanes = [[0,1.421,23.009],[0,-1.470,31.426]];
const nave = roofed([[-11.35,-2.77],[13.31,-2.64],[13.28,7.19],[-11.36,7.12]],navePlanes);

const choirWall = [[13.18,-2.60],[14.70,-2.32],[17.31,.88],[17.50,4.76],
  [14.75,7.25],[13.01,7.50]];
const choirCrest = [15.48,2.91,27.15];
const choirEave = 21.00;
function hip(a,b) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const [x,y,h]=choirCrest;
  const grade=(h-choirEave)/(dx*(y-a[1])-dy*(x-a[0]));
  const rx=-dy*grade;
  const ry=dx*grade;
  return [rx,ry,choirEave-rx*a[0]-ry*a[1]];
}
const choir = roofed([[12.31,-2.65],...choirWall,[12.31,7.37]],[
  ...navePlanes,...choirWall.slice(1,4).map((p,i)=>hip(p,choirWall[i+2])),
]);

const northPlane = [-.002,-.906,26.907];
const southPlane = [.003,.821,21.376];
const northAisle = roofed([[-13.57,6.45],[12.79,6.94],[13.05,10.36],
  [-13.61,10.59]],[northPlane]);
const southAisle = roofed([[-12.68,-4.36],[-11.66,-4.35],[-11.67,-4.73],
  [3.00,-4.94],[11.42,-4.96],[12.31,-4.82],[12.43,-2.52],[-12.69,-2.55]],[southPlane]);

const westAisleLink = roofed(rect(-13.49,-2.86,-10.80,.13),[southPlane]);
const northPorch = roofed([[-15.10,7.64],[-13.45,6.36],[-11.35,6.39],[-11.23,9.20],
  [-12.09,10.58],[-13.63,10.59],[-15.09,9.45]],[
  [.031,1.040,6.776],[.777,-.780,32.013],[-1.225,-.079,.223],
]);
const southPorch = roofed([[-13.79,-2.26],[-12.97,-1.49],[-11.43,-1.52],
  [-11.50,-4.40],[-12.85,-4.39],[-13.79,-3.65]],[
  [1.124,-.197,27.934],[.011,1.143,19.383],[-.562,-.524,7.684],
]);

const northSideEntry = roofed(rect(3.64,10.13,8.57,11.93),[[.013,-.539,17.693]]);
const sacristyWall = [[8.13,-11.83],[14.67,-11.70],[15.34,-10.98],[15.22,-8.38],
  [13.03,-6.42],[12.41,-6.45],[12.38,-4.43],[8.04,-4.39]];
const sacristy = roofed(sacristyWall,[
  [-.012,-1.218,5.256],[-.047,1.266,29.562],[1.425,.007,1.592],[-1.572,-.279,35.544],
]);
const vestryLink = roofed([[3.04,-4.64],[7.81,-4.92],[8.85,-6.42],
  [8.52,-11.82],[3.20,-11.94]],[[.009,.009,11.953]]);
const linkRoof = roofed([[5.66,-6.33],[8.76,-7.46],[8.82,-4.92],[5.60,-4.62]],
  [[.008,.448,15.761]]);

const tc = [-13.50,2.81];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = (hw,hd)=>circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[tc[0]+hw*x,tc[1]+hd*y]);
const towerBody = union([
  loft([[towerRect(2.86,2.83),floor],[towerRect(2.86,2.83),19.63],
    [towerRect(2.77,2.72),20.01]]),
  loft([[towerRect(2.75,2.70),19.92],[towerRect(2.75,2.70),24.27],
    [towerRect(2.68,2.61),24.58]]),
  loft([[towerRect(2.65,2.59),24.43],[towerRect(2.65,2.59),31.55],
    [towerRect(2.83,2.80),31.83],[towerRect(2.83,2.80),32.04]]),
]);
const tip = 48.61;
const spire = union([
  loft([[towerRect(2.78,2.74),31.98],[towerOct(1.86,1.84),34.96]]),
  loft([[towerOct(1.86,1.84),34.92],[towerOct(1.17,1.14),40.80],
    [towerOct(.64,.62),45.37],[towerOct(.28,.28),47.22],[[tc],tip]]),
]);
const stairOutline = [[-13.98,.52],[-13.72,-.99],[-12.79,-1.61],[-11.90,-1.31],
  [-11.40,-.48],[-11.71,.81]];
const stairTower = union([
  prism(stairOutline,base,z(23.62)),
  loft([[stairOutline,23.47],[stairOutline.map(([x,y])=>[x-.014,y-.014]),23.78]]),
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
  const section=(half,front)=>[project(-half,-.39),project(half,-.39),
    project(half,front),project(-half,front)];
  return union([
    loft([[section(width/2,reach),floor],[section(width/2,reach),shoulder-.37],
      [section(width/2,.65*reach),shoulder]]),
    loft([[section(width*.47,.65*reach),shoulder-.04],
      [section(width*.47,.65*reach),head-.61],[section(width*.43,-.14),head]]),
  ]);
}

const d = Math.SQRT1_2;
const piers = [
  ...[-11.79,-7.05,-2.01,3.54,8.49,12.79].map(x=>
    pier(face(x,10.44,0,1),.92,.76,13.38,16.65)),
  ...[-11.66,-6.82,-1.76,3.23,8.18,12.09].map(x=>
    pier(face(x,-4.54,0,-1),.91,.73,13.38,17.10)),
  pier(face(14.55,-2.28,d,-d),.99,1.12,15.86,20.72),
  pier(face(17.25,.84,d,-d),1.01,1.03,16.16,20.73),
  pier(face(17.43,4.72,d,d),1.02,1.07,16.16,20.78),
  pier(face(14.73,7.18,d,d),.96,1.04,15.87,20.72),
  pier(face(12.99,10.30,d,d),.93,.75,12.84,16.27),
  pier(face(-16.29,.53,-1,0),1.02,.58,20.91,24.02),
  pier(face(-16.29,5.05,-1,0),1.02,.57,20.90,24.02),
];

function dormer(x,y,side,crest) {
  const end=y-side*.98;
  const a=1.30;
  return roofed(rect(x-.54,Math.min(y,end),x+.54,Math.max(y,end)),[
    [a,0,crest-a*x],[-a,0,crest+a*x],
  ]);
}
const dormers = [
  dormer(-5.71,-.25,-1,24.78),dormer(4.01,-.25,-1,24.78),
  dormer(-5.71,6.02,1,24.65),dormer(4.01,6.02,1,24.65),
  dormer(-1.06,-4.48,-1,19.05),dormer(-1.11,9.77,1,19.72),
  roofed(rect(16.24,2.35,17.43,3.47),[
    [0,1.36,21.98],[0,-1.36,29.89],[-1.05,0,43.04],
  ]),
];

function recess(project,profile,depth,bevel=1.27) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+bevel*d)])));
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.81*h,spring+.49*r],
    [.46*h,spring+.83*r],[0,head],[-.46*h,spring+.83*r],[-.81*h,spring+.49*r],[-h,spring]],depth);
}
const ellipse = (project,width,height,centre,depth) => recess(project,
  circle([0,0],1,16).map(([x,y])=>[x*width/2,centre+y*height/2]),depth);

const shifted = (project,u0)=>(u,d)=>project(u+u0,d);
const belfryFaces = [face(-16.15,tc[1],-1,0),face(-10.85,tc[1],1,0),
  face(tc[0],.22,0,-1),face(tc[0],5.40,0,1)];
const west = face(-16.35,tc[1],-1,0);
const entranceSteps = box(-17.01,1.36,base,-16.22,4.27,z(9.30));

const cuts = [
  ...[-9.45,-4.52,.62,5.95,10.65].map(x=>
    arch(face(x,10.48,0,1),2.02,11.23,14.95,16.04,.63)),
  ...[-9.43,-4.24,.70,5.95,10.51].map(x=>
    arch(face(x,-4.71,0,-1),2.06,11.31,14.88,16.32,.68)),
  ...choirWall.slice(0,-1).map((p,i)=>
    arch(edgeFace(p,choirWall[i+1]),i===0||i===4?1.09:1.55,
      12.22,17.49,19.69,.67)),
  arch(west,2.05,9.43,12.01,13.02,.62),
  arch(west,2.16,14.87,19.22,20.81,.68),
  ...belfryFaces.flatMap(p=>[
    ...[-.86,.86].map(u=>arch(shifted(p,u),1.22,25.24,28.10,29.03,.72)),
    ellipse(p,1.27,1.27,30.31,.43),
    ...[-1.44,1.44].map(u=>arch(shifted(p,u),.47,29.51,30.69,31.00,.31)),
  ]),
  arch(face(-15.06,8.51,-1,0),1.05,9.75,11.52,12.10,.42),
  arch(face(-13.78,-3.12,-1,0),.97,9.75,11.37,12.00,.40),
  arch(face(-13.56,8.65,-1,0),1.53,13.09,15.39,16.40,.41),
  arch(face(-12.64,-3.95,-1,0),1.47,12.92,15.34,16.45,.42),
  arch(face(13.02,8.86,1,0),1.60,11.74,15.16,16.32,.42),
  arch(face(14.49,-7.88,d,-d),1.24,10.72,12.86,13.74,.50),
  arch(face(15.29,-10.02,1,0),1.12,10.64,12.50,13.48,.46),
  arch(face(6.08,11.92,0,1),1.45,9.39,10.41,11.34,.44),
];

const solid = union([nave,choir,northAisle,southAisle,westAisleLink,northPorch,southPorch,northSideEntry,
  sacristy,vestryLink,linkRoof,towerBody,spire,stairTower,...piers,...dormers,entranceSteps]);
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
    name:'Sint Nicolaas (Lettele)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17.77,-.88],[-18.01,1.53],[-18.06,3.72],[-17.82,6.37],[-16.23,7.21],
      [-16.30,9.68],[-14.77,11.53],[-11.93,11.92],[-8.75,11.78],[-6.50,11.75],
      [-3.61,11.72],[-.82,11.64],[2.12,11.61],[3.26,13.06],[6.02,13.08],
      [8.98,12.94],[10.49,11.83],[13.80,11.43],[14.59,8.85],[16.29,7.55],
      [18.47,6.27],[19.17,3.39],[18.79,.16],[16.87,-2.77],[15.54,-4.36],
      [15.72,-6.30],[16.77,-8.05],[16.61,-10.45],[15.58,-12.43],[12.88,-13.02],
      [10.00,-13.01],[7.34,-13.08],[4.63,-13.20],[2.13,-12.45],[1.90,-8.91],
      [1.87,-6.58],[-.82,-5.95],[-3.72,-6.10],[-6.50,-6.12],[-9.24,-6.10],
      [-12.17,-5.98],[-14.38,-4.85],[-15.08,-2.10],[-16.52,-1.09]],
    replacesBuildings:['NL.IMBAG.Pand.0150100000058829'],
    description:'Neogotische driebeukige pseudobasiliek met ingesnoerde achtzijdige torenspits, lage westportalen, platte traptoren en vijfzijdig koor.',
    realWorld:{
      address:'Bathmenseweg 37, Lettele',construction:1894,architect:'Gerard te Riele',
      monumentStatus:'Gemeentelijk monument DPV115 (DEV01002)',bagFootprintM2:543.12,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:46.787,
      highestAhn6ReturnNapM:49.943,spireTipNapM:tip,
    },
    sources:[
      'https://lokaleregelgeving.overheid.nl/CVDR684667',
      'https://www.heiligelebuinus.nl/images/pdf/Lettele_H.Nicolaas_Decreet_onttrekking_aan_eredienst_2025-12-04_1.pdf',
      'https://lettele.nl/wp-content/uploads/2024/10/Kerk-Verkoopbrochure-Kerk-en-bijgebouwen-Lettele.pdf',
      'https://kerkfotografie.nl/sint-nicolaas-lettele/',
      'https://www.destentor.nl/deventer/kerk-van-lettele-is-verkocht-en-krijgt-opvallende-nieuwe-eigenaren~a8823fe8/260150468/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000058829',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000058830',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
