// Sint-Bonifatiuskerk in De Rijp. +X loopt vanaf de Rechtestraat naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-bonifatiuskerk-de-rijp';
const origin = [118330.5,508225];
const angle = 82.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.83;
const base = -.67;
const z = nap => nap - groundNap;

function roofed(plan, bottom, planes) {
  let solid = prism(plan,bottom,z(33));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const mainRoof = [[-.002,-.962,16.583],[-.001,.952,14.485]];
const nave = roofed(rect(-16.43,-4.95,15.10,6.74),base,mainRoof);
const front = roofed(rect(-16.54,-5.22,-15.99,7.23),base,mainRoof);
const porch = roofed(rect(-17.05,-1.25,-15.88,3.22),base,[
  [0,-1.07,6.32],[0,1.07,4.07],
]);
const ridgeShoulder = roofed(rect(12.41,-4.98,13.07,6.77),base,[
  [0,-.96,16.89],[0,.952,14.77],
]);

const choirPlan = [[13.38,-3.50],[16.36,-2.72],[17.74,-.99],[18.00,-.46],
  [18.00,2.03],[17.75,2.54],[16.45,3.76],[13.46,4.53]];
const choir = roofed(choirPlan,base,[...mainRoof,[-.641,.648,24.131],[-.966,-.154,29.585]]);

const additions = [
  roofed(rect(-15.64,-7.34,-9.54,-4.80),base,[[-.080,-.038,5.618]]),
  roofed(rect(-1.65,-6.50,2.21,-4.80),base,[[-.006,.049,3.916]]),
  roofed(rect(12.68,-7.82,16.33,-2.34),base,[[-.267,-.012,8.698]]),
  roofed(rect(13.13,3.33,16.40,7.05),base,[[-.272,-.009,8.898]]),
];

function buttress([x,y],[nx,ny],width,length,knee,shoulder) {
  const shape=[[-.29,base],[length,base],[length,z(knee)],[-.11,z(shoulder)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-13.66,-9.66,-5.63,-1.57,2.36,6.36,10.36]) {
  piers.push(buttress([x,6.73],[0,1],.91,.46,7.81,9.12));
}
for (const x of [-13.75,-9.77,-5.78,-1.73,2.33,6.18,10.32]) {
  piers.push(buttress([x,-4.94],[0,-1],.91,.44,7.82,9.08));
}
for (const [x,y,nx,ny] of [[16.45,-2.58,.72,-.70],[17.82,-.67,.88,-.47],
  [17.90,2.14,.86,.51],[16.48,3.89,.59,.81]]) {
  piers.push(buttress([x,y],[nx,ny],.91,.38,9.93,11.12));
}

// Vier gedrongen pinakels ondersteunen de herkenbare opbouw van de voorgevel.
function pinnacle(x,y,width,baseNap,spring,apex) {
  const r=width/2;
  const outline=rect(x-r,y-r,x+r,y+r);
  return hull([...ring3(outline,baseNap),...ring3(outline,z(spring)),[x,y,z(apex)]]);
}
const pinnacles = [
  pinnacle(-16.15,-4.91,.94,base,12.58,14.77),
  pinnacle(-16.16,6.95,.94,base,12.72,14.83),
  pinnacle(-16.66,-.52,.92,base,8.64,10.34),
  pinnacle(-16.65,2.50,.92,base,8.64,10.34),
];

const tower = prism(rect(-16.53,-.60,-13.20,2.85),z(12.24),z(19.65));
const [tx,ty] = [-15.00,1.12];
const spire = hull([
  ...ring3(rect(-16.52,-.59,-13.21,2.84),z(19.58)),
  [-15.01,1.13,z(26.34)],
]);
const towerGables = [];
for (const [x,y,axis] of [[-16.43,ty,0],[-13.34,ty,0],[tx,-.50,1],[tx,2.76,1]]) {
  const outline=axis===0?rect(x-.10,y-1.10,x+.10,y+1.10):rect(x-1.10,y-.10,x+1.10,y+.09);
  const crest=axis===0?[[x-.10,y,z(20.37)],[x+.10,y,z(20.37)]]
    :[[x,y-.10,z(20.37)],[x,y+.10,z(20.37)]];
  towerGables.push(hull([...ring3(outline,z(19.44)),...crest]));
}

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
  return hull([...ring(.22,0),...ring(-depth,1.96*(depth+.22))]);
}

function oculus([x,y],[nx,ny],r,nap) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,14).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-.32,.93*r,1.96*(.22+.32))]);
}

const relief = [
  niche([-17.05,.99],[-1,0],2.42,-.22,2.89,1.25,.51,true),
  niche([-16.54,1.00],[-1,0],2.58,5.39,10.54,1.78,.44,true),
  niche([-16.54,1.00],[-1,0],1.89,5.59,10.35,1.54,.66,true),
  oculus([-16.53,1.12],[-1,0],.49,19.37),
];
for (const y of [-3.57,-2.47,-1.32,.08,3.10,4.15,5.18,6.12]) {
  const top = 14.14-.96*Math.abs(y-1.05);
  relief.push(niche([-16.54,y],[-1,0],.78,top-1.25,top-.56,.41,.26,true));
}
for (const x of [-11.74,-7.72,-3.62,.39,4.37,8.34,11.47]) {
  for (const [y,normal] of [[6.74,1],[-4.95,-1]]) {
    relief.push(
      niche([x,y],[0,normal],2.92,1.32,7.53,.61,.20),
      niche([x,y-normal*.10],[0,normal],1.48,4.18,7.08,1.02,.37,true),
    );
  }
}
for (const [x,y,nx,ny] of [[16.99,-1.87,.79,-.61],[18,.77,1,0],[16.99,3.25,.73,.68]]) {
  relief.push(
    niche([x,y],[nx,ny],2.06,5.18,10.58,.82,.22),
    niche([x-nx*.11,y-ny*.11],[nx,ny],1.21,6.15,9.89,1.03,.37,true),
  );
}
for (const [x,y,nx,ny] of [[-16.53,ty,-1,0],[-13.20,ty,1,0],[tx,-.60,0,-1],[tx,2.85,0,1]]) {
  relief.push(niche([x,y],[nx,ny],1.91,16.25,17.90,.83,.33,true));
  for (const d of [-.42,.42]) {
    relief.push(niche([x-nx*.20-ny*d,y-ny*.20+nx*d],[nx,ny],.62,16.32,17.75,.65,.41,true));
  }
}
for (const x of [-14.04,-11.40]) {
  relief.push(niche([x,-7.34],[0,-1],.94,1.35,3.39,.14,.30));
}
const stairs = union([
  prism(rect(-17.97,-.66,-16.97,2.65),base,z(-.17)),
  prism(rect(-17.60,-.60,-16.97,2.59),base,z(.02)),
]);

const roofMasonry = union([nave,front,porch,ridgeShoulder,choir,...additions,...piers,...pinnacles,
  tower,spire,...towerGables,stairs]);
const model = roofMasonry.subtract(union(relief));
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
    name: 'Sint-Bonifatiuskerk (De Rijp)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints: [[-20,-5],[-20,0],[-20,4],[-18,9],[-15,10],[-12,9],[-9,9],[-5,9],[-1,9],
      [3,9],[7,9],[11,9],[15,9],[19,8],[20,5],[17,-10],[13,-10],[9,-8],[5,-8],[1,-9],[-7,-9]],
    replacesBuildings: ['NL.IMBAG.Pand.0365100000001827'],
    description: 'Neogotische zaalkerk met klokgevel, pinakels, spitsboognissen en veelzijdig gesloten koor.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:15.53,spireTopNapM:26.34,bagFootprintM2:429.16},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/17162',
      'https://www.erfgoedalkmaar.nl/wp-content/uploads/sites/3/2021/03/20201230_kerkenvisieAlkmaartussenrapportage-web-DEF.pdf#page=59',
      'https://www.rkparochiemariamoedervangodkerkpurmerend.nl/sint-bonifatius-de-rijp',
      'https://commons.wikimedia.org/wiki/Category:Sint-Bonifatiuskerk_(De_Rijp)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000001827',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
