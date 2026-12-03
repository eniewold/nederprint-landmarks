import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'burgwalkerk-kampen';
const origin = [190836,507809];
const angle = 120.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.13;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const naveRidge = 21.35;
const hall = roofed([[-18.59,-9.41],[-13.06,-10.11],[-4.16,-11.35],[-3.87,-10.66],
  [1.12,-10.60],[7.31,-9.88],[7.54,-4.40],[7.64,12.41],[-18.82,12.43],
  [-19.72,12.62],[-19.71,10.88],[-18.85,9.20],[-18.19,7.44],[-18.21,-4.40],
  [-18.63,-6.49]],[
  [-.004,.569,20.712],[-.004,-.564,21.853],[1.317,-.001,41.597],[-1.235,.011,26.663],
]);

const pedimentPlanes = [[.527,.066,21.060],[-.536,.060,15.488]];
const crossRoof = roofed(rect(-13.26,5.63,2.60,12.59),pedimentPlanes);
const pediment = roofed(rect(-13.32,12.31,2.65,12.78),pedimentPlanes.map(([a,b,c])=>[a,b,c+.06]));
const gableVerge = roofed(rect(-13.37,12.65,2.70,12.88),pedimentPlanes.map(([a,b,c])=>[a,b,c+.22]));

const annexes = [
  roofed([[-19.53,-16.73],[-14.93,-16.67],[-14.83,-9.33],
    [-18.86,-8.70],[-19.56,-8.85]],[[-.006,0,5.642]]),
  roofed([[-19.58,-16.74],[-18.98,-16.73],[-18.53,-8.74],[-18.05,-6.29],
    [-19.58,-6.23]],[[-.591,-.002,-3.124]]),
  roofed([[-19.62,-6.23],[-18.05,-6.43],[-17.92,-2.14],[-19.64,-2.51]],[[0,0,5.76]]),
  roofed([[-19.64,-4.64],[-18.13,-4.36],[-17.98,-2.04],[-19.63,-2.51]],
    [[-.335,1.374,7.748]]),
  roofed([[-19.66,-2.57],[-17.90,-2.01],[-17.87,6.64],[-19.70,5.93]],
    [[.064,.013,12.155]]),
  roofed([[-19.71,5.77],[-17.98,5.20],[-17.99,7.64],[-18.81,9.17],[-19.71,9.16]],
    [[.07,1.081,6.49],[.018,-1.271,26.924]]),
  roofed([[7.27,-9.52],[7.98,-8.22],[15.11,-9.55],[16.05,-4.22],[7.41,-2.92]],
    [[.015,-.007,5.466]]),
];

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function cornice(project,left,right,sill,shoulder,head,reach) {
  const section = depth => [project(left,-.28),project(right,-.28),
    project(right,depth),project(left,depth)];
  return loft([[section(-.06),sill],[section(reach),shoulder],[section(reach),head]]);
}

const facade = y => rect(-19.72,11.86,7.63,y);
const entablature = [
  loft([[facade(12.60),floor],[facade(12.60),13.66],
    [facade(12.77),13.98],[facade(12.77),14.39]]),
  loft([[facade(12.75),14.32],[facade(12.98),14.64],[facade(12.98),14.95]]),
  loft([[facade(12.89),14.89],[facade(12.92),15.12],[facade(12.83),15.33]]),
];
const plinth = loft([
  [rect(-19.72,12.07,7.56,12.65),floor],
  [rect(-19.72,12.07,7.56,12.89),2.72],
  [rect(-19.70,12.12,7.54,12.72),3.12],
]);

const streetPilasters = [-18.61,-12.08,1.36,6.55].map((x,i)=>{
  const y = i===0 ? 12.69 : 12.65;
  return union([
    loft([[rect(x-.47,y-.30,x+.47,y+.32),floor],
      [rect(x-.45,y-.27,x+.45,y+.29),14.22]]),
    cornice(face(x,y,0,1),-.59,.59,13.78,14.18,14.48,.26),
  ]);
});
const finialPosts = [-18.52,6.65].map(x=>{
  const outline = rect(x-.50,11.50,x+.50,12.51);
  return union([
    prism(outline,z(14.20),z(16.23)),
    hull([...ring3(outline,z(16.17)),[x,12.03,z(16.73)]]),
  ]);
});
const doorSteps = [[-15.56,1.71],[-5.58,2.75],[3.58,1.68]].map(([x,w])=>
  box(x-w/2,12.33,base,x+w/2,13.07,z(2.51)));

const tc = [-5.37,10.98];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const tower = union([
  loft([[towerRect(1.13,1.01),17.59],[towerRect(1.13,1.01),19.91],
    [towerRect(1.21,1.12),20.08],[towerRect(1.20,1.11),20.31]]),
  loft([[towerRect(1.08,1.01),20.20],[towerRect(1.08,1.01),22.09],
    [towerRect(1.24,1.20),22.38],[towerRect(1.24,1.20),22.54]]),
]);
const tip = 26.13;
const needle = union([
  loft([[towerRect(1.20,1.16),22.49],[towerRect(.63,.62),23.06],
    [towerRect(.52,.51),23.64]]),
  loft([[towerRect(.52,.51),23.60],[towerRect(.21,.21),25.11],[[tc],tip]]),
]);

function recess(project,profile,depth,bevel=1.27) {
  return hull([-depth,.51].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+bevel*d)])));
}

function arch(project,width,sill,spring,head,depth) {
  const h = width/2;
  const r = head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+.62*r],
    [.54*h,spring+.90*r],[0,head],[-.54*h,spring+.90*r],[-.88*h,spring+.62*r],
    [-h,spring]],depth);
}

const streetWindows = [
  [-15.58,1.82,6.26,10.87,11.83],
  [-9.55,1.69,7.34,11.15,12.05],
  [-5.55,2.61,8.35,12.47,13.50],
  [-1.77,1.66,7.36,11.22,12.11],
  [3.64,1.80,6.25,10.87,11.86],
];
const streetDoors = [
  [-15.55,1.64,2.63,5.00,5.86],
  [-5.59,2.36,2.63,5.93,7.51],
  [3.61,1.66,2.63,5.03,5.87],
];
const towerFaces = [face(tc[0]-1.08,tc[1],-1,0),face(tc[0]+1.08,tc[1],1,0),
  face(tc[0],tc[1]-1.01,0,-1),face(tc[0],tc[1]+1.01,0,1)];
const cuts = [
  ...streetWindows.map(([x,w,sill,spring,head])=>
    arch(face(x,12.64,0,1),w,sill,spring,head,.70)),
  ...streetDoors.map(([x,w,sill,spring,head])=>
    arch(face(x,12.68,0,1),w,sill,spring,head,.65)),
  arch(face(-5.48,12.84,0,1),1.04,15.47,17.00,17.63,.43),
  ...towerFaces.map(p=>arch(p,.79,20.62,21.61,22.03,.44)),
  ...[[-10.60,-10.47],[-6.50,-11.02],[-1.30,-10.66],[3.96,-10.18]].map(([x,y])=>
    arch(face(x,y,0,-1),1.58,6.37,11.11,12.13,.53)),
  ...[-.59,5.18,9.48].map(y=>
    arch(face(7.59,y,1,0),1.37,7.12,11.35,12.35,.48)),
  arch(face(13.13,-9.13,.19,-.98),1.15,2.77,4.35,4.65,.43),
];

const solid = union([hall,crossRoof,pediment,gableVerge,...annexes,...entablature,
  plinth,...streetPilasters,...finialPosts,...doorSteps,tower,needle]);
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
    name:'Burgwalkerk (Kampen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-18.9,13.84],[-16.1,13.84],[-13.2,13.86],[-10.4,13.88],
      [-7.56,13.86],[-4.69,13.89],[-1.92,13.89],[.72,13.85],[3.37,13.86],[5.87,13.84],
      [8.25,13.85],[8.95,-1.69],[12.02,-1.74],[15.98,-2.85],[17.12,-4.55],
      [16.74,-8.05],[15.34,-10.65],[13.17,-10.39],[10.49,-9.86],[8.61,-10.65],
      [6.74,-11.04],[3.95,-11.32],[.55,-11.74],[-2.85,-11.89],[-5.78,-12.46],
      [-8.98,-11.95],[-12.68,-11.30],[-13.70,-12.68],[-13.68,-15.08],[-14.20,-17.71],
      [-16.68,-17.94],[-18.99,-17.89]],
    replacesBuildings:['NL.IMBAG.Pand.0166100000014138'],
    description:'Neoclassicistische zaalkerk onder een schilddak, met symmetrische Burgwalgevel, rondboogvensters, fronton en vierkante houten dakruiter met spits.',
    realWorld:{
      address:'Burgwal 60, Kampen',construction:1874,opened:'7 maart 1875',bagConstructionYear:1880,
      monumentStatus:'Gemeentelijk monument GM0065',bagFootprintM2:698.10,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:23.2885,highestAhn6ReturnNapM:26.237,spireTipNapM:tip,
    },
    sources:[
      'https://deburgwal.com/de-burgwal/historie-burgwalkerk/',
      'https://gereformeerdekerken.info/2026/05/06/de-gereformeerde-kerk-te-kampen-2/',
      'https://www.kampen.nl/gemeentelijke-monumenten',
      'https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2016-34880/1/bijlage/exb-2016-34880.pdf#page=2',
      'https://commons.wikimedia.org/wiki/Category:Burgwalkerk,_Kampen',
      'https://www.destentor.nl/kampen/uren-bidden-bevrijding-en-genezing-verwacht-in-de-burgwalkerk~aa99645b/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000014138',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
