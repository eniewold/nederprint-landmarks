import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='onze-lieve-vrouw-geboortekerk-rijpwetering';
const origin=[100136,467427];
const angle=11.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.22;
const base=-.77;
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




const naveRoof=[[.001,-1.056,18.978],[-.004,1.06,16.404]];
const nave=roofed(rect(-20.485,-6.758,12.96,9.90),naveRoof);
const westGable=roofed(rect(-20.565,-6.79,-20.01,9.94),[[.001,-1.056,19.26],[-.004,1.06,16.70]]);
const eastGable=roofed(rect(12.54,-6.64,13.07,9.91),naveRoof);
const choir=roofed([[12.31,-2.36],[14.13,-2.32],[16.27,.13],[16.93,.14],[16.93,3.23],
 [16.27,3.22],[14.41,5.17],[12.35,5.21]], [...naveRoof,[-1.224,-.944,35.918],[-1.377,.974,35.695],[-1.55,0,39.304]]);
const southAddition=roofed(rect(-.81,-8.34,8.52,-6.50),[[-.006,.03,4.092]]);
const southSacristy=roofed([[8.20,-9.88],[13.46,-10.045],[14.26,-7.10],[14.15,-3.76],
 [13.7,-2.188],[8.36,-2.55]], [[-.038,.396,7.642],[-.607,-.037,12.743],[0,0,6.31]]);
const lowSouthLink=roofed([[8.213,-9.882],[20.845,-10.194],[20.849,-7.133],[13.39,-7.127],[11.03,-6.78],[8.23,-6.80]],
 [[-.028,.012,2.868]]);
const northSacristy=roofed([[8.31,4.94],[14.411,5.167],[14.38,7.78],[12.94,9.02],[11.18,9.25],[8.27,9.20]],
 [[-.024,-1.363,18.275],[-.047,1.562,-1.292],[-1.958,-.87,39.464]]);
const cx=-16.77,cy=1.30;
function towerFoot(half){
 return rect(cx-half,cy-half,cx+half,cy+half);
}
function octagon(h,c){
 return [[-h+c,-h],[h-c,-h],[h,-h+c],[h,h-c],[h-c,h],[-h+c,h],[-h,h-c],[-h,-h+c]]
  .map(([u,v])=>[cx+u,cy+v]);
}
const towerLower=taper(rect(-20.53,-2.04,-13.75,4.85),towerFoot(2.94),groundNap+base,18.61);
const lowerCornice=taper(towerFoot(2.933),towerFoot(3.017),18.33,18.67);
const towerSquare=taper(towerFoot(2.745),towerFoot(2.64),18.46,24.51);
const upperCornice=taper(towerFoot(2.637),towerFoot(2.798),24.27,24.61);
const belfry=taper(octagon(2.532,.87),octagon(2.376,.82),24.54,30.23);
const spireFoot=hull([...ring3(octagon(2.366,.844),relative(30.16)),...ring3(octagon(1.43,.57),relative(34.84)),
 [cx,cy,relative(43.15)]]);
const frontals=[];
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){
 const shape=(d,w)=>[-w,w].map(t=>[cx+d*nx-t*ny,cy+d*ny+t*nx]);
 frontals.push(hull([...ring3([...shape(1.25,1.14),...shape(2.397,1.14)],relative(28.73)),
  ...ring3(shape(2.36,.18),relative(32.20)),[cx+nx,cy+ny,relative(32.20)]]));
}
function pointed(x,y,tx,ty,ix,iy,width,sill,head,depth){
 const radius=width/2;
 const arch=[[-radius,sill],[radius,sill],[radius,head-1.42*radius],[.56*radius,head-.57*radius],
 [0,head],[-.56*radius,head-.57*radius],[-radius,head-1.42*radius]];
 return hull(arch.flatMap(([u,z],i)=>[-.3,depth].map(d=>[x+u*tx+d*ix,y+u*ty+d*iy,
  relative(i<2?z:z-1.14*(d+.3))])));
}
const buttresses=[];
for(const side of [-1,1]){
 const edge=side>0?9.90:-6.756;
 for(const x of [-18.65,-13.39,-8.53,-3.62,1.29,6.25,11.02]){
  buttresses.push(taper(rect(x-.42,edge-.47,x+.42,edge+.47),
   rect(x-.34,edge-side*.24-.32,x+.34,edge-side*.24+.32),groundNap+base,8.38));
 }
}
for(const [x,y,t] of [[-20.56,-2.04,-1],[-20.56,4.80,1],[14.3,-2.11,-1],[14.50,5.18,1]]){
 buttresses.push(taper(rect(x-.36,y-.45,x+.48,y+.46),
  rect(x-.25,y-t*.24-.32,x+.41,y-t*.24+.32),groundNap+base,x<-19?16.64:10.20));
}
const cuts=[pointed(-20.52,cy,0,1,1,0,2.59,.08,4.79,.69),
 pointed(-20.48,cy,0,1,1,0,2.60,6.45,16.06,.92)];
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){
 for(const d of [-1.12,1.12])cuts.push(pointed(cx+2.704*nx-d*ny,cy+2.704*ny+d*nx,
  -ny,nx,-nx,-ny,1.28,19.05,23.60,.55));
 cuts.push(pointed(cx+2.418*nx,cy+2.418*ny,-ny,nx,-nx,-ny,1.63,26.80,31.61,.62));
}
for(const x of [-16.05,-10.96,-6.06,-1.16,3.78,8.61]){
 cuts.push(pointed(x,9.903,1,0,0,-1,1.59,2.58,8.34,.51));
 if(x<-.90)cuts.push(pointed(x,-6.758,1,0,0,1,1.55,2.62,8.39,.51));
}
for(const [x,y,tx,ty,ix,iy] of [[16.93,1.71,0,1,-1,0],[15.18,-1.115,.66,.75,-.75,.66],
 [15.16,4.47,-.68,.73,-.73,-.68]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.69,5.84,12.05,.60));
}
const detailed=union([nave,westGable,eastGable,choir,southAddition,southSacristy,lowSouthLink,northSacristy,
 towerLower,lowerCornice,towerSquare,upperCornice,belfry,spireFoot,...frontals,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Onze-Lieve-Vrouw-Geboortekerk (Rijpwetering)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-21.45,-5.53],[-21.44,-3.09],[-21.49,-.50],[-21.51,1.88],[-21.48,4.68],[-21.40,6.97],
 [-21.40,9.28],[-18.79,10.97],[-15.04,10.98],[-10.83,10.98]],
 replacesBuildings:['NL.IMBAG.Pand.1884100000019692'],
 description:'Neogotische pseudobasiliek van Theo Molkenboer met ingebouwde westtoren, achtkantige klokkenverdieping, naaldspits met frontalen en driezijdig koor.',
 realWorld:{address:'Pastoor van der Plaatstraat 15, Rijpwetering',construction:'1858–1860',monumentId:'7127',groundNapM:groundNap,ahnTopNapM:43.621,bagFootprintM2:644.885},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/7127',
 'https://rkgroenehart.nl/parochiekernen/geschiedenis-kerken-oud-ade-en-rijpwetering/',
 'https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouwe_Geboorte_kerk,_Rijpwetering',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000019692','https://www.ahn.nl/ahn-viewer'],
}});
