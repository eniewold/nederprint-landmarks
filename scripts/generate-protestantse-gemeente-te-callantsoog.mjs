// Dorpskerk in Callantsoog. +X loopt vanaf de houten westtoren naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-gemeente-te-callantsoog';
const origin = [108267,538856];
const angle = -3.43 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.86;
const base = -.60;
const z = nap => nap - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const nave = roofed(rect(-10.20,-5.08,7.24,3.63),[
  [0,1.174,14.23],[0,-1.175,12.37],
]);
const northWing = roofed(rect(-4.97,1.88,1.93,9.37),[
  [1.515,0,15.72],[-1.578,0,10.76],
]);
const choir = roofed(rect(7.10,-4.62,9.96,3.11),[
  [0,1.185,12.75],[0,-1.196,10.73],
]);

// De gemetselde schouder tussen schip- en koordak verbergt de kopse dakrand.
const gableShoulder = roofed(rect(6.91,-5.08,7.31,3.65),[
  [0,1.174,14.36],[0,-1.175,12.49],
]);
const chimney = prism(rect(6.87,-1.17,7.30,-.40),z(12.54),z(13.78));

const stoneTower = prism(rect(-13.50,-2.61,-9.64,1.50),base,z(8.13));
const boot = hull([
  ...ring3(rect(-13.49,-2.60,-9.70,1.48),z(7.62)),
  ...ring3(rect(-13.52,-2.64,-9.65,1.55),z(8.15)),
  ...ring3(rect(-13.32,-2.45,-9.76,1.36),z(8.86)),
]);
const cladding = prism(rect(-13.33,-2.46,-9.75,1.37),z(8.78),z(18.25));
const towerCrown = hull([
  ...ring3(rect(-13.32,-2.45,-9.76,1.36),z(17.79)),
  ...ring3(rect(-13.64,-2.78,-9.48,1.70),z(18.23)),
  ...ring3(rect(-13.64,-2.78,-9.48,1.70),z(18.34)),
]);
const copperRoof = hull([
  ...ring3(rect(-13.62,-2.76,-9.50,1.68),z(18.29)),[-11.26,-.46,z(20.37)],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=false) {
  const r = width/2;
  const shape=[[-r,sill],[r,sill],[r,spring]];
  if (pointed) {
    shape.push([r*.64,spring+.58*rise],[0,spring+rise],[-r*.64,spring+.58*rise]);
  } else if (rise>0) {
    for(let i=1;i<6;i++) {
      const t=Math.PI*i/6;
      shape.push([Math.cos(t)*r,spring+Math.sin(t)*rise]);
    }
  }
  shape.push([-r,spring]);
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.22,0),...ring(-depth,1.93*(depth+.22))]);
}

function oculus([x,y],[nx,ny],r,nap) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,14).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.23,r,0),...ring(-.32,.93*r,1.93*(.23+.32))]);
}

const relief = [];
for (const x of [-8.66,-6.76,-3.96,-1.05,2.13,5.08]) {
  relief.push(niche([x,-5.08],[0,-1],.91,5.07,7.42,.37,.38));
}
for (const x of [-8.06,-6.04,3.73,5.70]) {
  relief.push(niche([x,3.63],[0,1],.89,5.04,7.21,.38,.35));
}
for (const y of [-3.24,1.67]) {
  relief.push(niche([9.96,y],[1,0],.89,5.27,7.16,.22,.35));
}
relief.push(
  niche([8.43,-4.62],[0,-1],1.05,4.90,6.13,0,.37),
  niche([8.45,3.11],[0,1],1.03,4.88,6.12,0,.34),
  niche([1.93,5.85],[1,0],.92,5.16,7.38,.36,.33),
  niche([1.93,7.72],[1,0],.91,5.19,7.37,.35,.33),
  niche([-4.97,6.34],[-1,0],.94,5.19,7.40,.38,.34),
  niche([-3.10,9.37],[0,1],.94,5.03,7.33,.43,.39),
  niche([.00,9.37],[0,1],.94,5.05,7.31,.45,.38),
  oculus([-1.50,9.37],[0,1],.57,9.52),
  niche([-13.50,-.55],[-1,0],1.17,3.98,5.47,.58,.40),
  niche([-13.50,-1.76],[-1,0],.59,4.65,5.42,.30,.32),
  niche([-13.50,.65],[-1,0],.59,4.65,5.42,.30,.32),
  oculus([-13.50,-.55],[-1,0],.29,6.71),
  niche([-7.14,3.63],[0,1],1.21,3.88,5.48,.35,.39),
);
for (const [x,y,nx,ny] of [[-13.33,-.54,-1,0],[-9.75,-.54,1,0],
  [-11.55,-2.46,0,-1],[-11.55,1.37,0,1]]) {
  relief.push(
    niche([x,y],[nx,ny],.98,15.38,17.08,.56,.42,true),
    niche([x,y],[nx,ny],.87,13.68,14.55,0,.28),
  );
}
const threshold = prism(rect(-13.90,-1.23,-13.44,.15),base,z(4.02));
const model = union([nave,northWing,choir,gableShoulder,chimney,stoneTower,boot,
  cladding,towerCrown,copperRoof,threshold]).subtract(union(relief));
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
    name: 'Dorpskerk (Callantsoog)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-16,0],[-16,-3],[-15,3],[-13,4.5],[-10,5.5],[-8,7.5],[-7,10],[-5,11],[-1,11],
      [1.5,10],[3.6,7],[6,5],[9,4],[10,2],[10,-3],[8,-6],[5,-7],[2,-7],[-2,-7],[-6,-7],
      [-10,-7],[-13,-6],[-15,-4]],
    replacesBuildings: ['NL.IMBAG.Pand.0476100000009830'],
    description: 'Hervormde dorpskerk met houten westtoren, koperen tentdak, noordbeuk en lager rechtgesloten koor.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:13.30,choirRidgeNapM:11.73,
      towerTipNapM:20.37,bagFootprintM2:225.93},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/11461',
      'https://historischeverenigingcallantsoog.nl/monumenten/',
      'https://www.akerbouw.nl/projecten/toren-n-h-kerk-callantsoog/',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Callantsoog',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0476100000009830',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
