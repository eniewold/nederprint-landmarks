import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-wassenaar';
const angle=5.66*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=3.15;
const base=-.75;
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

const nave=roofed([[-25.96,-6.10],[9.05,-6.10],[9.05,4.78],[-25.46,4.79],[-25.46,1.85],[-25.98,1.85]],
 [[-.008,1.519,21.255],[.013,-1.487,19.505]]);
const southAisle=roofed([[-25.64,-12.96],[2.92,-12.97],[2.92,-5.75],[-25.76,-5.75]],
 [[-.011,1.497,31.485],[.011,-1.540,3.485]]);
const southChoir=roofed([[2.36,-12.97],[8.51,-12.97],[10.85,-12.32],[12.10,-10.26],[11.97,-8.08],
 [10.62,-6.33],[8.94,-5.72],[2.35,-5.71]],
 [[-.044,1.555,31.255],[-.069,-1.592,2.273],[-1.594,.431,33.815],[-1.264,-.933,18.392]]);
const transept=roofed([[-1.35,1.60],[8.89,1.60],[8.89,14.42],[-1.34,14.43]],
 [[1.588,.022,14.646],[-1.553,.006,25.973]]);
const northAisle=roofed([[-5.40,4.51],[-1.05,4.51],[-1.05,9.45],[-5.40,9.45]],
 [[1.551,.066,16.096],[-1.536,-.004,6.501]]);
const easternGable=roofed([[8.66,-5.99],[12.79,-5.11],[15.43,-2.57],[15.43,4.15],[8.68,4.15]],
 [[-.512,1.557,20.051],[-.855,-1.508,21.348],[-1.198,-.432,18.738]]);
const glassHall=roofed([[8.72,-5.87],[20.26,-6.05],[20.26,4.34],[8.72,4.65]],[[.002,.026,7.477]]);
const eastChoir=roofed([[18.48,-6.01],[21.06,-6.06],[24.30,-4.95],[26.32,-2.21],
 [26.23,1.26],[24.23,3.91],[21.44,4.78],[18.48,4.53]],
 [[1.174,-.035,-14.653],[-1.228,-.079,40.249],[-.284,1.201,21.228],
 [-1.183,.743,40.529],[-.105,-1.036,15.182],[-.887,-1.142,33.582]]);
const northChoir=roofed([[15.18,3.92],[21.45,3.92],[21.44,10.13],[16.52,10.13],[16.52,9.11],[15.18,9.11]],
 [[1.248,.027,-11.695],[-1.289,-.031,36.326]]);
const vestry=roofed([[8.67,4.13],[16.58,4.13],[16.57,9.10],[11.37,9.10],[11.38,12.76],[8.67,12.76]],
 [[-.529,-.040,12.75],[.002,-.521,11.15]]);
const ruinedWall=roofed([[9.20,-6.16],[18.80,-6.20],[18.80,-5.64],[9.20,-5.59]],[[.024,0,8.15]]);

const towerFoot=rect(-26.01,-3.86,-19.29,1.94);
const towerNeck=rect(-25.77,-3.74,-19.62,1.70);
const tower=tapered(towerFoot,towerNeck,groundNAP+base,27.34);
const towerCornice=tapered(rect(-25.71,-3.71,-19.67,1.64),rect(-25.97,-3.94,-19.43,1.91),26.87,27.95);
const spireFoot=[[-25.93,-3.02],[-25.13,-3.91],[-20.22,-3.91],[-19.47,-3.02],[-19.47,1.07],[-20.22,1.86],[-25.13,1.86],[-25.93,1.07]];
const spireTop=[[-23.80,-1.51],[-23.56,-1.74],[-22.75,-1.74],[-22.52,-1.51],[-22.52,-.72],[-22.75,-.49],[-23.56,-.49],[-23.80,-.72]];
const lowerSpire=tapered(spireFoot,spireTop,27.84,35.27);
const upperSpire=hull([...ring3(spireTop,relative(35.11)),[-23.42,-.97,relative(44.77)]]);

const piers=[];
for(const [x,y,dx,dy,top] of [
 [-20.94,-12.96,0,-.55,10.1],[-15.98,-12.96,0,-.64,10.5],[-10.37,-12.96,0,-.58,10.6],
 [-4.25,-12.96,0,-.55,10.8],[2.65,-12.97,0,-.61,10.7],[8.53,-12.95,.22,-.53,10.2],
 [11.91,-8.26,.55,.10,9.9],[-1.31,14.37,-.43,.44,10.9],[8.86,14.37,.43,.45,10.9],
 [24.19,-4.96,.28,-.35,7.4],[26.29,-2.22,.42,-.13,7.7],[26.22,1.27,.39,.17,7.6]]){
 piers.push(tapered(rect(x+dx-.44,y+dy-.43,x+dx+.44,y+dy+.43),
  rect(x-.40,y-.38,x+.40,y+.38),groundNAP+base,top));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}



const cuts=[];
for(const x of [-18.81,-13.02,-7.22,-1.27,5.62]){
 cuts.push(pointed(x,-12.97,1,0,0,1,2.15,5.0,10.66,.68));
}
for(const x of [-19.52,-13.50,-7.76]){
 cuts.push(pointed(x,4.78,1,0,0,-1,1.92,5.18,10.56,.63));
}
cuts.push(pointed(3.64,14.42,1,0,0,-1,3.53,6.71,14.56,.84));
cuts.push(pointed(-25.97,-.99,0,1,1,0,1.60,3.23,6.04,.78));
for(const [x,y,tx,ty,ix,iy] of [[-25.83,-.96,0,1,1,0],[-19.56,-.96,0,1,-1,0],
 [-22.91,-3.76,1,0,0,1],[-22.91,1.76,1,0,0,-1]]){
 for(const o of [-.64,.64]){
  cuts.push(pointed(x+tx*o,y+ty*o,tx,ty,ix,iy,.81,21.25,25.86,.75));
 }
}
for(const [x,y,tx,ty,ix,iy] of [[25.13,-3.74,.61,.79,-.79,.61],[26.27,-.55,0,1,-1,0],
 [25.28,2.67,-.59,.81,-.81,-.59]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.02,4.47,7.15,.59));
}

const detailed=union([nave,southAisle,southChoir,transept,northAisle,easternGable,glassHall,eastChoir,northChoir,
 vestry,ruinedWall,tower,towerCornice,lowerSpire,upperSpire,...piers]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Dorpskerk (Wassenaar)',origin:[86804,462373],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-28,-4.3],[-28,-2.4],[-28,.1],[-28,2.6],[-19.6,-14.2],[-16.1,-14.2],[-12.7,-14.2],[-7.9,-14.2]],
 replacesBuildings:['NL.IMBAG.Pand.0629100000012752'],
 description:'Middeleeuwse Dorpskerk met romaanse westtoren, ongelijk hoge beuken, noorderdwarspand en de lage, overkapte koorruïne.',
 realWorld:{address:'Plein 3, Wassenaar',monument:38380,construction:'vanaf de twaalfde eeuw',
 groundNapM:groundNAP,ahnTopNapM:44.744,bagFootprintM2:992.04},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/38380',
 'https://monumentdorpskerkwassenaar.nl/geschiedenis/','https://pkn-wassenaar.nl/verhuur/',
 'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Wassenaar)',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0629100000012752','https://www.ahn.nl/ahn-viewer'],
}});
