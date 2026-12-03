import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'waterstaatskerk-hengelo';
const origin = [250708,476322];
const angle = -6.8 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 17.64;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(44)));
}

const naveRidge = 30.95;
const hall = roofed([[-13.65,-7.03],[14.20,-7.05],[14.15,7.10],[-13.66,7.16]],[
  [-.002,.736,30.954],[-.001,-.728,30.945],[1.035,0,39.933],[-1.041,.003,40.536],
]);
const westPlanes = [[-.020,-.403,26.676],[-.022,.396,26.654]];
const eastPlanes = [[-.025,-.386,27.250],[-.048,.386,27.586]];
const endPorches = [
  roofed(rect(-15.14,-2.72,-12.53,2.77),westPlanes),
  roofed(rect(13.26,-2.68,15.67,2.78),eastPlanes),
];
const endCornices = [
  roofed(rect(-15.22,-2.72,-14.92,2.77),westPlanes.map(([a,b,c])=>[a,b,c+.12])),
  roofed(rect(15.47,-2.68,15.75,2.78),eastPlanes.map(([a,b,c])=>[a,b,c+.13])),
];

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function cornice(project,left,right,sill,shoulder,head,reach) {
  const section = depth => [project(left,-.28),project(right,-.28),
    project(right,depth),project(left,depth)];
  return loft([[section(-.06),sill],[section(reach),shoulder],[section(reach),head]]);
}

const hallCornices = [
  cornice(face(0,-7.03,0,-1),-13.59,14.12,24.95,25.36,25.69,.28),
  cornice(face(0,7.10,0,1),-14.05,13.58,24.94,25.38,25.66,.25),
  cornice(face(-13.65,0,-1,0),-7.10,6.99,25.02,25.41,25.70,.25),
  cornice(face(14.20,0,1,0),-6.97,7.06,24.92,25.37,25.64,.24),
];

const porticoPlanes = [
  [.608,.012,29.71],[-.624,-.035,29.56],[0,.895,36.06],[0,-.725,25.84],
];
const portico = roofed(rect(-5.18,-10.65,5.75,-4.87),porticoPlanes);
const porticoFront = face(.285,-10.64,0,-1);
const entablature = [
  cornice(porticoFront,-5.43,5.43,24.95,25.31,25.56,.16),
  cornice(porticoFront,-5.37,5.37,25.50,25.84,26.06,.15),
  cornice(porticoFront,-5.41,5.41,26.00,26.32,26.46,.22),
];
const steps = [
  box(-5.44,-11.55,base,5.97,-7.03,z(17.91)),
  box(-5.33,-11.18,base,5.88,-7.01,z(18.14)),
];

const columnXs = [-4.47,-1.30,1.87,5.04];
function column(x) {
  const shaft = radius => circle([x,-10.54],radius,12,Math.PI/12);
  const plinth = rect(x-.50,-11.02,x+.50,-9.99);
  return union([
    loft([[plinth,18.05],[plinth,18.51],[shaft(.49),18.74]]),
    loft([[shaft(.485),18.49],[shaft(.461),23.94],[shaft(.50),24.12]]),
    loft([[shaft(.45),23.91],[rect(x-.57,-11.06,x+.57,-9.97),24.28],
      [rect(x-.56,-11.05,x+.56,-9.96),24.43]]),
  ]);
}

// De vier zuilen staan voor drie diepe, blinde portiekvakken. De naar
// binnen aflopende bovenvlakken laten de architraaf zonder steun printen.
const columns = columnXs.map(column);

const tc = [.11,-7.02];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half => circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const towerShaft = loft([
  [towerRect(2.40,2.36),27.02],[towerRect(2.40,2.36),31.95],
  [towerRect(2.50,2.47),32.28],[towerRect(2.50,2.47),32.49],
]);
const towerRoof = loft([
  [towerRect(2.46,2.43),32.44],[towerOct(1.13),33.39],[towerOct(.93),33.87],
]);
const lantern = union([
  loft([[towerOct(.92),33.70],[towerOct(.83),34.12],[towerOct(.82),36.25]]),
  loft([[towerOct(.82),36.09],[towerOct(1.03),36.45],[towerOct(1.03),36.66]]),
]);
const helmTip = 38.17;
const helm = loft([
  [towerOct(1.02),36.59],[towerOct(.95),37.00],[towerOct(.76),37.55],
  [towerOct(.46),37.96],[[tc],helmTip],
]);

function recess(project,profile,depth,bevel=1.25,outer=.53) {
  return hull([-depth,outer].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+bevel*d)])));
}

function arch(project,width,sill,spring,head,depth,rounded=false) {
  const h = width/2;
  const r = head-spring;
  const flank = rounded?.68:.49;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.84*h,spring+flank*r],
    [.48*h,spring+.84*r],[0,head],[-.48*h,spring+.84*r],
    [-.84*h,spring+flank*r],[-h,spring]],depth);
}

const flat = (project,width,sill,head,depth) => recess(project,
  [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]],depth);
function porticoOpening(x) {
  const centre = face(x,-10.65,0,-1);
  const h = 1.14;
  const floorNap = 18.20;
  const roofNap = 24.62;
  return hull([-2.25,.88].flatMap(d=>{
    const head = roofNap+1.23*d;
    return [[-h,floorNap],[h,floorNap],[h,head],[-h,head]]
      .map(([u,nap])=>[...centre(u,d),z(nap)]);
  }));
}

const porticoOpenings = columnXs.slice(0,-1).map((x,i)=>porticoOpening((x+columnXs[i+1])/2));
const towerFaces = [face(tc[0]-2.40,tc[1],-1,0),face(tc[0]+2.40,tc[1],1,0),
  face(tc[0],tc[1]-2.36,0,-1),face(tc[0],tc[1]+2.36,0,1)];
const lanternCuts = [];
for(let i=0;i<8;i++){
  const phi=i*Math.PI/4;
  const x=Math.cos(phi);
  const y=Math.sin(phi);
  const side=face(tc[0]+.82*x,tc[1]+.82*y,x,y);
  lanternCuts.push(arch(side,.43,34.48,35.26,35.56,.16,true));
  if(i===0||i===4||i===6){
    lanternCuts.push(recess(side,circle([0,36.02],.255,16,Math.PI/16),.13));
  }
}

const cuts = [
  ...porticoOpenings,
  ...[-10.86,-7.48,7.92,11.38].map(x=>
    flat(face(x,-7.04,0,-1),1.87,19.74,24.67,.59)),
  ...[-10.60,-5.39,5.75,11.03].map(x=>
    flat(face(x,7.11,0,1),1.87,19.71,24.61,.57)),
  ...[-5.00,5.02].map(y=>flat(face(-13.65,y,-1,0),1.56,19.78,24.60,.55)),
  ...[-4.97,5.00].map(y=>flat(face(14.18,y,1,0),1.57,19.75,24.61,.55)),
  flat(face(-15.22,.01,-1,0),1.64,18.29,21.82,.54),
  flat(face(15.75,.02,1,0),1.64,18.28,21.82,.54),
  flat(face(.27,-8.40,0,-1),2.06,18.64,22.17,.57),
  ...towerFaces.map(p=>arch(p,1.20,30.04,31.02,31.52,.68)),
  ...lanternCuts,
];

const solid = union([hall,...endPorches,...endCornices,...hallCornices,portico,...entablature,
  ...steps,...columns,towerShaft,towerRoof,lantern,helm]);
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
    name:'Waterstaatskerk (Hengelo)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.35,-3.11],[-16.38,-.46],[-16.35,2.60],[-15.21,4.10],
      [-15.10,6.75],[-13.19,8.35],[-9.87,8.43],[-6.22,8.42],[-2.85,8.39],
      [1.23,8.40],[4.36,8.38],[7.54,8.33],[11.03,8.29],[14.80,8.35],
      [15.65,6.52],[15.65,3.98],[16.79,2.64],[16.82,.05],[16.81,-2.71],
      [15.57,-4.80],[15.45,-7.65],[13.17,-8.28],[9.63,-8.32],[7.13,-8.41],
      [6.82,-10.00],[5.98,-12.16],[2.46,-12.55],[-.86,-12.55],[-4.13,-12.44],
      [-6.44,-11.39],[-6.62,-9.81],[-8.75,-8.31],[-11.99,-8.39],[-14.99,-8.19],[-15.93,-5.67]],
    replacesBuildings:['NL.IMBAG.Pand.0164100000018505'],
    description:'Neoclassicistische zaalkerk onder een schilddak, met vier Ionische zuilen aan de lange straatgevel en een vierkante houten toren met achtkantige lantaarn en helmdak.',
    realWorld:{
      address:'Deldenerstraat 18, Hengelo',construction:1839,monumentStatus:'Rijksmonument 511468',
      bagFootprintM2:415.64,groundNapM:groundNap,naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:37.824,
      highestAhn6ReturnNapM:39.423,helmTipNapM:helmTip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/511468',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/511468',
      'https://www.khmk.nl/wp/wp-content/uploads/2020/04/Jubileumboek_125-jaar_KHM.pdf#page=55',
      'https://commons.wikimedia.org/wiki/Category:Waterstaatskerk,_Hengelo',
      'https://www.1twente.nl/artikel/5798342/de-mollerwerf-slaat-vleugels-uit-naar-waterstaatskerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0164100000018505',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0164100000293579',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
