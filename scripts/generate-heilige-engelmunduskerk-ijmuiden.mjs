// Oud-katholieke Heilige Engelmunduskerk. +X loopt vanaf de Wilhelminakade naar het koor.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='heilige-engelmunduskerk-ijmuiden';
const origin=[101281,497308];
const angle=95.52*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=8.38;
const base=-.60;
const z=nap=>nap-groundNap;
const outline=[
  [19.42,12.87],[13.12,13.12],[13.11,12.51],[13.17,5.61],[-3.78,5.46],[-3.78,5.59],
  [-4.58,5.61],[-4.58,5.45],[-9.41,5.40],[-9.41,5.53],[-10.32,5.51],[-10.31,5.40],
  [-15.19,5.35],[-15.19,5.48],[-16.40,5.44],[-16.40,5.34],[-20.69,5.31],[-21.18,-14.24],
  [-16.07,-14.21],[-16.06,-14.38],[-14.96,-14.38],[-14.96,-14.20],[-10.08,-14.18],
  [-10.08,-14.35],[-9.28,-14.37],[-9.27,-14.17],[-4.46,-14.15],[-4.45,-14.34],
  [-3.59,-14.31],[-3.60,-14.14],[1.39,-14.11],[1.38,-14.29],[2.19,-14.32],
  [2.19,-14.11],[7.05,-14.08],[7.06,-14.34],[7.92,-14.31],[7.91,-14.08],
  [12.79,-14.05],[12.79,-14.28],[13.90,-14.28],[13.90,-14.05],[19.56,-13.93],
  [19.50,-9.24],[19.86,-9.26],[19.88,4.63],[20.02,12.82],
];
const footprint=prism(outline,base,z(30));

function roofed(plan,planes) {
  let solid=prism(plan,base,z(29));
  for(const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
const navePlanes=[[.008,-.977,21.802],[-.006,.978,29.914]];
const nave=roofed([
  [-21.26,-14.43],[19.92,-14.21],[19.93,1.56],[14.12,1.03],[13.17,5.67],[-20.60,5.49],
],navePlanes);
const frontSide=range(-21.33,-14.47,-14.80,-9.48,[[1.003,-.052,38.821],[-1.029,-.053,1.628]]);
const rearSide=range(12.88,-14.33,19.93,-8.60,[[1.020,-.048,3.784],[-.949,-.048,36.053]]);
const hall=range(13.08,.87,20.06,13.17,[[-.006,-.006,12.788]]);

const frontRim=roofed([[-21.13,-9.47],[-20.58,-9.47],[-20.58,.44],[-20.88,.44]],[
  [.008,-.977,22.07],[-.006,.978,30.18],
]);
const rearRim=range(19.49,-9.22,19.93,1.58,[[.008,-.977,22.04],[-.006,.978,30.17]]);
const bareRims=[
  range(-20.87,-9.49,-20.28,-8.80,[[0,0,20.16]]),
  range(19.48,-9.10,19.91,-8.57,[[0,0,21.66]]),
  range(19.49,.87,19.91,1.46,[[0,0,21.50]]),
];
const shell=union([nave,frontSide,rearSide,hall,frontRim,rearRim,...bareRims]).intersect(footprint);

const towerPlan=[[-20.83,-.25],[-15.27,-.11],[-15.25,5.40],[-20.69,5.32]];
const [tx,ty]=[-18.08,2.60];
const towerFoot=prism(towerPlan,base,z(29.08));
function expandTower(s) {
  return towerPlan.map(([x,y])=>[tx+(x-tx)*s,ty+(y-ty)*s]);
}
const cornice=hull([
  ...ring3(expandTower(.99),z(28.55)),...ring3(expandTower(1.083),z(29.07)),
  ...ring3(expandTower(1.072),z(29.29)),
]);
const towerRoof=hull([
  ...ring3(expandTower(1.068),z(29.18)),[-18.54,3.05,z(39.79)],
]);

// De kapelgavel en de lage dwarsrisalieten hebben een iets opgetrokken nokpinakel.
const gableTips=[
  hull([...ring3(rect(-20.92,-4.73,-20.32,-3.88),z(24.77)),[-20.75,-4.29,z(26.65)]]),
  hull([...ring3(rect(19.24,-4.41,19.86,-3.60),z(24.97)),[19.64,-4.02,z(26.55)]]),
  hull([...ring3(rect(-18.75,-14.17,-17.87,-13.77),z(20.24)),[-18.30,-14.10,z(21.77)]]),
  hull([...ring3(rect(15.96,-13.98,16.84,-13.63),z(20.10)),[16.39,-13.89,z(21.75)]]),
];

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  if(rise>0) {
    for(let i=1;i<6;i++) {
      const t=i*Math.PI/6;
      section.push([r*Math.cos(t),spring+rise*Math.sin(t)]);
    }
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,2.15*(depth+.25))]);
}

function dormer(x,y,sign) {
  const face=navePlanes[sign>0?0:1];
  const h=face[0]*x+face[1]*y+face[2];
  const section=[[-.68,-.58],[.68,-.58],[.68,.74],[0,1.20],[-.68,.74]];
  const ring=(d,rise)=>section.map(([s,v])=>[x+s,y+sign*d,z(h+v+rise)]);
  return hull([...ring(.12,0),...ring(-1.39,.31)]);
}

const dormers=[];
for(const x of [-5.60,2.73,11.06]) {
  dormers.push(dormer(x,2.59,1),dormer(x,-11.35,-1));
}
function frontX(y) {
  return -20.83+.025*y;
}
const relief=[
  niche([frontX(-4.37),-4.37],[-1,.025],5.63,11.94,15.77,2.72,.25),
  ...[-6.50,-5.43,-4.37,-3.31,-2.24].map((y,i)=>
    niche([frontX(y),y],[-1,.025],.79,11.95,15.85+1.53*(1-Math.abs(i-2)/2),.34,.49)),
  ...[-5.65,-4.38,-3.11].map((y,i)=>
    niche([frontX(y),y],[-1,.025],.52,20.12,i===1?22.70:21.77,.25,.28)),
  ...[-6.22,-4.43,-2.63].map(y=>
    niche([frontX(y),y],[-1,.025],1.22,8.35,10.06,.58,.54)),
  ...[-13.20,-11.85,-10.51].flatMap(y=>[
    niche([frontX(y),y],[-1,.025],.84,14.61,16.60,.53,.42),
    niche([frontX(y),y],[-1,.025],.52,11.56,12.78,.30,.34),
    niche([frontX(y),y],[-1,.025],.51,8.77,9.75,.28,.31),
  ]),
  ...[-19.56,-18.31,-17.07].map((x,i)=>
    niche([x,-14.23],[0,-1],.86,15.02,17.49+(i===1?.92:0),.55,.44)),
  ...[15.11,16.37,17.63].map((x,i)=>
    niche([x,-14.01],[0,-1],.83,15.33,17.52+(i===1?.77:0),.50,.42)),
];

for(const [x0,x1] of [[-14.91,-10.18],[-9.30,-4.47],[-3.58,1.36],[2.19,7.04],[7.91,12.78]]) {
  const x=(x0+x1)/2;
  const eastY=-14.23+.006*(x+20);
  relief.push(
    niche([x,eastY],[0,-1],2.42,9.80,12.37,.78,.39),
    ...[-1.29,0,1.29].map(dx=>niche([x+dx,eastY],[0,-1],.86,13.51,14.85,.45,.34)),
  );
  if(x<12) {
    const westY=5.34+.009*(x+16);
    for(const dx of [-1.25,0,1.25]) {
      relief.push(niche([x+dx,westY],[0,1],.86,13.59,15.02,.52,.36));
    }
  }
}

for(const [y,sill,spring] of [[-6.64,11.84,17.64],[-5.35,11.84,18.55],[-4.04,11.84,19.28],
  [-2.72,11.84,18.55],[-1.43,11.84,17.64]]) {
  relief.push(niche([19.88,y],[1,0],.85,sill,spring,.36,.33));
}
for(const [y,spring] of [[-5.20,21.85],[-4.04,22.97],[-2.90,21.87]]) {
  relief.push(niche([19.88,y],[1,0],.53,20.13,spring,.28,.30));
}
for(const y of [5.15,6.59,8.06,9.55,11.03]) {
  relief.push(niche([19.92,y],[1,0],.83,9.87,11.37,0,.33));
}

for(const [x,y,nx,ny] of [[-20.76,2.62,-1,0],[-15.26,2.62,1,0],[tx,-.18,0,-1],[tx,5.35,0,1]]) {
  for(const s of [-1.35,0,1.35]) {
    const p=[x-ny*s,y+nx*s];
    relief.push(
      niche(p,[nx,ny],.91,24.31,26.12,.55,.49),
      niche(p,[nx,ny],.52,21.86,22.88,.31,.39),
    );
  }
}
relief.push(
  ...[1.91,3.35].map(y=>niche([frontX(y),y],[-1,.025],.62,18.76,20.15,.42,.37)),
  niche([frontX(2.62),2.62],[-1,.025],.51,15.20,16.47,.31,.34),
  ...[1.18,2.62,4.02].map(y=>niche([frontX(y),y],[-1,.025],.50,10.97,12.12,.28,.34)),
);

const model=union([shell,towerFoot,cornice,towerRoof,...gableTips,...dormers]).subtract(union(relief));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==0||parts.length!==1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'Heilige Engelmunduskerk (IJmuiden)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23,-15],[-23,-12],[-23,0],[-23,8],[-20,8],[-16,9],[-12,9],[-8,9],
      [-4,9],[12,14],[20,15],[23,13],[23,9],[23,5],[23,1],[23,-3],[23,-7],[23,-11],
      [23,-15],[19,-17],[15,-17],[10,-17],[5,-17],[0,-17],[-5,-17],[-10,-17],[-15,-17],[-20,-17]],
    replacesBuildings:['NL.IMBAG.Pand.0453100000018641'],
    description:'Oud-katholieke neoromaanse kerk met asymmetrische vierkante fronttoren, koperen tentdak, driebeukig schip en rondboogvensters.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:25.87,towerTipNapM:39.79,bagFootprintM2:849.90},
    sources:[
      'https://ijmuiden.oudkatholiek.nl/wat-doen-wij/a-t-m-z/kerkgebouw/',
      'https://ijmuiden.oudkatholiek.nl/wat-doen-wij/kerkgebouw-orgel-faciliteiten/',
      'https://www.velsen.nl/monumenten-ijmuiden',
      'https://www.ijmuidensdagblad.nl/regio/kerstvieringen-in-de-oud-katholieke-kerk-ijmuiden',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000018641',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
