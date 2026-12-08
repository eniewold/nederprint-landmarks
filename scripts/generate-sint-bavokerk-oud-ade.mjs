import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='sint-bavokerk-oud-ade';
const origin=[98852,467399];
const angle=100.88*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.96;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const outline=[
  [14.98,9.88],[10.72,9.88],[10.72,6.43],[6.36,6.42],[6.36,7.45],[.22,7.45],
  [-.02,6.59],[-3.51,6.59],[-3.51,7.39],[-9.73,7.39],[-10.07,6.20],
  [-18.02,6.39],[-18.03,5.32],[-17.47,5.32],[-17.47,2.81],[-18.74,2.81],
  [-18.75,-1.71],[-17.48,-1.71],[-17.48,-4.56],[-18.05,-4.56],[-18.04,-5.79],
  [-14.36,-5.79],[-14.36,-8.31],[-8.84,-8.31],[-8.84,-6.25],[-4.63,-6.25],
  [-4.63,-8.53],[.85,-8.72],[.85,-5.97],[1.91,-5.97],[1.91,-8.58],
  [15.22,-8.84],[15.22,-3.65],[17.61,-2.72],[19.11,-.76],[19.11,1.94],
  [17.45,4.11],[14.98,4.82],
];
const footprint=prism(outline,base,relative(40));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);

const navePlanes=[[.002,.775,13.129],[.006,-.776,14.028]];
const nave=clipped([-18.13,-5.90,11.28,6.62],navePlanes);
const gable=roofed(rect(-17.65,-5.52,-17.29,6.19),navePlanes.map(([a,b,c])=>[a,b,c+.22]));
const choir=clipped([10.92,-3.87,19.24,5.04],[
  [-.070,.746,12.801],[-.073,-.752,13.749],[-.581,-.412,21.014],
  [-.634,.444,21.487],[-.728,.015,22.922],
]);
const sacristies=[
  clipped([-.03,-8.91,11.25,-4.75],[[.084,.157,3.196]]),
  clipped([-4.78,-8.83,2.07,-4.75],[[-.006,.002,3.046]]),
  clipped([-14.49,-8.43,-8.55,-5.25],[[-.019,-1.024,-2.829],[-.020,1.144,12.537]]),
  clipped([10.75,-8.97,15.41,-3.53],[[-.003,.090,5.767]]),
  clipped([10.51,4.74,15.08,9.97],[[.003,-.087,5.779]]),
];
const sideChapelRoofs=[
  clipped([-10.16,3.69,-3.59,7.50],[[1.045,.195,18.091],[-.937,.214,4.19]]),
  clipped([.15,3.95,6.47,7.55],[[1.010,.184,7.694],[-1.005,.184,14.115]]),
  clipped([-10.21,-7.12,-3.25,-2.37],[[.938,-.145,17.608],[-.916,-.203,4.695]]),
  clipped([.36,-6.10,6.89,-2.43],[[.979,-.148,8.049],[-.990,-.157,14.488]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function chamfered([x,y],halfWidth,chamfer) {
  const corner=halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const towerFoot=rect(-18.75,-1.71,-14.19,2.81);
const towerTop=rect(-18.64,-1.62,-14.28,2.72);
const upperShaft=rect(-18.60,-1.56,-14.32,2.66);
const cornice=rect(-18.80,-1.78,-14.13,2.89);
const topCentre=[-16.47,.56];
const tower=[
  taper(towerFoot,groundNap+base,towerTop,18.50),
  taper(rect(-18.60,-1.58,-14.32,2.68),18.30,rect(-18.73,-1.70,-14.18,2.81),18.64),
  taper(rect(-18.71,-1.68,-14.20,2.79),18.61,upperShaft,19.05),
  prism(upperShaft,relative(18.91),relative(25.73)),
  taper(rect(-18.57,-1.53,-14.35,2.63),25.48,cornice,25.89),
  taper(rect(-18.78,-1.76,-14.15,2.87),25.86,chamfered(topCentre,1.60,.43),26.38),
  taper(chamfered(topCentre,1.59,.43),26.36,chamfered(topCentre,1.03,.30),29.02),
  hull([...ring(chamfered(topCentre,1.021,.30),29.00),[-16.49,.62,relative(36.53)]]),
];

const turrets=[];
for (const [x,y] of [[-17.26,-5.15],[-17.22,5.84]]) {
  const foot=rect(x-.77,y-.62,x+.77,y+.62);
  const top=rect(x-.64,y-.55,x+.64,y+.55);
  const rim=rect(x-.75,y-.67,x+.75,y+.67);
  const oct=r=>circle([x,y],r,8,Math.PI/8);
  turrets.push(taper(foot,groundNap+base,top,14.03),
    taper(rect(x-.61,y-.52,x+.61,y+.52),13.85,rim,14.22),
    taper(rect(x-.73,y-.65,x+.73,y+.65),14.19,oct(.57),14.67),
    hull([...ring(oct(.56),14.65),[x,y,relative(17.06)]]));
}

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
for(const [x,y,n,sill,head] of [
  [-12.29,6.31,1,3.00,7.39],[-10.05,6.34,1,3.05,7.48],
  [-1.76,6.59,1,3.08,7.73],[8.49,6.43,1,3.05,7.80],
  [-12.53,-5.78,-1,4.90,7.74],[-2.90,-5.78,-1,3.38,7.61],
  [8.64,-5.78,-1,3.60,7.73],
]) {
  cuts.push(arch([x,y],[0,n],1.53,sill,head,.74,.50));
}
for(const [x,y,n] of [[-6.94,7.39,1],[3.19,7.45,1],[-6.78,-6.25,-1],[3.23,-6.10,-1]]) {
  cuts.push(cut([x,y],[0,n],circle([0,10.03],.66,18),.35,h=>h>=10.03));
  for (const offset of [-.52,.52]) {
    cuts.push(arch([x+offset,y],[0,n],.87,3.86,8.83,.56,.45));
  }
}
for(const [x,y,n] of [[-14.44,6.33,1],[-10.16,6.20,1],[-3.61,6.59,1],[.02,6.59,1],
  [6.43,6.42,1],[-14.32,-5.77,-1],[-4.62,-5.76,-1],[.89,-5.88,-1]]) {
  projections.push(pier([x,y],[0,n],.61,8.28,.39));
}
for(const [p,n] of [
  [[16.32,-3.16],[.48,-.877]],[[18.28,-1.87],[.80,-.60]],[[19.09,.61],[1,0]],
  [[18.29,3.00],[.80,.60]],[[16.24,4.43],[.37,.93]],
]) cuts.push(arch(p,n,1.22,4.06,8.50,.65,.49));
for (const y of [-7.65,7.76]) {
  cuts.push(arch([15.10,y],[1,0],1.11,1.38,3.88,.51,.46));
}
cuts.push(arch([-18.74,.56],[-1,0],1.76,.11,3.95,.58,.52),
  cut([-18.68,.56],[-1,0],circle([0,11.92],1.02,24),.45,h=>h>=11.92));
for(const y of [-3.34,4.56]) {
  cuts.push(arch([-17.65,y],[-1,0],1.04,3.04,7.09,.58,.38));
}
for(const y of [-.08,1.20]) {
  cuts.push(arch([-18.70,y],[-1,0],.89,6.07,10.03,.53,.42));
}
for(const [x,y,nx,ny] of [
  [-18.60,.55,-1,0],[-14.32,.55,1,0],[-16.46,-1.56,0,-1],[-16.46,2.66,0,1],
]) {
  for(const w of [-.77,.77]) {
    cuts.push(arch([x-w*ny,y+w*nx],[nx,ny],1.08,19.76,23.18,.59,.56));
  }
  cuts.push(cut([x,y],[nx,ny],circle([0,24.26],.48,18),.31,h=>h>=24.26));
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








const solid=union([nave,gable,choir,...sacristies,...sideChapelRoofs,...tower,...turrets,...projections])
  .subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Bavokerk (Oud Ade)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.08,-5.89],[-20.51,-2.26],[-20.57,1.92],[-20.05,6.22],[-17.21,8.22],
    [-13.12,8.13],[-9.03,9.14],[-4.90,9.23],[-.74,9.23],[3.45,9.23],[7.53,8.79],[10.39,11.27],
    [14.54,11.43],[16.51,8.90],[16.68,5.76],[18.79,4.91],[20.56,2.79],[20.61,-.94],
    [18.75,-3.98],[16.44,-6.47],[14.81,-10.26],[10.67,-10.14],[6.32,-10.04],
    [2.26,-10.02],[-1.93,-10.26],[-6.18,-10.23],[-10.27,-9.93],[-14.56,-9.86],[-16.88,-7.77]],
  replacesBuildings:['NL.IMBAG.Pand.1884100000018646'],
  description:'Neoromaanse eenbeukige dorpskerk met zevenzijdig koor, romaanse rondboogvensters en een hoge fronttoren tussen twee arkeltorens.',
  realWorld:{address:'Leidseweg 4–6, Oud Ade',construction:1868,consecration:1869,architect:'H.J. van den Brink',
    monument:'rijksmonument 386998',groundNapM:groundNap,naveRidgeNapM:13.63,
    historicSpecificationTowerHeightM:34,highestAHNNapM:37.108,spireRoofTopNapM:36.53},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/386998',
    'https://www.openmonumentendag.nl/monument/sint-bavo-kerk/',
    'https://stichtingoudalkemade.nl/losse%20artikelen/ST%20Bavokerk%20OudAde.pdf#page=12',
    'https://commons.wikimedia.org/wiki/Category:Sint-Bavokerk_(Oud_Ade)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000018646',
    'https://www.ahn.nl/ahn-viewer'],
}});
