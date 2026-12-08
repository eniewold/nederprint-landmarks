import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-zevenhuizen';
const angle=2.53*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-.61;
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

const southPlanes=[[.007,1.34,15.437],[.009,-1.512,8.568]];
const southAisle=roofed(rect(-14.21,-8.45,8.42,.97),southPlanes);
const southChoir=roofed([[8.08,-6.79],[12.82,-6.79],[15.86,-4.85],[16.93,1.58],[14.60,3.54],[8.08,2.52]],
 [...southPlanes,[-1.512,.094,31.803],[-.817,1.359,26.05]]);
const northNave=roofed(rect(-13.89,-1.20,13.89,9.34),
 [[-.013,1.545,4.695],[0,-1.321,18.898]]);
const northChoir=roofed([[13.46,-1.11],[16.56,-.58],[17.25,4.27],[16.70,7.87],[13.65,9.30],[13.43,9.29]],
 [[-.013,1.545,4.695],[0,-1.321,18.898],[-1.512,.094,31.803],[-.60,-1.288,26.764]]);
const westRoof=roofed(rect(-15.81,4.81,-13.21,9.34),[[.869,-.052,15.653]]);
const consistory=roofed([[16.12,-4.87],[21.29,-5.41],[21.96,1.07],[16.62,1.64]],
 [[-.102,-1.208,6.438],[.120,1.214,6.96]]);
const chimney=tapered(rect(20.60,-2.61,21.37,-1.68),rect(20.55,-2.60,21.32,-1.69),4.25,7.74);

const towerFoot=rect(-20.36,-1.36,-13.32,5.70);
const towerTop=rect(-20.31,-1.28,-13.43,5.58);
const tower=tapered(towerFoot,towerTop,groundNAP+base,14.74);
const cornice=tapered(rect(-20.30,-1.27,-13.44,5.57),rect(-20.42,-1.39,-13.31,5.72),14.18,14.82);
const ox=-16.92;const oy=2.02;
const ring=(r,k)=>octagon(ox,oy,r,k);
function octagon(x,y,r,k) {
 return Array.from({length:8},(_,i)=>[x+r*Math.cos((i+.5)*Math.PI/4),y+k*r*Math.sin((i+.5)*Math.PI/4)]);
}
const flaredFoot=tapered(ring(3.60,1.01),ring(2.89,1.02),14.70,16.33);
const lowerSpire=tapered(ring(2.94,1.02),ring(2.28,1.02),16.20,21.92);
const upperSpire=hull([...ring3(ring(2.27,1.02),relative(21.65)),[-16.82,2.01,relative(38.56)]]);

const piers=[];
for(const [x,y,dx,dy,z] of [[-11.94,-8.44,0,-.43,4.18],[-7.1,-8.44,0,-.45,4.22],[-2.08,-8.44,0,-.47,4.19],
 [2.77,-8.45,0,-.44,4.24],[7.60,-8.45,0,-.47,4.23],[12.73,-6.76,.18,-.34,6.07],
 [16.90,1.54,.46,-.07,6.07],[16.68,7.87,.34,.22,6.14],
 [-9.87,9.33,0,.42,6.29],[-4.12,9.33,0,.45,6.30],[1.68,9.33,0,.47,6.30],[7.28,9.32,0,.46,6.29]]){
 piers.push(tapered(rect(x+dx-.44,y+dy-.42,x+dx+.44,y+dy+.42),
  rect(x-.40,y-.36,x+.40,y+.36),groundNAP+base,z));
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
for(const x of [-12.99,-9.50,-4.64,.37,5.36]) {
 cuts.push(archedRecess(x,-8.45,1,0,0,1,1.43,.67,3.75,.65));
}
for(const x of [-11.56,-6.73,-1.17,4.21,9.96]) {
 cuts.push(archedRecess(x,9.34,1,0,0,-1,1.56,1.33,5.76,.69));
}
for(const [x,y,tx,ty,ix,iy] of [[10.66,-6.78,1,0,0,1],[14.36,-5.78,.84,.54,-.54,.84],
 [16.39,-1.70,.16,.99,-.99,.16],[17.00,6.05,-.16,.99,-.99,-.16]]){
 cuts.push(archedRecess(x,y,tx,ty,ix,iy,1.58,1.47,5.76,.74));
}
cuts.push(archedRecess(-20.36,2.13,0,1,1,0,1.82,-.10,3.49,.77));
cuts.push(archedRecess(-20.34,2.14,0,1,1,0,1.03,9.80,13.34,.72));
cuts.push(archedRecess(-16.91,5.61,1,0,0,-1,1.07,10.05,13.30,.73));
cuts.push(archedRecess(-16.91,-1.32,1,0,0,1,1.04,10.09,13.30,.73));
cuts.push(archedRecess(18.64,-5.10,1,-.10,.10,1,.97,.16,2.37,.56));
cuts.push(archedRecess(20.64,-5.36,1,-.10,.10,1,.90,.72,2.45,.54));

const clockPlates=[];
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){
 const clockHeight=23.23;
 const radial=(z)=> (2.27*.9239)*(38.56-z)/(38.56-21.65);
 clockPlates.push(hull([clockHeight-.77,clockHeight+.77].flatMap((z,i)=>
  [-.73,.73].flatMap(u=>[-.37,i ? .15 : -.12].map(d=>{
   const a=radial(z)+d;
   return [ox+nx*a-ny*u,oy+ny*a+nx*u,relative(z)];
  })))));
}

const detailed=union([southAisle,southChoir,northNave,northChoir,westRoof,consistory,chimney,
 tower,cornice,flaredFoot,lowerSpire,upperSpire,...piers,...clockPlates]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Dorpskerk (Zevenhuizen)',origin:[99701,447436],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-11,-10.54],[-8,-10.44],[-5.21,-10.51],[-2.13,-10.54],[2.12,-10.40],[5.3,-10.71],[9.3,-9.12]],
 replacesBuildings:['NL.IMBAG.Pand.1892100000651477'],
 description:'Tweebeukige hervormde Dorpskerk met afgeschuinde oostzijde, zadeldakconsistorie en westtoren met hoge achtkantige spits.',
 realWorld:{address:'Dorpsstraat 170, Zevenhuizen',monument:40452,construction:'vroege zestiende eeuw, herbouw 1700–1701, torenspits vernieuwd in 1967',
 groundNapM:groundNAP,ahnTopNapM:38.326,bagFootprintM2:611.94},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/40452',
 'https://www.hervormdzevenhuizen.nl/welkom/uitgebreide-historie-van-hervormde-kerk-te-zevenhuizen/',
 'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Zevenhuizen',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1892100000651477','https://www.ahn.nl/ahn-viewer'],
}});
