import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-jozef-enschede';
const origin = [258275, 471790];
const angle = 157.74 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 42.85;
const base = -.78;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(80)));
}

const naveRidge = 69.25;
const navePlanes = [[-.002,1.660,69.090],[.001,-1.653,69.250]];
const nave = roofed([[-23.69,-5.39],[28.82,-5.32],[28.82,5.47],[-23.80,5.59]],navePlanes);
const choirWall = [[28.02,-5.35],[30.77,-4.97],[32.76,-3.64],[34.23,-1.56],
  [34.25,1.41],[32.61,4.10],[30.77,4.94],[28.13,5.47]];
const choirPeak = [28.58,-.04,69.20];

function hip(a,b,eaves,peak) {
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const gain=(peak[2]-eaves)/(dx*(peak[1]-a[1])-dy*(peak[0]-a[0]));
  const rx=-dy*gain;
  const ry=dx*gain;
  return [rx,ry,eaves-rx*a[0]-ry*a[1]];
}

const choir = roofed([[26.33,-5.37],...choirWall,[26.33,5.46]],[
  ...navePlanes,...choirWall.slice(0,-1).map((a,i)=>hip(a,choirWall[i+1],59.63,choirPeak)),
]);

const aislePlusPlane = [-.001,-.581,57.917];
const aisleMinusPlane = [0,.585,57.849];
const aislePlus = roofed([[-27.75,4.82],[-24.66,4.62],[26.36,5.18],[26.36,10.38],
  [-25.16,10.56],[-27.34,8.67]],[
  aislePlusPlane,[1.312,-1.133,96.447],
]);
const aisleMinus = roofed([[-26.18,-4.87],[26.23,-5.20],[26.62,-10.36],[-23.11,-10.30],
  [-23.63,-7.42],[-24.96,-7.39],[-26.18,-6.18]],[aisleMinusPlane]);
const aisleFrontGable = roofed([[-26.30,-6.14],[-25.12,-7.29],[-23.53,-7.26],
  [-22.16,-5.26],[-23.60,-3.89],[-25.03,-4.47]],[
  [.12,.93,61.20],[-1.42,.12,22.17],
]);

const baptistryWall = [[-16.32,13.56],[-16.20,17.04],[-15.72,18.95],
  [-11.21,18.91],[-10.38,17.73],[-10.37,14.57],[-10.64,13.24]];
const baptistry = union([
  prism(baptistryWall,base,z(47.79)),
  hull([...ring3(baptistryWall,z(47.76)),[-13.73,15.82,z(52.62)]]),
]);
const mariaHall = roofed([[-3.79,11.91],[3.46,12.07],[3.44,15.83],
  [-3.79,15.67]],[[-.004,-.010,49.12]]);
const links = [
  roofed([[-16.59,10.40],[-10.33,10.40],[-10.35,13.57],[-16.35,13.53]],
    [[-.003,-.004,48.425]]),
  roofed([[-10.51,10.36],[3.44,10.38],[3.48,13.59],[-5.90,13.52],
    [-8.04,12.88],[-10.36,12.65]],[[.002,-.007,46.180]]),
];

const rearSupportRooms = [
  roofed([[24.91,5.11],[29.58,5.32],[29.61,6.65],[29.13,6.65],[29.14,7.75],
    [26.36,7.76],[26.38,10.37],[25.71,10.37]],[[ -.074,-1.861,67.879]]),
  roofed([[25.97,-10.47],[31.91,-10.46],[32.36,-5.23],[31.75,-4.39],
    [29.85,-5.06],[26.09,-5.14]],[[.006,.012,47.940]]),
  roofed([[31.47,-10.48],[34.71,-10.49],[34.78,-2.26],[33.55,-1.56],
    [32.52,-2.91],[31.32,-4.29],[31.18,-5.27]],[[.005,.012,45.601]]),
];
const extraPorches = [
  roofed(rect(-22.91,10.12,-20.24,11.92),[[0,-.55,56.20]]),
  roofed(rect(-15.21,-11.03,-11.47,-9.98),[[0,.54,56.10]]),
  roofed(rect(2.87,-11.07,6.67,-9.93),[[0,.54,56.20]]),
];

const tc = [-27.94,-.04];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);

const lowerTower = loft([[towerRect(5.32,5.22),floor],[towerRect(5.32,5.22),66.56],
  [towerRect(5.10,5.04),69.41]]);
const upperSquare = loft([[towerRect(5.08,5.02),69.02],[towerRect(5.08,5.02),81.54],
  [towerRect(4.93,4.91),82.08]]);
const lantern = loft([[towerOct(3.83),80.94],[towerOct(3.81),90.99],
  [towerOct(3.68),91.25]]);
const spireTip = 119.30;
const spire = union([
  loft([[towerOct(3.73),91.12],[towerOct(2.88),97.68],[towerOct(2.18),102.62]]),
  loft([[towerOct(2.18),102.58],[towerOct(1.02),111.48],[towerOct(.50),115.94],
    [[tc],spireTip]]),
]);

const cornerTurrets = [[-31.86,-3.98,87.46],[-31.86,4.00,87.55],
  [-24.30,-3.99,86.18],[-24.30,4.00,86.53]].map(([x,y,tip])=>{
  const hex=r=>circle([x,y],r,6,0);
  return union([
    loft([[hex(1.09),77.90],[hex(1.09),82.66],[hex(1.00),83.20]]),
    loft([[hex(1.00),83.12],[[[x,y]],tip]]),
  ]);
});
const stairsCentre = [-25.77,5.07];
const stairOutline = [[-28.68,4.35],[-26.40,3.54],[-24.65,4.76],
  [-24.75,6.08],[-25.47,6.96],[-26.84,6.09]];
const stairTower = union([
  prism(stairOutline,base,z(65.81)),
  hull([...ring3(stairOutline,z(65.79)),[...stairsCentre,z(72.04)]]),
]);

const littleCentre = [19.43,.12];
const littleOct = half=>circle(littleCentre,half/Math.cos(Math.PI/8),8,Math.PI/8);
const roofTurretTip = 83.05;
const roofTurret = union([
  loft([[littleOct(.96),67.02],[littleOct(.96),73.71]]),
  loft([[littleOct(.96),73.67],[littleOct(.63),75.32],[littleOct(.28),80.95],
    [[littleCentre],roofTurretTip]]),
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
const bays = [-20.25,-14.45,-8.25,-2.18,3.93,9.78,15.90];
const braceCentres = [-17.15,-11.75,-5.75,.45,6.55,12.45,18.39,24.40];
function brace(x,side) {
  return hull([
    [x-.46,side*10.24,z(50.28)],[x+.46,side*10.24,z(50.28)],
    [x-.46,side*5.13,z(53.03)],[x+.46,side*5.13,z(53.03)],
    [x-.46,side*10.24,z(54.65)],[x+.46,side*10.24,z(54.65)],
    [x-.43,side*5.13,z(59.46)],[x+.43,side*5.13,z(59.46)],
  ]);
}
const piers = braceCentres.flatMap(x=>[1,-1].map(side=>
  pier(face(x,side*(side>0?10.49:10.35),0,side),.87,.76,51.58,54.29)));
const endPiers = [
  pier(face(32.60,4.02,d,d),1.04,.83,54.30,59.35),
  pier(face(34.15,1.37,d,d),.89,.83,54.83,59.52),
  pier(face(34.17,-1.54,d,-d),.88,.75,54.56,59.61),
  pier(face(32.78,-3.57,d,-d),.89,.59,54.45,59.52),
  pier(face(30.79,4.81,d,d),.80,.61,53.79,58.31),
  pier(face(-33.24,4.42,-1,0),1.23,.47,66.84,72.59),
  pier(face(-33.24,-4.50,-1,0),1.23,.48,66.75,72.47),
];

// De luchtbogen staan op de aansluitende zijbeukdaken. Zo blijft het
// onderaanzicht draagkrachtig bij een afdruk op 1:1000.
const braces = braceCentres.flatMap(x=>[brace(x,1),brace(x,-1)]);
const dormers = [-16.30,-9.48,8.46,18.35].flatMap(x=>[1,-1].map(side=>{
  const y=side*3.47;
  const end=side*1.67;
  const crest=66.05;
  return roofed(rect(x-.65,Math.min(y,end),x+.65,Math.max(y,end)),[
    [1.32,0,crest-1.32*x],[-1.32,0,crest+1.32*x],
  ]);
}));

const clockFaces = [face(-31.50,-.04,-1,0),face(-24.38,-.04,1,0),
  face(-27.94,-3.60,0,-1),face(-27.94,3.53,0,1)];
function clockDormer(project) {
  const section=(half,edge)=>[project(-half,-.71),project(half,-.71),
    project(half,edge),project(-half,edge)];
  return loft([
    [section(1.11,.02),91.93],[section(1.09,.34),92.58],
    [section(1.09,.34),95.80],[[project(0,.27),project(0,-1.09)],97.12],
  ]);
}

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

const front = face(-33.26,-.04,-1,0);
const lowerSideFaces = [face(-30.30,-5.25,0,-1),face(-30.32,5.17,0,1)];
const midFaces = [face(-33.01,-.04,-1,0),face(-22.86,-.04,1,0),
  face(-27.94,-5.05,0,-1),face(-27.94,4.98,0,1)];
const lanternFaces = [face(-31.75,-.04,-1,0),face(-24.13,-.04,1,0),
  face(-27.94,-3.85,0,-1),face(-27.94,3.77,0,1)];
const cuts = [
  arch(front,3.74,43.04,48.22,51.12,.73),
  arch(front,4.04,51.46,59.37,63.61,.87),
  ...lowerSideFaces.flatMap(project=>[
    arch(project,2.24,43.05,47.31,49.18,.62),
    arch(project,2.22,51.49,56.33,58.99,.64),
  ]),
  ...midFaces.map(project=>arch(project,2.63,69.92,76.00,79.70,.69)),
  ...lanternFaces.map(project=>arch(project,2.68,82.08,87.38,90.01,.70)),
  ...clockFaces.map(project=>recess((u,k)=>project(u,k+.34),circle([0,94.50],.77,14),.29)),
  arch(face(-25.47,6.54,0,1),.84,62.66,64.99,65.83,.39),
  arch(face(-26.86,5.76,-d,d),.64,58.10,59.53,60.29,.34),
];
for (const x of bays) {
  for (const side of [-1,1]) {
    const aisleY=side*(side>0?10.48:10.34);
    cuts.push(arch(face(x,aisleY,0,side),1.93,45.56,48.70,50.43,.49));
    cuts.push(arch(face(x,side*5.41,0,side),1.84,55.22,57.36,59.08,.46));
  }
}
for (const [x,y] of [[21.55,10.43],[24.76,10.40],[22.08,-10.36],[24.96,-10.38]]) {
  cuts.push(arch(face(x,y,0,Math.sign(y)),1.44,45.62,48.63,50.09,.43));
}
for (let i=0;i<choirWall.length-1;i++) {
  cuts.push(arch(edgeFace(choirWall[i],choirWall[i+1]),1.31,47.02,55.83,58.47,.52));
}
for (const [x,y,nx,ny] of [[-13.47,18.92,0,1],[-16.20,15.82,-1,0],[-10.38,16.33,1,0]]) {
  cuts.push(arch(face(x,y,nx,ny),1.07,44.36,46.59,47.52,.40));
}
for (const [x,y,nx,ny] of [[-32.89,-4.11,-1,0],[-32.78,4.01,-1,0],
  [-23.42,-4.08,1,0],[-23.42,4.00,1,0]]) {
  cuts.push(arch(face(x,y,nx,ny),.64,80.58,82.05,82.59,.23));
}

const entranceStep = box(-33.87,-2.39,base,-33.16,2.33,z(43.19));
const solid = union([nave,choir,aislePlus,aisleMinus,aisleFrontGable,baptistry,mariaHall,
  ...links,...rearSupportRooms,...extraPorches,lowerTower,upperSquare,lantern,spire,
  ...cornerTurrets,stairTower,roofTurret,...piers,...endPiers,...braces,...dormers,
  ...clockFaces.map(clockDormer),entranceStep]);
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
    name:'Sint Jozef (Enschede)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-34.82,-6.54],[-35.04,-3.63],[-35.09,-.13],[-35.01,3.59],
      [-34.65,6.89],[-31.15,6.68],[-29.35,7.25],[-28.50,9.88],[-25.56,12.23],
      [-22.38,13.13],[-18.80,11.63],[-17.42,12.18],[-17.67,15.24],[-17.60,18.32],
      [-15.78,20.06],[-12.38,20.27],[-9.87,19.69],[-8.75,17.03],[-8.67,14.27],
      [-5.46,14.59],[-4.80,16.66],[-1.70,16.99],[1.84,16.98],[4.54,16.40],
      [4.52,13.27],[5.41,12.76],[8.49,12.63],[12.10,11.59],[15.27,11.68],
      [18.62,12.27],[21.03,11.72],[24.57,11.46],[27.49,10.56],[28.65,8.63],
      [31.77,6.53],[34.28,5.23],[36.72,2.65],[36.69,-.19],[36.52,-2.93],
      [36.06,-6.75],[35.96,-11.21],[33.40,-11.77],[30.07,-11.75],[26.60,-11.63],
      [22.96,-11.69],[19.85,-12.39],[16.08,-11.68],[12.97,-12.23],[9.21,-11.75],
      [6.82,-12.24],[3.48,-12.24],[.24,-11.75],[-3.91,-12.37],[-7.46,-11.75],
      [-10.36,-12.37],[-13.78,-12.35],[-16.87,-12.37],[-20.14,-11.59],[-23.29,-12.40],
      [-25.47,-10.20],[-25.81,-8.37],[-28.03,-6.17],[-31.20,-6.88]],
    replacesBuildings:['NL.IMBAG.Pand.0153100000205918'],
    description:'Neogotische driebeukige basiliek met straatgerichte toren en vier hoektorentjes, ingesnoerde spits, dakruiter en zevenzijdig koor.',
    realWorld:{
      address:'Oldenzaalsestraat 115, Enschede',construction:'1893–1894',
      architects:'Joseph Cuypers en Jan Stuyt',monumentStatus:'Rijksmonument 510630',
      bagFootprintM2:1407.62,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      highestAhn4ReturnNapM:114.102,highestAhn6ReturnNapM:101.390,
      publishedTowerHeightM:77,spireTipNapM:spireTip,roofTurretTipNapM:roofTurretTip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/510630',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/510630',
      'https://cultureelerfgoedenschede.nl/basiliek-st-josef/',
      'https://cultureelerfgoedenschede.nl/wp-content/uploads/2024/09/Bijlage-1b_-Samengevoegde-factsheets-religieus-erfgoed.pdf#page=10',
      'https://www.uitinenschede.nl/locaties/sint-josephkerk',
      'https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk,_Enschede',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0153100000205918',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
