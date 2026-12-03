import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'stulpkerk-lage-vuursche';
const origin = [143834,465817];
const groundNap = 7.09;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap]) => ring3(poly,z(nap))));

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}
function ridgeY(y, nap, slope) {
  return [[0,slope,nap-slope*y],[0,-slope,nap+slope*y]];
}
function ridgeX(x, nap, slope) {
  return [[slope,0,nap-slope*x],[-slope,0,nap+slope*x]];
}

const naveRidge = 19.49;
const navePlanes = ridgeY(-.04,naveRidge,1.52);
const nave = roofed([[-8.63,-3.68],[4.32,-3.69],[4.32,3.83],[-8.63,3.83]],navePlanes);
const choir = roofed([[3.9,-3.69],[8.08,-3.69],[10.33,-1.77],[10.33,1.60],
  [8.32,3.85],[3.9,3.83]],[
  ...navePlanes,[-1.708,.162,31.127],[-1.001,-.998,25.625],
]);
const transeptRidge = 18.73;
const transeptPlanes = ridgeX(1.09,transeptRidge,1.53);
const crossing = roofed([[-1.93,-6.94],[4.45,-6.94],[4.48,7.12],[-1.87,7.12]],transeptPlanes);

const porchRidge = 13.97;
const porch = roofed(rect(-11.68,-2.07,-8.51,2.25),ridgeY(.06,porchRidge,1.50));
// De consistorie bestaat uit een lage aansluiting en het naar het noordoosten uitstekende schilddak.
const vestryWing = roofed([[4.34,3.68],[8.13,3.68],[8.13,5.75],[5.53,6.54],[4.34,6.54]],[
  [1.126,-.043,4.289],[0,-.44,12.27],[-.50,0,13.42],
]);
const vestryHip = roofed(rect(5.54,4.76,9.14,7.96),[
  ...ridgeY(6.26,12.12,1.25),[1.16,0,3.62],[-1.075,.02,19.556],
]);

function endCrest(x0,y0,x1,y1,low,high) {
  const outline = rect(x0,y0,x1,y1);
  return loft([[outline,low],[outline,high]]);
}
const gableShoulders = [
  endCrest(-8.63,-.50,-8.02,.43,18.42,19.98),
  endCrest(.63,6.69,1.55,7.10,17.92,19.21),
  endCrest(.63,-6.94,1.55,-6.55,17.92,19.21),
];

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}
function pilaster(surface,u,width,foot,head) {
  const w = width/2;
  const bottom = [surface(u-w,-.14),surface(u+w,-.14),surface(u+w,.21),surface(u-w,.21)];
  const top = [surface(u-w,-.14),surface(u+w,-.14),surface(u+w,.10),surface(u-w,.10)];
  return loft([[bottom,foot],[bottom,head-.65],[top,head]]);
}
function opening(surface,u,width,sill,spring,head,depth) {
  const w = width/2;
  const r = head-spring;
  const profile = [[-w,sill],[w,sill],[w,spring],[.65*w,spring+.58*r],
    [0,head],[-.65*w,spring+.58*r],[-w,spring]];
  return hull([-depth,.32].flatMap(d=>profile.map(([v,nap])=>[...surface(u+v,d),z(nap+1.24*d)])));
}
const southNave = face(-5.3,-3.68,0,-1);
const northNave = face(-5.3,3.83,0,1);
const southCross = face(1.10,-6.97,0,-1);
const northCross = face(1.12,7.13,0,1);
const southChoir = face(6.12,-3.69,0,-1);
const northChoir = face(6.12,3.83,0,1);
const west = face(-8.63,-.04,-1,0);
const portal = face(-11.68,.06,-1,0);
const apseEast = face(10.33,-.085,1,0);
const apseSouth = face(9.205,-2.73,.649,-.761);
const apseNorth = face(9.325,2.725,.746,.666);
const pilasters = [
  ...[southNave,northNave].flatMap(s=>[-3.14,0,3.18].map(u=>pilaster(s,u,.74,floor,13.50))),
  ...[southCross,northCross].flatMap(s=>[-2.90,2.92].map(u=>pilaster(s,u,.76,floor,13.53))),
  ...[southChoir,northChoir].flatMap(s=>[1.63].map(u=>pilaster(s,u,.74,floor,13.43))),
];
const recesses = [
  ...[southNave,northNave].flatMap(s=>[-1.55,1.53].map(u=>opening(s,u,1.44,9.67,12.10,13.08,.24))),
  ...[southCross,northCross].map(s=>opening(s,0,2.05,9.90,13.58,15.46,.30)),
  opening(west,0,1.88,14.18,15.11,15.72,.23),
  opening(portal,0,1.66,7.29,9.89,10.43,.30),
  opening(southChoir,0,1.26,9.64,12.00,13.11,.22),
  opening(northChoir,0,1.25,10.95,12.05,13.12,.22),
  ...[apseEast,apseSouth,apseNorth].map(s=>opening(s,0,1.37,9.60,12.09,13.12,.23)),
];

const turret = [1.03,-.07];
const hex = radius => circle(turret,radius,6,Math.PI/6);
const belfry = loft([[hex(1.00),17.03],[hex(.88),19.69],[hex(.88),21.63]]);
const cornice = loft([[hex(.87),21.30],[hex(1.03),21.52],[hex(1.03),21.75]]);
const tip = 28.55;
const spire = loft([[hex(1.01),21.69],[hex(.65),22.59],[hex(.34),24.38],
  [hex(.13),27.32],[[turret],tip]]);
const frame = hex(.88);
const belfryRecesses = frame.map((a,i)=>{
  const b = frame[(i+1)%frame.length];
  const dx = b[0]-a[0], dy = b[1]-a[1];
  const length = Math.hypot(dx,dy);
  const surface = face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/length,-dx/length);
  return opening(surface,0,.52,20.06,20.99,21.29,.13);
});

const volume = union([nave,choir,crossing,porch,vestryWing,vestryHip,
  belfry,cornice,spire,...gableShoulders,...pilasters]);
const landmark = volume.subtract(union([...recesses,...belfryRecesses]));
const parts = landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported = downFaces(landmark,base);
if (unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Stulpkerk (Lage Vuursche)',origin,xAxis:[1,0],groundOffsetMetres:0,
    groundSamplePoints:[[-13.06,-2.65],[-13.06,-.18],[-13.04,2.34],[-9.96,3.05],[-8.51,5.14],
      [-5.71,5.18],[-3.29,5.18],[-3.25,7.42],[-1.32,8.50],[1.16,8.50],[3.71,8.49],
      [5.26,9.41],[7.38,9.39],[9.43,9.22],[10.44,7.27],[10.59,4.81],[11.52,2.18],
      [11.77,-.32],[11.36,-2.62],[9.61,-4.75],[6.79,-5.12],[5.90,-6.58],
      [4.23,-8.29],[1.39,-8.30],[-1.48,-8.28],[-3.30,-6.31],[-5.65,-5.01],[-8.10,-5.01]],
    replacesBuildings:['NL.IMBAG.Pand.0308100000011635'],
    description:'Eenbeukige kruiskerk met korte dwarsarmen, driezijdig koor, westportaal, consistorie en zeskante dakruiter.',
    realWorld:{
      address:'Hoge Vuurseweg 4, Lage Vuursche',churchInUseFrom:1659,porchAndVestryFrom:1938,
      monumentStatus:'Rijksmonument 8561',bagFootprintM2:209.84,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,transeptRidgeNapM:transeptRidge,
      porchRidgeNapM:porchRidge,highestAhn5SpireReturnNapM:28.30,estimatedSpireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/8561',
      'https://www.destulpkerk.nl/historie/',
      'https://commons.wikimedia.org/wiki/Category:Stulpkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0308100000011635',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
