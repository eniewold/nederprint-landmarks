import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-blasiuskerk-delden';
const origin = [245153, 475754];
const angle = 91.42 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 21.09;
const base = -.78;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(48)));
}

const naveRidge = 43.45;
const navePlanes = [[0,-1.540,39.503],[.002,1.554,47.382]];
const nave = roofed([[-23.66,-7.76],[22.90,-7.86],[23.25,2.42],
  [-7.34,2.58],[-8.75,3.54],[-23.68,3.60]],navePlanes);
const choirWall = [[22.93,-7.86],[25.83,-4.40],[25.85,-.37],[23.23,2.42]];
const choir = roofed([[19.32,-7.83],...choirWall,[19.33,2.42]],[
  ...navePlanes,[-1.547,-.051,75.794],[-1.110,1.115,69.792],[-1.115,-1.056,64.224],
]);

const eastAisle = roofed([[-26.22,-9.98],[-24.33,-12.52],[14.07,-12.47],
  [15.79,-10.73],[15.79,-8.04],[23.29,-7.89],[22.47,-7.43],[-23.84,-7.58]],[
  [.002,.908,41.932],[.617,.526,52.195],[-.723,-.081,40.935],
]);
const eastChoir = roofed([[10.74,-9.16],[12.35,-11.78],[14.12,-12.47],
  [15.79,-10.73],[15.79,-8.04],[22.58,-7.89],[22.60,-7.55],[11.52,-7.40]],[
  [-.723,-.081,40.935],[.002,.908,41.932],[-.037,-.740,25.856],
]);
const westAisle = roofed([[-26.24,3.52],[-23.63,2.28],[14.59,2.38],
  [14.80,7.88],[-24.44,7.67],[-26.24,5.86]],[
  [.003,-.895,37.253],[.003,-.901,37.332],[1.032,-.073,57.779],[.555,-.636,48.700],
]);
const westChoir = roofed([[11.86,2.39],[16.02,2.42],[15.86,6.11],[14.56,7.30],
  [12.26,6.79]],[
  [.003,-.895,37.253],[-.777,-.136,43.224],[-.103,.805,30.347],
]);

const lourdesRidge = 35.59;
const lourdes = roofed([[-12.43,3.30],[-3.61,3.31],[-4.92,12.21],
  [-10.87,12.39],[-10.87,9.60],[-11.69,9.59],[-12.43,8.85]],[
  [1.326,.005,45.923],[-1.311,-.011,25.394],[.003,-1.408,48.915],
]);
const westLowRoom = roofed([[-5.19,7.60],[.32,7.80],[.31,12.05],[-5.15,12.17]],[
  [.012,-.756,34.325],[.010,.790,19.014],
]);
const sacristyOutline = [[13.91,7.82],[15.70,6.62],[18.54,5.52],[20.03,7.63],
  [20.39,9.88],[18.51,11.74],[16.30,11.66],[13.93,9.79]];
const sacristy = roofed(sacristyOutline,[
  [-.303,-1.267,46.212],[1.108,-.566,16.024],[.039,1.202,19.450],
  [-1.216,-.023,51.233],[-.976,.634,41.572],[1.077,.803,5.414],
]);
const sacristyLink = roofed([[14.82,2.18],[20.46,2.18],[20.42,7.45],[14.58,7.48]],
  [[-.004,-.008,25.415]]);
const rearService = roofed([[22.64,-7.81],[25.18,-7.86],[28.68,-4.57],[30.71,-4.58],
  [31.06,7.74],[20.28,7.72],[20.04,5.85],[18.69,5.55],[19.42,2.41],[23.25,2.41]],
  [[-.003,-.008,24.500]]);
const rearLink = roofed([[21.96,-6.47],[25.73,-5.39],[27.78,-2.27],[26.04,-.35],
  [23.38,-.24]],[[ -.296,.004,33.404]]);
const eastRearPorch = roofed([[20.75,-7.61],[24.94,-7.90],[27.91,-5.33],[26.14,-4.26],
  [21.64,-4.07]],[[-.103,.805,30.341]]);

const towerCentre = [-26.27,-2.59];
const towerRect = (hw,hd)=>rect(towerCentre[0]-hw,towerCentre[1]-hd,
  towerCentre[0]+hw,towerCentre[1]+hd);
const towerOct = half=>circle(towerCentre,half/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = loft([[towerRect(4.53,4.52),floor],
  [towerRect(4.53,4.52),38.68],[towerRect(4.40,4.41),39.48]]);
const middleTower = box(-30.68,-7.00,z(39.19),-21.87,1.82,z(48.50));
const upperTower = box(-30.50,-6.83,z(48.30),-22.04,1.66,z(55.16));
const towerBands = [
  loft([[towerRect(4.39,4.39),39.01],[towerRect(4.54,4.54),39.19],
    [towerRect(4.54,4.54),39.44]]),
  loft([[towerRect(4.36,4.39),48.01],[towerRect(4.48,4.51),48.18],
    [towerRect(4.48,4.51),48.47]]),
  loft([[towerRect(4.21,4.20),54.78],[towerRect(4.41,4.42),55.05],
    [towerRect(4.41,4.42),55.38]]),
];
const tip = 86.76;
const spire = union([
  loft([[towerRect(4.35,4.34),55.27],[towerOct(3.90),57.85],[towerOct(3.48),61.30]]),
  loft([[towerOct(3.48),61.26],[towerOct(2.62),67.65],[towerOct(1.75),74.19],
    [towerOct(.64),81.74],[towerOct(.29),84.75],[[towerCentre],tip]]),
]);

const stairCentre = [-25.87,2.12];
const stairOct = r=>circle(stairCentre,r,8,Math.PI/8);
const stairLink = roofed([[-26.27,1.65],[-23.20,1.61],[-22.98,4.14],[-26.27,4.07]],
  [[.011,-.922,46.586]]);
const stairTower = union([
  loft([[stairOct(1.71),floor],[stairOct(1.71),41.72],[stairOct(1.62),42.41]]),
  loft([[stairOct(1.60),42.28],[[stairCentre],46.22]]),
]);

const turretCentre = [11.69,-2.54];
const turretOct = half=>circle(turretCentre,half/Math.cos(Math.PI/8),8,Math.PI/8);
const turret = union([
  loft([[turretOct(.98),41.54],[turretOct(.99),46.33]]),
  loft([[turretOct(.98),46.18],[turretOct(.67),48.01],[turretOct(.30),54.71],
    [[turretCentre],57.56]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}

function edgeFace(a,b) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
}

function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.44,.17),head-.62],
    [section(width*.44,-.13),head],
  ]);
}

const d = Math.SQRT1_2;
const piers = [
  ...[-22.55,-17.35,-12.12,-6.90,-1.58,3.68,8.95,13.55].map(x=>
    pier(face(x,-12.50,0,-1),.84,.77,27.34,30.85)),
  ...[-22.70,-17.47,-12.53,-2.12,3.18,8.41,13.52].map(x=>
    pier(face(x,7.70,0,1),.80,.65,27.12,30.49)),
  pier(face(-24.47,-12.22,-d,-d),.80,.66,27.11,30.82),
  pier(face(-24.75,7.27,-d,d),.83,.64,26.80,30.29),
  pier(face(-10.56,11.83,-d,d),.82,.74,28.20,31.72),
  pier(face(-5.09,11.84,d,d),.81,.68,28.21,31.75),
  pier(face(14.47,-11.98,d,-d),.82,.68,27.19,30.80),
  pier(face(25.69,-4.43,d,-d),.94,.84,30.50,35.27),
  pier(face(25.65,-.35,d,d),.96,.79,30.68,35.44),
  pier(face(23.23,2.35,d,d),.75,.65,29.52,33.68),
];

const dormers = [-17.2,-6.65,4.05,15.10].flatMap(x=>[1,-1].map(side=>{
  const y=side>0?-.35:-5.02;
  const inner=y-side*1.52;
  const crest=41.87;
  return roofed(rect(x-.65,Math.min(y,inner),x+.65,Math.max(y,inner)),[
    [1.40,0,crest-1.40*x],[-1.40,0,crest+1.40*x],
  ]);
}));

function recess(project,profile,depth) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=true) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.50:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.51*h,spring+.85*r],[0,head],[-.51*h,spring+.85*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const upperFaces = [face(-30.50,-2.59,-1,0),face(-22.04,-2.59,1,0),
  face(-26.27,-6.83,0,-1),face(-26.27,1.66,0,1)];
const middleFaces = [face(-30.68,-2.59,-1,0),face(-21.87,-2.59,1,0),
  face(-26.27,-7.00,0,-1),face(-26.27,1.82,0,1)];
const front = face(-30.80,-2.59,-1,0);
const lowerSides = [face(-26.27,-7.11,0,-1)];

const cuts = [
  arch(front,4.56,21.23,24.34,26.25,.62),
  ...[-1.07,1.07].map(u=>arch(offset(front,u),1.66,21.76,24.12,25.29,.94)),
  arch(front,3.95,26.98,33.13,37.39,.74),
  ...[-2.90,2.90].map(u=>arch(offset(front,u),.96,27.14,35.45,37.30,.38)),
  ...lowerSides.flatMap(project=>[-1.66,1.66].map(u=>
    arch(offset(project,u),1.21,25.48,33.58,35.14,.42))),
  ...middleFaces.flatMap(project=>[-1.83,1.83].map(u=>
    arch(offset(project,u),1.98,40.27,45.87,47.59,.49,false))),
  ...upperFaces.flatMap(project=>[
    ...[-1.90,1.90].flatMap(u=>[
      arch(offset(project,u),2.02,49.12,52.76,54.64,.52,false),
      arch(offset(project,u),1.50,49.22,51.99,52.59,.98,false),
    ]),
    recess(project,circle([0,53.35],.83,14),.36),
  ]),
];
for (const x of [-19.94,-14.73,-9.50,-4.23,1.02,6.29,11.44]) {
  const project=face(x,-12.50,0,-1);
  cuts.push(arch(project,2.04,24.07,27.69,29.66,.53));
}
for (const [x,y] of [[-20.10,7.67],[-15.04,7.68],[.93,7.82],[5.87,7.83],[10.75,7.83]]) {
  cuts.push(arch(face(x,y,0,1),1.91,24.23,27.78,29.66,.52));
}
for (const [a,b] of [
  [[-26.22,-10.62],[-24.28,-12.54]],[[-26.24,5.86],[-24.45,7.67]],
  [[14.08,-12.47],[15.79,-10.74]],
]) {
  cuts.push(arch(edgeFace(a,b),1.25,24.04,28.12,29.66,.49));
}
for (let i=0;i<choirWall.length-1;i++) {
  cuts.push(arch(edgeFace(choirWall[i],choirWall[i+1]),1.77,27.33,32.79,34.76,.49));
}
cuts.push(arch(face(-7.88,12.20,0,1),2.36,24.62,28.44,30.18,.53));
for (const [x,y,nx,ny] of [[16.77,11.66,0,1],[19.49,10.76,d,d],[14.34,10.05,-d,d]]) {
  cuts.push(arch(face(x,y,nx,ny),.85,22.72,24.84,25.41,.32));
}
for (const [x,y,nx,ny] of [[-25.89,3.68,0,1],[-27.43,2.25,-1,0]]) {
  for (const nap of [34.52,39.26]) {
    cuts.push(arch(face(x,y,nx,ny),.55,nap,nap+.72,nap+.98,.31));
  }
}
for (const project of [face(10.73,-2.54,-1,0),face(12.65,-2.54,1,0),
  face(11.69,-3.49,0,-1),face(11.69,-1.59,0,1)]) {
  cuts.push(arch(project,.60,44.82,45.63,46.00,.24,false));
}

const entranceStep = box(-31.32,-4.77,base,-30.56,-.39,z(21.33));
const solid = union([nave,choir,eastAisle,eastChoir,westAisle,westChoir,lourdes,westLowRoom,
  sacristy,sacristyLink,rearService,rearLink,eastRearPorch,baseTower,middleTower,upperTower,...towerBands,
  spire,stairLink,stairTower,turret,...piers,...dormers,entranceStep]);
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
    name:'Heilige Blasiuskerk (Delden)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-32.30,-7.30],[-32.52,-4.56],[-32.49,-1.27],[-32.28,2.88],
      [-30.03,3.59],[-28.85,4.83],[-27.44,6.84],[-25.05,8.63],[-21.70,8.74],
      [-17.79,8.80],[-14.09,8.83],[-12.48,10.72],[-11.83,12.54],[-9.66,13.48],
      [-5.64,13.43],[-1.96,13.35],[1.38,12.35],[1.57,8.84],[4.70,8.84],
      [8.68,8.85],[12.79,8.89],[13.52,11.02],[15.03,12.31],[17.71,12.33],
      [20.52,11.35],[21.60,8.79],[25.25,8.88],[29.21,8.88],[32.20,8.74],
      [32.43,3.97],[32.37,.03],[31.91,-5.15],[28.43,-6.39],[25.67,-9.03],
      [22.10,-8.99],[18.25,-9.19],[16.81,-11.20],[14.00,-13.75],[10.02,-13.62],
      [6.11,-13.67],[2.16,-13.67],[-1.88,-13.68],[-5.66,-13.67],[-9.60,-13.71],
      [-13.48,-13.73],[-17.65,-13.72],[-21.53,-13.73],[-25.31,-13.12],
      [-27.66,-11.28],[-27.75,-8.44],[-30.39,-8.43]],
    replacesBuildings:['NL.IMBAG.Pand.1735100000028446'],
    description:'Neogotische Nieuwe Blasiuskerk met hoge ingesnoerde naaldspits, dakruiter, driezijdig koor, Lourdeskapel en achtkantige sacristie.',
    realWorld:{
      address:'Langestraat 76, Delden',construction:'1872–1873',architect:'H.J. Wennekers',
      monumentStatus:'Rijksmonument 34156',bagFootprintM2:1188.65,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,lourdesRidgeNapM:lourdesRidge,highestAhn6ReturnNapM:87.018,
      spireTipNapM:tip,roofTurretTipNapM:57.56,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/34156',
      'https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0027.php',
      'https://www.nieuwsuitdelden.nl/zien-en-doen/heilige-blasiuskerk',
      'https://commons.wikimedia.org/wiki/Category:Nieuwe_Blasiuskerk',
      'https://www.tubantia.nl/hof-van-twente/zonder-extra-schenking-parochianen-overleeft-kerk-in-delden-niet~accdd3a2/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000028446',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
