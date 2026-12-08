import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='nederlands-hervormde-kerk-maasdam-2';
const origin=[97427,422470];
const angle=-1.61*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.18;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(27)));
}

const navePlanes=[[-.005,.775,11.255],[-.017,-.790,10.678]];
const nave=roofed(rect(-9.26,-5.70,12.07,5.06),navePlanes);
const endGable=roofed(rect(11.82,-5.57,12.22,4.94),
  navePlanes.map(([a,b,c])=>[a,b,c+.36]));
const westPlan=[
  [-12.43,5.27],[-13.21,5.27],[-13.21,4.63],[-13.62,4.63],[-13.62,-5.45],
  [-13.26,-5.45],[-13.26,-6.02],[-12.51,-6.02],[-12.51,-5.26],[-8.95,-5.26],
  [-8.95,4.58],[-12.43,4.58],
];
const westBlock=roofed(westPlan,[[.052,1.293,12.815],[-.068,-1.321,10.488]]);
const portalMass=roofed(rect(11.99,-1.55,13.63,1.42),[[0,1.03,4.30],[0,-1.03,4.17]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-12.31,-.23];
const lower=rect(-13.61,-1.54,-10.98,1.15);
const tall=rect(-13.58,-1.51,-11.01,1.12);
const rim=rect(-13.67,-1.62,-10.92,1.24);
const oct=(r)=>circle(tc,r,8,Math.PI/8);
const tower=[
  taper(lower,7.88,tall,16.96),
  taper(rect(-13.56,-1.49,-11.03,1.10),16.74,rim,17.14),
  taper(rect(-13.65,-1.60,-10.94,1.22),17.12,oct(.88),18.33),
  hull([...ring(oct(.874),18.31),[-12.26,-.14,relative(23.05)]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,shape,depth,top) {
  const inner=shape.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=shape.map(([w,h])=>[w,top(h)?h+.67:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lintel(point,normal,width,sill,head,depth) {
  return cut(point,normal,rect(-width/2,sill,width/2,head),depth,h=>h>sill+.02);
}

function arch(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const shape=[[-r,sill],[r,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    shape.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
  }
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.20),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.50),depth)]);
}

function band(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([
    ...facePoints(point,normal,rect(-w,bottom,w,top),-.13),
    ...facePoints(point,normal,rect(-w,bottom+1.50*(depth+.13),w,top),depth),
  ]);
}

const cuts=[], projections=[taper(rect(11.50,-.74,12.17,.20),9.98,rect(11.70,-.47,12.04,-.07),12.02)];
for(const [y,n] of [[-5.70,-1],[5.06,1]]) {
  for(const x of [-6.23,-1.07,4.10,9.23]) {
    cuts.push(arch([x,y],[0,n],1.53,2.38,5.72,.80,.41));
  }
  for(const x of [-8.89,-3.62,1.51,6.66,11.75]) {
    projections.push(pier([x,y],[0,n],.63,6.46,.27));
  }
  projections.push(band([1.51,y],[0,n],20.62,5.91,6.57,.14),
    band([1.51,y],[0,n],20.62,1.52,2.16,.16));
}
for(const [y,n] of [[-5.26,-1],[4.58,1]]) {
  cuts.push(lintel([-11.36,y],[0,n],1.16,1.24,4.03,.37));
}
for (const y of [-3.10,2.45]) cuts.push(lintel([-13.61,y],[-1,0],.98,1.14,3.98,.37));

cuts.push(arch([12.22,-.28],[1,0],1.67,4.08,9.45,.95,.45),
  cut([12.22,-.30],[1,0],circle([0,10.05],.30,16),.20,h=>h>=10.05),
  lintel([13.63,-.06],[1,0],1.59,.05,2.87,.46));
for(const y of [-4.62,4.20]) projections.push(pier([12.07,y],[1,0],.67,6.56,.36));
for(const y of [-1.17,1.03]) projections.push(pier([13.63,y],[1,0],.46,3.25,.25));

for(const [p,n] of [[[-13.59,-.23],[-1,0]],[[-11.00,-.23],[1,0]],
  [[-12.31,-1.52],[0,-1]],[[-12.31,1.13],[0,1]]]) {
  cuts.push(arch(p,n,.88,13.39,16.08,.40,.39));
}

// Maak bij de overgang naar float32 alleen bruikbare driehoeken aan.
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}








const solid=union([nave,endGable,westBlock,portalMass,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Nederlands Hervormde Kerk (Maasdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.17,-5.32],[-15.33,-2.61],[-15.18,.39],[-15.22,3.48],[-13.73,6.73],[-9.77,6.52],
    [-5.47,6.67],[-1.31,6.74],[2.98,6.64],[7.15,6.55],[11.28,6.54],[13.68,4.82],[15.0,2.11],
    [15.16,-.95],[13.71,-4.06],[13.39,-6.77],[9.36,-7.12],[5.11,-7.16],[.88,-7.14],
    [-3.29,-7.17],[-7.52,-7.23],[-11.67,-7.42]],
  replacesBuildings:['NL.IMBAG.Pand.0585100001328301'],
  description:'Neoclassicistische zaalkerk aan de Raadhuisstraat met rondboogvensters, ingang aan de oostgevel en houten geveltoren aan de achterzijde.',
  realWorld:{address:'Raadhuisstraat 37, Maasdam',construction:'1870–1871',architect:'J. Visser',
    bagRecordedYear:1915,monument:'gemeentelijk monument nummer 24 (voormalig Binnenmaas)',
    groundNapM:groundNap,naveRidgeNapM:11.0,highestAHNNapM:22.655,spireRoofTopNapM:23.05},
  sources:['https://www.openmonumentendag.nl/monument/kerk-maasdam/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0092.php',
    'https://maasdam.protestantsekerk.net/kerkgebouw',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Maasdam',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001328301',
    'https://www.ahn.nl/ahn-viewer'],
}});
