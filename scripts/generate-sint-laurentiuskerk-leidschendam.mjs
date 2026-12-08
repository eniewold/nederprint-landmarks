import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='sint-laurentiuskerk-leidschendam';
const origin=[91804,456750];
const angle=31.91*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.31;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(43)));
}

const outline=[
  [19.15,3.18],[19.15,4.41],[7.20,4.35],[6.54,4.76],[6.92,2.10],[1.35,2.10],
  [1.35,6.51],[2.18,6.51],[2.18,7.03],[1.36,7.03],[1.37,11.51],[2.15,11.51],
  [2.15,12.06],[1.46,12.06],[1.46,16.65],[2.24,16.65],[2.24,17.26],[1.51,17.26],
  [1.51,19.33],[2.08,19.68],[1.78,20.03],[.87,19.33],[-4.19,19.30],[-4.19,20.85],
  [-3.18,20.85],[-3.18,21.62],[-4.13,21.88],[-4.13,22.66],[-4.85,22.66],
  [-4.86,21.79],[-8.11,21.79],[-8.11,22.57],[-8.73,22.58],[-8.73,21.67],
  [-9.68,21.67],[-9.68,20.92],[-8.78,20.92],[-8.77,20.33],[-9.73,20.34],
  [-10.03,19.53],[-13.57,19.51],[-14.38,20.43],[-14.97,19.94],[-14.35,19.40],
  [-14.34,17.33],[-15.11,17.33],[-15.11,16.66],[-14.30,16.66],[-14.30,12.41],
  [-15.18,12.40],[-15.18,11.58],[-14.33,11.58],[-14.33,7.24],[-18.30,6.99],
  [-18.30,-2.30],[-18.85,-2.30],[-19.15,-3.49],[-18.29,-3.49],[-18.29,-10.10],
  [-19.07,-10.10],[-19.07,-10.81],[-18.38,-10.80],[-18.38,-11.48],[-14.67,-11.25],
  [-14.67,-15.25],[-15.41,-15.25],[-15.41,-15.84],[-14.77,-15.84],
  [-14.49,-16.63],[-14.13,-15.52],[-10.90,-15.91],[-10.18,-17.67],
  [-10.69,-18.23],[-10.31,-18.75],[-9.54,-18.32],[-8.10,-19.19],[-8.52,-20.06],
  [-7.88,-20.25],[-7.58,-19.24],[-5.86,-19.27],[-5.57,-20.10],[-5.05,-20.08],
  [-5.33,-19.16],[-3.88,-18.10],[-2.94,-18.68],[-2.79,-18.04],[-3.40,-17.58],
  [-2.76,-16.00],[-1.82,-15.71],[.66,-15.71],[.66,-17.91],[6.33,-17.89],
  [6.40,-16.67],[7.08,-16.67],[7.08,-15.95],[6.65,-15.95],[7.03,-10.22],
  [18.36,-10.22],[18.60,-13.34],[23.22,-13.34],[23.22,-7.98],[23.92,-7.98],
  [23.71,3.24],
];
const footprint=prism(outline,base,relative(43));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);

const navePlanes=[[.915,-.002,21.411],[-.928,.005,9.162]];
const nave=clipped([-11.53,-17.31,-1.47,20.22],navePlanes);
const choir=clipped([-11.01,-20.32,-2.41,-15.55],[
  ...navePlanes,[.564,.872,32.84],[-.583,.948,26.524],[0,1.252,35.88],
]);
const sideAisles=[
  clipped([-15.42,-16.69,-10.64,20.53],[[.673,-.007,15.265]]),
  clipped([-2.63,-16.13,2.32,20.11],[[-.698,.001,6.282]]),
  clipped([-18.98,-2.58,-14.35,7.24],[[.926,.005,19.188],[-.894,-.011,-11.395]]),
];
const transept=[
  clipped([-19.23,-11.56,-10.75,-2.25],[[-.017,.826,16.797],[-.022,-.838,5.101]]),
  clipped([-2.63,-11.58,7.19,-2.27],[[.019,.856,17.397],[.011,-.842,5.314]]),
];
const rectory=[
  clipped([4.75,-11.38,19.28,-2.91],[[-.001,.831,16.62],[-.023,-.876,4.61]]),
  clipped([6.36,-3.26,19.24,4.84],[[-.006,-.792,11.362],[0,.881,10.43]]),
  clipped([6.35,-7.47,19.19,1.09],[[.499,.01,4.208],[-.509,.017,17.195]]),
  clipped([10.92,-3.23,15.10,4.80],[[1.379,.174,-8.024],[-1.13,.098,25.25]]),
  clipped([18.23,-13.44,24.01,3.27],[[-.017,.007,3.512]]),
  clipped([.54,-17.98,7.19,-10.12],[[.002,.717,15.436],[.007,-.952,-7.046]]),
  clipped([1.00,-3.20,7.11,2.24],[[0,0,2.40]]),
];

const towerFoot=rect(-8.80,16.62,-4.40,21.83);
const belfry=rect(-8.66,16.78,-4.55,21.65);
const towerPoint=[-6.57,19.20];
function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function chamfered([x,y],halfWidth,chamfer) {
  const corner=halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
function gable([x,y],[nx,ny],width,bottom,top) {
  const shape=[[-width/2,bottom],[width/2,bottom],[0,top]];
  return hull([...facePoints([x,y],[nx,ny],shape,-.74),...facePoints([x,y],[nx,ny],shape,0)]);
}

const octFoot=chamfered(towerPoint,2.12,.47);
const octNeck=chamfered(towerPoint,1.42,.51);
const tower=[
  clipped([-9.81,18.42,-3.03,22.76],[[0,0,9.84]]),
  taper(towerFoot,groundNap+base,belfry,20.94),
  taper(rect(-8.62,16.82,-4.59,21.61),20.80,rect(-8.81,16.68,-4.39,21.86),21.23),
  taper(rect(-8.79,16.70,-4.41,21.84),21.21,octFoot,21.84),
  taper(chamfered(towerPoint,2.11,.47),21.82,octNeck,26.02),
  hull([...ring(chamfered(towerPoint,1.41,.51),26.00),[-6.57,19.20,relative(39.69)]]),
  gable([-6.59,21.82],[0,1],4.03,21.18,25.18),
  gable([-6.57,16.72],[0,-1],4.03,21.18,25.18),
  gable([-8.75,19.20],[-1,0],4.37,21.18,25.18),
  gable([-4.44,19.20],[1,0],4.37,21.18,25.18),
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
for(const [x,y,n] of [[-14.34,9.29,-1],[-14.33,14.48,-1],[-14.34,18.38,-1],
  [1.42,4.14,1],[1.44,9.35,1],[1.48,14.45,1],[1.51,18.31,1],
  [-14.70,-13.19,-1]]) {
  cuts.push(arch([x,y],[n,0],1.29,1.94,6.72,.92,.44));
}
for(const [x,y,n] of [[-14.33,7.19,-1],[-14.30,11.98,-1],[-14.34,16.96,-1],
  [1.37,6.77,1],[1.39,11.76,1],[1.45,16.95,1]]) {
  projections.push(pier([x,y],[n,0],.72,6.81,.76));
}
for(const [x,y,n] of [[-11.49,-12.58,-1],[-11.46,-4.88,-1],[-11.47,.15,-1],
  [-11.47,5.09,-1],[-11.48,10.10,-1],[-11.47,15.11,-1],
  [-1.52,-12.58,1],[-1.52,-4.88,1],[-1.51,.15,1],[-1.50,5.09,1],
  [-1.50,10.10,1],[-1.49,15.11,1]]) {
  cuts.push(arch([x,y],[n,0],1.00,9.36,13.43,.67,.40));
}
for(const [p,n] of [
  [[-6.56,-19.27],[0,-1]],[[-9.22,-18.56],[-.48,-.88]],[[-4.18,-18.39],[.55,-.835]],
]) cuts.push(arch(p,n,1.29,4.04,10.58,.95,.46));
for(const [p,n] of [[[-10.01,-17.87],[-.83,-.55]],[[-8.03,-19.68],[-.39,-.92]],
  [[-5.38,-19.72],[.29,-.96]],[[-2.95,-18.14],[.69,-.72]]]) {
  projections.push(pier(p,n,.65,9.63,.67));
}
cuts.push(arch([-6.56,21.80],[0,1],1.95,-.61,6.08,1.27,.53),
  arch([-6.56,21.78],[0,1],1.67,7.29,15.23,1.00,.49),
  arch([-12.29,19.48],[0,1],1.38,1.48,6.73,.90,.38),
  arch([-.94,19.33],[0,1],1.38,1.48,6.73,.90,.38),
  cut([-18.31,-6.96],[-1,0],circle([0,8.94],1.03,22),.43,h=>h>=8.94));
for(const y of [-8.13,-6.96,-5.79]) cuts.push(arch([-18.31,y],[-1,0],.93,2.52,7.23,.68,.49));
for(const [x,y,nx,ny] of [
  [-6.58,21.73,0,1],[-6.58,16.71,0,-1],[-8.73,19.21,-1,0],[-4.48,19.21,1,0],
]) {
  for(const w of [-.57,.57]) {
    cuts.push(arch([x-w*ny,y+w*nx],[nx,ny],.91,16.47,20.42,.58,.47));
  }
  cuts.push(cut([x+.065*nx,y+.065*ny],[nx,ny],circle([0,22.71],.74,20),.32,h=>h>=22.71));
}
projections.push(
  pier([-8.40,21.70],[0,1],.78,20.32,.82),
  pier([-4.71,21.71],[0,1],.78,20.32,.82),
  pier([-8.77,21.22],[-1,0],.77,21.19,.67),
  pier([-4.45,21.02],[1,0],.77,21.19,.67),
);
for (const x of [8.28,10.79,15.06,17.67]) {
  cuts.push(lintel([x,-10.20],[0,-1],1.04,1.33,4.86,.42),
    lintel([x,4.39],[0,1],.98,1.33,4.83,.41));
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








const solid=union([nave,choir,...sideAisles,...transept,...rectory,...tower,...projections])
  .subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Laurentiuskerk (Leidschendam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.62,-11.83],[-20.75,-7.43],[-20.61,-2.87],[-19.92,2.39],[-19.65,7.69],
    [-16.65,9.15],[-16.58,13.78],[-16.49,18.23],[-14.93,22.50],[-11.08,23.64],
    [-7.47,24.31],[-3.06,24.36],[1.72,22.24],[4.32,18.28],[4.16,13.72],
    [4.23,9.04],[5.41,6.38],[10.49,6.23],[15.58,6.21],[20.71,5.75],[25.50,3.14],
    [25.71,-2.07],[25.65,-7.63],[25.22,-13.31],[20.28,-15.28],[15.02,-12.18],
    [10.26,-12.16],[8.93,-16.69],[6.37,-19.68],[1.02,-19.59],[-3.83,-20.89],
    [-8.71,-22.18],[-13.35,-19.27],[-17.18,-15.94]],
  replacesBuildings:['NL.IMBAG.Pand.1916100000102103'],
  description:'Neogotische driebeukige kruiskerk in Stompwijk met hoge naaldspits, veelhoekig koor en aangebouwde pastorie.',
  realWorld:{address:'Doctor van Noortstraat 86–88, Stompwijk (postplaats Leidschendam)',
    construction:'1871–1873',consecration:1878,architect:'Evert Margry',monument:'rijksmonumenten 510315 en 510316',
    groundNapM:groundNap,naveRidgeNapM:15.36,highestAHNNapM:29.156,reportedTowerHeightM:42,spireRoofTopNapM:39.69},
  sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/510315',
    'https://kennis.cultureelerfgoed.nl/index.php/Complexen/510314',
    'https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=55',
    'https://hhpp-oost.nl/h-laurentius/',
    'https://commons.wikimedia.org/wiki/Category:Laurentiuskerk,_Stompwijk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000102103',
    'https://www.ahn.nl/ahn-viewer'],
}});
