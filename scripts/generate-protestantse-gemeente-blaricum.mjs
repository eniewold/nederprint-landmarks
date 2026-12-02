// Dorpskerk in Blaricum. +X loopt vanaf de toren naar de consistorie.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-gemeente-blaricum';
const origin = [144975,476025];
const angle = 1.70 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.87;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(plan, bottom, planes) {
  let solid = prism(plan,bottom,z(40));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const nave = roofed(rect(-14.11,-5.54,9.23,5.63),base,[
  [0,-1.476,21.504],[0,1.466,21.122],
]);
const choirPlan = [[9.02,-4.26],[18.58,-4.29],[21.0,-1.91],[20.95,2.12],
  [18.48,4.46],[9.02,4.40]];
const consistory = roofed(choirPlan,base,[
  [0,1.528,18.951],[0,-1.525,19.348],[-1.447,.194,42.876],
  [-.992,.986,35.015],[-1.181,-.816,38.446],
]);

// De twee dakkapellen steken uit de langsschilden van de consistorie.
const dormers = [
  roofed(rect(12.88,-4.08,14.61,-2.16),z(12.55),[
    [.94,0,1.71],[-.94,0,27.56],[0,1.10,18.98],
  ]),
  roofed(rect(12.63,2.10,14.30,4.05),z(12.65),[
    [.95,0,2.01],[-.95,0,27.59],[0,-1.09,19.00],
  ]),
];

const chimney = prism(rect(8.13,-.39,9.10,.61),z(19.88),z(22.28));
const tower = prism(rect(-19.70,-2.99,-13.93,3.25),base,z(25.54));
const spire = hull([
  ...ring3(rect(-18.91,-2.29,-14.69,2.51),z(25.45)),[-16.52,-.30,z(36.18)],
]);

const parapet = hull([
  ...ring3(rect(-19.69,-2.98,-13.94,3.24),z(25.30)),
  ...ring3(rect(-19.78,-3.07,-13.86,3.33),z(25.50)),
  ...ring3(rect(-19.78,-3.07,-13.86,3.33),z(26.63)),
]).subtract(prism(rect(-18.94,-2.22,-14.71,2.48),z(25.55),z(26.80)));

function cornice(lower,upper,apron,lip) {
  return hull([...ring3(lower,z(apron)),...ring3(upper,z(lip)),...ring3(lower,z(lip+.18))]);
}
const towerBands = [
  cornice(rect(-19.68,-2.97,-13.94,3.23),rect(-19.83,-3.12,-13.80,3.38),12.07,12.33),
  cornice(rect(-19.68,-2.97,-13.94,3.23),rect(-19.82,-3.11,-13.81,3.37),19.04,19.29),
  cornice(rect(-19.68,-2.97,-13.94,3.23),rect(-19.82,-3.11,-13.81,3.37),25.09,25.34),
];

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const shape=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    shape.push([r*.68,spring+.58*rise],[0,spring+rise],[-r*.68,spring+.58*rise]);
  } else if (rise > 0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.90*(depth+.22))]);
}

function clockNiche([x,y],[nx,ny]) {
  const ring=(d,r,drop)=>circle([0,24.07-drop],r,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.18,.79,0),...ring(-.23,.73,.77)]);
}

const towerDetails = [];
for (const [x,y,nx,ny] of [[-19.70,.13,-1,0],[-13.93,.13,1,0],
  [-16.82,-2.99,0,-1],[-16.82,3.25,0,1]]) {
  for (const dx of [-.65,.65]) {
    towerDetails.push(niche([x-ny*dx,y+nx*dx],[nx,ny],.91,20.05,22.64,.70,.41,true));
  }
  const clockSide = nx ? (nx > 0 ? -1 : 1) : 1;
  towerDetails.push(clockNiche([x-ny*clockSide*1.65,y+nx*clockSide*1.65],[nx,ny]));
  const rimX=x+nx*.08;
  const rimY=y+ny*.08;
  for (const dx of [-1.76,-.60,.60,1.76]) {
    towerDetails.push(niche([rimX-ny*dx,rimY+nx*dx],[nx,ny],.83,25.57,25.85,.40,.33));
  }
  // Aan de oostkant valt het middelste torenveld volledig achter het schip.
  if (nx !== 1) {
    towerDetails.push(niche([x,y],[nx,ny],2.20,13.07,17.05,1.55,.37,true));
  }
}
towerDetails.push(niche([-19.70,.13],[-1,0],1.49,6.91,9.38,.50,.42));

const naveDetails = [];
for (const x of [-10.80,-5.30,.42,5.88]) {
  naveDetails.push(niche([x,-5.54],[0,-1],1.72,8.73,11.31,1.02,.37,true));
  naveDetails.push(niche([x,5.63],[0,1],1.72,8.76,11.34,1.02,.37,true));
}
for (const y of [-5.54,5.63]) {
  naveDetails.push(niche([.42,y],[0,Math.sign(y)],1.26,6.88,8.26,.27,.25));
}

const consistoryDetails = [
  niche([13.15,-4.27],[0,-1],1.30,6.83,8.89,.52,.45),
  niche([13.15,4.42],[0,1],1.32,6.85,8.91,.54,.42),
];
for (const x of [10.64,16.56]) {
  consistoryDetails.push(niche([x,-4.28],[0,-1],1.22,8.13,10.64,0,.33));
  consistoryDetails.push(niche([x,4.43],[0,1],1.22,8.12,10.64,0,.37));
}
for (const [x,y,nx,ny] of [[19.72,-3.12,.70,-.71],[19.71,3.28,.69,.72],
  [20.98,-.95,1,0],[20.98,1.15,1,0]]) {
  consistoryDetails.push(niche([x,y],[nx,ny],1.19,8.11,10.62,0,.36));
}
consistoryDetails.push(
  niche([13.74,-4.08],[0,-1],1.11,13.01,14.05,.14,.26),
  niche([13.45,4.05],[0,1],1.10,13.04,14.12,.15,.25),
);

const stair = union([
  prism(rect(12.15,-5.08,14.17,-4.20),base,z(7.06)),
  prism(rect(12.23,-4.77,14.09,-4.20),base,z(7.26)),
]);
const all = union([nave,consistory,...dormers,chimney,tower,spire,parapet,...towerBands,stair]);
const model = all.subtract(union([...towerDetails,...naveDetails,...consistoryDetails]));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Dorpskerk (Blaricum)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-23,0],[-21,3],[-21,-3],[-18,4],[-18,-4],[-14,-7],[-12,-7],
      [-8,-7],[-4,-7],[0,-7],[4,-7],[8,-7],[12,-6.1],[16,-6.1],[19,-5.1],[22,-4],[23,0],
      [22,3],[20,5],[8,7.2],[4,7.2],[0,7.2],[-4,7.2],[-8,7.2],[-12,7.2],[-15,7.2]],
    replacesBuildings: ['NL.IMBAG.Pand.0376100000006635','NL.IMBAG.Pand.0376100000006634'],
    description: 'De Dorpskerk aan de Torenlaan met een vroeg-zestiende-eeuwse westtoren, kerkzaal herbouwd na de brand van 1696 en de consistorie uit 1934.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:21.315,consistoryRidgeNapM:19.15,
      parapetNapM:26.63,spireTipNapM:36.18,bagFootprintM2:391.21},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9623',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/9624',
      'https://protestantsegemeenteblaricum.nl/images/geschiedenis/2023-08-02-Geschiedenis-Dorspkerk.pdf',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Blaricum',
      'https://oogopblaricum.blog/2020/06/26/twee-spitsen/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0376100000006635',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0376100000006634',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
