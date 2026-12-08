import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='hervormde-kerk-nieuwkoop';
const origin=[113446,462559];
const angle=.62*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.18;
const base=-.72;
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



const nave=roofed([[-8.37,-7.00],[11.76,-7.15],[14.68,-3.85],[14.29,2.97],[11.44,4.08],[-8.39,3.98]],
 [[-.009,-1.058,10.714],[-.009,1.074,14.04],[-1.047,1.019,25.651],[-.995,-1.013,22.018],[-1.792,.107,32.911]]);
const gable=roofed(rect(-8.52,-6.99,-7.96,3.98),[[-.009,-1.058,10.88],[-.009,1.074,14.21]]);
const westSouth=roofed(rect(-14.05,-6.96,-8.12,-1.43),[[-.006,1.044,11.618],[.01,-.954,4.771]]);
const westNorth=roofed(rect(-14.11,-1.59,-8.14,3.95),[[.012,-1.05,8.757],[-.008,.971,7.381]]);
const northEntry=roofed(rect(2.08,3.73,6.06,7.89),[[-1.228,.077,9.652],[1.22,.085,-.371]]);
const center=[-7.60,-1.54];
const ring=(r)=>Array.from({length:8},(_,i)=>{
 const a=(i+.5)*Math.PI/4;return [center[0]+r*Math.cos(a),center[1]+r*Math.sin(a)];
});
const roofSeat=rect(-8.51,-2.68,-6.67,-.43);
const rider=[
 prism(roofSeat,relative(10.43),relative(12.73)),
 prism(ring(.95),relative(12.07),relative(14.55)),
 taper(ring(.95),ring(1.11),14.22,14.56),
 hull([...ring3(ring(1.11),relative(14.56)),...ring3(ring(.55),relative(15.74)),[center[0],center[1],relative(18.64)]])
];
const buttresses=[];
for(const [x,y,side] of [[-7.63,3.98,1],[-3.29,4.01,1],[1.04,4.03,1],[6.68,4.06,1],[10.61,4.08,1],
 [-6.9,-7.02,-1],[-2.63,-7.05,-1],[1.61,-7.07,-1],[5.91,-7.10,-1],[10.10,-7.15,-1]]){
 const ymin=Math.min(y-side*.05,y+side*.83),ymax=Math.max(y-side*.05,y+side*.83);
 buttresses.push(taper(rect(x-.40,ymin,x+.40,ymax),rect(x-.34,y-.16,x+.34,y+.16),groundNap+base,5.98));
}
function pointed(x,y,tx,ty,ix,iy,w,lo,hi,depth){
 const r=w/2;
 const p=[[-r,lo],[r,lo],[r,hi-1.42*r],[.56*r,hi-.57*r],[0,hi],[-.56*r,hi-.57*r],[-r,hi-1.42*r]];
 return hull(p.flatMap(([u,z],i)=>[-.34,depth].map(d=>[x+tx*u+ix*d,y+ty*u+iy*d,relative(i<2?z:z-1.15*(d+.34))])));
}
const cuts=[];
for(const x of [-5.62,-1.15,8.60])cuts.push(pointed(x,4.05,1,0,0,-1,1.73,1.27,5.78,.49));
for(const x of [-5.12,-.66,3.75,8.15])cuts.push(pointed(x,-7.09,1,0,0,1,1.70,1.26,5.78,.53));
cuts.push(archedRecess(4.01,7.89,1,0,0,-1,1.19,-.17,2.47,.54));
cuts.push(archedRecess(-14.08,-3.55,0,1,1,0,1.31,-.13,3.44,.55));
cuts.push(archedRecess(14.48,.24,0,1,-1,0,1.02,1.32,2.95,.49));
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
 cuts.push(archedRecess(center[0]+.88*c,center[1]+.88*s,-s,c,-c,-s,.52,12.99,14.31,.24));
}
const detailed=union([nave,gable,westSouth,westNorth,northEntry,...rider,...buttresses]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Hervormde kerk (Nieuwkoop)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-15.04,-6.47],[-15.08,-4.65],[-15.17,-2.47],[-15.01,.12],[-15.16,2.77],[-7.77,-8.49],[-4.15,-8.61],[-.28,-8.48],[3.96,-8.60],[8.22,-8.66],[11.79,-8.63]],
 replacesBuildings:['NL.IMBAG.Pand.0569100000016783'],
 description:'Zaalkerk aan het Reghthuysplein met afgeschuinde steunberen, spitsboogvensters, houten westelijk klokkentorentje en driezijdig koor.',
 realWorld:{address:'Reghthuysplein 18, Nieuwkoop',monument:30525,construction:'1821–1822',groundNapM:groundNap,ahnTopNapM:16.563,bagFootprintM2:328.216},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30525','https://www.hervormd-nieuwkoop.nl/informatie/historie-kerkgebouw/',
  'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwkoop',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000016783','https://www.ahn.nl/ahn-viewer'],
}});
