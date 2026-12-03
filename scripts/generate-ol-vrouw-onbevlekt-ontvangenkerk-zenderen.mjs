import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'ol-vrouw-onbevlekt-ontvangenkerk-zenderen';
const origin = [246479,482412];
const angle = 17.94 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 14.57;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const naveRidge = 33.11;
const navePlanes = [[.009,1.486,35.643],[.004,-1.487,30.461]];
const nave = roofed([[-20.74,-5.80],[-18.47,-5.80],[-18.42,-6.30],[16.77,-6.31],
  [16.77,3.54],[-20.74,3.09]],navePlanes);
const westGable = roofed(rect(-20.88,-5.77,-20.39,2.77),
  navePlanes.map(([a,b,c])=>[a,b,c+.16]));
const choirOutline = [[16.39,-6.31],[18.54,-6.31],[18.58,-5.53],
  [20.59,-3.44],[20.59,.27],[18.46,2.32],[18.39,3.51],[16.42,3.54]];
const choir = roofed(choirOutline,[...navePlanes,[-1.331,-.849,53.79],
  [-1.322,.832,56.20],[-1.690,.003,60.50]]);
const southAisle = roofed([[-16.97,-8.17],[-16.15,-8.17],[-16.12,-9.50],
  [10.26,-9.54],[10.23,-5.96],[-17.13,-5.96]],[[.004,.684,29.88]]);
const northAisle = roofed(rect(-16.38,2.92,10.05,6.70),[[-.002,-.662,27.56]]);
const lowSouth = roofed(rect(-10.74,-10.54,10.41,-9.32),[[0,.781,25.89]]);
const eastSouth = roofed([[9.77,-10.55],[18.34,-10.53],[18.33,-6.80],
  [18.57,-6.80],[18.58,-5.53],[10.13,-5.42]],[[-.008,.577,23.89]]);
const eastSouthShoulder = roofed(rect(9.98,-6.83,18.43,-5.87),
  [[-.008,.577,23.90]]);

const northernWing = roofed([[9.69,3.43],[18.44,3.46],[18.39,8.94],[10.29,9.15],
  [10.13,10.38],[7.49,10.36],[7.47,7.53],[9.69,7.52]],[
  [.006,1.742,18.79],[.003,-1.692,39.27],[-1.694,.025,56.14],[1.785,.017,7.28],
]);
const northLink = roofed([[-14.39,6.46],[-11.97,6.47],[-12.02,8.91],[-11.81,8.37],
  [-6.15,8.30],[-6.11,8.80],[-.31,8.60],[-.40,7.18],[7.47,7.17],
  [7.47,10.36],[10.14,10.37],[10.20,6.42]],[[.002,-.013,18.50]]);
const westChapel = roofed([[-19.09,6.27],[-20.19,5.20],[-20.19,2.74],
  [-15.33,2.70],[-15.04,4.35],[-16.10,6.29]],[
  [.779,1.093,30.29],[.683,-1.594,41.08],
]);
const westLink = roofed(rect(-16.55,3.18,-15.71,6.60),[[.688,-1.635,41.05]]);
const frontBridge = box(-20.17,2.84,base,-16.30,5.42,z(18.64));

const tc = [-17.15,-6.79];
const round = radius=>circle(tc,radius,24);
const oct = (center,half)=>circle(center,half/Math.cos(Math.PI/8),8,Math.PI/8);
const roundBase = loft([[round(1.71),floor],[round(1.71),16.05],[round(1.60),16.27]]);
const towerShaft = loft([[round(1.59),15.94],[round(1.58),31.95],[round(1.50),32.21]]);
const towerBell = loft([[round(1.49),31.82],[oct(tc,1.49),32.45],
  [oct(tc,1.49),34.12]]);
const towerCap = loft([[oct(tc,1.45),33.98],[oct(tc,1.66),34.24],
  [oct(tc,1.67),34.48]]);
const towerTip = 40.09;
const towerSpire = union([
  loft([[oct(tc,1.64),34.42],[oct(tc,1.15),35.62]]),
  loft([[oct(tc,1.17),35.56],[oct(tc,.42),38.51],[[tc],towerTip]]),
]);

const dc = [14.10,-1.70];
const ruiter = union([
  loft([[oct(dc,1.04),30.29],[oct(dc,1.04),33.65]]),
  loft([[oct(dc,1.01),33.32],[oct(dc,.96),33.75],[oct(dc,.96),35.93]]),
  loft([[oct(dc,.91),35.74],[oct(dc,1.09),36.01],[oct(dc,1.09),36.24]]),
]);
const tip = 44.73;
const needle = union([
  loft([[oct(dc,1.08),36.18],[oct(dc,.72),37.30]]),
  loft([[oct(dc,.73),37.25],[oct(dc,.28),42.48],[[dc],tip]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function edgeFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/len,-dx/len);
}
function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return union([
    loft([[section(width/2,reach),floor],[section(width/2,reach),shoulder],
      [section(width*.47,reach*.57),shoulder+.63]]),
    loft([[section(width*.47,reach*.57),shoulder+.58],[section(width*.47,reach*.57),head-.62],
      [section(width*.45,-.08),head]]),
  ]);
}
const s = Math.SQRT1_2;
const navePiers = [
  ...[-13.51,-8.19,-2.62,2.79,8.00].map(x=>
    pier(face(x,-9.49,0,-1),1.03,.96,20.44,23.60)),
  ...[-12.42,-6.98,-1.49,4.08,9.17].map(x=>
    pier(face(x,6.70,0,1),.93,.48,20.57,23.23)),
  pier(face(-20.78,-5.06,-1,0),1.21,.88,20.54,25.63),
  pier(face(-20.78,2.26,-1,0),1.12,.81,20.40,25.31),
  pier(face(10.21,-9.48,s,-s),1.05,.72,20.62,24.09),
];
const choirPiers = [
  pier(face(18.57,-5.52,.60,-.80),1.04,.59,22.07,26.35),
  pier(face(20.57,-3.43,.94,-.34),1.04,.61,22.12,26.29),
  pier(face(20.57,.26,.95,.31),1.04,.62,22.05,26.24),
  pier(face(18.45,2.34,.59,.81),1.04,.57,22.02,26.22),
];

const dormerPositions = [-9.65,.87,14.82];
const dormers = dormerPositions.map(x=>roofed(rect(x-.65,-5.86,x+.65,-4.40),
  [[1.45,0,28.28-1.45*x],[-1.45,0,28.28+1.45*x]]));

function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function arch(project,width,sill,spring,head,depth,pointed=true,extent=.56) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.49:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+flank*r],
    [.50*h,spring+.84*r],[0,head],[-.50*h,spring+.84*r],[-.88*h,spring+flank*r],
    [-h,spring]],depth,extent);
}
const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const entrance = face(-20.88,-1.54,-1,0);
const belfryFaces = (center,half)=>oct(center,half).map((a,i,r)=>edgeFace(a,r[(i+1)%r.length]));
const cuts = [
  arch(entrance,3.18,14.68,16.79,18.31,.59,false),
  arch(entrance,2.02,15.08,16.39,17.37,.89,false),
  arch(entrance,2.71,19.51,23.37,25.26,.65),
  ...[-2.51,2.51].map(u=>arch(offset(entrance,u),.97,19.55,22.48,23.88,.40)),
  recess(entrance,circle([0,28.03],1.05,24),.50),
  ...[-1.96,1.96].map(u=>recess(offset(entrance,u),circle([0,27.20],.47,16),.37)),
  ...belfryFaces(tc,1.49).map(project=>arch(project,.81,32.28,33.42,33.98,.42,false)),
  ...belfryFaces(dc,.96).map(project=>arch(project,.58,34.09,35.05,35.55,.24,false)),
  ...[-15.04,-10.72,-5.42,.09,5.28].flatMap(x=>[
    arch(face(x,-9.51,0,-1),2.02,19.20,21.88,23.42,.57),
    arch(face(x,6.70,0,1),1.88,19.07,21.81,23.16,.52),
  ]),
  ...choirOutline.slice(2,5).map((p,i)=>
    arch(edgeFace(p,choirOutline[i+3]),1.83,19.07,24.14,25.71,.59)),
  arch(face(-20.18,4.32,-1,0),1.34,14.84,16.06,16.62,.45,false),
  ...[11.53,13.71,16.05].map(x=>arch(face(x,-10.53,0,-1),.93,15.68,16.50,16.92,.45,false)),
  ...[4.84,6.15,7.48].flatMap(y=>[
    arch(face(18.43,y,1,0),.99,20.40,23.06,24.15,.42),
    arch(face(18.43,y,1,0),.95,15.56,17.79,18.36,.41),
  ]),
];

const entranceStep = box(-21.36,-3.08,base,-20.57,.10,z(14.98));
const blank = union([nave,westGable,choir,southAisle,northAisle,lowSouth,eastSouth,
  eastSouthShoulder,northernWing,northLink,westChapel,westLink,frontBridge,
  roundBase,towerShaft,towerBell,towerCap,towerSpire,ruiter,needle,
  ...navePiers,...choirPiers,...dormers,entranceStep]);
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
    name:'O.L. Vrouw Onbevlekt Ontvangenkerk (Zenderen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22.44,-5.99],[-22.54,-2.91],[-22.52,.29],[-22.52,3.74],
      [-21.90,6.19],[-20.09,7.10],[-17.85,7.37],[-15.55,8.95],[20.01,8.63],
      [20.05,6.56],[20.42,3.24],[21.60,1.39],[22.08,-1.53],[21.80,-3.35],
      [20.72,-5.48],[19.63,-7.28],[19.44,-10.90],[17.71,-11.63],[14.78,-11.90],
      [11.77,-11.72],[8.72,-11.82],[5.66,-11.68],[2.67,-11.65],[-.34,-11.71],
      [-3.34,-11.68],[-6.39,-11.69],[-9.37,-11.65],[-12.22,-10.76],
      [-15.36,-10.60],[-17.83,-9.50],[-20.26,-7.84]],
    replacesBuildings:['NL.IMBAG.Pand.0147100000018310'],
    description:'Neogotische Karmelkerk met lager gedekte zijbeuken, veelhoekig koor, ronde traptoren bij de voorgevel en hogere dakruiter boven het oostelijke schip.',
    realWorld:{
      address:'Hertmerweg 46, Zenderen',construction:'1881–1882, uitgebreid met westtravee en traptoren in 1928–1929',
      bagRegisteredYear:1884,bagFootprintM2:723.41,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      highestAhn6ReturnsNapM:{stairTower:40.338,ridgeTurret:45.527},
      stairTowerTipNapM:towerTip,spireTipNapM:tip,
    },
    sources:[
      'https://zenderen.com/voorzieningen/parochiezenderen?id=596',
      'https://www.borne.nl/file/cultuur-historische-inventarisatiepdf#page=68',
      'https://commons.wikimedia.org/wiki/Category:O.L._Vrouw_Onbevlekt_Ontvangenkerk_(Zenderen)',
      'https://commons.wikimedia.org/wiki/File:Oostgevel_-_Zenderen_-_20221763_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0147100000018310',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
