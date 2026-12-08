import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='grote-kerk-vlaardingen';
const angle=3.47*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=3.32;
const base=-.76;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(60)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const centerRoof=[[-.003,1.213,18.825],[-.001,-1.202,19.867]];
const main=roofed(rect(-16.84,-5.24,21.13,6.53),centerRoof);
const choir=roofed([[19.46,-5.00],[21.83,-5.02],[23.10,-3.01],[24.35,-1.12],[24.34,2.01],
 [22.90,4.52],[20.02,5.86],[19.17,5.91]],
 [...centerRoof,[-.88,-.752,36.597],[-1.141,.415,41.195],[-.457,1.019,27.366]]);
const north=roofed([[-16.82,5.40],[18.64,5.44],[20.32,7.4],[19.73,11.67],[19.27,12.22],
 [14.77,14.31],[-16.81,14.46]],
 [[.008,1.482,5.413],[-.006,-1.224,30.860],[1.303,.012,35.207],[-1.298,-.023,38.981]]);
const south=roofed([[-16.81,-12.88],[14.07,-13.16],[19.43,-11.33],[20.10,-10.65],[20.30,-4.75],[-16.82,-4.40]],
 [[.009,1.256,29.960],[-.008,-1.383,7.582],[1.354,.014,36.187],[-1.043,-.024,33.744]]);
const southEastWing=roofed([[19.24,-11.50],[25.36,-10.73],[25.34,-4.75],[23.66,-3.88],[20.22,-4.30]],
 [[1.141,.016,-13.729],[-1.263,.007,41.083],[.034,-1.467,1.211],[-.041,1.607,27.377]]);
const northLink=roofed(rect(-16.83,5.34,19.08,6.60),[[-.008,.388,12.326]]);
const southLink=roofed(rect(-16.87,-5.16,19.30,-3.68),[[-.004,-.052,14.14]]);
const towerBase=[[-25.79,-4.10],[-25.18,-4.76],[-24.05,-3.87],[-17.42,-3.78],[-16.78,-4.26],
 [-16.27,-3.63],[-16.30,4.51],[-16.91,5.10],[-17.33,4.71],[-24.08,4.74],[-25.17,5.72],[-25.94,4.94],[-24.94,3.98],[-24.90,-3.08]];
const shaftFoot=rect(-24.89,-3.72,-16.55,4.61);
const shaftTop=rect(-24.77,-3.63,-16.69,4.49);
const shaft=union([prism(towerBase,base,relative(16.13)),
 tapered(shaftFoot,shaftTop,15.92,33.62)]);
const towerCorners=[];
for(const [x,y,dx,dy] of [[-24.65,-3.58,-.91,-.89],[-16.93,-3.62,.70,-.83],
 [-24.66,4.47,-.92,.88],[-16.93,4.42,.71,.83]]){
 const q=[[x-.69,y-.57],[x+.69,y-.57],[x+.69,y+.56],[x-.69,y+.56]];
 const q0=q.map(([a,b],i)=>i===(dy>0?(dx>0?2:3):(dx>0?1:0))?[a+dx*.49,b+dy*.53]:[a,b]);
 towerCorners.push(tapered(q0,q,groundNAP+base,15.8));
}
const towerBand=tapered(rect(-24.65,-3.51,-16.79,4.38),rect(-25.10,-3.99,-16.36,4.86),32.87,33.76);
const crown=prism(rect(-25.07,-3.96,-16.39,4.83),relative(33.73),relative(34.84));
const bevel=tapered(rect(-24.64,-3.50,-16.80,4.40),rect(-24.96,-3.86,-16.51,4.69),22.70,23.44);
const tx=-20.54,ty=.50;
const ring=(r,k=1)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;
 return [tx+r*Math.cos(a),ty+k*r*Math.sin(a)];
});
const firstLantern=tapered(ring(3.55,.97),ring(3.18,.98),34.45,41.11);
const firstEave=tapered(ring(3.08,.98),ring(3.39,.98),40.52,41.18);
const firstCupola=hull([...ring3(ring(3.23,.98),relative(41.07)),
 ...ring3(ring(2.83),relative(42.15)),...ring3(ring(1.81),relative(44.25)),...ring3(ring(1.45),relative(44.86))]);
const secondLantern=tapered(ring(1.63),ring(1.34),44.03,48.02);
const secondEave=tapered(ring(1.34),ring(1.57),47.66,48.05);
const secondCupola=hull([...ring3(ring(1.49),relative(47.96)),...ring3(ring(1.18),relative(49.19)),...ring3(ring(.65),relative(50.18)),
 [tx,ty,relative(51.32)]]);
const finial=hull([...ring3(ring(.43),relative(50.38)),...ring3(ring(.43),relative(50.92)),[tx,ty,relative(51.78)]]);

const buttresses=[];
for(const x of [-8.65,-3.64,1.06,6.28,10.85,14.78]){
 const y=-13.10-(x+8.65)*.004;
 buttresses.push(tapered(rect(x-.46,y-.94,x+.46,y+.25),rect(x-.39,y-.53,x+.39,y+.37),groundNAP+base,11.97));
}
for(const [x,y,a] of [[19.72,-11.53,-.51],[24.66,-1.31,-.27],[24.70,2.26,.30],[22.75,5.13,.53],[20.07,6.80,1.05],[19.94,12.46,1.44]]){
 const r=rect(x-.43,y-.44,x+.43,y+.44);
 const top=rect(x-.70*Math.sin(a)-.37,y-.60*Math.cos(a)-.40,x-.70*Math.sin(a)+.37,y-.60*Math.cos(a)+.44);
 buttresses.push(tapered(r,top,groundNAP+base,11.8));
}

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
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
for(const x of [-12.87,-6.18,-1.32,3.64,8.48,12.56]){
 cuts.push(pointed(x,-13.17,1,0,0,1,2.07,5.71,12.13,.82));
}
for(const x of [-12.91,-7.46,-2.14,3.19,8.46,13.68]){
 cuts.push(pointed(x,14.45,1,0,0,-1,2.07,5.73,12.07,.83));
}
for(const [y,x] of [[-9.16,-16.82],[9.53,-16.82]]) cuts.push(pointed(x,y,0,1,1,0,2.24,5.23,12.41,.84));
for(const [x,y,u,v,p,q] of [[23.76,-2.01,.57,.82,-.82,.57],[24.35,.67,0,1,-1,0],
 [23.67,3.67,-.64,.77,-.77,-.64],[16.93,13.31,-.91,.42,-.42,-.91]]){
 cuts.push(pointed(x,y,u,v,p,q,1.91,5.92,12.53,.81));
}
cuts.push(archedRecess(25.38,-7.01,0,1,-1,0,1.48,4.17,8.24,.57));
cuts.push(pointed(-25.02,.52,0,1,1,0,3.49,3.19,13.55,.87));
for (const [x,y,tx,ty,ix,iy] of [[-24.88,.43,0,1,1,0],[-16.64,.43,0,1,-1,0],
 [-20.67,-3.75,1,0,0,1],[-20.67,4.60,1,0,0,-1]]){
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,2.37,25.10,32.10,.99));
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,2.68,16.05,22.69,.55));
}
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(tx+3.12*c,ty+3.10*s,-s,c,-c,-s,1.60,35.54,40.31,.82));
 cuts.push(archedRecess(tx+1.43*c,ty+1.43*s,-s,c,-c,-s,.64,44.94,47.73,.46));
}

const detailed=union([main,choir,north,south,southEastWing,northLink,southLink,shaft,...towerCorners,
 towerBand,crown,bevel,firstLantern,firstEave,firstCupola,secondLantern,secondEave,secondCupola,finial,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Grote Kerk (Vlaardingen)',origin:[83130,436013],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-15.87,-15.58],[-12.77,-15.52],[-9.55,-15.51],[-6.58,-15.52],[-3.61,-15.49],
 [0,-15.50],[3.17,-15.50],[6.62,-15.47],[9.81,-15.44],[12.78,-15.34]],
 replacesBuildings:['NL.IMBAG.Pand.0622100000053545'],
 description:'Driebeukige hallenkerk aan de Markt met vijfzijdig koor en de bakstenen westtoren met dubbele achtkantige koepelbekroning.',
 realWorld:{address:'Markt 63, Vlaardingen',monument:37422,towerMonument:37423,groundNapM:groundNAP,
 ahnTopNapM:51.552,bagFootprintM2:1151.652},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/37422','https://monumentenregister.cultureelerfgoed.nl/monumenten/37423',
 'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Vlaardingen',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0622100000053545','https://www.ahn.nl/ahn-viewer'],
}});
