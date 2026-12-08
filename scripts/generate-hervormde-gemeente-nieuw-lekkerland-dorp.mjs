import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='hervormde-gemeente-nieuw-lekkerland-dorp';
const origin=[106888,433869];
const angle=3.06*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=3.94;
const base=Math.fround(-2.01);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const outline=[
  [-8.05,16.14],[-8.10,2.02],[-8.44,1.34],[-9.72,1.70],[-9.74,1.31],[-14.75,1.37],
  [-14.74,-.43],[-24.16,-.43],[-24.13,-9.34],[-14.61,-9.25],[-14.61,-11.05],
  [-14.57,-11.11],[-9.60,-11.11],[-8.92,-11.46],[-9.00,-11.05],
  [2.91,-11.09],[2.99,-11.49],[3.60,-11.10],[6.22,-11.06],[6.20,-11.46],
  [6.92,-11.10],[10.81,-11.41],[10.83,-11.01],[14.81,-11.42],[19.85,-7.77],
  [20.12,-7.70],[19.80,-2.48],[20.13,-1.89],[14.81,1.70],[10.79,1.41],[10.31,1.74],
  [10.21,5.45],[15.02,5.59],[15.04,11.60],[10.43,11.54],[10.76,15.83],[10.38,16.15],
  [-7.47,15.81],[-7.44,16.20],
];
const footprint=prism(outline,base,relative(40));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);

const navePlanes=[[-.003,.994,22.43],[-.001,-.992,12.803]];
const nave=clipped([-14.82,-11.62,15.41,1.78],navePlanes);
const gable=roofed(rect(-14.86,-10.99,-14.53,1.23),
  navePlanes.map(([a,b,c])=>[a,b,c+.32]));
const choir=clipped([14.18,-11.55,20.23,1.86],[
  ...navePlanes,[-.726,-.793,24.053],[-1.091,.061,33.377],[-.710,.841,31.801],
]);
const westHall=clipped([-24.24,-9.42,-14.47,-.36],[[-.005,.958,17.060],[-.006,-.955,7.854]]);

// De noordelijke uitbreiding heeft twee naast elkaar liggende, gekoppelde dwarskappen.
const northHalls=[
  clipped([-8.59,-4.01,1.34,16.30],[[1.067,.002,20.165],[-1.063,.002,13.226]]),
  clipped([1.13,-4.02,10.90,16.26],[[1.060,.002,10.637],[-1.070,.001,22.801]]),
];
const porch=clipped([10.01,5.32,15.14,11.73],[[.015,1.053,1.621],[.011,-1.047,19.811]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function chamfered([x,y],halfWidth,chamfer) {
  const corner=halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const shaft=rect(-14.68,-7.24,-10.13,-2.66);
const shaftTop=rect(-14.62,-7.18,-10.19,-2.72);
const cornice=rect(-14.81,-7.38,-10.00,-2.52);
const spireFoot=chamfered([-12.44,-4.95],1.61,.41);
const spireNeck=chamfered([-12.43,-4.96],1.05,.34);
const tower=[
  taper(shaft,11.97,shaftTop,21.13),
  taper(rect(-14.59,-7.15,-10.22,-2.75),20.96,cornice,21.43),
  taper(rect(-14.79,-7.36,-10.02,-2.54),21.42,spireFoot,21.75),
  taper(chamfered([-12.44,-4.95],1.60,.41),21.73,spireNeck,25.39),
  hull([...ring(chamfered([-12.43,-4.96],1.04,.34),25.37),[-12.75,-5.04,relative(34.15)]]),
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

const cuts=[], projections=[];
for(const x of [-12.05,-7.09,-3.18,.79,4.76,8.65,12.56]) {
  cuts.push(arch([x,-11.08],[0,-1],1.55,5.47,10.11,.86,.54));
}
for(const x of [-13.97,-9.27,-5.30,-1.33,2.64,6.60,10.56,14.39]) {
  projections.push(pier([x,-11.08],[0,-1],.60,10.90,.36));
}
for(const [p,n] of [[[17.34,-9.43],[.545,-.838]],
  [[17.45,-.05],[.562,.827]]]) {
  cuts.push(arch(p,n,1.49,5.55,10.03,.82,.47));
}
cuts.push(arch([19.88,-4.97],[1,-.04],1.39,4.06,5.60,.49,.42),
  cut([20.03,-4.94],[1,-.04],circle([0,8.68],.58,18),.24,h=>h>=8.68),
  cut([-14.84,-4.88],[-1,0],circle([0,15.14],.55,18),.29,h=>h>=15.14));
for(const [p,n] of [
  [[-14.64,-4.96],[-1,0]],[[-10.17,-4.96],[1,0]],
  [[-12.40,-7.19],[0,-1]],[[-12.40,-2.71],[0,1]],
]) {
  cuts.push(cut(p,n,circle([0,19.70],.75,20),.31,h=>h>=19.70),
    arch(p,n,1.22,17.36,18.79,.44,.47));
}
for(const y of [-7.50,-2.63]) cuts.push(lintel([-24.15,y],[-1,0],1.14,4.12,6.95,.43));
cuts.push(lintel([-24.15,-4.92],[-1,0],1.39,3.98,7.32,.48));
for(const x of [-6.19,-3.30,-.43,2.86,5.67,8.50]) {
  cuts.push(lintel([x,15.89],[0,1],1.55,6.10,9.98,.49));
}
for(const y of [5.0,8.90,12.72]) {
  cuts.push(lintel([-8.11,y],[-1,0],1.38,5.70,9.21,.46));
}
cuts.push(lintel([15.035,8.61],[1,0],1.49,3.92,7.46,.52),
  lintel([12.60,11.57],[0,1],1.07,5.95,7.72,.39));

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








const solid=union([nave,gable,choir,westHall,...northHalls,porch,...tower,...projections])
  .subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hervormde Dorpskerk (Nieuw-Lekkerland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-26,-8],[-26,-4],[-26,0],[-21,1],[-16,2],[-9,6],[-9.5,13],[-9.6,17],
    [-5,18],[0,18],[5,18],[11,17],[16,12],[16,8],[16,4],[19,2],[21,-2],[21,-6],
    [18,-11],[13,-13],[8,-13],[3,-13],[-2,-13],[-7,-13],[-12,-13],[-16,-12],[-21,-11]],
  replacesBuildings:['NL.IMBAG.Pand.0571100000001564'],
  description:'Neoclassicistische dijkkerk aan de Lekdijk met driezijdige sluiting, hoge houten dakruiter en twee dwarskappen aan de noordzijde.',
  realWorld:{address:'Lekdijk 118, Nieuw-Lekkerland',construction:'1847–1848',architect:'D. Slingerland',
    towerConstruction:1906,northExtension:'1966–1967',inventoryMonument:'rijksmonument 527864 (inventaris)',
    groundNapM:groundNap,northGroundNapM:2.22,naveRidgeNapM:17.63,
    highestAHNNapM:33.709,spireRoofTopNapM:34.15},
  sources:['https://www.openmonumentendag.nl/monument/hervormde-dorpskerk-2/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0107.php',
    'https://www.monumenten.nl/monument/527864',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Nieuw-Lekkerland)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0571100000001564',
    'https://www.ahn.nl/ahn-viewer'],
}});
