import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hervormde-gemeente-waarder';
const angle=7.95*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNAP=-.77;
const base=-.70;
const relative=nap=>nap-groundNAP;

function roofed(outline,planes) {
 return planes.reduce((mesh,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
 },prism(outline,base,relative(30)));
}
function tapered(a,b,z0,z1) {
 return hull([...ring3(a,relative(z0)),...ring3(b,relative(z1))]);
}

const roofWest=[[-.028,-1.224,14.870],[-.004,1.225,13.903]];
const nave=roofed([[-22.31,-5.40],[3.14,-5.44],[3.12,6.26],[-21.94,6.29]],roofWest);
const westGable=roofed([[-22.34,-5.42],[-21.75,-5.42],[-21.38,6.28],[-21.97,6.32]],
 roofWest.map(([a,b,c])=>[a,b,c+.12]));
const choir=roofed([[2.71,-4.88],[17.99,-4.53],[20.99,-3.59],[22.86,-.99],
 [22.86,2.16],[21.14,4.51],[18.17,5.58],[2.67,5.61]],
 [[-.028,-1.224,14.87],[-.029,1.335,13.95],[-1.264,.091,36.08],[-.877,.99,28.892],[-.851,-.907,29.241]]);
const northWing=roofed([[-1.52,1.16],[7.60,1.16],[7.39,10.82],[-1.07,11.19]],
 [[-1.587,.067,18.623],[1.618,-.037,9.892]]);
const southWing=roofed([[-1.40,-10.75],[8.49,-10.24],[8.51,.49],[-1.40,.38]],
 [[-1.533,-.014,18.451],[1.650,-.020,9.732]]);
const northAnnex=roofed(rect(7.10,5.39,10.71,10.08),
 [[-.035,-.018,5.739],[-1.646,-.028,20.528],[-.111,-1.736,20.999]]);
const southAnnex=roofed([[7.20,-10.29],[10.85,-10.13],[10.87,-4.47],[7.19,-4.48]],
 [[-1.012,-.003,14.253],[-.096,.035,6.455],[-.07,1.077,15.041]]);
const southGable=roofed([[-1.42,-10.80],[8.44,-10.28],[8.44,-9.66],[-1.42,-10.20]],
 [[-1.533,-.014,18.6],[1.650,-.020,9.89]]);
const northGable=roofed([[-1.09,10.70],[7.44,10.33],[7.42,10.86],[-1.07,11.24]],
 [[-1.587,.067,18.77],[1.618,-.037,10.04]]);

const center=[-20.14,.47];
const ring=(r,k=1)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [center[0]+r*Math.cos(a),center[1]+r*k*Math.sin(a)];
});
const riderFoot=prism(rect(-22.07,-1.08,-18.04,2.24),relative(12.04),relative(15.71));
const lowerDrum=tapered(ring(1.70,.96),ring(1.62,.97),15.43,18.37);
const lantern=prism(ring(1.59,.97),relative(18.22),relative(20.13));
const eave=tapered(ring(1.56,.97),ring(1.74,.96),19.80,20.15);
const dome=hull([...ring3(ring(1.68,.96),relative(20.10)),...ring3(ring(1.38),relative(20.77)),
 ...ring3(ring(.87),relative(21.33)),...ring3(ring(.53),relative(21.73)),[center[0],center[1],relative(22.02)]]);

const buttresses=[];
for(const [x,y,s] of [[-18.7,-5.40,-1],[-14.73,-5.41,-1],[-9.37,-5.42,-1],[-4.0,-5.42,-1],
 [-18.47,6.30,1],[-14.12,6.29,1],[-9.36,6.28,1],[-4.48,6.28,1],
 [12.73,-4.63,-1],[17.8,-4.51,-1],[13.07,5.59,1],[17.61,5.59,1]]){
 buttresses.push(tapered(rect(x-.37,y-.60,x+.37,y+.60),rect(x-.34,y-s*.12-.31,x+.34,y-s*.12+.31),groundNAP+base,6.84));
}
for(const [x,y,dx,dy] of [[20.98,-3.60,.36,-.45],[22.80,-.98,.54,-.22],[22.79,2.19,.54,.24],[21.20,4.48,.37,.45]]){
 buttresses.push(tapered(rect(x+dx-.44,y+dy-.43,x+dx+.44,y+dy+.45),
 rect(x-.40,y-.41,x+.40,y+.41),groundNAP+base,7.40));
}

function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}


const cuts=[];
for(const [x,y,s] of [[-16.66,-5.40,1],[-12.02,-5.41,1],[-6.85,-5.42,1],[-2.63,-5.42,1],
 [-16.49,6.29,-1],[-11.77,6.29,-1],[-6.95,6.27,-1],[-3.20,6.26,-1],
 [11.77,-4.61,1],[15.08,-4.56,1],[18.59,-4.29,1],[11.68,5.59,-1],[15.21,5.59,-1],[18.69,5.43,-1]]){
 cuts.push(pointed(x,y,1,0,0,s,1.60,2.10,6.86,.68));
}
for(const [x,y,tx,ty,ix,iy] of [[21.97,-2.14,.58,.81,-.81,.58],[22.86,.55,0,1,-1,0],
 [22.02,3.39,-.59,.81,-.81,-.59]]){
 cuts.push(pointed(x,y,tx,ty,ix,iy,1.75,2.21,7.06,.70));
}
cuts.push(pointed(2.84,-10.56,1,.05,-.05,1,3.10,2.14,10.25,.84));
cuts.push(pointed(3.13,11.05,1,-.04,-.04,-1,2.90,2.19,10.10,.81));
cuts.push(pointed(-22.17,.54,0,1,1,0,1.92,-.42,3.74,.78));
cuts.push(pointed(9.58,10.05,1,0,0,-1,.87,.34,2.95,.49));
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(pointed(center[0]+1.48*c,center[1]+1.46*s,-s,c,-c,-s,.74,17.26,19.86,.47));
}

const detailed=union([nave,westGable,choir,northWing,southWing,northAnnex,southAnnex,southGable,northGable,
 riderFoot,lowerDrum,lantern,eave,dome,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Hervormde Gemeente Waarder (Waarder)',origin:[116039,452650],xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-20.91,-7.12],[-18.60,-7.11],[-15.98,-7.07],[-13.43,-7.07],[-10.81,-7.12],[-8.26,-7.09],[-5.58,-7.11],[-3.27,-7.07]],
 replacesBuildings:['NL.IMBAG.Pand.0595100000006359'],
 description:'Laatgotische dorpskerk met twee dwarsarmen, vijfzijdig koor, lage consistorie en koepelvormige westelijke dakruiter.',
 realWorld:{address:'Dorp 17, Waarder',monument:14132,construction:'omstreeks 1540, vernieuwd omstreeks 1774',
 groundNapM:groundNAP,ahnTopNapM:21.553,bagFootprintM2:611.646},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14132',
 'https://rhcrijnstreek.nl/bronnen/lokale-historie/bodegraven-reeuwijk/waarder/nederlands-hervormde-kerk/',
 'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Waarder',
 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0595100000006359','https://www.ahn.nl/ahn-viewer'],
}});
