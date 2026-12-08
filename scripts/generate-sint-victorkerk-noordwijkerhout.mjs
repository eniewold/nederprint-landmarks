import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='sint-victorkerk-noordwijkerhout';
const origin=[93670,474053];
const angle=140.82*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.24;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(35)));
}

const outline=[
  [-13.59,-6.00],[-12.60,-6.00],[-12.60,-5.20],[-9.38,-5.20],[-9.38,-6.05],
  [-8.40,-6.05],[-8.40,-5.21],[-5.18,-5.21],[-5.18,-6.11],[-4.35,-6.11],
  [-4.35,-5.28],[-1.18,-5.27],[-1.17,-6.19],[1.21,-6.18],[1.22,-9.08],
  [1.93,-9.07],[1.93,-9.90],[2.72,-9.90],[2.72,-9.07],[6.30,-9.06],
  [6.28,-14.74],[9.60,-14.74],[9.65,-11.24],[12.47,-11.79],[12.47,-11.24],
  [14.61,-11.25],[14.61,-11.82],[15.49,-11.82],[15.49,-11.26],[20.85,-11.28],
  [20.84,-11.96],[22.56,-11.97],[22.57,-9.18],[21.40,-9.18],[21.41,-4.45],
  [22.12,-4.02],[21.78,-3.47],[22.75,-1.28],[23.81,-1.75],[24.18,-.92],
  [23.19,-.48],[23.20,1.53],[24.36,2.23],[23.84,3.09],[23.11,2.66],
  [21.70,4.98],[22.47,5.45],[21.88,6.43],[17.67,5.86],[17.66,7.23],
  [15.03,10.34],[15.02,11.29],[13.96,11.28],[13.97,10.36],[9.24,10.32],
  [9.24,11.18],[8.27,11.17],[8.28,10.37],[-7.13,10.20],[-7.14,6.86],
  [-8.39,6.86],[-8.39,7.51],[-9.46,7.52],[-9.46,6.86],[-12.69,6.87],
  [-12.69,7.53],[-13.63,7.53],[-13.63,6.86],[-16.80,6.86],[-16.79,7.56],
  [-17.79,7.56],[-17.79,6.89],[-22.91,6.90],[-22.91,8.42],[-22.22,8.42],
  [-22.22,12.36],[-26.03,12.37],[-25.49,6.88],[-27.75,7.38],[-27.76,-5.71],
  [-26.76,-5.71],[-26.76,-5.06],[-22.04,-5.05],[-22.04,-5.93],[-21.17,-5.93],
  [-21.17,-5.13],[-17.70,-5.13],[-17.70,-5.97],[-16.75,-5.97],[-16.75,-5.16],
  [-13.59,-5.16],
];
const footprint=prism(outline,base,relative(35));
const clipped=(bounds,planes)=>roofed(rect(...bounds),planes).intersect(footprint);

const naveProfile=[[-.003,.947,13.759],[-.004,-.946,15.424]];
const nave=clipped([-27.87,-7.53,9.52,7.64],naveProfile);
const frontGable=roofed(rect(-27.90,-5.21,-27.58,6.95),
  naveProfile.map(([a,b,c])=>[a,b,c+.25]));
const transept=[
  clipped([1.07,-9.24,15.65,.96],[[.999,.001,5.49],[-1.014,-.011,23.889]]),
  clipped([1.06,.53,15.22,11.40],[[1.014,.006,5.352],[-1.008,.007,23.810]]),
];
const choir=clipped([8.87,-4.28,24.46,6.48],[
  [-.038,1.175,14.058],[-.027,-1.183,15.905],[-.965,-.710,34.017],[-.964,.740,32.837],
]);
const choirSide=[
  clipped([12.58,-9.43,15.88,-3.61],[[-.039,1.11,18.722],[-.024,-1.143,5.381]]),
  clipped([12.63,5.23,16.47,10.29],[[-.035,1.189,3.394],[-.014,-1.118,20.223]]),
];
const sideRooms=[
  clipped([-7.25,6.66,2.36,10.42],[[.017,-.023,3.60]]),
  clipped([6.17,-11.94,15.94,-8.70],[[-.022,-.006,4.997]]),
  clipped([15.49,-11.39,22.64,-3.60],[[1.172,-.002,-13.80],[-1.185,-.019,29.282]]),
  clipped([16.60,-6.03,20.88,-3.38],[[.013,-1.318,-.135]]),
  clipped([20.62,-12.11,22.68,-9.04],[[-2.83,.716,79.714],[-.712,-2.642,-2.169]]),
  clipped([6.14,-14.83,9.78,-9.03],[[1.509,.037,-5.31],[-.103,1.305,23.395],[-1.636,-.208,17.182]]),
  clipped([14.92,5.25,17.95,9.15],[[-.690,-.006,18.258]]),
  clipped([17.23,5.21,22.37,7.36],[[.022,-.178,3.511]]),
];
const dormers=[];
for(const x of [-21.43,-17.29,-13.11,-8.92,-4.80,-.62]) {
  const z=-.004*x-.946*4.12+15.424+.72;
  dormers.push(roofed(rect(x-.53,2.68,x+.53,4.42),
    [[1.13,0,z-1.13*x],[-1.13,0,z+1.13*x]]));
}
for(const x of [-17.42,-9.35,-1.14]) {
  const z=-.003*x+.947*(-2.79)+13.759+.68;
  dormers.push(roofed(rect(x-.49,-3.11,x+.49,-1.84),
    [[1.08,0,z-1.08*x],[-1.08,0,z+1.08*x]]));
}

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function chamfered([x,y],halfWidth,chamfer) {
  const corner=halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy])=>[x+dx,y+dy]);
}
const tc=[-24.10,10.37];
const shaft=rect(-26.01,8.40,-22.23,12.37);
const shaftTop=rect(-25.91,8.49,-22.30,12.29);
const cornice=rect(-26.02,8.31,-22.16,12.46);
const tower=[
  clipped([-26.31,6.61,-22.04,12.48],[[0,0,9.42]]),
  taper(shaft,groundNap+base,shaftTop,19.65),
  taper(rect(-25.88,8.52,-22.33,12.26),19.47,cornice,19.90),
  taper(rect(-26.00,8.33,-22.18,12.44),19.88,chamfered(tc,1.46,.38),20.31),
  taper(chamfered(tc,1.45,.38),20.29,chamfered(tc,1.10,.29),22.30),
  hull([...ring(chamfered(tc,1.09,.29),22.28),[-24.16,10.43,relative(29.42)]]),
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

function lancet(point,normal,width,sill,head,rise,depth) {
  const w=width/2,spring=head-rise;
  const shape=[[-w,sill],[w,sill],[w,spring],[.81*w,spring+.43*rise],[.45*w,spring+.78*rise],
    [0,head],[-.45*w,spring+.78*rise],[-.81*w,spring+.43*rise],[-w,spring]];
  return cut(point,normal,shape,depth,h=>h>sill+.02);
}

const cuts=[], projections=[];
for(const x of [-24.64,-19.46,-15.15,-11.02,-6.81,-2.73]) {
  cuts.push(lancet([x,-5.19],[0,-1],1.83,2.72,7.36,1.09,.51));
}
for(const x of [-19.52,-15.16,-11.02,-6.88]) {
  const sill=x<-7.2?2.75:3.85;
  cuts.push(lancet([x,6.90],[0,1],1.87,sill,7.53,1.13,.53));
}
for(const x of [-21.58,-17.28,-13.11,-8.9,-4.74]) {
  projections.push(pier([x,-5.20],[0,-1],.72,7.7,.67));
  if(x<-7.25) projections.push(pier([x,6.87],[0,1],.78,8.02,.58));
}
for(const [x,y,n] of [[5.09,10.34,1],[10.61,10.34,1],[12.87,10.36,1],[4.63,-9.07,-1]]) {
  cuts.push(lancet([x,y],[0,n],1.62,3.36,8.66,1.07,.49));
}
for(const [p,n] of [[[22.47,-2.33],[.93,-.36]],[[23.18,.56],[1,0]],
  [[22.41,3.70],[.89,.45]],[[20.05,5.29],[0,1]],[[20.07,-3.66],[0,-1]]]) {
  cuts.push(lancet(p,n,1.38,4.25,9.14,1.11,.48));
}
cuts.push(lancet([-27.89,.84],[-1,0],2.20,.36,4.67,1.29,.57),
  lancet([-27.89,.84],[-1,0],2.24,5.24,10.00,1.49,.57),
  cut([-27.88,.84],[-1,0],circle([0,11.44],.66,18),.35,h=>h>=11.44),
  lancet([-24.12,12.36],[0,1],1.52,.40,3.23,.83,.50),
  lintel([-24.10,12.31],[0,1],.48,12.33,13.36,.32));
for(const [p,n] of [[[-25.92,10.38],[-1,0]],[[-22.29,10.38],[1,0]],
  [[-24.12,8.46],[0,-1]],[[-24.11,12.31],[0,1]]]) {
  for(const w of [-.57,.57]) {
    const [x,y]=p,[nx,ny]=n;
    cuts.push(arch([x-w*ny,y+w*nx],n,.78,17.02,18.80,.43,.42));
  }
}
for(const y of [-4.65,6.32]) {
  projections.push(pier([-27.72,y],[-1,0],.70,10.29,.27));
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








const solid=union([nave,frontGable,...transept,choir,...choirSide,...sideRooms,...dormers,...tower,...projections])
  .subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Victorkerk (Noordwijkerhout)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.04,-5.50],[-30.14,-.38],[-30.03,4.40],[-28.52,8.61],[-26.80,13.80],
    [-22.10,14.02],[-19.32,9.06],[-15.17,9.02],[-10.99,8.98],[-6.85,11.83],
    [-2.60,11.88],[1.68,11.91],[5.91,11.94],[10.13,12.99],[14.31,12.97],[18.26,9.43],
    [22.29,7.89],[25.18,5.10],[26.10,1.13],[26.05,-3.05],[23.89,-7.02],[24.40,-11.42],
    [20.44,-13.00],[16.27,-13.01],[12.12,-13.12],[5.08,-13.24],[4.80,-10.51],
    [.34,-7.63],[-3.83,-7.70],[-7.99,-7.58],[-12.20,-7.67],[-16.41,-7.66],
    [-20.67,-7.67],[-24.91,-7.63]],
  replacesBuildings:['NL.IMBAG.Pand.0576100000004501'],
  description:'Neogotische kruiskerk met lang schip, veelhoekig koor, rijen dakkapellen en zijdelings aangebouwde toren met ingesnoerde spits.',
  realWorld:{address:'Sint Victorlaan 13, Noordwijkerhout',construction:'1851–1872',extension:'vanaf 1897',
    bagRecordedYear:1899,towerConstruction:1938,groundNapM:groundNap,naveRidgeNapM:14.66,
    highestAHNNapM:28.675,spireRoofTopNapM:29.42},
  sources:['https://www.openmonumentendag.nl/wp-content/uploads/2019/08/Boekje-2022.pdf#page=14',
    'https://noordwijkerhoutvantoen.nl/site-verslagen/Monumentendag-2023.pdf#page=10',
    'https://parochiesintmaarten.nl/onze-kerken/sint-victor/',
    'https://commons.wikimedia.org/wiki/File:St._Victor_(Noordwijkerhout)_01.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0576100000004501',
    'https://www.ahn.nl/ahn-viewer'],
}});
