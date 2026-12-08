import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='bartholomeuskerk-schoonhoven';
const angle=-2.65*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=3.35;
const base=-.69;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(22)));
}

const roof=[[.027,-1.331,12.55],[.008,1.372,14.843]];
const nave=roofed([[-5.66,-2.97],[-2.85,-3.04],[-2.83,-3.74],[7.49,-3.83],
 [7.54,2.85],[-5.32,2.98]],roof);
const choir=roofed([[-6.67,-1.96],[-5.59,-3.02],[-3.57,-2.98],[-3.56,2.04],
 [-5.32,2.05],[-5.33,1.45],[-6.63,.25]],
 [[.508,-1.166,12.851],[.482,1.296,14.991],[1.288,.009,17.515]]);
const gable=roofed(rect(6.91,-3.84,7.53,2.92),roof.map(([a,b,c])=>[a,b,c+.16]));
const choirAnnex=roofed(rect(-5.34,1.73,.80,3.10),[[-.025,2.063,5.451],[0,-.17,12.01]]);
const transept=roofed(rect(.70,1.79,4.69,2.94),[[.001,.964,8.993],[0,-1.01,14.63]]);

const pastory=roofed([[-5.32,2.81],[7.54,2.79],[6.99,4.25],[6.97,7.83],[-5.27,8.16]],
 [[.010,-.018,12.052],[1.876,.105,15.814],[-2.331,.065,24.872]]);
const dormer=roofed(rect(5.52,5.08,6.42,6.59),[[0,1.23,5.70],[0,-1.19,20.26],[0,0,12.68]]);

const tx=6.14,ty=2.53;
const towerRing=(r)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [tx+r*Math.cos(a),ty+r*Math.sin(a)];
});
const towerBase=towerRing(1.33);
const belfry=prism(towerBase,base,relative(14.55));
const cornice=hull([...ring3(towerRing(1.27),relative(14.25)),...ring3(towerRing(1.48),relative(14.61))]);
const spire=hull([...ring3(towerRing(1.40),relative(14.57)),...ring3(towerRing(.97),relative(15.27)),
 [tx,ty,relative(17.68)]]);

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

const cuts=[];
for(const [y,width,hi] of [[-2.61,.85,10.48],[-.82,1.31,12.24],[.89,.85,10.48]]){
 cuts.push(archedRecess(7.54,y,0,1,-1,0,width,6.84,hi,.57));
}
cuts.push(archedRecess(7.54,-.84,0,1,-1,0,1.66,3.17,5.94,.76));
for(const [x,y,tx,ty,ix,iy] of [[-6.64,-.83,0,1,1,0],[-5.83,-2.73,.71,-.70,.70,.71],[-5.93,.89,.73,.68,.68,-.73]]){
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,.97,5.77,9.87,.49));
}
for(const x of [-2.08,.24,2.59,4.84])cuts.push(archedRecess(x,-3.81,1,0,0,1,1.04,5.20,9.18,.58));
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(tx+1.23*c,ty+1.23*s,-s,c,-c,-s,.52,12.25,14.24,.40));
}
for(const y of [5.06,6.57]){
 cuts.push(archedRecess(7.00,y,0,1,-1,0,.91,4.45,7.08,.60));
 cuts.push(archedRecess(7.00,y,0,1,-1,0,.94,7.66,10.28,.53));
}

const detailed=union([nave,choir,gable,choirAnnex,transept,pastory,dormer,
 belfry,cornice,spire]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Bartholomeüskerk (Schoonhoven)',origin:[118390,439863],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[8.86,-4.50],[8.93,-3.12],[8.89,-1.68],[8.91,-.21],[8.95,1.31],[8.92,2.85],[8.88,4.25],[8.85,5.85]],
 replacesBuildings:['NL.IMBAG.Pand.0608100001225361','NL.IMBAG.Pand.0608100001226369'],
 description:'Voormalige Oud-Katholieke Bartholomeüskerk aan Wal 30 met achthoekig torentje en aangebouwde pastorie op nummer 32.',
 realWorld:{address:'Wal 30–32, Schoonhoven',construction:'1905 (kerk), 1903 volgens BAG (pastorie)',
 groundNapM:groundNAP,ahnTopNapM:17.437,bagFootprintM2:151.701,organMonument:525035},
 sources:['https://oudkatholiek.nl/kerkplek/schoonhoven/','https://monumentenregister.cultureelerfgoed.nl/monumenten/525035',
 'https://www.fundainbusiness.nl/religieus/schoonhoven/object-80034157-wal-30/print/',
 'https://commons.wikimedia.org/wiki/Category:Oud-Katholieke_kerk,_Schoonhoven',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0608100001225361',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0608100001226369','https://www.ahn.nl/ahn-viewer'],
}});
