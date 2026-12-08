import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug = 'bethlehemskerk-leiden';
const origin = [93527,464300];
const angle = 87.32 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .04;
const base = -.67;
const relative = nap => nap - groundNap;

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


const longRoof = [[.011,-1.441,14.459],[0,1.449,16.858]];
const hall = roofed([[-10.65,-5.93],[11.75,-6.04],[11.74,4.88],[-10.66,4.57]],longRoof);
const front = roofed(rect(-10.76,-5.95,-9.88,4.60),
  [[.011,-1.441,14.73],[0,1.449,17.13]]);
const tuitFoot = rect(-10.74,-1.55,-9.89,-.21);
const tuit = union([taper(rect(-10.71,-1.34,-9.94,-.44),tuitFoot,13.92,14.58),
  prism(tuitFoot,relative(14.58),relative(16.32))]);
const rearGable = roofed(rect(10.98,-6.03,11.76,4.87),
  [[.011,-1.441,14.56],[0,1.449,16.96]]);
const plinth = taper(rect(-10.92,-5.98,-9.78,4.62),rect(-10.70,-5.86,-9.80,4.49),
  groundNap+base,1.13);
const pilasters = [];
for(const [y,hi] of [[-5.50,7.88],[-4.74,8.78],[-2.54,10.72],[.98,10.72],[3.14,8.76],[4.18,7.75]]){
  pilasters.push(taper(rect(-10.99,y-.16,-10.51,y+.16),rect(-10.87,y-.16,-10.52,y+.16),
    groundNap+base,hi));
}
for(const x of [-7.64,-2.36,2.77,7.93]){
  pilasters.push(taper(rect(x-.47,-6.77,x+.47,-5.55),rect(x-.39,-6.06,x+.39,-5.59),groundNap+base,6.20));
}
function pointedWindow(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  const r=width/2;
  const outline=[[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
  return hull(outline.flatMap(([u,z],i)=>[-.23,depth].map(d=>[x+u*tx+d*ix,y+u*ty+d*iy,
    relative(i<2?z:z-1.14*(d+.23))])));
}
const cuts = [pointedWindow(-10.76,-.85,0,1,1,0,1.71,.16,2.76,.53)];
for(const [y,width,hi] of [[-3.85,1.58,7.33],[-.85,1.92,7.67],[2.12,1.57,7.36]]){
  cuts.push(pointedWindow(-10.76,y,0,1,1,0,width,3.01,hi,.49));
}
for(const x of [-8.85,-5.04,.23,5.24,9.90]) {
  const wallY=-5.93 -(x+10.65)*.11/22.4;
  cuts.push(pointedWindow(x,wallY,1,0,0,1,1.38,2.95,7.52,.40));
}
const oculus = hull(Array.from({length:16},(_,i) => {
  const b=i*Math.PI/8;
  return [-.23,.32].map(d=>[-10.76+d,-.85+1.14*Math.cos(b),relative(10.16+1.14*Math.sin(b)-1.12*(d+.23))]);
}).flat());
cuts.push(oculus);
const detailed = union([hall,front,tuit,rearGable,plinth,...pilasters]).subtract(union(cuts));
const church = new Manifold(detailed.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Bethlehemskerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12.26,-6.39],[-12.29,-4.95],[-12.31,-2.00],[-12.35,.76],[-12.37,3.93],
    [-8.46,-7.41],[-5.20,-7.51],[-2.32,-7.57],[.28,-7.57],[3.14,-7.54],[6.02,-7.66],[9.36,-7.61]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000036259'],
  description:'Voormalige Leidse Armenkerk met hoge tuitgevel, blinde oculus, drie spitsboogvensters en eenvoudige langskap aan de Lammermarkt.',
  realWorld:{address:'Lammermarkt 57, Leiden',monument:25009,construction:'1644; huidige voorgevel 1899',
    groundNapM:groundNap,nokNapM:15.72,ahnTopNapM:15.619,bagFootprintM2:239.919},
  sources:['https://www.monumenten.nl/monument/25009','https://www.jaapmoggre.nl/Langegracht/Lammermarkt/Bethlehemskerk.html',
    'https://commons.wikimedia.org/wiki/File:Betlehemskerk_Leiden.JPG',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000036259','https://www.ahn.nl/ahn-viewer'],
}});
