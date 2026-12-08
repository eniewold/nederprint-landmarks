import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='op-hodenpijl-schipluiden';
const angle=12.38*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-.81;
const base=-.68;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes){
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(30)));
}
function tapered(a,b,z0,z1){
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const roof=[[-.008,.529,8.036],[0,-.504,17.086]];
const nave=roofed(rect(.47,2.045,25.51,14.89),roof);
const rearHall=roofed(rect(-3.68,6.20,3.54,11.56),[...roof,[.518,.017,10.718]]);
const forwardWall=roofed(rect(24.67,1.98,25.55,14.96),roof.map(([a,b,c])=>[a,b,c+.20]));
const baseContour=[[-24.98,-13.86],[-20.96,-13.85],[-20.96,-14.40],[-7.23,-14.38],
 [-7.25,-2.20],[-7.62,-2.20],[-7.62,2.07],[.89,2.045],[.89,14.89],
 [-3.67,14.90],[-3.67,15.79],[-9.70,15.75],[-15.56,13.72],[-19.32,10.59],
 [-22.25,5.63],[-23.06,1.84],[-23.05,-2.81],[-24.98,-2.81]];
const lowWing=roofed(baseContour,[[.023,-.024,3.94]]);
const rearSouth=roofed(rect(-10.07,2.06,1.09,8.67),[[-.003,.414,2.809],[.005,-.501,8.571]]);
const rearNorth=roofed(rect(-10.24,8.47,-3.39,12.87),[[.005,-.678,12.836],[0,.651,-1.435]]);
const meetingRoom=roofed(rect(-3.64,11.31,.86,14.88),[[-.004,-.435,10.494]]);
const pastoryFront=roofed(rect(-20.96,-14.40,-7.23,-1.83),
 [[1.212,.027,33.614],[-1.192,-.021,-.468]]);
const pastoryCross=roofed(rect(-20.95,-14.40,-7.28,-1.80),
 [[-.015,.656,17.083],[.013,-.64,6.944]]);
const pastoryFrontGable=roofed(rect(-9.45,-10.07,-7.20,-6.49),
 [[.110,-1.785,-2.112],[.080,1.802,27.47]]);
const pastoryGableW=roofed(rect(-20.96,-14.43,-14.10,-8.04),
 [[1.212,.027,33.77],[-1.235,-.023,-9.80],[0,1.91,39.65]]);
const pastoryGableS=roofed(rect(-13.71,-14.43,-7.23,-8.01),
 [[1.247,-.003,24.965],[-1.192,-.021,-.32],[0,1.91,39.68]]);
const veranda=roofed(rect(-24.98,-13.86,-20.69,-2.8),[[.70,0,22.17],[0,0,7.44]]);

const towerFoot=rect(21.54,6.94,25.98,10.70);
const towerTop=rect(21.65,7.01,25.86,10.95);
const pier=tapered(towerFoot,towerTop,groundNAP+base,15.14);
const plinth=tapered(rect(21.76,7.14,25.70,10.81),rect(21.55,6.89,25.94,11.00),14.84,15.36);
const lanternX=23.69,lanternY=8.91;
const ring=(r,k=1)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;
 return [lanternX+Math.cos(a)*r,lanternY+Math.sin(a)*r*k];
});
const lantern=prism(ring(1.51),relative(15.20),relative(19.43));
const dome=hull([...ring3(ring(1.51),relative(19.26)),...ring3(ring(1.67),relative(19.63)),
 ...ring3(ring(1.35),relative(20.24)),...ring3(ring(.80),relative(20.61)),[lanternX,lanternY,relative(20.90)]]);

const pilasters=[];
for(const [y,side,start] of [[2.045,-1,1.21],[14.89,1,1.42]]){
 for(let i=0;i<7;i++){
  const x=start+3.20*i;
  const foot=rect(x-.28,Math.min(y+.15*side,y+.53*side)-.25,x+.28,Math.max(y+.15*side,y+.53*side)+.25);
  const top=rect(x-.24,y-.39,x+.24,y+.39);
  pilasters.push(tapered(foot,top,groundNAP+base,8.75));
 }
}
for(const y of [4.85,6.85,10.08,12.13]){
 pilasters.push(tapered(rect(25.28,y-.46,26.01,y+.46),rect(25.29,y-.39,25.95,y+.39),groundNAP+base,9.24));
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

function circularNiche(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:12},(_,step)=>{
  const a=step*Math.PI/6;
  return [-.32,depth].map(d=>[x+tx*r*Math.cos(a)+ix*d,y+ty*r*Math.cos(a)+iy*d,
   relative(z+r*Math.sin(a)-1.15*(d+.32))]);
 }).flat());
}
const cuts=[];
for(const [y,side,start] of [[2.045,-1,2.84],[14.89,1,3.04]]){
 for(let i=0;i<7;i++)cuts.push(archedRecess(start+3.20*i,y,1,0,0,-side,1.65,3.79,7.59,.66));
}
for(const [y,size] of [[5.86,1.33],[8.52,2.20],[11.28,1.33]]){
 cuts.push(archedRecess(26.02,y,0,1,-1,0,size,1.75,y===8.52?6.0:7.54,.92));
}
for(const [x,y,tx,ty,ix,iy] of [[25.88,8.92,0,1,-1,0],[23.74,7.00,1,0,0,1],[23.71,10.97,1,0,0,-1]]){
 cuts.push(circularNiche(x,y,tx,ty,ix,iy,14.12,.53,.58));
}
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(lanternX+1.41*c,lanternY+1.41*s,-s,c,-c,-s,.52,16.18,19.01,.50));
}
for(const y of [-12.87,-10.99,-8.15,-5.51,-3.65]){
 cuts.push(archedRecess(-7.23,y,0,1,-1,0,.91,2.15,5.08,.64));
 cuts.push(archedRecess(-7.23,y,0,1,-1,0,.91,5.61,8.10,.60));
}
for(const x of [-19.52,-17.65,-14.65,-11.23,-9.10]) {
 cuts.push(archedRecess(x,-14.4,1,0,0,1,.98,2.18,5.08,.62));
 cuts.push(archedRecess(x,-14.4,1,0,0,1,1.01,5.59,8.20,.56));
}

const detailed=union([nave,rearHall,forwardWall,lowWing,rearSouth,rearNorth,meetingRoom,
 pastoryFront,pastoryCross,pastoryFrontGable,pastoryGableW,pastoryGableS,veranda,
 pier,plinth,lantern,dome,...pilasters]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Op Hodenpijl (Schipluiden)',origin:[81742,444792],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[3.20,.50],[6.36,.51],[9.55,.50],[12.72,.50],[15.89,.52],[19.02,.52],[22.24,.52],[25.10,.48]],
 replacesBuildings:['NL.IMBAG.Pand.1842100000005024'],
 description:'Voormalige waterstaatskerk Sint-Jacobus met herbouwde koepellantaarn en verbonden pastorie en ontmoetingsruimte.',
 realWorld:{address:'Rijksstraatweg 21–22, Schipluiden',municipalMonument:'GM1842-136',construction:'1839–1840',groundNapM:groundNAP,
 ahnTopNapM:20.564,bagFootprintM2:875.925},
 sources:['https://ophodenpijl.nl/over-ons/fotos-video/','https://ophodenpijl.middendelfland.net/shows/kerk2/kerk2.htm',
 'https://ophodenpijl.middendelfland.net/shows/pastorie1/pastorie1.htm',
 'https://commons.wikimedia.org/wiki/Category:Oude_Jacobuskerk_(Schipluiden)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1842100000005024','https://www.ahn.nl/ahn-viewer'],
}});
