// Hervormde kerk aan de Dorpsstraat in Markenbinnen. +X wijst naar het koor.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-kerk-markenbinnen';
const origin=[113944,504935];
const angle=10.19*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.56;
const base=-.67;
const z=nap=>nap-groundNap;

function roofed(plan,planes,z0=base) {
  let solid=prism(plan,z0,z(16));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const southPitch=[-.032,1.369,10.208];
const northPitch=[-.011,-1.269,10.413];
const hall=roofed([
  [-3.84,-4.08],[5.65,-4.02],[8.35,-1.34],[8.34,1.88],[5.30,4.40],[-3.83,4.33],
],[
  southPitch,northPitch,[-1.27,1.272,17.135],[-1.931,.238,20.784],[-1.314,-1.153,17.657],
]);
const porch=roofed([
  [-8.08,-1.04],[-3.72,-1.01],[-3.78,7.27],[-8.08,7.26],
],[
  [-.009,0,3.904],[-.011,-1.217,11.678],[-.006,1.09,4.21],
]);
const facade=roofed(rect(-4.02,-4.11,-3.69,4.36),[
  [-.032,1.369,10.46],[-.011,-1.269,10.66],[0,0,10.37],
]);

function buttress([x,y],[nx,ny],width,reach,knee=.22,top=4.46) {
  const shape=profile=>hull(profile.flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
  const stem=shape([[-.24,base],[.20,base],[.16,z(top-.11)],[-.19,z(top)]]);
  const lower=shape([[-.21,base],[reach,base],[reach,z(knee)],[.49,z(knee+.32)],[.07,z(knee+1.06)]]);
  return [stem,lower];
}
const piers=[];
for (const x of [-1.72,.79,3.28]) {
  piers.push(...buttress([x,-4.05],[0,-1],.91,.89,.23,4.42));
}
for (const x of [-1.87,.59,2.99]) {
  piers.push(...buttress([x,4.37],[0,1],.91,.79,.34,4.53));
}
piers.push(
  ...buttress([5.64,-4.00],[.34,-.94],.91,.87,.27,4.44),
  ...buttress([8.30,-1.47],[.85,-.52],.90,.86,.27,4.43),
  ...buttress([8.32,1.74],[.88,.47],.90,.80,.36,4.64),
  ...buttress([5.51,4.25],[.52,.85],.90,.80,.37,4.70),
);
for (const [y,top] of [[-3.63,5.25],[-1.09,8.35],[1.27,8.40],[3.90,5.48]]) {
  piers.push(...buttress([-3.97,y],[-1,0],.95,.37,.31,top));
}

const [tx,ty]=[-2.81,.03];
const lanternPlan=rect(-3.80,-.85,-1.76,.94);
const lantern=prism(lanternPlan,z(8.43),z(12.12));
const crownPlan=rect(-3.99,-1.03,-1.57,1.12);
const crown=hull([
  ...ring3(rect(-3.79,-.84,-1.77,.93),z(11.86)),
  ...ring3(crownPlan,z(12.21)),...ring3(crownPlan,z(12.30)),
  ...ring3(rect(tx-.63,ty-.59,tx+.63,ty+.59),z(12.44)),
]);
const apex=[-2.84,-.19,z(15.41)];
const spire=hull([
  ...ring3(rect(tx-.64,ty-.60,tx+.64,ty+.60),z(12.41)),apex,
]);

function recess([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],...Array.from({length:7},(_,i)=>[
    r*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const ring=(d,drop)=>shape.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.23,0),...ring(-depth,1.79*(depth+.23))]);
}
function dial([x,y],[nx,ny],nap) {
  const ring=(d,r,drop)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6, s=r*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+r*Math.sin(a)-drop)];
  });
  return hull([...ring(.20,.49,0),...ring(-.31,.48,.53)]);
}
const relief=[
  recess([-8.08,2.05],[-1,0],1.28,-.12,2.52,.06,.30),
  recess([-8.08,4.83],[-1,0],1.20,.95,2.56,.04,.30),
  recess([-5.78,-1.015],[0,-1],1.38,-.16,2.32,.08,.32),
  recess([-4.02,-1.88],[-1,0],.91,3.92,5.38,.43,.32),
  recess([-4.02,0],[-1,0],.95,6.03,7.47,.38,.32),
  recess([-4.02,2.18],[-1,0],.92,4.02,5.57,.43,.33),
  recess([6.91,-2.77],[.69,-.72],1.11,1.02,3.75,.48,.39),
  recess([8.35,.20],[1,0],1.03,1.10,3.73,.46,.39),
  recess([6.82,3.12],[.67,.75],1.16,1.10,3.76,.51,.40),
  dial([tx,-.85],[0,-1],10.32),
  dial([-4.02,.04],[-1,0],9.38),
];
for (const x of [-.47,2.03,4.48]) {
  relief.push(recess([x,-4.05],[0,-1],1.22,1.03,3.73,.50,.42));
}
for (const x of [-.62,1.83,4.13]) {
  relief.push(recess([x,4.38],[0,1],1.18,1.07,3.85,.49,.42));
}
// De oorspronkelijke open galmvelden krijgen een achterwand in de miniatuur.
for (const [x,y,nx,ny] of [
  [-3.80,ty,-1,0],[-1.76,ty,1,0],[tx,-.85,0,-1],[tx,.94,0,1],
]) {
  relief.push(recess([x,y],[nx,ny],.93,10.96,11.74,.19,.33));
}

const model=union([hall,porch,facade,lantern,crown,spire,...piers]).subtract(union(relief));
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
    name:'Hervormde kerk (Markenbinnen)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-8,-2.5],[-6,-2.5],[-1.5,-5.7],[.7,-5.7],[3.3,-5.7],[6.4,-5.7],
      [8.6,-4.3],[9.9,-2.8],[9.9,-.4],[9.8,2.7],[7.5,4.9],[5.9,6.1],[3,6.1],[1,6.1],
      [-1,6.1],[-3.3,6.8],[-5.5,8.15],[-7.5,8.15],[-9.2,6.7],[-9.2,4.2]],
    replacesBuildings:['NL.IMBAG.Pand.0365100000000567'],
    description:'Driezijdig gesloten zaalkerk uit 1704 met houten toren, rondboogvensters en lage houten entree.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:10.35,towerTipNapM:15.41,bagFootprintM2:137.49},
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/35860',
      'https://www.erfgoedalkmaar.nl/monumenten/verhalen-over-het-kerkje-van-markenbinnen/',
      'https://www.erfgoedalkmaar.nl/wp-content/uploads/sites/3/2021/03/20201230_kerkenvisieAlkmaartussenrapportage-web-DEF.pdf#page=65',
      'https://www.alkmaar.nl/trouwlocaties/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Markenbinnen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0365100000000567',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
