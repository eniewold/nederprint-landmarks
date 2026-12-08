import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='dorpskerk-leimuiden';
const origin=[106196,470876];
const angle=.63*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.20;
const base=-.72;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}



const nave=roofed([[-11.09,-16.08],[6.81,-16.13],[6.82,-5.80],[-11.05,-5.74]],
 [[.001,-1.325,-2.149],[-.002,1.319,26.858],[-1.463,-.006,15.128]]);
const gable=roofed(rect(-11.15,-16.09,-10.45,-5.74),
 [[.001,-1.325,-1.91],[-.002,1.319,27.10]]);
const annex=roofed([[6.74,-18.99],[11.94,-19],[12.02,17.80],[6.82,17.79],[6.70,-7.10]],
 [[.977,-.001,-3.62],[-.98,.002,14.818]]);
const towerFoot=rect(-12.03,-13.14,-8.12,-8.69);
const towerTop=rect(-12.03,-13.14,-8.12,-8.69);
const corniceRing=rect(-12.29,-13.42,-7.82,-8.40);
const squareTower=prism(towerFoot,base,relative(12.88));
const cornice=taper(towerTop,corniceRing,12.41,12.88);
const center=[-10.20,-10.94];
const ring=(r)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;
 return [center[0]+r*Math.cos(a),center[1]+r*Math.sin(a)];
});
const lanternWall=ring(1.22);
const lanternCap=ring(1.47);
const lantern=[
 prism(lanternWall,relative(12.54),relative(16.03)),
 taper(lanternWall,lanternCap,15.63,16.08),
 hull([...ring3(lanternCap,relative(16.08)),...ring3(ring(.95),relative(18.14)),[center[0],center[1],relative(22.58)]])
];
const pilasters=[];
for (const y of [-15.64,-13.04,-8.77,-6.14]){
 const x=y>-9.0&&y<-8.6 || y>-13.2&&y<-12.9 ? -12.02 : -11.10;
 const height=x<-11.5?11.60:6.26;
 pilasters.push(taper(rect(x-.14,y-.21,x+.20,y+.21),rect(x-.11,y-.20,x+.20,y+.20),groundNap+base,height));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.26,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.26))])));
}
const cuts=[pointed(-12.03,-10.92,0,1,1,0,1.98,-.02,4.27,.64),
 pointed(-11.10,-14.83,0,1,1,0,1.41,2.25,4.94,.61),
 pointed(-11.10,-7.05,0,1,1,0,1.41,2.25,4.94,.61)];
for (const x of [-8.26,-4.24,-.24,3.83]){
 cuts.push(pointed(x,-16.08,1,0,0,1,1.30,1.26,4.93,.48));
 cuts.push(pointed(x,-5.75,1,0,0,-1,1.30,1.28,4.76,.49));
}
const oculus=hull(Array.from({length:16},(_,i)=>{
 const a=i*Math.PI/8;
 return [-.27,.39].map(d=>[-12.03+d,-10.92+.64*Math.cos(a),relative(9.18+.64*Math.sin(a)-1.12*(d+.27))]);
}).flat());
cuts.push(oculus);
const clock=hull([[10.62,-.52],[10.62,.52],[11.68,.52],[11.68,-.52]].flatMap(([z,y],i)=>
 [-.23,.29].map(d=>[-12.03+d,-10.92+y,relative(i<2?z:z-1.13*(d+.23))])));
cuts.push(clock);
for (let i=0;i<8;i++){
 const a=i*Math.PI/4, c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(center[0]+1.13*c,center[1]+1.13*s,-s,c,-c,-s,.58,13.97,15.61,.29));
}
const detailed=union([nave,gable,annex,squareTower,cornice,...lantern,...pilasters]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Dorpskerk (Leimuiden)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-13.49,-15.08],[-13.33,-12.84],[-13.37,-10.6],[-13.26,-8.41],[-13.39,-6.18],[-8.75,-17.29],[-4.74,-17.25],[-1.33,-17.36],[2.30,-17.44]],
 replacesBuildings:['NL.IMBAG.Pand.1884100000007223'],
 description:'Bakstenen zaalkerk met deels ingebouwde westtoren, achtkante lantaarn, naaldspits en lage aanbouw aan de koorzijde.',
 realWorld:{address:'Dorpsstraat 49, Leimuiden',monument:25731,construction:'1805; ingewijd 1806',groundNapM:groundNap,ahnTopNapM:20.440,bagFootprintM2:379.546},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/25731','https://pgleimuiden.nl/geschiedenis-dorpskerk/',
  'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/25731','https://commons.wikimedia.org/wiki/File:Leimuiden_kerk.jpg',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000007223','https://www.ahn.nl/ahn-viewer'],
}});
