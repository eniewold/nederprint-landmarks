import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-bartholomeuskerk-schoonhoven';
const angle=27.63*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=2.63;
const base=-.75;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(40)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const roof=[[-.864,.005,16.875],[.873,.013,18.444]];
const nave=roofed([[-9.42,-18.54],[8.20,-18.47],[8.22,19.74],[-9.50,19.46]],roof);
const gableN=roofed([[-9.49,18.80],[8.28,18.86],[8.29,19.80],[-9.50,19.53]],roof.map(([a,b,c])=>[a,b,c+.12]));
const choir=roofed([[-9.39,-18.80],[-9.38,-21.72],[-3.40,-21.69],[-2.65,-22.33],
 [1.18,-21.94],[4.30,-18.49],[8.19,-18.44],[8.20,-15.86],[-9.40,-15.86]],
 [...roof,[.477,.645,27.997],[-.526,.642,27.277],[-.026,.775,29.678]]);
const sacristyL=roofed(rect(-9.37,-21.72,-4.58,-16.72),[[-.026,.898,25.813],[-.03,-.932,-9.027]]);
const sacristyR=roofed([[1.17,-21.93],[1.47,-25.85],[8.27,-26.20],[8.24,-16.32],[.80,-16.51]],
 [[-.817,-.015,12.751],[.836,-.008,5.081],[.024,1.054,33.595]]);
const northernEntry=roofed([[-5.65,19.41],[4.85,19.70],[4.82,21.20],[3.36,21.19],[3.29,24.40],
 [1.38,24.38],[1.37,25.16],[-1.77,25.12],[-1.76,24.45],[-4.02,24.42],[-4.03,21.14],[-5.62,21.10]],
 [[-.712,-.004,8.262],[.709,.003,9.391]]);
const sideAnnex=roofed([[8.11,4.87],[10.67,4.98],[10.44,18.76],[11.26,18.78],[11.24,21.08],
 [8.29,21.09],[8.30,19.73],[7.87,19.63]],[[0,.019,4.862]]);
const dormers=[];
for(const [x,y] of [[-5.69,-13.1],[-5.14,-7.42],[-5.19,7.14],[-5.44,13.7],
 [3.89,-11.72],[3.91,-4.11],[3.94,6.17],[3.81,13.82]]) {
 const z=Math.min(...roof.map(([a,b,c])=>a*x+b*y+c))+.82;
 dormers.push(roofed(rect(x-.84,y-.46,x+.84,y+.46),[[0,1.07,z-1.07*y],[0,-1.07,z+1.07*y]]));
}

const towerFoot=[[-13.40,1.12],[-12.78,.53],[-12.78,-2.12],[-13.36,-2.66],[-9.95,-2.57],
 [-10.05,-3.04],[-9.29,-3.08],[-9.28,1.32],[-10.06,1.33],[-10.08,.91]];
const tx=-11.24,ty=-.57;
const lowerSquare=rect(-12.98,-2.49,-9.47,1.32);
const towerTop=rect(-12.87,-2.29,-9.57,1.15);
const towerLower=tapered(towerFoot,lowerSquare,groundNAP+base,14.18);
const shaft=tapered(rect(-12.87,-2.36,-9.54,1.20),towerTop,13.90,21.01);
const clockBase=rect(-12.92,-2.34,-9.52,1.20);
const clockShoulder=tapered(rect(-12.75,-2.17,-9.69,1.03),clockBase,18.72,20.56);
const oct=(r)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [tx+r*Math.cos(a),ty+r*Math.sin(a)];
});
const spire=hull([...ring3(oct(1.63),relative(20.37)),...ring3(oct(1.26),relative(23.05)),
 [tx-.02,ty-.02,relative(33.27)]]);
const steepClockGables=[];
for(const [ox,oy,dx,dy] of [[-12.87,ty,1,0],[-9.58,ty,-1,0],[tx,-2.33,0,1],[tx,1.17,0,-1]]){
 const u=[-dy,dx];const face=(a,b)=>[ox+a*u[0]+b*dx,oy+a*u[1]+b*dy];
 steepClockGables.push(hull([...ring3([face(-.95,.17),face(.95,.17),face(.95,.62),face(-.95,.62)],relative(19.15)),
 [...face(0,-.17),relative(22.20)],[...face(0,.80),relative(21.57)]]));
}

const buttresses=[];
for(const [x,s,ys] of [
 [-9.42,-1,[-16.24,-11.81,-7.36,-2.89,1.37,5.74,10.22,14.71,19.20]],
 [8.20,1,[-16.11,-11.67,-7.27,-2.72,1.80]]
]){
 for(const y of ys){
  const front=x+s*.69;
  buttresses.push(tapered(rect(Math.min(x-s*.22,front),y-.28,Math.max(x-s*.22,front),y+.28),
   rect(x-.22,y-.25,x+.22,y+.25),groundNAP+base,9.77));
 }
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

function roundNiche(x,y,tx,ty,ix,iy,z,r,depth){
 return hull(Array.from({length:12},(_,step)=>{
  const a=step*Math.PI/6;
  return [-.32,depth].map(d=>[x+tx*r*Math.cos(a)+ix*d,y+ty*r*Math.cos(a)+iy*d,
   relative(z+r*Math.sin(a)-1.15*(d+.32))]);
 }).flat());
}
const cuts=[];
for(const y of [-14.04,-9.62,-5.24,3.54,7.99,12.46,16.97]){
 cuts.push(archedRecess(-9.49,y,0,1,1,0,1.96,4.61,10.41,.63));
}
for(const y of [-14.03,-9.49,-4.99,-.48,3.48,7.94,12.42,16.93]){
 cuts.push(archedRecess(8.24,y,0,1,-1,0,1.85,5.80,10.52,.62));
}
for(const x of [-3.15,-.94,1.34])cuts.push(archedRecess(x,19.77,1,0,0,-1,x===-.94?1.31:.87,10.79,x===-.94?15.92:14.07,.62));
cuts.push(archedRecess(-13.29,-.58,0,1,1,0,1.58,2.67,6.75,.73));
cuts.push(archedRecess(-13.07,-.57,0,1,1,0,1.60,8.13,13.00,.68));
cuts.push(roundNiche(-13.07,-.57,0,1,1,0,14.04,.59,.56));
for(const [x,y,t,u,p,q] of [[-12.90,ty,0,1,1,0],[-9.55,ty,0,1,-1,0],[tx,-2.32,1,0,0,1],[tx,1.17,1,0,0,-1]]){
 for(const d of [-.61,.61])cuts.push(archedRecess(x+t*d,y+u*d,t,u,p,q,.57,15.52,19.02,.52));
 cuts.push(roundNiche(x,y,t,u,p,q,20.61,.52,.52));
}

const detailed=union([nave,gableN,choir,sacristyL,sacristyR,northernEntry,sideAnnex,
 towerLower,shaft,clockShoulder,spire,...steepClockGables,...buttresses,...dormers]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Sint-Bartholomeüskerk (Schoonhoven)',origin:[118414,439984],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-11.26,-18.34],[-11.27,-15.29],[-11.38,-12.17],[-11.30,-9.22],[-11.27,-6.14],[-11.31,4.70],[-11.22,7.71],[-11.33,10.59],[-11.27,13.74],[-11.32,16.06]],
 replacesBuildings:['NL.IMBAG.Pand.0608100001224222'],
 description:'Rooms-katholieke pseudobasiliek aan Wal 63, met een vijfzijdig koor, ingesnoerde naaldspits aan de flank en lagere aanbouwdaken.',
 realWorld:{address:'Wal 63, Schoonhoven',construction:'1871–1873',groundNapM:groundNAP,
 ahnTopNapM:33.034,bagFootprintM2:859.095,organMonument:511387},
 sources:['https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0158.php',
 'https://monumentenregister.cultureelerfgoed.nl/monumenten/511387',
 'https://commons.wikimedia.org/wiki/Category:RK_Sint_Bartholomeuskerk_(Schoonhoven)',
 'https://www.hetkontakt.nl/krimpenerwaard/nieuws/453315/wijzerplaten-bartholomeuskerk-schoonhoven-weer-verlicht-na-restauratie',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0608100001224222','https://www.ahn.nl/ahn-viewer'],
}});
