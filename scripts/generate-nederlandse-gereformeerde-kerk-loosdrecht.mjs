// Afscheidingskerk en geschakelde achterbouw, Oud-Loosdrechtsedijk 122–124.
import { downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug='nederlandse-gereformeerde-kerk-loosdrecht';
const origin=[134730,468838];
const angle=62.75*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=0;
const base=-.92;

function roofed(plan,planes,z0=base) {
  let solid=prism(plan,z0,15);
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-c/n);
  }
  return solid;
}

const front=-16.46;
const rear=3.25;
const right=.06;
const left=8.02;
const navePlanes=[[.006,.938,4.207],[-.010,-.956,12.229]];
const nave=roofed(rect(front,right,rear,left),navePlanes);

// De boeiboorden blijven visueel aanwezig; hun onderzijde loopt schuin naar de muur.
const eaves=roofed(rect(front-.20,right-.18,rear+.19,left+.18),navePlanes,3.54);
const bevels=[
  [-1,0,front,3.76],[1,0,rear,3.76],[0,-1,right,3.78],[0,1,left,4.08],
];
let printableEaves=eaves;
for (const [nx,ny,edge,eaveHeight] of bevels) {
  const horizontal=nx||ny;
  const a=nx*1.35, b=ny*1.35;
  const c=eaveHeight-1.35*horizontal*edge;
  const n=Math.hypot(a,b,1);
  printableEaves=printableEaves.trimByPlane([-a/n,-b/n,1/n],c/n);
}

const lowerLink=prism([
  [3.10,.11],[3.10,-.74],[4.30,-.74],[4.30,-.61],[11.09,-.61],
  [11.09,7.89],[3.20,7.89],[3.20,8.02],[2.99,8.02],[2.99,.11],
],base,3.10);
const upperLink=roofed(rect(3.08,1.10,7.45,7.92),[[-.013,.007,3.922]]);
const dwelling=roofed(rect(4.12,-11.07,11.21,-.54),[
  [.494,-.004,3.20],[-.579,.006,12.282],
]);
const chimney=prism(rect(7.84,-1.62,8.75,-.67),6.8,8.40);

function pier(x,y,nx,ny,width,reach,top) {
  return hull([[-.16,base],[reach,base],[reach,top-.25],[-.18,top]].flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
}

const pilasters=[
  pier(front,.51,-1,0,.92,.17,4.05),
  pier(front,7.57,-1,0,.92,.17,4.38),
  pier(front,3.04,-1,0,.92,.24,3.34),
  pier(front,5.04,-1,0,.92,.24,3.34),
];
for (const x of [-12.53,-8.60,-4.67,-.74]) {
  pilasters.push(pier(x,right,0,-1,.91,.12,4.13));
  pilasters.push(pier(x,left,0,1,.91,.12,4.32));
}

const portal=roofed(rect(front-.25,2.50,front+.18,5.59),[
  [0,.49,2.63],[0,-.49,6.59],
],3.08);
const portalBevelZ=3.24;
const normal=Math.hypot(1.37,1);
const pediment=portal.trimByPlane([1.37/normal,0,1/normal],(portalBevelZ+1.37*front)/normal);

function recess([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const shape=[[-width/2,sill],[width/2,sill],...Array.from({length:7},(_,i)=>[
    width/2*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,h-(i>=2?drop:0),
  ]);
  return hull([...ring(.24,0),...ring(-depth,1.73*(depth+.24))]);
}
function oculus() {
  const ring=(x,top,radius)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [x,4.03+radius*Math.cos(a),top+radius*Math.sin(a)];
  });
  return hull([...ring(front-.25,5.93,.51),...ring(front+.24,5.40,.43)]);
}
const relief=[
  recess([front,4.035],[-1,0],1.28,.13,2.66,.57,.37),
  recess([front,1.71],[-1,0],1.25,1.04,3.59,.61,.38),
  recess([front,6.36],[-1,0],1.25,1.04,3.73,.61,.38),
  recess([-14.36,left],[0,1],1.09,.12,2.50,.50,.33),
  oculus(),
];
// Aan de rechterzijde zijn de twee voorste traveeën blind.
for (const x of [-6.65,-2.72,1.20]) {
  relief.push(recess([x,right],[0,-1],1.10,1.23,3.32,.53,.35));
}
for (const x of [-10.55,-6.62,-2.69,1.24]) {
  relief.push(recess([x,left],[0,1],1.10,1.20,3.53,.52,.33));
}
for (const x of [6.11,9.42]) {
  relief.push(recess([x,-11.07],[0,-1],1.11,3.06,5.11,.03,.27));
}
for (const y of [-8.80,-6.16,-3.39]) {
  relief.push(recess([4.12,y],[-1,0],1.10,2.42,4.33,.03,.26));
}

const model=union([nave,printableEaves,lowerLink,upperLink,dwelling,chimney,pediment,...pilasters])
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
    name:'Nederlandse Gereformeerde Kerk (Loosdrecht)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-19,-2],[-19,1],[-19,4],[-19,7],[-19,9],[-15,10.5],[-12,10.5],[-9,10.5],
      [-6,10.5],[-3,10.5],[0,9.5],[13,7.5],[13,1.8],[13,-3.0],[13,-9.5],[1,-10],[0,-3.3],
      [-3,-2.5],[-6,-2.5],[-9,-2.5],[-12,-2.5],[-15,-2.5]],
    replacesBuildings:['NL.IMBAG.Pand.1696100000003862'],
    description:'Afscheidingskerk in Oud-Loosdrecht met rondboogvensters, gepleisterde voorgevel, zadeldak en geschakelde achterbouw.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:8.21,highestNapM:8.40,bagFootprintM2:298.04},
    sources:[
      'https://ngkloosdrecht.nl/onze-gemeente/voorstellen/4-het-kerkgebouw',
      'https://www.wijdemeren.nl/nl/monumenten/Documenten/Lijst-van-monumenten.pdf#page=6',
      'https://www.pkn-gereformeerdekerkloosdrecht.nl/inhoud/kerken_in_zicht_2013.pdf#page=5',
      'https://commons.wikimedia.org/wiki/File:Oud_Loosdrecht_-_Ned_Gereformeerde_Kerk.JPG',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000003862',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
