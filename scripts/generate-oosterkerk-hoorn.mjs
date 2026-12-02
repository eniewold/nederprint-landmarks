// Oosterkerk in Hoorn. Lokale +X loopt vanaf het Grote Oost naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='oosterkerk-hoorn';
const origin=[133076,516951];
const angle=-70.5*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.95;
const base=-.81;
const z=nap=>nap-groundNap;
const outline=[
  [-21.92,-6.69],[-21.23,-6.72],[-21.19,-5.53],[-10.42,-5.71],[-8.72,-5.74],
  [-8.76,-6.73],[-8.00,-6.72],[-8.00,-5.74],[-4.12,-5.76],[-4.09,-8.78],
  [-4.10,-11.39],[-4.96,-12.19],[-4.45,-12.72],[-3.72,-12.10],[6.00,-12.27],
  [6.88,-13.19],[7.30,-12.80],[6.53,-11.86],[6.44,-5.89],[10.25,-5.95],
  [10.23,-7.05],[10.88,-7.09],[10.90,-5.96],[14.83,-6.03],[14.82,-7.20],
  [15.47,-7.24],[15.46,-6.04],[18.18,-4.95],[18.92,-5.82],[19.47,-5.41],
  [18.85,-4.50],[20.41,-2.50],[21.35,-2.89],[21.79,-2.10],[20.68,-1.67],
  [20.70,.72],[21.83,1.14],[21.50,1.98],[20.47,1.56],[19.13,3.65],[19.79,4.45],
  [19.21,5.04],[18.51,4.31],[15.90,5.33],[15.80,6.28],[15.17,6.29],[15.18,5.24],
  [11.23,5.26],[11.23,6.30],[10.51,6.33],[10.54,5.25],[6.95,5.28],[7.04,12.02],
  [7.66,12.59],[7.17,13.18],[6.49,12.60],[2.02,12.70],[-3.47,12.83],[-4.07,13.42],
  [-4.57,12.91],[-4.23,12.58],[-4.30,10.78],[-8.20,10.86],[-8.21,8.37],
  [-16.34,8.76],[-21.25,8.99],[-21.25,7.25],[-21.31,6.01],[-21.84,6.04],
  [-22.02,1.37],[-21.55,1.36],[-21.60,-1.00],[-22.07,-.99],[-22.26,-5.97],
  [-21.91,-5.97],
];
const footprint=prism(outline,base,z(30));

function roofed(plan,planes) {
  let solid=prism(plan,base,z(27));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
const navePlanes=[[.033,1.601,23.214],[-.032,-1.516,22.345]];
const choirPlanes=[[-.012,1.593,23.356],[.012,-1.575,22.373]];
const nave=roofed([
  [-22.32,-5.82],[1.68,-5.78],[1.72,5.43],[-15.72,5.45],
  [-18.99,5.46],[-20.53,8.60],[-21.51,8.64],[-22.31,6.16],
],navePlanes);
const gableShoulder=range(-22.34,-5.87,-21.45,6.29,[[.033,1.601,23.38],[-.032,-1.516,22.49]]);
const westArm=range(-4.20,-12.30,6.57,-1.02,[[1.677,-.025,20.965],[-1.607,-.019,24.361]]);
const eastArm=range(-4.38,.94,7.08,12.91,[[1.640,-.043,21.081],[-1.614,.090,24.357]]);
const crossing=range(-4.18,-2.20,6.40,2.77,choirPlanes);
const choir=roofed([
  [1.86,-5.95],[15.45,-6.10],[18.41,-4.95],[20.90,-1.80],[20.94,1.16],
  [18.62,4.43],[15.90,5.40],[1.87,5.54],
],[
  ...choirPlanes,[-1.461,.693,44.660],[-.550,1.432,30.968],[-1.375,-.788,43.056],
  [-.603,-1.451,31.408],
]);
const links=[
  range(-21.34,5.16,-15.88,9.12,[[-.004,-.009,4.91]]),
  range(-16.29,5.18,-4.23,10.94,[[.004,-.011,5.706]]),
  range(-7.93,10.51,-4.12,12.91,[[.084,.021,4.876]]),
];

function pier([x,y],[nx,ny],width,reach,knee,top) {
  return hull([[-.24,base],[reach,base],[reach,z(knee)],[-.20,z(top)]].flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
}
const piers=[
  pier([-4.15,-11.92],[-.67,-.74],1.03,1.02,10.82,13.05),
  pier([6.38,-11.99],[.58,-.81],1.04,1.22,10.81,13.16),
  pier([-4.18,12.49],[-.65,.76],1.04,1.00,10.82,13.11),
  pier([7.03,12.39],[.62,.78],1.06,1.17,10.85,13.16),
  pier([-8.39,-5.75],[0,-1],.94,1.01,10.24,12.24),
  ...[10.56,15.17].flatMap(x=>[
    pier([x,-5.94],[0,-1],.93,1.13,10.66,13.00),
    pier([x,5.25],[0,1],.93,1.02,10.68,13.02),
  ]),
  pier([18.48,-4.69],[.66,-.75],.96,1.04,10.83,13.22),
  pier([20.62,-2.05],[.91,-.41],.93,1.18,10.78,13.37),
  pier([20.61,1.22],[.91,.41],.94,1.19,10.85,13.38),
  pier([18.77,4.06],[.72,.69],.95,1.03,10.83,13.32),
];

const shell=union([nave,gableShoulder,westArm,eastArm,crossing,choir,...links,...piers]).intersect(footprint);

const facade=[-21.87,.05];
const columnTop=15.12;
const ribs=[
  prism(rect(-22.34,-5.72,-21.43,-4.95),base,z(columnTop)),
  prism(rect(-22.15,5.15,-21.40,5.91),base,z(columnTop)),
  hull([
    ...ring3(rect(-21.34,-5.40,-21.15,5.55),z(13.71)),
    ...ring3(rect(-22.52,-5.90,-21.49,6.00),z(15.27)),
    ...ring3(rect(-22.52,-5.88,-21.49,5.98),z(15.48)),
  ]),
  hull([
    ...ring3(rect(-21.38,-5.40,-21.15,5.54),z(5.02)),
    ...ring3(rect(-22.29,-5.61,-21.51,5.70),z(6.39)),
    ...ring3(rect(-22.27,-5.60,-21.51,5.69),z(6.54)),
  ]),
];
const portalFrame=hull([
  ...ring3(rect(-22.21,-1.60,-21.49,1.66),base),
  ...ring3(rect(-22.28,-1.61,-21.45,1.67),z(5.28)),
  [-22.10,.04,z(6.05)],[-21.45,.04,z(6.06)],
]);
const frontTop=hull([
  ...ring3(rect(-21.43,-.54,-21.22,.65),z(19.49)),
  ...ring3(rect(-22.28,-.48,-21.56,.60),z(23.39)),
  ...ring3(rect(-22.17,-.37,-21.62,.49),z(23.76)),
]);
const frontClock=hull([
  ...ring3(rect(-21.43,-.42,-21.20,.52),z(19.51)),
  ...ring3(rect(-23.19,-.43,-21.79,.53),z(22.00)),
  ...ring3(rect(-23.05,-.42,-21.82,.52),z(23.17)),
]);

const [tx,ty]=[1.13,-.33];
const oct=r=>Array.from({length:8},(_,i)=>{
  const a=Math.PI/8+i*Math.PI/4;
  return [tx+r*Math.cos(a),ty+r*Math.sin(a)];
});
function molding(r1,r2,z0,z1,z2) {
  return hull([...ring3(oct(r1),z(z0)),...ring3(oct(r2),z(z1)),...ring3(oct(r2),z(z2))]);
}
const tower=prism(oct(1.87),z(17.54),z(26.29));
const lowerWalk=molding(1.84,2.18,25.69,26.35,26.57);
const lowerLantern=prism(oct(1.77),z(26.40),z(28.53));
const upperWalk=molding(1.75,2.00,28.17,28.74,28.96);
const upperLantern=prism(oct(1.56),z(28.89),z(30.58));
const pearCrown=hull([
  ...ring3(oct(1.49),z(30.43)),...ring3(oct(1.65),z(30.93)),
  ...ring3(oct(1.56),z(31.52)),...ring3(oct(1.05),z(32.27)),
  [tx,-.47,z(33.35)],
]);

function windowNiche([x,y],[nx,ny],width,sill,spring,rise,depth,pointed=true) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring]];
  if(pointed) {
    section.push([r*.64,spring+rise*.56],[0,spring+rise],[-r*.64,spring+rise*.56]);
  } else {
    for(let i=1;i<6;i++) {
      const t=i*Math.PI/6;
      section.push([r*Math.cos(t),spring+rise*Math.sin(t)]);
    }
  }
  section.push([-r,spring]);
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,2.15*(depth+.23))]);
}
function oculus([x,y],[nx,ny],r,nap) {
  const ring=(d,rad,drop)=>circle([0,nap-drop],rad,22)
    .map(([s,h])=>[x+nx*d-ny*s,y+ny*d+nx*s,z(h)]);
  return hull([...ring(.23,r,0),...ring(-.31,.91*r,1.16)]);
}

function passage([nx,ny],width,sill,spring,apex) {
  const w=width/2;
  const section=[[-w,sill],[w,sill],[w,spring],[w*.67,spring+(apex-spring)*.38],
    [0,apex],[-w*.67,spring+(apex-spring)*.38],[-w,spring]];
  return hull([-2.20,2.20].flatMap(d=>section.map(([s,h])=>[
    tx+nx*d-ny*s,ty+ny*d+nx*s,z(h),
  ])));
}
const openings=[];
for(const axis of [[1,0],[0,1]]) {
  openings.push(
    passage(axis,1.08,26.74,27.23,28.24),
    passage(axis,.98,29.03,29.42,30.36),
    passage(axis,1.04,30.75,31.16,32.37),
  );
}
for(let i=0;i<4;i++) {
  const a=Math.PI/4+i*Math.PI/2;
  const n=[Math.cos(a),Math.sin(a)];
  for(const [r,lo,hi] of [[1.63,26.76,28.09],[1.44,29.05,30.18]]) {
    openings.push(windowNiche([tx+r*n[0],ty+r*n[1]],n,.88,lo,hi-.32,.32,.18,true));
  }
}

function dormer([x,y],width,frontNap,topNap) {
  const w=width/2;
  const shape=[[-w,frontNap-1.10],[w,frontNap-1.10],[w,topNap-.65],[0,topNap],[-w,topNap-.65]];
  const ring=(d,offset)=>shape.map(([s,h])=>[x+d,y+s,z(h+offset)]);
  return hull([...ring(0,0),...ring(-1.32,.42)]);
}
const dormers=[
  dormer([15.65,-.88],1.08,20.32,22.69),
  dormer([-2.90,-.36],1.08,21.50,23.59),
];
const details=[
  oculus(facade,[-1,0],1.34,18.33),
  ...[-2.65,2.75].map(y=>windowNiche([-22.05,y],[-1,0],2.20,6.78,13.20,.95,.58,false)),
  ...[-4.77,4.99].map(y=>windowNiche([-22.10,y],[-1,0],.93,9.75,12.50,.48,.38,false)),
  windowNiche([-22.34,.04],[-1,0],1.85,1.81,4.50,.81,.56,false),
  ...[-18.71,-14.32,-9.91,-5.75].flatMap(x=>[
    windowNiche([x,-5.55-.018*(x+21.20)],[0,-1],1.67,4.79,12.00,1.72,.51),
    windowNiche([x,5.43],[0,1],1.71,5.00,12.00,1.59,.48),
  ]),
  ...[-1,1].map(s=>windowNiche([1.13,s===1?12.75:-12.19],[0,s],
    2.67,4.60,17.90,2.10,.54)),
  windowNiche([.83,-12.16],[0,-1],1.40,1.56,3.30,.53,.45),
  ...[8.62,13.04].flatMap(x=>[
    windowNiche([x,-5.91-.017*(x-6.44)],[0,-1],2.05,5.29,11.50,1.72,.53),
    windowNiche([x,5.27],[0,1],2.02,5.32,11.50,1.69,.51),
  ]),
  windowNiche([17.16,-5.36],[.38,-.93],1.99,5.28,11.48,1.63,.55),
  windowNiche([19.76,-3.36],[.78,-.63],1.93,5.31,11.51,1.68,.54),
  windowNiche([20.69,-.48],[1,0],1.86,5.35,11.50,1.69,.54),
  windowNiche([19.90,2.46],[.85,.54],1.94,5.29,11.49,1.62,.53),
  windowNiche([17.24,4.81],[.36,.93],1.99,5.31,11.48,1.64,.52),
  windowNiche([20.69,-.49],[1,0],1.31,1.55,3.59,.41,.42,false),
  oculus([tx+1.716,ty],[1,0],.61,24.83),
  oculus([tx-1.716,ty],[-1,0],.61,24.83),
  ...[[-1,0],[0,1],[1,0],[0,-1]].flatMap(n=>[22.38,23.63].map(h=>
    windowNiche([tx+1.71*n[0],ty+1.71*n[1]],n,.55,h,h+.64,.34,.19))),
];

const model=union([shell,...ribs,portalFrame,frontTop,frontClock,tower,lowerWalk,lowerLantern,
  upperWalk,upperLantern,pearCrown,...dormers]).subtract(union([...openings,...details]));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==9||parts.length!==1) {
  throw new Error('Verwacht één volume met twaalf open velden in de dakruiter: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'Oosterkerk (Hoorn)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-24,-8],[-24,-4],[-25,0],[-24,4],[-24,8],[-12,10],[-10,11],[-6,17],
      [-2,17],[2,17],[5,15],[17,8],[20,7],[23,5],[24,1],[24,-3],[22,-7],[16,-9],
      [12,-12],[9,-14],[4,-15],[0,-15],[-5,-15],[-22,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0405100000551215'],
    description:'Laatgotische kruiskerk met vroegzeventiende-eeuwse renaissancegevel, vijfzijdig koor en open peervormige dakruiter.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:22.78,choirRidgeNapM:22.90,
      lanternTipNapM:33.35,bagFootprintM2:687.24},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/22399',
      'https://www.oosterkerkhoorn.nl/',
      'https://onh.nl/verhaal/oosterkerk-in-hoorn',
      'https://www.openmonumentendag.nl/monument/ooster-of-sint-anthoniuskerk/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551215',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
