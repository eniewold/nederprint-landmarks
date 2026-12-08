import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='witte-kerk-noordwijkerhout';
const origin=[93968,475322];
const angle=.21*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=3.52;
const base=-.66;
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



const longRoof=[[0,-1.617,14.338],[.001,1.634,17.312]];
const nave=roofed([[-16.12,-5.73],[5.49,-5.63],[5.44,3.85],[-16.08,3.96]],longRoof);
const choir=roofed(rect(5.33,-4.71,16.24,2.92),longRoof);
const easternGable=roofed(rect(16.00,-4.73,16.37,2.94),[[0,-1.617,14.53],[.001,1.634,17.51]]);
const westFront=roofed([[-16.67,1.03],[-16.12,-5.73],[-15.72,-5.71],[-15.72,3.94],[-16.10,3.96]],
 [[0,-1.617,14.49],[.001,1.634,17.47]]);
const northernEntry=roofed(rect(-5.49,3.75,-2.74,5.64),[[-.812,.091,3.74],[.819,-.048,11.318]]);
const towerFoot=rect(-16.63,-3.18,-12.38,1.60);
const towerTop=rect(-16.52,-3.06,-12.47,1.49);
const spireFoot=rect(-16.43,-3.015,-12.51,1.43);
const cx=-14.69,cy=-.87;
function ring(r){
 return Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
}
const tower=taper(towerFoot,towerTop,groundNap+base,20.86);
const rim=taper(towerTop,rect(-16.65,-3.19,-12.32,1.61),20.50,20.95);
const transition=hull([...ring3(spireFoot,relative(20.92)),...ring3(ring(1.43),relative(23.08))]);
const spire=hull([...ring3(ring(1.43),relative(23.08)),[cx,cy,relative(35.92)]]);
const buttresses=[];
for(const [x,y,side] of [[8.65,-4.71,-1],[12.25,-4.71,-1],[15.84,-4.71,-1],[8.65,2.90,1],[12.25,2.90,1],[15.85,2.90,1]]){
 const p=rect(x-.39,Math.min(y-.08,y+side*.92),x+.39,Math.max(y+.08,y+side*.92));
 const knee=rect(x-.33,y-.19,x+.33,y+.19);
 buttresses.push(taper(p,knee,groundNap+base,10.19));
}
for(const y of [-4.33,2.51]){
 buttresses.push(taper(rect(16.07,y-.38,17.17,y+.38),rect(16.09,y-.35,16.53,y+.35),groundNap+base,10.02));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}
function roundCut(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:16},(_,i)=>{
 const a=i*Math.PI/8,u=r*Math.cos(a);
 return [-.40,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(z+r*Math.sin(a)-1.12*(d+.40))]);
 }).flat());
}
const cuts=[pointed(-16.52,-.89,0,1,1,0,1.83,3.38,6.65,.67),
 archedRecess(-16.56,-.88,0,1,1,0,.62,8.48,10.70,.52)];
for(const y of [-3.88,2.25])cuts.push(roundCut(-16.15,y,0,1,1,0,6.35,.49,.48));
for(const [x,y,tx,ty,ix,iy] of [[-16.58,-.91,0,1,1,0],[-12.42,-.91,0,1,-1,0],[-14.64,-3.10,1,0,0,1],[-14.64,1.53,1,0,0,-1]]){
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.30,17.64,20.36,.71));
}
for(const x of [-12.03,-9.13,-6.11,-3.06,.02,3.04]){
 cuts.push(archedRecess(x,-5.67,1,0,0,1,.95,5.00,7.77,.52));
 if(x< -5.6 || x> -2.45)cuts.push(archedRecess(x,3.92,1,0,0,-1,.95,5.00,7.64,.52));
}
for(const x of [6.92,10.47,14.09]){
 cuts.push(pointed(x,-4.71,1,0,0,1,1.72,5.98,10.28,.55));
 cuts.push(pointed(x,2.92,1,0,0,-1,1.74,6.02,10.49,.53));
}
cuts.push(archedRecess(-4.10,5.64,1,0,0,-1,1.10,3.42,5.91,.54));
const detailed=union([nave,choir,easternGable,westFront,northernEntry,tower,rim,transition,spire,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Witte Kerk (Noordwijkerhout)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-17.63,-6.13],[-17.64,-4.97],[-17.82,-2.68],[-17.81,-.56],[-17.53,1.12],[-17.31,3.42],
  [-11.47,-6.7],[-7.44,-6.62],[-3.68,-6.65],[1.45,-6.50],[4.32,-6.52]],
 replacesBuildings:['NL.IMBAG.Pand.0576100000007754'],
 description:'Witte middeleeuwse kerktoren en schip met een slanke naaldspits, een lager zijportaal en het in 1986 herbouwde bakstenen koor.',
 realWorld:{address:'Dorpsstraat 7, Noordwijkerhout',monument:30770,construction:'middeleeuws; koor herbouwd in 1986',groundNapM:groundNap,ahnTopNapM:36.586,bagFootprintM2:301.493},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30770','https://www.openmonumentendag.nl/monument/nh-witte-kerk/',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0576100000007754','https://www.ahn.nl/ahn-viewer'],
}});
