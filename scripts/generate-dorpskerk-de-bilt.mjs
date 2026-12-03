// Dorpskerk in De Bilt. De zaalkerk, het oostelijke transept en de
// klokkentoren met houten bekroning zijn uit afzonderlijke delen opgebouwd.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-de-bilt';
const origin=[140925,457379];
const angle=-.22*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.54;
const base=-.66;
const z=nap=>nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(c)/d);
  },prism(outline,base,z(30)));
}
const nave=roofed([
  [-14.24,-5.27],[8.93,-5.30],[8.88,6.34],[-14.24,6.34],
],[[-.009,1.248,16.354],[-.005,-1.254,18.252]]);
const cross=roofed([
  [5.89,-10.09],[14.07,-10.09],[14.07,4.52],[13.88,4.47],
  [13.88,10.84],[5.91,10.84],
],[[1.262,.013,2.77],[-1.247,-.01,27.877]]);
const gableCaps=[
  prism(rect(9.49,-10.08,10.43,-9.14),z(14.40),z(16.12)),
  prism(rect(9.39,9.89,10.33,10.83),z(14.42),z(16.03)),
];
const vestry=roofed(rect(13.71,-2.96,19.01,4.46),[[.004,.003,7.925]]);
const southPortal=roofed(rect(-5.09,-7.03,-2.99,-5.18),[
  [1.50,.01,13.47],[-1.50,.01,1.35],[-.02,.52,11.44],
]);
const crossPortal=roofed(rect(8.97,-11.75,11.08,-10.01),[
  [1.49,.051,-6.23],[-1.49,.049,23.86],[0,.47,13.4],
]);
function dormer(x) {
  return roofed(rect(x-.53,-3.19,x+.53,-2.02),[
    [1.31,0,14.64-1.31*x],[-1.31,0,14.64+1.31*x],[0,1.42,19.16],
  ]);
}

const tower=prism(rect(-18.12,-2.21,-13.46,2.74),base,z(17.91));
const drumX=-16.04,drumY=.36;
function octagon(radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [drumX+radius*Math.cos(a),drumY+radius*Math.sin(a)];
  });
}
function taper(lowR,low,highR,high) {
  return hull([...ring3(octagon(lowR),z(low)),...ring3(octagon(highR),z(high))]);
}
const cornice=hull([
  ...ring3(rect(-18.04,-2.14,-13.49,2.67),z(17.27)),
  ...ring3(rect(-18.29,-2.43,-13.24,2.97),z(17.85)),
  ...ring3(rect(-18.29,-2.43,-13.24,2.97),z(18.14)),
]);
const plinth=taper(2.07,18.07,1.92,18.66);
const bellPrism=prism(octagon(1.87),z(18.40),z(22.84));
const cupolaEave=taper(1.83,22.58,2.06,22.96);
const cupolaFoot=taper(2.01,22.91,1.85,23.78);
const cupolaShoulder=taper(1.86,23.70,1.35,24.57);
const cupolaCrown=taper(1.36,24.50,.62,25.17);
const finial=taper(.61,25.11,.49,26.15);

const face=(x,y,nx,ny)=>(u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
function opening(at,u,width,sill,knee,tip,depth,rounded=false) {
  const cap=rounded?Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [width/2*Math.cos(a),knee+(tip-knee)*Math.sin(a)];
  }):[[width/2,knee],[0,tip],[-width/2,knee]];
  const edges=[[-width/2,sill],[width/2,sill],...cap];
  const rise=(depth+.36)*.63;
  const row=(d,h)=>edges.map(([x,nap],i)=>[...at(x+u,d),z(nap+(i>=2?h:0))]);
  return hull([...row(-depth,-rise),...row(.36,rise)]);
}
const west=face(-18.12,.28,-1,0);
const south=face(-4.04,-7.02,0,-1);
const recesses=[
  opening(west,0,2.14,3.10,5.62,6.76,.66,true),
  opening(face(-16.32,-2.21,0,-1),0,1.42,5.91,8.35,9.24,.42,true),
  opening(face(-16.30,2.74,0,1),0,1.42,5.91,8.35,9.24,.42,true),
  opening(south,0,1.18,3.18,5.15,5.70,.47,true),
  opening(face(10.03,-11.75,0,-1),0,1.31,3.16,5.31,5.88,.55,true),
  opening(face(10.00,10.84,0,1),0,2.51,4.42,10.94,12.84,.64),
  opening(face(10.01,-10.09,0,-1),0,2.48,7.60,10.88,12.92,.59),
  opening(face(9.98,10.84,0,1),0,.91,13.10,13.55,13.93,.36,true),
  opening(face(10.05,-10.09,0,-1),0,.91,13.17,13.61,13.97,.35,true),
  ...[-10.26,-4.06,2.03].flatMap(x=>[
    opening(face(x,6.34,0,1),0,1.45,5.32,7.99,9.11,.49),
    opening(face(x,-5.28,0,-1),0,1.44,5.57,8.01,9.03,.51),
  ]),
  ...[-1.56,1.08,3.13].map(y=>opening(face(19.01,y,1,0),0,1.08,3.81,5.66,6.13,.37,true)),
];
for(let i=0;i<8;i++){
  const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
  const at=face(drumX+1.73*nx,drumY+1.73*ny,nx,ny);
  recesses.push(opening(at,0,.98,19.05,20.78,21.40,.43,true));
  if(i%2===0) recesses.push(opening(at,0,.94,21.57,22.10,22.33,.27,true));
}
const building=union([
  nave,cross,...gableCaps,vestry,southPortal,crossPortal,dormer(-10.35),dormer(-.65),
  tower,cornice,plinth,bellPrism,cupolaEave,cupolaFoot,cupolaShoulder,cupolaCrown,finial,
]);
const church=recesses.reduce((mesh,cut)=>mesh.subtract(cut),building);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog:{
    name:'Dorpskerk De Bilt (De Bilt)',origin,xAxis,groundOffsetMetres:-.05,
    groundSamplePoints:[[-20.34,-4.43],[-20.34,-1.23],[-20.34,1.97],[-20.12,4.94],
      [-16.92,4.94],[-16.46,7.67],[-14.13,8.54],[-10.93,8.54],[-7.74,8.54],[-4.54,8.54],
      [-1.35,8.54],[1.85,8.54],[3.70,9.88],[6.93,13.04],[10.13,13.04],[13.32,13.04],
      [16.07,12.59],[16.07,9.4],[16.54,6.67],[19.73,6.67],[21.21,4.95],[21.21,1.75],
      [21.21,-1.44],[21.21,-4.64],[18.55,-5.18],[16.27,-6.09],[16.27,-9.29],[16.09,-12.31],
      [13.28,-12.69],[11.37,-13.97],[8.17,-13.97],[6.64,-12.31],[3.68,-12.08],[3.68,-8.88],
      [-.79,-8.06],[-2.79,-9.25],[-5.99,-9.25],[-7.44,-7.51],[-10.64,-7.51],[-13.83,-7.51],[-16.44,-6.92]],
    replacesBuildings:['NL.IMBAG.Pand.0310100000667359'],
  },
  title:'Dorpskerk in De Bilt',
});
