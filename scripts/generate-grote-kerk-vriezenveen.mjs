import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-vriezenveen';
const origin = [239257,492265];
const angle = 9.18 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.87;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

// Twee elkaar snijdende schilddaken boven de hoge kerkzaal.
const naveRidge = 28.13;
const hall = roofed([[-14.43,-1.69],[12.06,-1.64],[12.03,12.84],
  [-14.45,12.86],[-14.65,-1.42]],[[.004,.995,22.605],[-.004,-1.009,33.735],
  [.893,.003,33.877],[-.893,.004,31.680]]);
const front = roofed(rect(-9.24,5.47,7.00,24.84),[
  [.890,-.003,29.223],[-.890,.002,27.037],[0,-1.632,60.87],
]);
const lowWings = [
  box(-13.68,12.68,base,-9.17,21.14,z(14.55)),
  box(6.91,12.68,base,11.42,21.09,z(14.53)),
  box(-14.35,-8.12,base,7.15,-1.44,z(14.43)),
];

const rearRidge = 24.15;
const rearHall = roofed([[-6.50,-21.11],[17.15,-21.18],[17.15,-7.60],
  [-6.51,-7.48]],[[.002,1.204,41.60],[-.005,-1.203,6.76]]);
const smallerGable = roofed(rect(-12.72,-20.47,-6.37,-8.32),[
  [.001,1.210,40.44],[-.004,-1.203,5.64],
]);
const rearWing = prism([[-21.04,-24.36],[-6.08,-24.36],[-6.08,-20.89],
  [-5.98,-8.01],[-14.12,-7.42],[-21.05,-7.51]],base,z(15.70));
const corridor = prism([[11.48,-25.34],[13.84,-25.44],[13.86,-20.99],[11.47,-20.99]],
  base,z(13.84));

const tc = [-1.23,23.91];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const baseTower = loft([[rect(-3.34,21.72,1.04,26.27),floor],
  [rect(-3.34,21.72,1.04,26.27),15.06],
  [towerRect(2.18,2.24),16.01],[towerRect(2.14,2.17),33.89]]);
const clockCornice = loft([[towerRect(2.08,2.13),33.62],[towerRect(2.34,2.39),33.99],
  [towerRect(2.34,2.39),34.29]]);
const clockHousing = loft([[towerRect(2.24,2.27),34.19],
  [towerOct(2.13),34.88],[towerOct(2.13),36.96],
  [towerOct(2.00),37.30]]);
const bellGallery = loft([[towerOct(2.00),37.08],[towerOct(2.00),39.19]]);
const upperCornice = loft([[towerOct(1.95),38.99],[towerOct(2.18),39.31],
  [towerOct(2.18),39.52]]);

// De leien helm loopt boven de brede dakvoet geleidelijk rond en spits toe.
const bellRoof = union([
  loft([[towerOct(2.15),39.48],[towerOct(1.87),40.52]]),
  loft([[towerOct(1.88),40.45],[towerOct(1.55),41.66]]),
  loft([[towerOct(1.554),41.60],[towerOct(1.12),42.89]]),
  loft([[towerOct(1.131),42.83],[towerOct(.64),43.97]]),
  loft([[towerOct(.66),43.91],[towerOct(.28),44.59],[[tc],45.28]]),
]);

const entranceCanopy = loft([
  [rect(-4.23,24.18,2.06,24.78),13.84],
  [rect(-5.09,24.19,2.91,26.62),15.82],
  [rect(-5.09,24.19,2.91,26.62),16.10],
]);
const entranceStep = box(-4.90,24.37,base,2.70,27.18,z(11.45));

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function window(project,width,sill,head,depth) {
  const h=width/2;
  return recess(project,[[-h,sill],[h,sill],[h,head],[-h,head]],depth);
}
const offset = (project,u0)=>(u,d)=>project(u+u0,d);

const frontFace = face(-1.23,26.26,0,1);
const towerFaces = [frontFace,face(-1.23,21.74,0,-1),
  face(-3.38,23.91,-1,0),face(.92,23.91,1,0)];
const clockFaces = [
  face(-1.23,26.03,0,1),face(-1.23,21.79,0,-1),
  face(-3.35,23.91,-1,0),face(.89,23.91,1,0),
];
const galleryFaces = towerOct(2).map((a,i,vertices)=>{
  const b=vertices[(i+1)%vertices.length];
  const dx=b[0]-a[0];
  const dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
});
const cuts = [
  window(frontFace,1.72,11.47,13.89,.59),
  ...[-.53,.53].map(u=>window(offset(frontFace,u),.58,18.10,20.36,.41)),
  ...towerFaces.flatMap(project=>[
    ...[-.79,0,.79].map(u=>window(offset(project,u),.49,24.91,27.23,.40)),
    window(project,.61,30.77,32.10,.49),
  ]),
  ...clockFaces.flatMap(project=>[
    window(project,1.68,34.77,36.39,.16),
    recess(project,circle([0,35.61],.67,20),.37),
  ]),
  ...galleryFaces.map(project=>window(project,1.18,37.60,38.92,.47)),
  ...[-4.82,2.67].map(x=>window(face(x,24.84,0,1),.98,15.59,21.12,.53)),
  ...[15.69,19.65].flatMap(y=>[
    window(face(7.00,y,1,0),1.69,16.35,19.97,.45),
    window(face(-9.24,y,-1,0),1.65,16.52,20.03,.47),
  ]),
  ...[1.09,5.70,10.05].flatMap(y=>[
    window(face(12.04,y,1,0),1.84,16.00,19.55,.47),
    window(face(-14.46,y,-1,0),1.79,16.02,19.62,.49),
  ]),
  ...[8.19,10.50,-11.33,-7.10,-3.04,1.12,5.18].map(x=>
    window(face(x,-1.66,0,-1),1.65,15.99,19.35,.49)),
  ...[13.39,7.82,3.98,.16,-3.63].map(x=>window(face(x,-21.14,0,-1),1.58,11.92,15.18,.49)),
  ...[13.39,9.82,6.24,2.63,-.93,-4.43].map(x=>window(face(x,-7.59,0,1),1.50,12.37,15.53,.43)),
  ...[-10.71,-14.03,-17.29].map(x=>window(face(x,-24.36,0,-1),1.56,11.57,14.46,.46)),
  ...[-20.41,-16.29,-12.07].map(y=>window(face(-21.05,y,-1,0),1.56,11.72,14.47,.45)),
  ...[[-17.42,17.33],[-15.46,18.42],[-13.50,18.42],[-11.55,17.30]].map(([y,head])=>
    window(face(17.15,y,1,0),.93,11.87,head,.51)),
  window(face(17.15,-14.49,1,0),.94,20.44,22.17,.40),
  window(face(-12.72,-14.50,-1,0),.85,19.64,21.00,.38),
];

const blank = union([hall,front,...lowWings,rearHall,smallerGable,rearWing,corridor,
  baseTower,clockCornice,clockHousing,bellGallery,upperCornice,bellRoof,
  entranceCanopy,entranceStep]);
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
    name:'Grote Kerk (Vriezenveen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22.20,-24.71],[-22.39,-21.27],[-22.41,-17.49],
      [-22.42,-13.69],[-22.39,-9.66],[-21.56,-6.45],[-18.33,-6.49],[-15.46,-5.69],
      [-15.56,-1.20],[-15.55,2.67],[-15.68,6.47],[-15.56,10.29],[-15.36,14.40],
      [-14.53,18.12],[-14.31,22.40],[-10.43,22.63],[-10.45,25.53],[-8.23,26.05],
      [-5.18,26.21],[-2.90,28.27],[.75,28.17],[3.32,26.17],[6.56,26.24],
      [8.14,24.11],[8.26,22.07],[12.62,21.94],[12.86,18.55],[13.04,14.81],
      [13.35,10.45],[13.37,6.91],[13.27,3.04],[13.33,-1.74],[9.90,-3.08],
      [8.71,-6.43],[12.84,-6.43],[16.27,-6.37],[18.33,-8.74],[18.34,-12.96],
      [18.40,-17.61],[18.38,-21.67],[15.35,-22.58],[9.36,-22.28],[5.50,-22.30],
      [1.73,-22.22],[-2.27,-22.21],[-5.19,-24.36],[-8.59,-25.44],[-12.68,-25.53],
      [-16.07,-25.61],[-20.02,-25.55]],
    replacesBuildings:['NL.IMBAG.Pand.1700100000015994'],
    description:'Grote Kerk met twee aansluitende schilddaken, lage zuidelijke uitbreidingen en de bakstenen noordtoren uit 1923 met open galerij en leien helm.',
    realWorld:{
      address:'Westeinde 39, Vriezenveen',
      construction:'Kerk op deze locatie sinds 1666, bakstenen toren uit 1923, huidige hoofdvorm sinds 1967',
      monumentStatus:'Gemeentelijk monument Twenterand',bagRegisteredYear:1680,bagFootprintM2:1363,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,rearRidgeNapM:rearRidge,
      highestAhn6ReturnNapM:47.21,spireTipNapM:45.28,
    },
    sources:[
      'https://hervormdvriezenveen.nl/kerkdiensten/',
      'https://www.twenterand.nl/_flysystem/media/welstandsnota_gemeente_twenterand.pdf#page=92',
      'https://www.oudvriezenveen.nl/documentatiecentrum/verhalen/de-toren-van-de-nederduits-hervormde-kerk-in-vriezenveen',
      'https://020apps.nl/mip/beschrijvingen/Vriezenveen.pdf#page=26',
      'https://www.reliwiki.nl/index.php/Vriezenveen,_Westeinde_39_-_Grote_Kerk',
      'https://commons.wikimedia.org/wiki/File:Ned._Hervormde_Kerk_Vriezenveen.JPG',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1700100000015994',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
