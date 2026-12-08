import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-bartholomeuskerk-voorhout';
const angle=7.46*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=2.45;
const base=-.75;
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

const roof=[[0,-1.092,14.472],[.001,1.096,26.487]];
const hall=roofed([[-20.82,-13.84],[6.68,-13.94],[6.69,3.98],[-10.96,4.27],
 [-12.99,4.66],[-13.51,2.96],[-20.82,2.98]],roof);
const cross=roofed([[.58,-13.94],[10.61,-13.97],[10.59,3.25],[9.87,4.01],[.58,4.10]],
 [[1.058,.005,14.962],[-1.057,0,26.042]]);
const southGable=roofed(rect(.54,-13.98,10.60,-13.32),[[1.058,.005,15.10],[-1.057,0,26.20]]);
const choir=roofed([[6.62,-13.97],[14.68,-13.99],[18.41,-14.0],[18.41,-9.29],[20.44,-7.12],
 [20.46,-3.76],[18.78,-1.88],[18.06,2.90],[14.50,3.98],[6.61,4.02]],
 [[.016,-1.087,14.396],[.001,1.096,26.488],[-.979,.445,38.044],[-.673,-.752,26.36]]);
const eastChapel=roofed(rect(14.55,-13.98,18.42,-9.04),[[.016,.689,19.608],[0,0,14.51]]);
const littleChapel=roofed([[-21.97,-10.52],[-21.97,-12.56],[-20.60,-13.87],[-17.13,-13.85],
 [-17.19,-9.21],[-20.73,-9.20]],
 [[.43,1.201,33.082],[.916,-.83,19.176],[-1.179,-1.008,-23.03]]);
const lowerNorth=roofed([[8.10,3.12],[18.10,2.68],[18.08,8.70],[7.48,8.34],[7.22,7.40]],
 [[.003,-.85,15.129],[.004,.824,5.432]]);
const northEntry=roofed([[4.33,7.91],[7.53,7.91],[8.58,9.64],[8.26,10.42],
 [7.47,10.76],[4.32,10.55]],[[-.003,-.191,9.5]]);
const flatEast=roofed(rect(17.88,-2.24,22.86,2.81),[[-.007,-.005,5.731]]);
const lowRoom=roofed([[-12.98,5.60],[-12.99,2.10],[9.12,2.13],[9.12,8.19],[8.56,9.65],
 [7.50,10.74],[7.50,13.01],[-1.0,13.0],[-1.01,17.01],[-10.16,17.38],
 [-9.72,16.92],[-9.65,11.89],[-11.0,11.87],[-10.97,5.66]],[[.005,-.003,5.43]]);
const upperRoom=roofed([[-6.01,4.40],[8.84,4.42],[8.52,8.68],[7.49,10.72],[7.49,12.97],
 [-1.01,12.98],[-1.04,11.34],[-6.0,11.40]],[[-.002,-.013,6.815]]);
const clerestory=roofed(rect(14.77,-1.89,18.69,3.24),[[.025,-.641,11.854]]);
const sideEntry=roofed(rect(18.0,.90,20.06,3.22),[[-.132,-.002,9.655]]);

const towerFoot=rect(-23.19,-8.05,-17.94,-2.94);
const towerTop=rect(-22.79,-7.68,-18.14,-3.11);
const towerLower=tapered(towerFoot,towerTop,groundNAP+base,31.0);
const lowerEdge=tapered(rect(-22.70,-7.62,-18.25,-3.17),rect(-22.99,-7.86,-17.99,-2.92),29.97,31.32);
const tx=-20.42,ty=-5.40;
const ring=(r,k=1)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [tx+r*Math.cos(a),ty+k*r*Math.sin(a)];
});
const roofSeat=tapered(rect(-22.94,-7.82,-18.04,-2.96),rect(-22.65,-7.58,-18.28,-3.20),31.24,33.48);
const spire=hull([...ring3(ring(2.28),relative(33.32)),...ring3(ring(1.47),relative(38.18)),
 [-20.39,-5.38,relative(54.72)]]);
const wimbergen=[];
for(const [x,y,tx,ty,ix,iy] of [[-22.62,-5.4,0,1,1,0],[-18.29,-5.4,0,1,-1,0],
 [-20.43,-7.57,1,0,0,1],[-20.43,-3.21,1,0,0,-1]]){
 const at=(u,d)=>[x+tx*u+ix*d,y+ty*u+iy*d];
 wimbergen.push(hull([...ring3([at(-1.28,.04),at(1.28,.04),at(1.23,.75),at(-1.23,.75)],relative(33.05)),
  [...at(0,.15),relative(37.34)],[...at(0,1.24),relative(36.60)]]));
}
const westFront=roofed(rect(-21.86,-3.02,-20.56,-1.60),[[.011,-1.33,16.13],[0,0,20.60]]);
const buttresses=[];
for(const [x,y,s] of [[-15.69,-13.86,-1],[-12.11,-13.87,-1],[-8.37,-13.90,-1],[-4.73,-13.92,-1],
 [-1.02,-13.94,-1],[1.04,-13.97,-1],[10.44,-13.98,-1],[13.31,-13.99,-1],[17.74,-14.0,-1],
 [-18.16,3.00,1],[-14.64,3.00,1]]){
 buttresses.push(tapered(rect(x-.43,Math.min(y-.22*s,y+.67*s),x+.43,Math.max(y-.22*s,y+.67*s)),
  rect(x-.35,y-.22,x+.35,y+.25),groundNAP+base,9.39));
}

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


function circularNiche(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:16},(_,i)=>{
  const a=i*Math.PI/8;
  return [-.32,depth].map(d=>[x+tx*r*Math.cos(a)+ix*d,y+ty*r*Math.cos(a)+iy*d,
   relative(z+r*Math.sin(a)-1.15*(d+.32))]);
 }).flat());
}
const cuts=[];
for(const x of [-14.04,-10.08,-6.59,-2.83,11.91,15.09]){
 cuts.push(pointed(x,-13.97,1,0,0,1,1.49,4.36,9.79,.67));
}
for(const x of [3.27,7.39])cuts.push(pointed(x,-13.99,1,0,0,1,1.64,5.52,12.02,.72));
cuts.push(circularNiche(5.43,-14.0,1,0,0,1,14.53,1.76,.70));
for(const [x,y] of [[-17.12,3.0],[-14.81,3.00],[-8.57,4.29],[-4.08,4.15],[.21,4.27]]){
 cuts.push(pointed(x,y,1,0,0,-1,1.49,4.61,9.20,.57));
}
for(const [x,y,tx,ty,ix,iy] of [[19.58,-8.26,.68,.73,-.73,.68],[20.45,-5.61,0,1,-1,0],
 [19.67,-2.85,-.68,.73,-.73,-.68]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.54,8.22,13.74,.65));
}
cuts.push(pointed(-23.18,-5.22,0,1,1,0,2.33,3.03,8.24,.80));
for(const [x,y,tx,ty,ix,iy] of [[-22.96,-5.4,0,1,1,0],[-18.12,-5.4,0,1,-1,0],
 [-20.45,-7.78,1,0,0,1],[-20.45,-3.11,1,0,0,-1]]){
 for(const d of [-.87,.87]){
  cuts.push(pointed(x+tx*d,y+ty*d,tx,ty,ix,iy,.70,26.40,30.05,.57));
 }
 cuts.push(circularNiche(x,y,tx,ty,ix,iy,24.30,.65,.59));
}

const detailed=union([hall,cross,southGable,choir,eastChapel,littleChapel,lowerNorth,northEntry,flatEast,
 lowRoom,upperRoom,clerestory,sideEntry,towerLower,lowerEdge,roofSeat,spire,...wimbergen,westFront,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Sint-Bartholomeüskerk (Voorhout)',origin:[93200,470761],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-24.87,-9.54],[-24.84,-7.58],[-24.88,-5.62],[-24.89,-3.63],
 [-24.90,-1.73],[-24.83,.26],[-24.89,2.22],[-24.86,4.06]],
 replacesBuildings:['NL.IMBAG.Pand.1525100000021159'],
 description:'Neogotische pseudobasiliek van E.J. Margry met westtoren, langskap, driehoekige dwarsgevel en driezijdig koor.',
 realWorld:{address:'Herenstraat 47, Voorhout',construction:'1882–1883',groundNapM:groundNAP,
 ahnTopNapM:54.535,bagFootprintM2:993.945},
 sources:['https://parochiesintmaarten.nl/onze-kerken/sint-bartholomeus/',
 'https://www.teylingen.nl/fileadmin/user_upload/Lijst_rijks-_en_gemeentelijke_monumenten_Teylingen_250816__1_.pdf',
 'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0177.php',
 'https://commons.wikimedia.org/wiki/Category:Bartholomeüskerk_(Voorhout)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000021159','https://www.ahn.nl/ahn-viewer'],
}});
