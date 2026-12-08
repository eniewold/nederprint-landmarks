import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='st-johannes-onthoofding-moordrecht';
const origin=[106239,445069];
const angle=-37.27*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.66;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

const navePlanes=[[.003,1.177,7.589],[0,-1.165,13.239]];
const nave=roofed([[-11.53,-2.00],[11.10,-1.99],[11.20,7.02],[-11.53,7.02]],navePlanes);
const gable=roofed(rect(-11.67,-1.97,-11.36,6.99),[
  [.003,1.177,7.88],[0,-1.165,13.53],
]);
const lounge=roofed([[-6.15,-6.57],[3.93,-6.52],[3.70,-1.87],[-6.08,-1.87]],[[.003,.012,1.323]]);
const vestry=roofed([[4.52,-6.53],[11.29,-6.52],[11.29,-4.60],[11.07,-4.60],[11.10,-1.84],[4.53,-1.86]],
  [[.006,-.015,5.181]]);
const link=roofed([[3.28,-6.53],[5.23,-6.52],[5.12,-1.88],[3.28,-1.87]],
  [[.684,.028,-1.068]]);
const doorway=roofed(rect(-13.38,1.38,-11.37,3.65),[[.020,.013,2.131]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-10.43,2.50];
const oct=(r)=>circle(tc,r,8,Math.PI/8);
const baseOct=oct(.80);
const lantern=oct(.70);
const rim=oct(.82);
const turret=[
  taper(baseOct,8.95,lantern,11.50),
  prism(lantern,relative(11.45),relative(12.74)),
  taper(oct(.69),12.53,rim,12.83),
  taper(oct(.81),12.81,oct(.52),13.11),
  taper(oct(.51),13.09,oct(.13),13.51),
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
    ...facePoints(point,normal,rect(-w,bottom+1.55*(depth+.13),w,top),depth),
  ]);
}

const cuts=[
  cut([-11.67,2.50],[-1,0],circle([0,5.18],.78,22),.43,h=>h>=5.18),
  lintel([-13.38,2.51],[-1,0],1.61,-1.14,1.26,.49),
  lintel([-6.11,-4.17],[-1,0],1.02,-1.22,.71,.36),
  lintel([7.98,-6.52],[0,-1],1.02,1.05,3.79,.40),
  lintel([9.98,-6.52],[0,-1],.94,1.05,3.79,.38),
];
const projections=[
  pier([-11.57,-1.63],[-1,0],.54,5.74,.22),
  pier([-11.57,6.62],[-1,0],.54,5.74,.22),
  band([-11.55,-1.56],[-1,0],1.14,5.29,5.81,.16),
  band([-11.55,6.54],[-1,0],1.14,5.29,5.81,.16),
];

for (const x of [-9.19,-4.75,-.38,4.16,8.63]) {
  cuts.push(arch([x,7.02],[0,1],1.58,-.16,4.30,.78,.45));
  if (x<5.0) cuts.push(arch([x,-2.00],[0,-1],1.52,-.16,4.27,.76,.44));
}
for (const x of [-11.17,-6.97,-2.57,1.89,6.44,10.84]) {
  projections.push(pier([x,7.02],[0,1],.56,5.13,.27),
    pier([x,-2.00],[0,-1],.53,5.16,.24));
}

for(const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const p=[tc[0]+nx*.70*Math.cos(Math.PI/8),tc[1]+ny*.70*Math.cos(Math.PI/8)];
  cuts.push(arch(p,[nx,ny],.40,11.52,12.56,.23,.26));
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








const solid=union([nave,gable,lounge,vestry,link,doorway,...turret,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'St. Johannes Onthoofding (Moordrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.71,-2.12],[-15.46,2.67],[-14.13,7.36],[-11.75,8.82],[-7.85,8.61],
    [-3.61,8.58],[.62,8.61],[4.69,8.56],[8.93,8.59],[11.27,8.86],
    [-7.39,-5.24],[-6.85,-7.77],[-3.39,-8.14],[.73,-8.07],[4.87,-8.14],[9.11,-8.11]],
  replacesBuildings:['NL.IMBAG.Pand.1892100000645046'],
  description:'Neoclassicistische zaalkerk achter de pastorie met gepleisterde topgevel, ronde oculus en achtzijdig houten koepeltorentje.',
  realWorld:{address:'Oosteinde 23, Moordrecht',construction:1860,architect:'J.H. van Echten',
    monument:'rijksmonument 30097',groundNapM:groundNap,naveRidgeNapM:10.45,
    highestAHNNapM:13.291,turretRoofTopNapM:13.51},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30097',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0102.php',
    'https://www.oudzevenhuizenmoerkapelle.nl/wp-content/uploads/2016/01/Open-monumentendag-2016.pdf#page=18',
    'https://commons.wikimedia.org/wiki/Category:Johannes_Onthoofding,_Moordrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1892100000645046',
    'https://www.ahn.nl/ahn-viewer'],
}});
