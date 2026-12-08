import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='kerkhofkapel-noordwijk';
const origin=[91268,472659];
const angle=138.50*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.40;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

const naveProfile=[[.009,.872,9.725],[.005,-.861,10.681]];
const nave=roofed([[-6.54,-2.34],[6.26,-2.21],[6.25,3.23],[-6.54,3.42]],naveProfile);
const transept=roofed(rect(-3.24,-4.00,2.42,5.07),[[.887,.013,10.717],[-.873,.002,9.793]]);
const northGable=roofed(rect(-3.15,4.87,2.36,5.14),[[.887,.013,10.95],[-.873,.002,10.02]]);
const southGable=roofed(rect(-3.16,-4.07,2.36,-3.87),[[.887,.013,10.95],[-.873,.002,10.02]]);
const frontGable=roofed(rect(-6.60,-2.28,-6.32,3.36),
  naveProfile.map(([a,b,c])=>[a,b,c+.19]));
const chancel=roofed([[6.01,-2.17],[8.11,-2.15],[8.11,3.21],[6.01,3.22]],
  [[-.122,.007,6.728]]);
const entry=roofed(rect(-8.32,-1.11,-6.34,2.19),[[.028,1.041,7.088],[.017,-1.055,8.228]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-.32,.60];
const oct=r=>circle(tc,r,8,Math.PI/8);
const roofTower=[
  taper(oct(.72),9.19,oct(.78),10.79),
  prism(oct(.775),relative(10.73),relative(12.32)),
  taper(oct(.77),12.13,oct(.89),12.46),
  taper(oct(.88),12.44,oct(.58),13.11),
  taper(oct(.57),13.09,oct(.23),14.88),
  hull([...ring(oct(.224),14.86),[-.31,.65,relative(15.63)]]),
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

function lancet(point,normal,width,sill,head,rise,depth) {
  const w=width/2,spring=head-rise;
  const shape=[[-w,sill],[w,sill],[w,spring],[.81*w,spring+.43*rise],[.45*w,spring+.78*rise],
    [0,head],[-.45*w,spring+.78*rise],[-.81*w,spring+.43*rise],[-w,spring]];
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

const cuts=[
  arch([-8.32,.56],[-1,0],1.53,2.57,5.91,.73,.50),
  cut([-6.60,.55],[-1,0],circle([0,8.39],.57,20),.31,h=>h>=8.39),
  cut([6.25,.56],[1,0],circle([0,8.82],.53,20),.31,h=>h>=8.82),
  arch([8.11,.50],[1,0],.89,3.50,5.15,.42,.33),
  lancet([-.46,5.08],[0,1],1.48,4.30,8.57,.96,.46),
  lancet([-.45,-4.05],[0,-1],1.48,4.30,8.57,.96,.46),
];
for (const x of [-4.76,4.18]) {
  const pos=x<0?3.39:3.26;
  const neg=x<0?-2.31:-2.23;
  cuts.push(arch([x,pos],[0,1],1.11,4.25,6.92,.59,.37),
    arch([x,neg],[0,-1],1.11,4.25,6.92,.59,.37));
}
for(const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const p=[tc[0]+nx*.78*Math.cos(Math.PI/8),tc[1]+ny*.78*Math.cos(Math.PI/8)];
  cuts.push(lancet(p,[nx,ny],.45,11.02,12.25,.36,.25));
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








const solid=union([nave,transept,northGable,southGable,frontGable,chancel,entry,...roofTower]).subtract(union(cuts));
const chapel=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(chapel,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(chapel.status()!=='NoError'||chapel.decompose().length!==1||chapel.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[chapel.status(),chapel.decompose().length,chapel.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kapel',chapel]],catalog:{
  name:'Kerkhofkapel (Noordwijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-9.55,-2.70],[-9.75,.48],[-9.55,3.40],[-6.25,4.72],[-4.55,5.72],
    [-1.76,6.51],[1.15,6.40],[3.77,5.50],[6.01,4.56],[8.19,4.68],[9.55,2.62],[9.56,-.44],
    [8.44,-3.61],[5.60,-3.65],[3.52,-4.46],[1.28,-5.19],[-1.95,-5.19],[-4.84,-4.68],[-6.40,-3.73]],
  replacesBuildings:['NL.IMBAG.Pand.0575100000055825'],
  description:'Neogotische witgepleisterde kerkhofkapel op kruisvormige plattegrond met laag portaal, ronde gevelvensters en achtzijdige dakruiter.',
  realWorld:{address:'Gooweg 37, Noordwijk',consecration:1889,bagRecordedYear:1900,
    towerRestoration:2023,groundNapM:groundNap,naveRidgeNapM:10.31,
    highestAHNNapM:15.595,spireRoofTopNapM:15.63},
  sources:['https://parochiesintmaarten.nl/onze-kerken/noordwijk-sint-jeroen/begraafplaats-sint-jeroen/',
    'https://kerkfotografie.nl/kerkhofkapel-noordwijk/',
    'https://www.timmerfabrikant.nl/houtbewerking/restauratie-en-renovatie/bijzondere-restauratie-klokkentoren-en-klokkenstoel-kerkhofkapel-noordwijk/7459/',
    'https://commons.wikimedia.org/wiki/Category:Kerkhofkapel_(Noordwijk)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0575100000055825',
    'https://www.ahn.nl/ahn-viewer'],
}});
