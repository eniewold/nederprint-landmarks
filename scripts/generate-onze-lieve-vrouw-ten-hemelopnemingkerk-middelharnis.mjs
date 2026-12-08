import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='onze-lieve-vrouw-ten-hemelopnemingkerk-middelharnis';
const origin=[70038,419546];
const angle=19.45*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.14;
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



const nave=roofed([[-16.15,-5.11],[16.01,-5.05],[16.03,6.51],[-16.07,6.55]],
 [[.005,-.756,14.253],[0,.761,13.428],[-.983,-.002,25.331],[.744,.004,21.334]]);
const rectoryLink=roofed(rect(-15.21,-7.07,-9.34,-5.02),
 [[.033,-1.035,4.798],[.98,-.014,24.411]]);
const sacristy=roofed(rect(1.96,-7.74,6.34,-4.88),[[.032,.326,6.534]]);
const x=-14.93,y=.47;
const towerFoot=rect(-16.63,-1.19,-13.21,2.13);
const shaft=prism(towerFoot,base,relative(17.09));
const spireFoot=rect(x-1.42,y-1.42,x+1.42,y+1.42);
const spire=hull([...ring3(spireFoot,relative(16.79)),[x,y,relative(25.57)]]);
const gables=[];
const eave=16.78, ridge=18.94;
for(const [sx,sy] of [[-1,0],[1,0],[0,-1],[0,1]]){
 const [tx,ty]=[-sy,sx], gradient=1.30;
 const f=tx*x+ty*y;
 const outline=(side,inner,outer)=>[[side,inner],[-side,inner],[-side,outer],[side,outer]]
    .map(([u,d])=>[x+tx*u+sx*d,y+ty*u+sy*d]);
 const face=sy?1.66:1.70;
 gables.push(taper(outline(1.50,.90,face-.18),outline(1.70,.90,face+.09),eave-.51,eave+.03));
 gables.push(roofed(outline(1.65,.88,face+.07),[[gradient*tx,gradient*ty,ridge-gradient*f],
   [-gradient*tx,-gradient*ty,ridge+gradient*f]],relative(eave+.015)));
}
const entry=prism(rect(-16.80,-.92,-16.29,1.88),base,relative(6.11));
const entryCornice=taper(rect(-16.78,-.91,-16.40,1.87),rect(-16.97,-1.09,-16.35,2.04),5.87,6.17);
function oculus(x0,y0,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:16},(_,i)=>{
 const a=i*Math.PI/8,u=r*Math.cos(a);
 return [-.27,depth].map(d=>[x0+tx*u+ix*d,y0+ty*u+iy*d,relative(z+r*Math.sin(a)-1.12*(d+.27))]);
 }).flat());
}
const cuts=[archedRecess(-16.80,.47,0,1,1,0,1.76,1.20,5.06,.65)];
for(const u of [-.03,.96]){
 cuts.push(archedRecess(-16.63,u,0,1,1,0,.60,6.82,8.66,.35));
}
for(const [sx,sy] of [[-1,0],[1,0],[0,-1],[0,1]]){
 const [tx,ty]=[-sy,sx];
 cuts.push(archedRecess(x+1.70*sx,y+1.66*sy,tx,ty,-sx,-sy,1.50,12.58,15.46,.53));
 if(sx<0)cuts.push(oculus(x+1.69*sx,y+1.68*sy,tx,ty,-sx,-sy,17.69,.49,.42));
}
for(const u of [-3.47,3.98]){
 cuts.push(archedRecess(-16.12,u,0,1,1,0,1.55,3.41,7.88,.52));
}
for(const u of [-10.54,-5.60,-.70,4.19,9.12]){
 cuts.push(archedRecess(u,6.53,1,0,0,-1,1.62,3.38,8.22,.55));
}
for(const u of [-6.91,-2.14,8.49,12.46]){
 cuts.push(archedRecess(u,-5.055,1,0,0,1,1.55,3.38,8.00,.54));
}
const detailed=union([nave,rectoryLink,sacristy,shaft,spire,entry,entryCornice,...gables]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Onze-Lieve-Vrouw-ten-Hemelopnemingkerk (Middelharnis)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-18.02,-4.09],[-18.1,-1.80],[-18.37,.52],[-18.0,2.68],[-17.85,5.38],[-10.7,7.52],[-6.72,7.54],[-2.40,7.54],[2.25,7.56],[7.2,7.55],[11.3,7.54]],
 replacesBuildings:['NL.IMBAG.Pand.0559100000007031'],
 description:'Waterstaatskerk aan de Langeweg met rondboogvensters, vier frontalen, slanke naaldspits en lagere sacristie.',
 realWorld:{address:'Langeweg 50, Middelharnis',construction:'1831–1832',groundNapM:groundNap,ahnTopNapM:24.381,bagFootprintM2:397.134},
 sources:['https://deheiligefamilie.nl/kerkwijken/o-l-v-hemelvaart-middelharnis/','https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_ten_Hemelopneming_(Middelharnis)',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000007031','https://www.ahn.nl/ahn-viewer'],
}});
