// Sint-Antoniuskerk in Overlangel. Positieve X loopt van het koor
// naar het ingangsfront aan de Kerkstraat. De dakvlakken zijn in NAP.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-antoniuskerk-overlangel';
const origin = [174738,420792];
const angle = 70.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.85;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(36));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const navePlanes = [[-0.002,-1.192,27.134],[0.009,1.191,18.955]];
const nave = roofed([[-5.34,-1.38],[14.13,-1.37],[14.15,8.24],[-5.29,8.27]],
  navePlanes);
const choir = roofed([
  [-9.79,-1.38],[-5.12,-1.38],[-5.14,8.28],[-5.57,8.14],
  [-9.31,6.10],[-9.57,5.67],[-9.59,1.38],[-9.79,1.12],
],[
  ...navePlanes,[1.330,-0.005,29.928],[0.644,-1.194,30.504],
  [0.650,1.172,22.289],
]);

const aisle = roofed([
  [-17.15,-5.30],[-9.23,-5.30],[-9.23,-5.50],[-1.85,-5.49],
  [-1.85,-6.09],[9.25,-6.09],[9.25,-5.29],[14.13,-5.30],
  [14.14,-1.29],[-9.79,-1.30],[-9.79,-3.85],[-17.11,-3.85],
],[[0.001,0.015,10.961]]);

function buttress([x,y],[nx,ny],height,reach,width=0.94) {
  const outline = (w,d) => [[-w/2,-0.24],[w/2,-0.24],[w/2,d],[-w/2,d]]
    .map(([s,r])=>[x+nx*r-ny*s,y+ny*r+nx*s]);
  return union([
    prism(outline(width,reach),base,z(height-1.10)),
    hull([...ring3(outline(width,reach),z(height-1.17)),
      ...ring3(outline(width*0.84,0.10),z(height))]),
  ]);
}
const aislePiers = [-5.26,-0.47,4.32,9.12].map(x=>
  buttress([x,8.23],[0,1],16.83,0.61));
const choirPiers = [
  buttress([-9.59,1.30],[-0.86,-0.51],16.53,0.54),
  buttress([-9.56,5.79],[-0.88,0.48],16.68,0.54),
];
const facadePiers = [
  buttress([14.05,7.99],[0.68,0.735],17.31,0.63),
  buttress([14.04,-1.21],[0.68,-0.735],17.31,0.57),
];

// Vierkant torenlichaam, uurwerkgeleding en achtkante gemetselde lantaarn.
const [tx,ty] = [14.95,3.49];
const shaftFoot = [[13.38,1.98],[16.36,1.98],[16.36,4.85],[13.37,4.85]];
const shaftTop = rect(13.45,2.01,16.33,4.86);
const shaft = hull([...ring3(shaftFoot,base),...ring3(shaftTop,z(23.62))]);
const clockBand = hull([
  ...ring3(rect(13.47,2.025,16.31,4.84),z(21.54)),...ring3(rect(13.33,1.88,16.46,4.97),z(21.92)),
  ...ring3(rect(13.33,1.88,16.46,4.97),z(23.57)),
]);
const oct = (r) => circle([tx,ty],r,8,Math.PI/8);
const shoulder = hull([...ring3(shaftTop,z(23.49)),...ring3(oct(1.33),z(24.22))]);
const drum = prism(oct(1.33),z(24.04),z(28.60));
const drumCornice = hull([
  ...ring3(oct(1.30),z(27.96)),...ring3(oct(1.43),z(28.30)),...ring3(oct(1.43),z(28.60)),
]);

const frontBraces = [[16.21,2.23],[16.20,4.63]].map(([x,y],i)=>
  buttress([x,y],[0.713,i === 0 ? -0.701 : 0.701],20.81,0.85,0.92));
const pinBases = [[13.84,2.34],[15.99,2.34],[13.84,4.50],[15.99,4.50]];
const pins = pinBases.map(([x,y])=>hull([
  ...ring3(rect(x-0.45,y-0.45,x+0.45,y+0.45),z(23.29)),
  [x,y,z(25.71)],
]));

// De opengewerkte ijzeren spits is vereenvoudigd tot een slanke,
// achtkante kern met acht blinde ingesneden vakken aan de voet.
const spire = hull([...ring3(oct(1.20),z(28.54)),...ring3(oct(0.94),z(30.36)),
  [tx,ty,z(35.52)]]);
function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.68*w,0.54*(spring+apex)],[0,apex],
      [-0.68*w,0.54*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.22,0),...ring(-depth,1.59*(depth+0.22))]);
}

function oculus([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.15,r,0),...ring(-depth,r*0.85,1.57*(depth+0.15))]);
}

const sideWindows = [-2.89,1.81,6.68,11.39].flatMap(x=>[
  niche([x,8.25],[0,1],1.56,10.86,14.58,15.92,0.42),
  niche([x,-1.38],[0,-1],1.56,11.34,14.53,15.84,0.40),
]);
const choirWindows = [
  niche([-9.57,3.52],[-1,0],1.53,10.81,14.53,15.86,0.40),
  niche([-7.52,7.06],[-0.47,0.883],1.51,10.83,14.50,15.80,0.41),
  niche([-7.68,-1.38],[0,-1],1.33,11.09,14.43,15.51,0.35),
];

const towerOpenings = [
  niche([16.35,ty],[1,0],1.53,8.05,10.98,12.25,0.43),
  niche([16.34,ty],[1,0],1.18,13.43,17.90,19.01,0.36),
  niche([16.34,ty],[1,0],0.92,19.55,20.68,21.21,0.31),
  oculus([16.46,ty],[1,0],22.83,0.57,0.27),
  oculus([tx,1.88],[0,-1],22.83,0.56,0.27),
  oculus([tx,4.97],[0,1],22.83,0.56,0.27),
  niche([14.14,6.52],[1,0],1.40,10.86,14.38,15.63,0.40),
  niche([14.13,0.33],[1,0],1.32,10.89,14.33,15.59,0.38),
];
const drumOpenings = Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const p = (r)=>[tx+r*nx,ty+r*ny];
  return [
    niche(p(1.33*Math.cos(Math.PI/8)),[nx,ny],0.60,25.32,26.84,27.43,0.21),
    niche(p(1.33*Math.cos(Math.PI/8)),[nx,ny],0.58,24.27,24.89,25.14,0.18),
    niche(p(1.08*Math.cos(Math.PI/8)),[nx,ny],0.53,28.76,29.67,30.19,0.17),
  ];
}).flat();

const body = union([nave,choir,aisle,...aislePiers,...choirPiers,...facadePiers,
  shaft,clockBand,shoulder,drum,drumCornice,...frontBraces,...pins,spire]);
const model = body.subtract(union([
  ...sideWindows,...choirWindows,...towerOpenings,...drumOpenings,
]));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Antoniuskerk (Overlangel)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-18,6],[-12,-9],[-6,12],[0,12],[3,-9],[9,12],[15,-9],[18,9],[21,3]],
    replacesBuildings: ['NL.IMBAG.Pand.0828100001484073'],
    description: 'Vroegneogotische zaalkerk van Van Vogelpoel, met een achtkante lantaarn en het ranke profiel van de gietijzeren spits.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:23.09,towerTipNapM:35.52,bagFootprintM2:347.58},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001484073',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/32401',
      'https://www.bhic.nl/ontdekken/verhalen/zeldzame-spits',
      'https://heiligejohannesdedoper.nl/nieuws-algemeen/start-herbestemming-kerken-in-reek-overlangel-en-deursen/',
      'https://commons.wikimedia.org/wiki/Category:Sint_Anthonius_Kerk,_Overlangel',
    ],
  },
});
