import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oosterkerk-zwolle';
const origin = [203576,503133];
const angle = 49.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.67;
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

const naveRidge = 19.02;
const navePlanes = [[-.001,.884,19.315],[.003,-.883,18.717]];
const nave = roofed([[-13.39,-9.27],[11.99,-9.25],[11.98,8.58],[-13.33,8.58]],navePlanes);
const frontGable = roofed(rect(-13.65,-9.26,-13.12,8.58),
  navePlanes.map(([a,b,c])=>[a,b,c+.16]));
const rearGable = roofed(rect(11.59,-9.28,12.05,8.60),
  navePlanes.map(([a,b,c])=>[a,b,c+.20]));

// De voormalige pastorie heeft een hoge afgeplatte kap en een lage verbindingsvleugel.
const parsonageFront = roofed([[11.91,-9.05],[15.18,-9.00],[17.93,-9.03],
  [21.22,-9.06],[21.21,-8.60],[20.97,-8.60],[20.98,-.19],[11.90,-.19]],[
  [.001,.940,18.99],[-1.012,-.003,31.98],[-.006,.009,13.71],
]);
const parsonageBack = roofed([[11.91,-1.34],[20.98,-1.33],[20.97,2.44],
  [18.91,2.39],[18.88,2.71],[11.90,2.93]],[
  [1.064,.006,-2.16],[-1.012,-.003,31.98],[.005,-.978,13.02],[-.006,.009,13.71],
]);
const pastorieGable = roofed(rect(15.15,-9.18,17.92,-8.89),[
  [1.190,0,-8.54],[-1.193,0,30.77],
]);
const rearLink = roofed([[11.91,2.49],[18.91,2.46],[18.84,6.56],[19.89,6.78],
  [17.96,15.77],[10.65,12.24],[11.57,9.63],[11.95,8.86]],[
  [-.003,-.001,5.41],
]);

// Bagijnehof met de gekoppelde lage ingang en het afzonderlijke schilddak.
const annexEntry = roofed([[-.68,8.54],[11.86,8.56],[11.98,9.58],[10.68,12.21],
  [12.95,13.39],[11.61,14.18],[3.54,10.48],[.92,16.33],[-1.47,15.18],
  [-1.46,12.08],[-.68,12.07]],[[.003,.005,5.56]]);
const annexRoof = roofed([[.65,16.72],[3.26,10.44],[12.10,14.02],
  [14.37,15.53],[16.65,16.33],[16.58,16.79],[17.36,17.17],
  [14.24,23.45]],[
  [-.718,1.450,-6.34],[.753,-1.517,31.37],
  [-1.659,-.827,49.76],[1.532,.766,-6.97],
]);
const annexSeam = box(3.43,10.37,base,5.02,11.23,z(5.58));
const annexBridge = box(10.27,8.23,base,12.98,11.44,z(5.33));

const tc = [-11.89,-.39];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = loft([
  [rect(-14.74,-2.86,-9.20,2.15),floor],
  [rect(-14.74,-2.84,-9.20,2.15),16.01],
  [towerRect(2.60,2.48),20.03],
]);
const lowerCornice = loft([
  [towerRect(2.55,2.43),19.80],[towerRect(2.91,2.76),20.25],
  [towerRect(2.91,2.76),20.72],
]);
const galleryPlinth = loft([
  [towerRect(2.71,2.60),20.59],[towerRect(2.71,2.60),21.57],
  [towerRect(2.46,2.36),21.88],
]);
const belfry = loft([
  [towerRect(1.95,1.93),21.63],[towerRect(1.94,1.93),26.41],
]);
const upperCornice = loft([
  [towerRect(1.88,1.86),26.17],[towerRect(2.21,2.18),26.58],
  [towerRect(2.21,2.18),26.90],
]);
const tip = 42.64;
const spire = union([
  loft([[towerRect(2.18,2.15),26.83],[towerOct(1.32),28.28]]),
  loft([[towerOct(1.34),28.22],[towerOct(1.01),31.04],
    [towerOct(.50),37.32],[towerOct(.23),40.94],[[tc],tip]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function pilaster(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.46,reach*.57),shoulder+.42],
    [section(width*.46,reach*.57),head],
  ]);
}

const axes = [-11.26,-7.33,-2.98,1.46,5.90,10.09];
const pilasters = [
  ...[-12.90,-9.36,-4.99,-.58,3.87,8.24,11.55].map(x=>
    pilaster(face(x,-9.26,0,-1),.93,.40,5.80,11.13)),
  ...[-13.05,-9.64,-5.30,-.91,3.55,7.88,11.57].map(x=>
    pilaster(face(x,8.58,0,1),.93,.35,5.78,10.96)),
  pilaster(face(-13.62,-8.89,-1,0),1.10,.54,5.28,11.30),
  pilaster(face(-13.62,8.21,-1,0),1.07,.52,5.28,11.25),
  pilaster(face(-14.72,-2.36,-1,0),.91,.37,4.81,19.85),
  pilaster(face(-14.72,1.70,-1,0),.91,.37,4.82,19.85),
];

const mainHood = loft([
  [rect(-14.73,-1.81,-14.38,1.04),5.87],
  [rect(-15.27,-1.88,-14.33,1.10),6.49],
  [rect(-15.27,-1.88,-14.33,1.10),6.77],
  [[[-15.17,-.38],[-14.28,-.38]],8.10],
]);
const sideHood = loft([
  [rect(5.18,-9.17,7.52,-8.99),5.92],
  [rect(5.16,-9.64,7.56,-8.96),6.43],
  [rect(5.16,-9.64,7.56,-8.96),6.74],
  [[[6.32,-9.58],[6.32,-8.90]],7.86],
]);
const entranceStep = box(-15.24,-1.62,base,-14.61,.80,z(2.37));
const sideStep = box(5.58,-9.87,base,7.05,-9.10,z(2.30));

function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function window(project,width,sill,head,depth) {
  const h=width/2;
  return recess(project,[[-h,sill],[h,sill],[h,head],[-h,head]],depth);
}
function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.91*h,spring+.59*r],
    [.57*h,spring+.89*r],[0,head],[-.57*h,spring+.89*r],[-.91*h,spring+.59*r],
    [-h,spring]],depth);
}
const offset = (project,u0)=>(u,d)=>project(u+u0,d);

const towerFace = face(-14.73,-.38,-1,0);
const belfryFaces = [face(-13.83,-.39,-1,0),face(-9.95,-.39,1,0),
  face(-11.89,-2.32,0,-1),face(-11.89,1.54,0,1)];
const cuts = [
  arch(towerFace,1.91,2.36,4.91,5.87,.55),
  arch(towerFace,2.20,9.45,14.10,15.29,.53),
  ...[-.80,0,.80].map(u=>arch(offset(towerFace,u),.47,16.06,17.40,17.78,.41)),
  ...[-6.06,5.36].flatMap(y=>[
    window(face(-13.65,y,-1,0),1.39,2.48,5.15,.52),
    arch(face(-13.65,y,-1,0),1.68,6.36,9.27,10.18,.53),
  ]),
  ...belfryFaces.flatMap(project=>[
    arch(project,2.06,22.17,24.40,25.41,.45),
    ...[-.47,.47].map(u=>arch(offset(project,u),.63,22.38,23.80,24.70,.96)),
    recess(project,circle([0,24.84],.27,12),.55),
  ]),
  ...axes.flatMap((x,i)=>[
    arch(face(x,-9.27,0,-1),1.64,i===4?7.53:5.45,9.51,10.43,.57),
    arch(face(x,8.57,0,1),1.60,5.33,9.35,10.20,.55),
  ]),
  arch(face(6.32,-9.25,0,-1),1.54,2.41,4.48,5.28,.51),
  ...[12.98,15.33,17.48,19.57].flatMap(x=>[
    window(face(x,-9.06,0,-1),1.38,3.13,5.42,.51),
    arch(face(x,-9.07,0,-1),1.32,6.72,8.50,9.02,.52),
  ]),
  arch(face(21.22,-3.90,1,0),1.25,3.12,5.02,5.68,.54),
  ...[[-7.17,6.23],[-.78,6.24]].map(([y,sill])=>
    arch(face(20.97,y,1,0),1.27,sill,8.69,9.33,.42)),
  window(face(-.64,10.70,-1,0),1.65,2.15,4.70,.46),
  ...[5.00,9.08,13.04].map((x,i)=>
    window(face(x,18.88+i*2.00,-.443,.896),1.12,3.12,5.39,.45)),
];

// Ronde friesnissen blijven ondiep en maken de daklijst herkenbaar op printschaal.
const frieze = [
  ...Array.from({length:35},(_,i)=>[-12.66+.696*i,-9.26,-1]),
  ...Array.from({length:35},(_,i)=>[-12.66+.696*i,8.57,1]),
].map(([x,y,side])=>arch(face(x,y,0,side),.38,9.96,10.24,10.42,.22));
const frontFrieze = [-8.0,-7.35,-6.70,-6.06,-5.42,-4.78,-4.14,-3.50,
  2.74,3.38,4.02,4.66,5.30,5.94,6.58,7.22].map(y=>{
  const peak=Math.min(...navePlanes.map(([a,b,c])=>a*-13.45+b*y+c));
  return arch(face(-13.65,y,-1,0),.41,peak-1.10,peak-.78,peak-.62,.22);
});

const blank = union([nave,frontGable,rearGable,parsonageFront,parsonageBack,
  pastorieGable,rearLink,annexEntry,annexRoof,annexSeam,annexBridge,baseTower,lowerCornice,
  galleryPlinth,belfry,upperCornice,spire,...pilasters,mainHood,sideHood,
  entranceStep,sideStep]);
const landmark = blank.subtract(union([...cuts,...frieze,...frontFrieze]));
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
    name:'Oosterkerk (Zwolle)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.39,-9.70],[-16.34,-6.76],[-16.35,-3.77],[-16.37,-.79],
      [-16.41,2.24],[-15.43,5.18],[-14.75,8.97],[-11.46,9.73],[-8.16,9.78],
      [-4.84,9.76],[-1.91,10.11],[-2.69,13.77],[-2.21,16.37],[1.11,18.33],
      [4.35,19.98],[7.38,21.32],[10.92,23.03],[13.93,24.51],[16.37,22.58],
      [18.59,18.86],[20.39,15.18],[20.29,11.28],[21.05,7.62],[22.20,4.02],
      [22.24,.15],[22.26,-3.51],[22.29,-7.35],[21.66,-10.20],[18.46,-10.26],
      [15.47,-10.26],[12.31,-10.49],[9.29,-10.57],[5.87,-10.44],[2.99,-10.51],
      [-.79,-10.62],[-4.23,-10.42],[-7.26,-10.56],[-10.42,-10.60],[-13.32,-10.62]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000026109','NL.IMBAG.Pand.0193100000006722',
      'NL.IMBAG.Pand.0193100000006758'],
    description:'Eclectische Doleantiekerk uit 1888 met zes traveeën, rondboogvensters, twee ezelsrugportalen en een vierkante geveltoren met ingesnoerde naaldspits.',
    realWorld:{
      address:'Bagijnesingel 17A, Zwolle',construction:1888,architects:'J.W. en C.W. Meijer',
      monumentStatus:'Rijksmonument 41548',bagChurchFootprintM2:461.27,
      bagParsonageFootprintM2:190.25,bagAnnexFootprintM2:171.79,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,highestAhn6ReturnNapM:43.511,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41548',
      'https://www.zwolle.nl/erfgoed/oosterkerk',
      'https://heilige-huisjes.pknzwolle.nl/gebouwen-2/oosterkerk/het-kerkgebouw/',
      'https://adventskerk-oosterkerk.nl/oosterkerk-zaalverhuur/',
      'https://commons.wikimedia.org/wiki/Category:Oosterkerk,_Zwolle',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000026109',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000006722',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000006758',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
