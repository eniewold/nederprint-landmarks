// Sint-Johannes Evangelistkerk in Buitenkaag. +X loopt vanaf de viering naar de ingang.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-johannes-evangelist-buitenkaag';
const origin = [98465,470584];
const angle = 124.60 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -3.27;
const base = -.54;
const z = nap => nap - groundNap;

function roofed(plan, bottom, planes) {
  let solid = prism(plan,bottom,z(29));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const nave = roofed(rect(-2.93,-6.14,17.53,6.59),base,[
  [-.004,-1.366,11.31],[.003,1.370,10.72],
]);
const apse = roofed(rect(-6.13,-4.05,-2.61,4.19),base,[
  [0,-1.368,7.50],[0,1.369,6.90],
]);
const westPorch = roofed(rect(17.39,-5.28,20.78,5.69),base,[
  [0,-1.386,8.81],[0,1.355,8.46],
]);
const southTransept = roofed(rect(-3.11,-6.75,2.65,-.08),base,[
  [-2.105,.035,10.48],[2.206,-.054,9.42],
]);
const northTransept = roofed(rect(-2.92,-.10,3.04,7.70),base,[
  [-2.117,-.018,10.497],[2.178,-.023,9.674],
]);

// Twee dakkapellen aan de zijde van de pastorie.
const dormers = [7.95,13.68].map(x=>
  roofed(rect(x-.65,2.58,x+.65,3.91),z(5.69),[
    [1.73,0,8.15-1.73*x],[-1.73,0,8.15+1.73*x],[0,1.45,3.25],
  ])
);
const ridgePiers = [
  prism(rect(7.14,-.27,8.07,.62),z(10.25),z(11.86)),
  prism(rect(17.01,-.22,17.52,.63),z(10.10),z(12.12)),
];

const passage = prism(rect(-4.60,6.49,3.04,12.33),base,z(.37));
const vicarage = roofed([[-9.10,12.08],[3.04,12.08],[3.24,19.74],[-9.09,19.72]],base,[
  [0,-1.375,28.32],[0,1.355,-15.37],
]);
const rearRoom = prism(rect(-13.54,12.12,-8.99,14.84),base,z(-.21));

const towerPlan = rect(-.86,-1.00,1.48,1.15);
const tower = prism(towerPlan,z(8.66),z(14.55));
const crown = hull([
  ...ring3(rect(-.85,-.99,1.47,1.14),z(14.00)),
  ...ring3(rect(-1.25,-1.37,1.86,1.53),z(14.72)),
  ...ring3(rect(-1.25,-1.37,1.86,1.53),z(14.87)),
]);
const steepleFoot = hull([
  ...ring3(rect(-1.21,-1.33,1.83,1.49),z(14.80)),
  ...ring3(rect(-.22,-.48,.88,.61),z(16.48)),
]);
const steeple = hull([
  ...ring3(rect(-.25,-.50,.90,.63),z(16.40)),[.35,.07,z(21.79)],
]);

function pier(x,y,ny,h) {
  const shape=[[-.28,base],[.43,base],[.43,z(h-.66)],[-.11,z(h)]];
  return hull(shape.flatMap(([offset,k])=>[x-.46,x+.46].map(u=>[u,y+ny*offset,k])));
}
const piers = [];
for (const x of [3.65,6.23,8.81,11.39,13.97,16.55]) {
  piers.push(pier(x,-6.14,-1,2.23),pier(x,6.59,1,2.27));
}

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    section.push([r*.64,spring+.58*rise],[0,spring+rise],[-r*.64,spring+.58*rise]);
  } else if (rise>0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      section.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.91*(depth+.23))]);
}
function dial([x,y],[nx,ny],nap) {
  const ring=(d,r,drop)=>circle([0,nap-drop],r,14).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.20,.36,0),...ring(-.15,.33,.62)]);
}

const windows = [
  niche([20.78,.10],[1,0],2.65,-3.04,.38,1.45,.46,true),
  niche([20.78,.15],[1,0],.57,3.31,5.38,.22,.33),
  niche([20.78,-.91],[1,0],.57,3.31,4.85,.22,.33),
  niche([20.78,1.20],[1,0],.57,3.31,4.85,.22,.33),
  niche([3.04,7.09],[1,0],.73,-3.10,-1.34,.66,.21,true),
  niche([-6.13,.19],[-1,0],.69,1.34,4.31,.30,.34),
];
for (const x of [4.93,7.51,10.10,12.65,15.23]) {
  for (const offset of [-.42,.42]) {
    windows.push(
      niche([x+offset,-6.14],[0,-1],.62,-.52,1.51,.13,.34),
      niche([x+offset,6.59],[0,1],.62,-.50,1.55,.13,.34),
    );
  }
}
for (const y of [-3.88,-2.79,2.94,4.05]) {
  windows.push(niche([20.78,y],[1,0],.49,-1.77,.25,.10,.31));
}
for (const x of [18.27,19.10,19.92]) {
  windows.push(
    niche([x,5.69],[0,1],.47,-1.56,.46,.13,.34),
    niche([x,-5.28],[0,-1],.47,-1.57,.46,.13,.34),
  );
}
for (const x of [-1.23,.27,1.63]) {
  const top = 5.57-.54*Math.abs(x-.27);
  windows.push(
    niche([x,-6.75],[0,-1],.73,.63,top,.14,.36),
    niche([x,7.70],[0,1],.73,.52,top,.14,.36),
  );
}
for (const x of [-6.91,-3.11,.51]) {
  windows.push(niche([x,19.73],[0,1],1.24,-2.16,-.02,0,.33));
  windows.push(niche([x,19.73],[0,1],1.13,.45,1.52,0,.30));
}
for (const y of [14.03,16.58,18.49]) {
  windows.push(
    niche([-9.10,y],[-1,0],1.16,-2.02,.04,0,.31),
    niche([3.17,y],[1,0],1.11,-2.05,.05,0,.30),
  );
}
for (const [x,y,nx,ny] of [[-.86,.07,-1,0],[1.48,.07,1,0],[.31,-1,0,-1],[.31,1.15,0,1]]) {
  windows.push(
    niche([x,y],[nx,ny],1.08,13.20,13.77,.25,.34),
    dial([x,y],[nx,ny],12.75),
  );
}
const model = union([nave,apse,westPorch,southTransept,northTransept,...dormers,...ridgePiers,
  passage,vicarage,rearRoom,tower,crown,steepleFoot,steeple,...piers]).subtract(union(windows));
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
    name: 'Sint-Johannes Evangelistkerk (Buitenkaag)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-15,12],[-15,15],[-11,17],[-11,20],[-7,21],[-2,21],[2,21],[5,18],[5,14],
      [9,8],[14,8],[18,8],[22,6],[22,2],[22,-2],[21,-7],[17,-7],[14,-7],[10,-7],[6,-7],
      [3,-8],[0,-8],[-4,-8],[-7,-6],[-8,-2],[-8,2]],
    replacesBuildings: ['NL.IMBAG.Pand.0394100000262011'],
    description: 'Kruiskerk in de stijl van de Amsterdamse School met dakruiter, voorportaal en aangebouwde pastorie.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:11.02,vicarageRidgeNapM:6.30,
      steepleTipNapM:21.79,bagFootprintM2:471.40},
    sources: [
      'https://lokaleregelgeving.overheid.nl/CVDR682564',
      'https://www.openmonumentendag.nl/monument/rk-kerk-sint-johannes-evangelist/',
      'https://kerkenco.nl/nieuw-projecten/passende-begeleiding-en-een-zorgvuldig-proces-voor-buitenkaag/',
      'https://commons.wikimedia.org/wiki/File:Buitenkaag_Kerk.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0394100000262011',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
