// St. Antonius van Paduakerk in Kortenhoef. +X loopt vanaf de toren naar het koor.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='st-antonius-van-paduakerk-kortenhoef';
const origin=[136647,472405];
const angle=-25.3*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.60;
const base=-.52;
const z=nap=>nap-groundNap;
const outline=[
  [-13.20,8.21],[-14.25,9.00],[-14.65,8.65],[-14.62,3.39],[-18.60,3.37],[-18.58,-1.80],
  [-16.08,-1.79],[-16.07,-3.19],[-15.56,-3.79],[-14.98,-3.79],[-14.99,-4.98],
  [-13.40,-6.53],[5.72,-6.50],[6.78,-7.29],[18.72,-7.27],[18.73,.06],[12.49,.07],
  [12.50,2.04],[10.57,3.89],[11.26,4.46],[10.68,5.00],[10.75,8.87],[7.03,8.88],
  [6.15,8.13],[4.93,8.06],[4.87,9.15],[4.21,10.07],[1.60,10.11],[.85,9.31],[.84,8.07],
];
const footprint=prism(outline,base,z(30));

function roofed(plan,planes) {
  let solid=prism(plan,base,z(24));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range=(x0,y0,x1,y1,planes)=>roofed(rect(x0,y0,x1,y1),planes);
const northSlope=[-.001,-1.508,21.718];
const southSlope=[.006,1.429,18.109];
const naveCentre=range(-14.63,-3.07,6.70,4.92,[[.004,1.654,12.614],[-.011,-1.605,16.044]]);
const lowerNave=range(-14.65,-6.72,6.22,8.26,[[.001,.025,9.00]]);
const bays=[];
for(const [x0,x1,left,right] of [
  [-14.75,-6.64,[1.507,-.005,29.696],[-1.537,.011,-1.245]],
  [-6.91,-.33,[1.608,-.008,20.159],[-1.615,.001,8.683]],
  [-.65,7.11,[1.602,.002,9.595],[-1.486,.005,18.958]],
]) {
  bays.push(
    range(x0,-6.71,x1,1.12,[left,right,southSlope]),
    range(x0,.85,x1,8.27,[left,right,northSlope]),
  );
}
const choir=roofed([
  [5.94,-3.39],[9.85,-3.44],[12.57,-1.59],[12.56,2.13],[10.60,4.01],[8.46,4.94],[5.94,4.94],
],[[.011,1.613,12.661],[-.027,-1.589,16.223],[-1.305,-.839,27.180],[-1.256,.932,24.955]]);
const southChapel=range(5.83,-7.34,11.78,-2.36,[[.013,.837,10.038],[.017,-.776,1.897],[-.890,-.016,13.872]]);
const northChapel=range(6.11,4.27,10.82,8.93,[[.016,-.926,12.410],[.022,.844,-.129],[-1.033,0,15.486]]);
const northPorch=roofed([
  [.80,7.72],[4.99,7.73],[4.89,9.23],[4.22,10.12],[1.60,10.14],[.84,9.33],
],[[ -.008,-1.514,18.943],[.011,1.05,-2.67]]);
const sacristyBase=range(9.46,-7.31,18.76,.12,[[.004,-.002,3.469]]);
const linkTower=range(16.24,-7.31,18.77,-3.33,[
  [.032,2.574,25.425],[2.683,.044,-35.954],[-.023,-2.622,-1.491],
]);
const northFrontBase=range(-14.69,3.24,-12.87,8.31,[[1.507,-.005,29.696],northSlope]);
const sidePorch=roofed([
  [-16.12,-1.62],[-13.55,-1.57],[-13.54,-6.44],[-14.99,-5.24],[-15.29,-3.71],[-16.07,-3.22],
],[[.654,.445,23.630],[-.750,.334,2.626]]);

function regular([cx,cy],radius,phase=Math.PI/8) {
  return Array.from({length:8},(_,i)=>{
    const a=phase+i*Math.PI/4;
    return [cx+radius*Math.cos(a),cy+radius*Math.sin(a)];
  });
}
const stairsCentre=[-14.94,-2.77];
const stairs=prism(regular(stairsCentre,1.32),base,z(12.37));
const stairsRoof=hull([
  ...ring3(regular(stairsCentre,1.22),z(12.07)),
  ...ring3(regular(stairsCentre,1.37),z(12.42)),[...stairsCentre,z(13.67)],
]);

const towerPlan=rect(-18.61,-1.80,-13.37,3.39);
const [tx,ty]=[-15.99,.80];
const tower=prism(towerPlan,base,z(18.87));
const cornice=hull([
  ...ring3(rect(-18.59,-1.78,-13.40,3.37),z(18.33)),
  ...ring3(rect(-18.78,-1.98,-13.20,3.56),z(18.78)),
  ...ring3(rect(-18.78,-1.98,-13.20,3.56),z(18.95)),
]);
const shoulder=regular([tx,ty],1.90);
const lowerSpire=hull([
  ...ring3(rect(-18.76,-1.96,-13.22,3.54),z(18.86)),...ring3(shoulder,z(21.33)),
]);
const upperSpire=hull([
  ...ring3(regular([tx,ty],1.86),z(21.23)),[-15.85,1.02,z(33.42)],
]);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  return hull([[-.24,base],[reach,base],[reach,z(knee)],[-.20,z(top)]].flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
}
const piers=[
  ...[-13.27,-6.88,-.39,5.83].flatMap(x=>[
    pier([x,-6.52],[0,-1],.93,.48,6.36,8.74),
    pier([x,8.07],[0,1],.93,.44,6.42,8.78),
  ]),
  pier([-18.48,-1.67],[-.69,-.72],.94,.62,14.00,15.43),
  pier([-18.47,3.25],[-.69,.72],.94,.62,14.00,15.46),
  pier([-13.52,3.30],[.66,.75],.93,.44,14.03,15.46),
  pier([12.39,1.96],[.73,.68],.92,.54,6.82,8.35),
];

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const section=[[-r,sill],[r,sill],[r,spring],[r*.67,spring+rise*.57],
    [0,spring+rise],[-r*.67,spring+rise*.57],[-r,spring]];
  const ring=(d,drop)=>section.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,2.15*(depth+.23))]);
}
function dormer(x,y) {
  const h=southSlope[0]*x+southSlope[1]*y+southSlope[2];
  const shape=[[-.50,-.62],[.50,-.62],[.50,.65],[0,1.13],[-.50,.65]];
  const ring=(d,shift)=>shape.map(([s,v])=>[x+s,y-d,z(h+v+shift)]);
  return hull([...ring(.12,0),...ring(-1.36,.41)]);
}
const dormers=[-10.14,-3.55,3.02].map(x=>dormer(x,-4.70));

const relief=[
  niche([-18.60,.79],[-1,0],2.20,.84,3.51,1.13,.53),
  niche([-18.60,.79],[-1,0],1.36,5.85,9.15,.88,.48),
  niche([-18.60,-.81],[-1,0],.72,6.27,8.74,.61,.29),
  niche([-18.60,2.33],[-1,0],.73,6.26,8.73,.61,.29),
  niche([-14.62,5.89],[-1,0],1.37,3.18,7.36,.95,.49),
  niche([-14.62,7.68],[-1,0],1.33,3.14,7.20,.94,.46),
  niche([12.50,1.01],[1,0],1.46,4.25,7.06,1.18,.49),
  niche([11.52,2.98],[.69,.72],1.41,4.21,7.08,1.12,.43),
  niche([9.07,4.48],[.35,.94],1.46,4.32,7.26,1.17,.43),
  niche([18.72,-2.75],[1,0],1.40,.64,2.64,.18,.37),
  niche([10.75,6.82],[1,0],1.12,1.37,3.26,.40,.37),
  niche([8.41,8.87],[0,1],1.18,1.14,3.02,.37,.35),
];
for(const x of [-11.16,-9.20,-4.55,-2.60,2.04,3.99]) {
  relief.push(niche([x,-6.52],[0,-1],1.48,2.43,6.83,1.13,.51));
  relief.push(niche([x,8.07],[0,1],1.46,2.52,6.90,1.12,.50));
}
for(const [x,y,nx,ny] of [[-18.60,ty,-1,0],[-13.37,ty,1,0],[tx,-1.80,0,-1],[tx,3.39,0,1]]) {
  for(const [index,s] of [-1.77,-.59,.59,1.77].entries()) {
    const p=[x-ny*s,y+nx*s];
    relief.push(niche(p,[nx,ny],.95,14.24,17.13,.70,index===1||index===2?.48:.31));
  }
  for(const s of [-1.27,0,1.27]) {
    relief.push(niche([x-ny*s,y+nx*s],[nx,ny],.74,11.76,13.28,.49,.28));
  }
}
for(const a of [-Math.PI,-3*Math.PI/4,-Math.PI/2]) {
  const n=[Math.cos(a),Math.sin(a)];
  relief.push(niche([stairsCentre[0]+1.21*n[0],stairsCentre[1]+1.21*n[1]],n,.78,9.55,11.01,.36,.25));
}

const shell=union([naveCentre,lowerNave,...bays,choir,southChapel,northChapel,northPorch,
  sacristyBase,linkTower,northFrontBase,sidePorch]).intersect(footprint);
const model=union([shell,tower,cornice,lowerSpire,upperSpire,stairs,stairsRoof,...piers,...dormers])
  .subtract(union(relief));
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
    name:'St. Antonius van Paduakerk (Kortenhoef)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-21,-9],[-21,-5],[-21,0],[-21,4],[-20,8],[-16,10],[-12,10],[-8,10],
      [-4,10],[0,11],[4,14],[8,14],[12,14],[17,9],[17,5],[17,-9],[12,-12],[8,-12],[4,-12],
      [0,-12],[-4,-12],[-8,-12],[-12,-12],[-16,-9]],
    replacesBuildings:['NL.IMBAG.Pand.1696100000006122'],
    description:'Neogotische driebeukige hallenkerk met dwarse beuktraveeën, ingesnoerde spits, traptoren en driezijdig koor.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:14.45,towerTipNapM:33.42,bagFootprintM2:473.02},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/17394',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/333064',
      'https://nederhorst-den-berg.protestantsekerk.net/agenda.aspx?lIntEntityId=397733',
      'https://www.archimon.nl/noordholland/kortenhoefantonius.html',
      'https://commons.wikimedia.org/wiki/Category:Sint_Antonius_Kerk,_Kortenhoef',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000006122',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
