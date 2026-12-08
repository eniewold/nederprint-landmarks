import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='st-jozef-of-arbeiderskapel-dordrecht';
const origin=[105074,425336];
const angle=83.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=3.42;
const base=Math.fround(-.58);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(22)));
}

const navePlanes=[[.003,.867,16.84],[-.003,-.862,17.05]];
const nave=roofed([[-8.80,-4.75],[7.72,-4.75],[7.67,4.73],[-8.79,4.76]],navePlanes);
const gable=roofed([[-8.98,-4.76],[-8.54,-4.76],[-8.54,4.76],[-8.97,4.76]],
  [[.003,.867,17.10],[-.003,-.862,17.31]]);
const apsePlan=[[7.35,-2.88],[8.74,-2.87],[9.32,-2.77],[9.92,-2.54],[10.40,-2.23],
  [10.84,-1.79],[11.17,-1.28],[11.40,-.62],[11.47,-.17],[11.44,.44],
  [11.29,1.03],[11.02,1.57],[10.63,2.05],[10.16,2.43],[9.68,2.69],
  [9.16,2.84],[8.76,2.90],[7.35,2.91]];
const apse=roofed(apsePlan,[...navePlanes,[-.888,.756,23.575],[-.458,-1.293,20.58],
  [-1.159,-.135,26.118],[-.152,1.438,18.008]]);
const portal=roofed([[-11.52,-1.70],[-8.59,-1.59],[-8.59,1.60],[-11.52,1.70]],
  [[.012,1.111,10.74],[.012,-1.106,10.82]]);
const portalGable=roofed(rect(-11.58,-1.69,-11.14,1.69),
  [[.012,1.111,10.91],[.012,-1.106,10.99]]);

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-7.80,.18];
const square=half=>rect(tc[0]-half,tc[1]-half,tc[0]+half,tc[1]+half);
const turret=[
  prism(square(.70),relative(16.05),relative(17.68)),
  taper(square(.70),17.55,square(.80),17.77),
  prism(square(.67),relative(17.73),relative(18.86)),
  taper(square(.67),18.78,square(.92),19.12),
  taper(square(.905),19.105,square(.46),19.38),
  taper(square(.457),19.37,square(.24),19.80),
  taper(square(.235),19.79,square(.075),20.50),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=profile.map(([w,h])=>[w,top(h)?h+.62:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}

function arch(point,normal,width,sill,head,rise,depth,pointed=false) {
  const r=width/2,spring=head-rise;
  const outline=[[-r,sill],[r,sill]];
  if(pointed) {
    outline.push([r,spring],[.70*r,spring+.60*rise],[.33*r,head-.17*rise],
      [0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]);
  } else {
    for(let i=0;i<=10;i++) {
      const a=Math.PI*i/10;
      outline.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
    }
  }
  return cut(point,normal,outline,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.17),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.52),depth)]);
}

const cuts=[
  cut([-8.98,.16],[-1,0],circle([0,12.41],1.48,28),.48,h=>h>=12.39),
  arch([-11.58,.01],[-1,0],2.08,3.54,8.35,1.08,.61),
];
const projections=[
  pier([-11.52,-1.52],[-1,0],.44,8.24,.19),
  pier([-11.52,1.52],[-1,0],.44,8.26,.19),
];

for(const [y,n,piers] of [
  [-4.75,-1,[-8.75,-5.34,-2.13,1.05,4.23]],
  [4.76,1,[-8.79,-5.35,-2.14,1.04,4.24]],
]) {
  const normal=[0,n];
  for(const x of piers) projections.push(pier([x,y],normal,.47,12.82,.47));
  for(const x of [-7.03,-3.76,-.55,2.65,5.87]) {
    cuts.push(arch([x,y],normal,1.43,6.42,11.85,.98,.48,true));
  }
}
for(const [p,n] of [
  [[9.34,-2.76],[.284,-.958]],[[10.63,-1.98],[.704,-.711]],
  [[11.44,-.15],[1,0]],[[10.83,1.81],[.787,.617]],[[9.38,2.78],[.275,.961]],
]) cuts.push(arch(p,n,.75,9.25,11.77,.41,.26));

for(const [p,n] of [
  [[tc[0]-.67,tc[1]],[-1,0]],[[tc[0]+.67,tc[1]],[1,0]],
  [[tc[0],tc[1]-.67],[0,-1]],[[tc[0],tc[1]+.67],[0,1]],
]) cuts.push(arch(p,n,.79,17.98,18.80,.22,.21));

function roofLight(x,y) {
  const roof=y<0?navePlanes[0]:navePlanes[1];
  const nap=roof[0]*x+roof[1]*y+roof[2];
  return roofed(rect(x-.52,y-.50,x+.52,y+.50),[
    [roof[0],roof[1],roof[2]+.32],[.008,0,nap+.63-.008*x],
  ]);
}
const roofLights=[
  roofLight(-2.70,-2.28),roofLight(3.55,-2.30),
  roofLight(-2.76,2.40),roofLight(3.58,2.41),
];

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




const solid=union([nave,apse,gable,portal,portalGable,...turret,...projections,...roofLights]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kapel',church]],catalog:{
  name:'St. Jozef of arbeiderskapel (Dordrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.06,-2.16],[-13.10,.00],[-13.05,2.19],[-10.43,5.60],
    [-7.25,6.56],[-3.63,6.61],[.06,6.60],[3.75,6.60],[7.69,6.37],[10.62,4.49],
    [12.87,2.57],[13.17,.23],[12.79,-2.19],[10.51,-4.47],[7.45,-6.29],
    [3.69,-6.56],[.09,-6.55],[-3.57,-6.57],[-7.24,-6.55],[-10.28,-5.69]],
  replacesBuildings:['NL.IMBAG.Pand.0505100000017274'],
  description:'Eclectische eenbeukige kapel met halfrond koor, vooruitstekend portaal, roosvenster en houten dakruiter.',
  realWorld:{address:'Sint-Jacobsplein 60, Dordrecht',architect:'Carel Arnoldus Tenenti',
    construction:1901,consecrated:'19 november 1901',restored:1999,monument:'gemeentelijk monument',
    groundNapM:groundNap,naveRidgeNapM:16.96,highestAHNNapM:19.937,spireTopNapM:20.50},
  sources:['https://www.oud-dordrecht.nl/wp-content/uploads/2025/08/2013-1.pdf#page=106',
    'https://www.oud-dordrecht.nl/wp-content/uploads/2025/10/2011-jaarboek-Heilige-plaatsen.pdf#page=137',
    'https://www.regionaalarchiefdordrecht.nl/dordts-biografisch-woordenboek/carel-arnoldus-tenenti/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000017274',
    'https://www.ahn.nl/ahn-viewer'],
}});
