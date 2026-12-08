import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='herengrachtkerk-leiden';
const origin=[94249,463756];
const angle=-12.10*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.58;
const base=-.69;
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



const roof=[[0,.525,12.974],[.001,-.522,14.112],[-1.429,.031,30.591],[.885,-.004,17.512]];
const hall=roofed([[-8.12,-8.20],[14.07,-8.33],[14.06,10.07],[-8.71,10.04]],roof);
const courtyard=roofed([[-15.15,4.33],[-15.05,-.90],[-8.25,-.78],[-8.12,-1.62],
  [-7.36,-1.58],[-7.38,4.62],[-8.45,4.65],[-8.55,9.98],[-10.03,9.98],
  [-10.05,4.52]], [[-.019,-.017,3.98]]);
const ends=[];
for(const [x,y,z] of [[-1.55,1.02,15.15],[8.95,1.08,15.25]]){
  ends.push(roofed(rect(x-.53,y-.68,x+.53,y+.68),[[0,1.16,z-1.16*y],[0,-1.16,z+1.16*y]],relative(12.80)));
}
const streetFront=prism(rect(13.45,-8.35,14.23,10.08),base,relative(10.12));
const cornice=taper(rect(14.03,-8.35,14.22,10.08),rect(13.97,-8.39,14.48,10.12),9.44,9.80);
const pediments=[];
for(const center of [-2.84,4.62]){
  const half=2.91;
  pediments.push(roofed(rect(13.36,center-half,14.22,center+half),
    [[0,.39,11.02-.39*center],[0,-.39,11.02+.39*center]],relative(9.56)));
}
const portals=[];
for(const y of [-2.84,4.62]){
  portals.push(prism(rect(14.03,y-1.98,14.58,y+1.98),base,relative(5.34)));
  portals.push(taper(rect(14.41,y-1.98,14.57,y+1.98),rect(14.33,y-2.06,14.74,y+2.06),5.18,5.51));
}
function pointed(x,y,ix,width,lo,hi,depth){
  const r=width/2;
  const outline=[[-r,lo],[r,lo],[r,hi-1.48*r],[.62*r,hi-.56*r],[0,hi],[-.62*r,hi-.56*r],[-r,hi-1.48*r]];
  return hull(outline.flatMap(([u,z],i)=>[-.31,depth].map(d=>[x+ix*d,y+u,relative(i<2?z:z-1.13*(d+.31))])));
}
function oculus(x,y,ix,z,r,depth){
  return hull(Array.from({length:16},(_,i)=>{
    const a=i*Math.PI/8;
    return [-.27,depth].map(d=>[x+ix*d,y+r*Math.cos(a),relative(z+r*Math.sin(a)-1.12*(d+.27))]);
  }).flat());
}
const cuts=[pointed(14.23,.9,-1,2.52,2.82,8.48,.46)];
for(const y of [-2.84,4.62]){
  cuts.push(oculus(14.23,y,-1,7.47,1.20,.46));
  cuts.push(archedRecess(14.58,y,0,1,-1,0,2.42,.27,4.63,.69));
}
for(const y of [-6.6,8.46])cuts.push(pointed(14.23,y,-1,2.17,2.87,8.45,.42));
for(const [x,y,w,hi] of [[-8.20,-5.65,2.66,8.18],[-8.32,-1.78,2.11,9.21],[-8.53,7.3,2.23,8.65]]){
  cuts.push(pointed(x,y,1,w,3.17,hi,.57));
}
cuts.push(oculus(-8.40,2.85,1,7.50,1.16,.54));
const detailed=union([hall,courtyard,...ends,streetFront,cornice,...pediments,...portals]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==0){
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Herengrachtkerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[15.77,-7.41],[15.81,-4.95],[16.02,-2],[15.74,.76],[15.86,3.93],[15.83,6.41],[15.73,8.41]],
 replacesBuildings:['NL.IMBAG.Pand.0546100000035417'],
 description:'Zaalkerk aan de Herengracht met schilddak, twee portalen, tympanen en afwisselende spitsboog- en ronde vensters.',
 realWorld:{address:'Herengracht 68–70, Leiden',monument:24777,construction:'1878',groundNapM:groundNap,ahnTopNapM:15.246,bagFootprintM2:447.858},
 sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/24777','https://commons.wikimedia.org/wiki/Category:Herengrachtkerk,_Leiden',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000035417','https://www.ahn.nl/ahn-viewer'],
}});
