import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='lindtse-kerk-zwijndrecht';
const angle=3.98*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-.38;
const base=-.71;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(29)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const navePlanes=[[.004,-.603,6.655],[.003,.615,13.223]];
const nave=roofed([[-12.38,-9.98],[7.60,-9.99],[7.60,-.79],[-1.40,2.38],[-13.79,2.37],[-14.12,1.31],
 [-14.04,-3.04],[-12.36,-3.10]],navePlanes);
const gableEast=roofed(rect(7.16,-9.96,7.80,-.87),
 navePlanes.map(([a,b,c])=>[a,b,c+.36]));
const gableWest=roofed(rect(-12.28,-9.98,-11.78,-7.40),
 navePlanes.map(([a,b,c])=>[a,b,c+.28]));
const northPortal=roofed([[-14.87,-2.99],[-11.87,-2.99],[-11.86,2.18],[-13.79,2.18],[-14.87,1.35]],
 [[.684,-.006,15.381],[.004,-.603,6.64]]);
const vestry=roofed([[7.09,-9.52],[15.28,-9.52],[15.28,6.11],[12.98,6.12],[12.98,7.88],[7.09,7.88]],
 [[.014,-.006,3.049]]);
const northWing=roofed([[-3.82,4.90],[-1.43,3.94],[-1.43,2.12],[7.54,-1.08],[7.54,8.52],[-3.82,8.51]],
 [[.014,-.006,3.03]]);
const northLeanTo=roofed(rect(-3.82,7.48,12.98,11.29),[[-.0004,-.508,8.264]]);
const northParapet=roofed(rect(-3.82,7.44,12.98,7.84),[[0,0,4.42]]);

const towerFoot=rect(-16.04,-7.64,-11.29,-2.94);
const towerNeck=rect(-15.98,-7.59,-11.35,-3.01);
const tower=tapered(towerFoot,towerNeck,groundNAP+base,15.14);
const cornice=tapered(rect(-15.95,-7.56,-11.37,-3.04),rect(-16.23,-7.82,-11.17,-2.74),14.38,15.21);
const towerCap=hull([...ring3(rect(-16.18,-7.77,-11.22,-2.79),relative(15.13)),
 [-13.70,-5.30,relative(19.72)]]);

const piers=[];
for(const [x,y,z,sign] of [
 [-11.91,-9.98,7.41,-1],[-5.58,-9.98,7.42,-1],[.65,-9.99,7.43,-1],[7.39,-9.98,7.47,-1],
 [-10.46,2.37,4.75,1],[-6.58,2.37,4.75,1],[-2.25,2.37,4.74,1]]){
 piers.push(tapered(rect(x-.28,y+sign*.24-.32,x+.28,y+sign*.24+.32),
  rect(x-.22,y-.30,x+.22,y+.30),groundNAP+base,z));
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




const cuts=[];
for(const x of [-9.55,-8.70,-7.85,-3.64,-2.56,-1.49,2.85,3.78,4.71]) {
 cuts.push(archedRecess(x,-9.99,1,0,0,1,.62,1.61,5.70,.57));
}
for(const x of [-11.40,-8.92,-6.05,-3.54]){
 cuts.push(archedRecess(x,2.37,1,0,0,-1,.71,1.39,4.42,.51));
}
cuts.push(archedRecess(-16.04,-5.31,0,1,1,0,1.59,.18,3.10,.83));
for(const [x,y,tx,ty,ix,iy] of [[-16.00,-5.31,0,1,1,0],[-13.67,-7.62,1,0,0,1]]) {
 for(const d of [-.76,0,.76]){
  cuts.push(archedRecess(x+tx*d,y+ty*d,tx,ty,ix,iy,.51,10.43,12.59,.71));
 }
 const clock=[];
 for(const a of [0,Math.PI/2,Math.PI,3*Math.PI/2]){
  for(const d of [-.32,.56]){
   const u=.72*Math.SQRT2*Math.cos(a+Math.PI/4);
   const z=13.70+.72*Math.SQRT2*Math.sin(a+Math.PI/4)-1.10*(d+.32);
   clock.push([x+u*tx+d*ix,y+u*ty+d*iy,relative(z)]);
  }
 }
 cuts.push(hull(clock));
}
for(const d of [-.55,0,.55]){
 cuts.push(archedRecess(-16.02,-5.31+d,0,1,1,0,.36,4.15,7.57,.58));
}

const detailed=union([nave,gableEast,gableWest,northPortal,vestry,northWing,northLeanTo,northParapet,tower,cornice,towerCap,...piers])
 .subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Lindtse Kerk (Zwijndrecht)',origin:[102371,425085],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-12,-11.68],[-9.55,-11.73],[-6.02,-11.80],[-3.89,-11.48],[-.33,-11.74],[3.58,-11.59],[6.06,-11.54]],
 replacesBuildings:['NL.IMBAG.Pand.0642100000000081'],
 description:'Zaalkerk van Fourring met westtoren, piramidedak, reeksen rondboogvensters en lage noordelijke uitbreiding.',
 realWorld:{address:'Develweg 28, Zwijndrecht',monument:514922,construction:'1912, J.F.L. Fourring',
 groundNapM:groundNAP,ahnTopNapM:22.361,bagFootprintM2:520.96},
 sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/514922','https://www.monumenten.nl/monument/514922',
 'https://beleefzwijndrecht.nl/kunstencultuur/monumenten/2236715.aspx',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0642100000000081','https://www.ahn.nl/ahn-viewer'],
}});
