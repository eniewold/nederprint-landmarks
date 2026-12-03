import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'reestkerk-balkbrug';
const origin = [221696, 515141];
const angle = 8.53 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 6.23;
const base = -.87;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

const oldRidge = 17.13;
const frontPlanes = [[-.012,.998,16.120],[-.008,-.995,17.803]];
const oldCrossPlanes = [[.998,.002,23.162],[-1.004,-.003,11.056],
  [.026,.835,24.604],[-.036,-1.036,27.872]];
const nave = roofed([[-19.42,-3.82],[-7.73,-3.80],[-7.72,5.18],[-19.43,5.26]],frontPlanes);
const cross = roofed([[-10.47,-10.88],[-1.63,-10.90],[-1.65,12.28],[-10.47,12.29]],oldCrossPlanes);
const frontGable = roofed(rect(-19.55,-3.77,-19.05,5.21),
  [...frontPlanes.map(([a,b,c])=>[a,b,c+.12]),[0,0,16.92]]);

const newRidge = 13.05;
const newCross = roofed([[3.91,-10.68],[11.94,-10.67],[11.94,12.06],[3.93,12.05]],[
  [.924,0,5.696],[-.930,-.001,20.444],
]);
const newWing = roofed([[10.86,-3.30],[20.52,-3.28],[20.51,4.73],[10.86,4.72]],[
  [-.002,.919,12.360],[.004,-.926,13.688],
]);
const link = roofed(rect(-1.72,-1.73,3.98,3.10),[[.012,.129,9.463]]);

// De klokkentoren is de houten dakruiter boven de straatgevel.
const towerCentre = [-17.79,.78];
const towerRect = (hw,hd)=>rect(towerCentre[0]-hw,towerCentre[1]-hd,
  towerCentre[0]+hw,towerCentre[1]+hd);
const oct = (hx,hy) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[towerCentre[0]+x*hx,towerCentre[1]+y*hy]);

const tower = loft([
  [towerRect(1.63,1.63),14.22],[towerRect(1.68,1.67),16.70],[towerRect(1.68,1.67),21.28],
]);
const lowerCornice = loft([
  [towerRect(1.66,1.66),17.49],[towerRect(1.80,1.79),17.65],[towerRect(1.80,1.79),17.87],
]);
const upperCornice = loft([
  [towerRect(1.67,1.66),20.81],[towerRect(1.84,1.83),21.03],[towerRect(1.84,1.83),21.24],
]);
const spire = union([
  loft([[towerRect(1.76,1.75),21.19],[oct(1.29,1.26),22.40],[oct(.96,.93),23.67]]),
  loft([[oct(.96,.93),23.64],[oct(.42,.41),25.99],[[towerCentre],27.45]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}

function frontRelief(y,w,top,reach) {
  const section=(half,front)=>[[-19.37,y-half],[-19.37,y+half],
    [-19.55-front,y+half],[-19.55-front,y-half]];
  return loft([
    [section(w/2,reach),floor],
    [section(w/2,reach),top-.30],
    [section(w*.44,.02),top],
  ]);
}

const wallStrips = [
  frontRelief(-3.29,.49,13.47,.16),
  frontRelief(4.72,.49,13.67,.16),
  box(-18.78,-3.95,base,-18.05,-3.55,z(12.52)),
  box(-17.53,-3.95,base,-16.90,-3.55,z(12.66)),
  box(-18.79,4.97,base,-18.02,5.35,z(12.56)),
  box(-17.55,4.94,base,-16.91,5.35,z(12.67)),
];
const portico = frontRelief(.76,2.50,9.38,.29);
const porticoLintel = loft([
  [rect(-19.77,-.44,-19.43,1.97),8.99],
  [rect(-19.95,-.57,-19.43,2.10),9.21],
  [rect(-19.95,-.57,-19.43,2.10),9.40],
]);

function recess(project,profile,depth) {
  return hull([-depth,.48].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+.49*r],
    [.56*h,spring+.83*r],[0,head],[-.56*h,spring+.83*r],[-.88*h,spring+.49*r],[-h,spring]],depth);
}

const rectangle = (project,width,sill,head,depth)=>recess(project,[
  [-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head],
],depth);
const offset = (project,u0)=>(u,d)=>project(u+u0,d);

const towerFaces = [face(-19.47,.78,-1,0),face(-16.11,.78,1,0),
  face(-17.79,-.89,0,-1),face(-17.79,2.45,0,1)];
const cuts = [
  rectangle(face(-19.84,.76,-1,0),1.69,6.12,8.94,.55),
  arch(face(-19.55,.76,-1,0),1.69,9.85,13.28,14.29,.54),
  arch(face(-14.35,-3.81,0,-1),1.69,7.99,11.47,12.24,.49),
  arch(face(-14.36,5.20,0,1),1.69,8.02,11.54,12.28,.49),
  ...[-7.72,8.76].flatMap(y=>[
    arch(face(-10.47,y,-1,0),1.65,7.93,11.57,12.31,.45),
    arch(face(-1.64,y,1,0),1.65,7.95,11.57,12.34,.46),
  ]),
  ...towerFaces.flatMap(project=>[-.75,.75].map(u=>
    arch(offset(project,u),1.05,18.05,19.69,20.31,.29))),
  rectangle(face(7.85,-10.68,0,-1),2.61,6.17,8.91,.37),
  rectangle(face(7.79,12.05,0,1),2.43,6.20,8.89,.38),
  rectangle(face(3.92,-7.42,-1,0),1.44,6.22,8.92,.34),
  rectangle(face(3.94,7.67,-1,0),1.46,6.21,8.94,.34),
  rectangle(face(11.93,-6.59,1,0),1.49,6.28,8.94,.34),
  rectangle(face(11.94,8.23,1,0),1.61,6.24,8.96,.34),
  rectangle(face(20.51,.80,1,0),2.94,6.22,8.95,.36),
  rectangle(face(16.13,4.73,0,1),1.12,6.16,8.86,.34),
  rectangle(face(1.10,3.10,0,1),2.39,6.15,9.52,.40),
  rectangle(face(1.11,-1.73,0,-1),2.25,6.15,8.87,.37),
];

const solid = union([nave,cross,frontGable,newCross,newWing,link,tower,lowerCornice,
  upperCornice,spire,...wallStrips,portico,porticoLintel]);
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
    name:'Reestkerk (Balkbrug)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.67,-4.59],[-20.91,-1.79],[-20.94,.79],[-20.87,3.53],
      [-20.36,6.22],[-17.77,6.23],[-14.64,6.25],[-11.53,6.16],[-11.65,9.18],
      [-11.56,13.42],[-8.23,13.55],[-5.31,13.63],[-2.63,13.39],[-.67,12.78],
      [-.54,9.60],[-.44,5.52],[2.65,5.55],[2.86,9.40],[2.83,13.12],[6.26,13.25],
      [9.42,13.24],[13.07,13.31],[13.11,9.61],[13.08,5.88],[16.77,5.89],[20.73,5.79],
      [21.64,3.34],[21.69,-.32],[21.56,-4.36],[17.29,-4.51],[13.03,-4.52],
      [13.03,-8.56],[13.07,-11.72],[9.50,-11.85],[5.01,-11.86],[2.80,-11.43],
      [2.78,-7.68],[2.77,-3.08],[-.57,-3.02],[-.64,-7.60],[-.54,-11.78],
      [-4.94,-12.06],[-9.50,-12.01],[-11.51,-11.84],[-11.57,-8.60],
      [-11.60,-4.93],[-15.46,-5.00],[-19.06,-4.93]],
    replacesBuildings:['NL.IMBAG.Pand.0160100001394625'],
    description:'T-vormige zaalkerk met houten dakruiter, rondboogvensters en lager gelegen Reestkamer met glazen tussenlid.',
    realWorld:{
      address:'Oud Avereest 5, Balkbrug',construction:'1851–1852',builder:'Lubbers uit Meppel',
      roofTurret:1874,modernAdditionOpened:2015,modernAdditionArchitect:'Marcia Mulder, 52NOORD',
      monumentStatus:'Rijksmonument 8458',bagFootprintM2:562.95,groundNapM:groundNap,
      oldRidgeNapM:oldRidge,newRidgeNapM:newRidge,highestAhn6ReturnNapM:27.391,spireTipNapM:27.45,
    },
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/8458',
      'https://reestkerk.nl/bestuur/historie-van-de-reestkerk/',
      'https://reestkerk.nl/',
      'https://www.52n.nl/reestkerk-te-oud-avereest.html',
      'https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-balkbrug/oud-avereest-5/',
      'https://ontdekmeppel.nl/leven-in-meppel/kerk-zingeving/reestkerk/622/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001394625',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
