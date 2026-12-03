import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-lutten';
const origin = [235663,514350];
const angle = 95.26 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 9.04;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const naveRidge = 23.12;
const navePlanes = [[.001,-.951,23.069],[.005,.966,23.134]];
const hall = roofed([[-14.99,-6.61],[5.95,-6.61],[5.94,6.99],[-14.99,6.99]],navePlanes);
const gableVerge = roofed(rect(5.55,-6.60,6.00,6.99),
  navePlanes.map(([a,b,c])=>[a,b,c+.20]));

const consistory = roofed([[5.15,-5.78],[12.68,-5.75],[12.67,-1.34],
  [12.51,1.42],[5.34,1.42]],[[.015,.999,19.278],[.035,-1.015,14.245]]);
const lowRear = roofed([[5.89,1.28],[12.55,1.25],[12.54,6.18],[5.89,6.17]],[
  [.017,-.980,18.676],[.004,1.019,11.734],
]);
const flatRear = roofed([[12.07,-1.48],[14.96,-1.37],[14.95,4.06],
  [12.53,4.05],[12.52,6.17],[12.10,6.17]],[[.010,-.003,11.766]]);

// Een gemetselde schijnklokgevel met holle vleugelstukken en een recht middenrisaliet.
const facadeProfile = [
  [-6.64,floor],[7.01,floor],[7.01,17.74],[6.68,17.74],[5.81,17.94],
  [4.75,18.52],[3.77,19.26],[2.89,20.36],[2.31,21.66],[1.94,22.58],
  [1.73,23.60],[-1.53,23.58],[-1.79,22.57],[-2.25,21.42],[-2.92,20.23],
  [-3.79,19.24],[-4.80,18.52],[-5.67,18.09],[-6.33,17.78],[-6.64,17.78],
];
const frontGable = prism(facadeProfile.map(([y,nap])=>[y,z(nap)]),-15.15,-14.38)
  .rotate([90,0,0]).rotate([0,0,90]);
const risaliet = loft([
  [rect(-15.27,-1.72,-14.56,1.82),floor],[rect(-15.27,-1.72,-14.56,1.82),21.63],
  [rect(-15.26,-1.62,-14.50,1.71),22.94],[rect(-15.22,-1.34,-14.50,1.46),23.31],
]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function cornice(project,left,right,sill,shoulder,head,reach) {
  const section = depth => [project(left,-.32),project(right,-.32),
    project(right,depth),project(left,depth)];
  return loft([[section(-.06),sill],[section(reach),shoulder],[section(reach),head]]);
}

const eaves = [
  cornice(face(0,6.99,0,1),-5.73,14.72,15.78,16.14,16.41,.17),
  cornice(face(0,-6.61,0,-1),-14.74,5.75,15.99,16.34,16.65,.17),
];
const lisenes = [-14.45,-9.62,-4.73,.27,5.45].flatMap(x=>
  [[-6.61,-1,16.28],[6.99,1,16.05]].map(([y,side,head])=>
    cornice(face(x,y,0,side),-.33,.33,floor,9.20,head,.24)));
const facadeCorners = [-6.31,6.70].map(y=>
  cornice(face(-15.12,y,-1,0),-.35,.35,floor,9.23,17.21,.17));

const tc = [-13.36,.18];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const tower = union([
  loft([[towerRect(1.75,1.77),20.80],[towerRect(1.75,1.77),23.76]]),
  loft([[towerRect(1.65,1.67),23.54],[towerRect(1.65,1.67),26.05],
    [towerRect(1.86,1.90),26.33],[towerRect(1.86,1.90),26.52]]),
]);
const tip = 31.52;

// De kap knikt vanaf de breed uitlopende voet naar een smalle, holle spits.
const spire = union([
  loft([[towerRect(1.82,1.85),26.45],[towerRect(1.31,1.31),26.96]]),
  loft([[towerRect(1.30,1.30),26.94],[towerRect(.94,.94),27.49]]),
  loft([[towerRect(.94,.94),27.45],[towerRect(.65,.65),28.21]]),
  loft([[towerRect(.65,.65),28.17],[towerRect(.43,.43),29.10],
    [towerRect(.24,.23),30.51],[[tc],tip]]),
]);

const entrance = face(-15.27,.11,-1,0);
const entranceFrame = [
  cornice(entrance,-1.09,-.86,floor,9.32,12.74,.19),
  cornice(entrance,.86,1.09,floor,9.32,12.74,.19),
  cornice(entrance,-1.26,1.26,12.43,12.74,13.03,.22),
];
const entranceStep = box(-15.83,-.94,base,-15.14,1.17,z(9.34));

function recess(project,profile,depth,bevel=1.27) {
  return hull([-depth,.53].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+bevel*d)])));
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+.62*r],
    [.54*h,spring+.90*r],[0,head],[-.54*h,spring+.90*r],[-.88*h,spring+.62*r],
    [-h,spring]],depth);
}
const flat = (project,width,sill,head,depth) => recess(project,
  [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]],depth);
const ellipse = (project,width,height,centre,depth) => recess(project,
  circle([0,0],1,16).map(([x,y])=>[x*width/2,centre+y*height/2]),depth);

const towerFaces = [face(tc[0]-1.65,tc[1],-1,0),face(tc[0]+1.65,tc[1],1,0),
  face(tc[0],tc[1]-1.67,0,-1),face(tc[0],tc[1]+1.67,0,1)];
const cuts = [
  ...[-12.02,-7.16,-2.14,2.77].flatMap(x=>[
    arch(face(x,-6.61,0,-1),1.81,11.66,15.18,15.94,.56),
    arch(face(x,6.99,0,1),1.81,11.66,15.07,15.85,.56),
  ]),
  ...[-3.70,3.98].map(y=>arch(face(-15.15,y,-1,0),1.62,13.20,16.20,17.02,.58)),
  flat(entrance,1.58,9.49,12.43,.57),
  ellipse(face(-15.25,.12,-1,0),1.09,1.06,22.01,.50),
  ...towerFaces.map(p=>arch(p,1.11,24.21,25.44,25.84,.56)),
  ...[7.06,9.36,11.56].map(x=>flat(face(x,-5.76,0,-1),.98,10.22,12.32,.42)),
  ...[7.12,9.24,11.63].map(x=>flat(face(x,6.18,0,1),.87,10.27,12.28,.40)),
  flat(face(12.66,-3.66,1,0),1.22,10.21,12.79,.49),
  flat(face(14.94,1.10,1,0),1.09,9.44,11.36,.41),
];

const solid = union([hall,gableVerge,consistory,lowRear,flatRear,frontGable,risaliet,
  ...eaves,...lisenes,...facadeCorners,tower,spire,...entranceFrame,entranceStep]);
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
    name:'Hervormde Kerk (Lutten)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.40,-6.58],[-16.38,-4.01],[-16.43,-1.41],[-16.48,1.27],
      [-16.41,3.81],[-16.40,6.49],[-14.87,8.28],[-12.37,8.29],[-9.67,8.23],
      [-6.80,8.31],[-4.06,8.24],[-1.29,8.20],[1.68,8.25],[4.29,8.27],
      [6.45,7.36],[9.05,7.39],[11.79,7.32],[13.74,6.92],[14.07,5.17],
      [16.24,4.40],[16.29,1.89],[16.24,-1.50],[13.94,-2.42],[13.91,-4.08],
      [13.66,-6.56],[11.10,-7.06],[8.46,-6.95],[6.46,-7.32],[4.07,-7.82],
      [1.46,-7.79],[-1.43,-7.79],[-4.30,-7.79],[-7.16,-7.83],[-10.19,-7.84],
      [-13.06,-7.84],[-15.72,-7.86]],
    replacesBuildings:['NL.IMBAG.Pand.0160100001379107'],
    description:'Neoclassicistische zaalkerk met rechte sluiting, gemetselde schijnklokgevel, vierkante houten lantaarn, ingesnoerde spits en lage achterbouw.',
    realWorld:{
      address:'Anerweg-Noord 42, Lutten',construction:1853,opened:'28 mei 1854',
      monumentStatus:'Gemeentelijk monument',bagFootprintM2:377.64,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:31.739,
      highestAhn6ReturnNapM:33.416,spireTipNapM:tip,
    },
    sources:[
      'https://lutten.info/42-hervormde-kerk/',
      'https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-lutten-aan-de-dedemsvaart/anerweg-noord-42/',
      'https://repository.officiele-overheidspublicaties.nl/CVDR/CVDR254779/1/xml/i168518.pdf#page=8',
      'https://www.hvavereest.nl/wp-content/uploads/2022/01/1998_2_dAvereester-Kroniek.pdf#page=11',
      'https://commons.wikimedia.org/wiki/File:Ned._Hervormde_kerk_Lutten.JPG',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001379107',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
