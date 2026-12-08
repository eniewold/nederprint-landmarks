import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilig-hartkerk-schiedam';
const angle = 13.33 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNAP = 1.83;
const base = -.81;
const relative = nap => nap - groundNAP;

function roofed(outline, planes, lo = base) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,lo,relative(60)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const mainPlanes=[[0,-1.530,14.614],[-.002,1.528,38.295]];
const nave=roofed(rect(-21.75,-17.20,17.69,3.54),mainPlanes);
const front=roofed([[-21.77,-17.24],[-20.96,-17.23],[-20.96,2.52],[-21.79,2.52]],
 mainPlanes.map(([a,b,c])=>[a,b,c+.16]));
const choir=roofed(rect(17.39,-12.36,21.08,-3.06),
 [[-.011,-1.526,7.374],[.014,1.516,30.448]]);
const transeptSouth=roofed(rect(4.15,-21.88,14.51,-11.05),
 [[2.244,-.020,-.108],[-2.255,.004,42.382]]);
const transeptNorth=roofed(rect(5.01,-4.32,13.66,6.20),
 [[2.239,0,.337],[-2.214,-.004,41.808]]);
const annexEast=roofed([[12.60,1.48],[17.52,-2.98],[21.08,-2.98],[21.07,8.39],[12.60,8.44]],
 [[.002,-.012,7.742]]);
const annexNorth=roofed([[5.52,4.92],[9.28,4.91],[9.31,5.97],[13.46,5.97],
 [13.47,8.44],[5.53,8.48]],[[-.023,.251,8.483]]);
const westPortal=roofed([[-23.08,-9.22],[-22.02,-9.66],[-22.10,-11.59],[-21.33,-11.57],
 [-21.35,-3.69],[-22.11,-3.69],[-22.13,-5.75],[-23.07,-6.06]],[[.026,-.051,4.533]]);
const naveNorthLink=roofed(rect(-20.87,1.74,-11.36,14.68),[[0,0,9.52]]);
const pastoryA=roofed([[-18.72,10.32],[-18.74,14.39],[-7.86,26.49],
 [5.69,14.25],[5.54,8.46],[-11.95,8.82]],[[.733,-.676,34.926],[-.72,.64,-.839]]);
const pastoryB=roofed([[-18.69,9.31],[-16.27,8.68],[-14.28,14.97],[-16.26,17.11],[-18.74,14.44]],
 [[.787,-.631,34.007],[1.002,-.042,29.650],[-1.011,.109,-4.758]]);
const pastoryC=roofed([[-7.93,9.61],[-2.03,9.62],[-1.84,14.68],[-6.56,16.20],[-7.73,14.84]],
 [[-.90,-.994,23.44],[.918,1.004,4.799],[-1.038,.919,-2.979]]);
const pastoryPorch=roofed([[3.50,13.0],[5.67,13.0],[5.69,14.25],[2.12,17.48],
 [-2.66,19.1],[-2.66,12.58]],[[.008,0,8.275]]);

const towerFoot=rect(-18.78,4.34,-12.19,11.02);
const towerTop=rect(-18.62,4.58,-12.48,10.95);
const towerDrum=rect(-18.88,4.39,-12.20,11.05);
const shaft=tapered(towerFoot,towerTop,groundNAP+base,34.12);
const belfry=union([tapered(rect(-18.44,4.76,-12.66,10.76),rect(-18.91,4.36,-12.17,11.08),33.28,34.54),
 prism(towerDrum,relative(34.50),relative(38.93))]);
const towersideCrests=[
 rect(-18.82,6.40,-18.42,9.03),rect(-12.62,6.41,-12.28,9.03),
 rect(-16.85,4.47,-14.32,4.87),rect(-16.82,10.62,-14.30,10.96),
].map(r=>prism(r,relative(37.8),relative(40.10)));
const ring=(r,k)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;
 return [-15.49+r*Math.cos(a),7.82+k*r*Math.sin(a)];
});
const spire=hull([...ring3(ring(3.43,1.01),relative(38.73)),...ring3(ring(3.06,1.00),relative(43.1)),
 ...ring3(ring(2.26,1.00),relative(46.80)),...ring3(ring(1.38,1.00),relative(49.76)),
 [-15.47,7.63,relative(52.79)]]);
const footDetails=[
 [-17.62,-17.15,.77,7.54],[-13.78,-17.15,.76,7.54],[-8.26,-17.18,4.51,7.54],
 [-.30,-17.20,4.51,7.54],[17.05,-17.21,.69,7.54],
].map(([x,y,w,z])=>tapered(rect(x-w/2,y-.98,x+w/2,y+.22),rect(x-w/2,y-.44,x+w/2,y+.37),groundNAP+base,z));

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


const cuts=[];
cuts.push(pointed(-21.77,-7.76,0,1,1,0,5.05,13.73,22.17,.76));
cuts.push(pointed(-23.06,-7.72,0,1,1,0,2.10,3.91,7.11,.69));
for(const y of [-14.45,-1.16])cuts.push(pointed(-21.77,y,0,1,1,0,1.12,5.55,7.98,.60));
for(const x of [-19.56,-15.70,-11.87,-4.08,3.47,15.10]) {
 cuts.push(pointed(x,-17.22,1,0,0,1,1.77,4.66,10.79,.60));
}
for(const x of [-10.49,-7.23,-3.99,-.92,2.24]) {
 cuts.push(pointed(x,3.55,1,0,0,-1,1.68,5.14,10.68,.64));
}
for(const [x,y,iy] of [[9.34,-21.88,1],[9.31,6.18,-1]]){
 cuts.push(pointed(x,y,1,0,0,iy,2.74,10.20,17.56,.75));
}
cuts.push(pointed(21.10,-7.71,0,1,-1,0,2.21,9.44,15.45,.76));
for(const [x,y,tx,ty,ix,iy] of [[-18.87,7.73,0,1,1,0],[-12.22,7.72,0,1,-1,0],
 [-15.57,4.40,1,0,0,1],[-15.57,11.07,1,0,0,-1]]) {
 for(const d of [-1.76,1.76]){
  cuts.push(pointed(x+tx*d,y+ty*d,tx,ty,ix,iy,.76,35.42,37.90,.62));
 }
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.09,31.40,33.11,.59));
 for(const z of [21.15,27.18])cuts.push(pointed(x,y,tx,ty,ix,iy,.64,z,z+2.36,.45));
}
for(const [x,y,tx,ty,ix,iy] of [[-16.62,16.52,.68,.74,.74,-.68],
 [-13.32,20.43,.68,.74,.74,-.68],[-10.15,23.94,.68,.74,.74,-.68],
 [-4.94,23.84,.74,-.67,-.67,-.74],[-1.50,20.72,.74,-.67,-.67,-.74]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.36,7.10,9.64,.52));
}

const detailed=union([nave,front,choir,transeptSouth,transeptNorth,annexEast,annexNorth,westPortal,
 naveNorthLink,pastoryA,pastoryB,pastoryC,pastoryPorch,shaft,belfry,spire,...towersideCrests,...footDetails]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Heilig Hartkerk (Schiedam)',origin:[87574,435526],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[22.75,-9.48],[22.56,-7.29],[22.63,-5.20],[22.68,-3.34],[22.65,-1.53],
 [22.70,.47],[22.68,2.48],[22.73,4.44],[22.64,6.43],[22.67,8.05]],
 replacesBuildings:['NL.IMBAG.Pand.0606100000009111'],
 description:'Gorzenkerk met steile langskap en twee dwarskappen, terzijde geplaatste vierkante toren met paraboolspits en aangebouwde pastorie.',
 realWorld:{address:'Rijnstraat 1 en Lekstraat 55, Schiedam',construction:'1925–1927',groundNapM:groundNAP,
 ahnTopNapM:52.220,bagFootprintM2:1406.706},
 sources:['https://www.schiedam.nl/a-tot-z/heilig-hartkerk','https://jadearchitecten.nl/portfolio/transformatie-kerk-schiedam/',
 'https://commons.wikimedia.org/wiki/Category:Heilig_Hartkerk_(Schiedam)',
 'https://www.sdam.nl/zien-doen/ct/nieuwbouwprojecten/info/heilig-hartkerk',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000009111','https://www.ahn.nl/ahn-viewer'],
}});
