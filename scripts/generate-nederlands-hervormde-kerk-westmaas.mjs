import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-westmaas';
const origin = [91994,422544];
const angle = -9.08*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .18;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(36)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.64*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.93:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.56)]);
}

function arch(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.87*w,head-.48*rise],
    [.50*w,head-.15*rise],[0,head],[-.50*w,head-.15*rise],[-.87*w,head-.48*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function window(point,n,width,sill,head,depth) {
  return recess(point,n,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function pier(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.16),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.59*depth),depth)]);
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const naveRoof = [[.008,1.320,14.392],[.013,-1.351,14.417]];
const nave = roofed([[-11.36,-5.58],[9.54,-5.58],[9.69,5.51],[-11.46,5.52]],naveRoof);
const choir = roofed([[8.97,-5.58],[9.30,-5.58],[14.24,-2.60],[14.24,2.76],
  [9.51,5.51],[8.95,5.50]],[
  ...naveRoof,[-.794,-1.215,21.806],[-.749,1.217,21.418],[-1.425,0,27.755],
]);
const gable = roofed(rect(-11.51,-5.47,-11.08,5.39),naveRoof.map(([a,b,c])=>[a,b,c+.22]));

const towerFoot = rect(-13.36,-2.43,-8.70,2.27);
const towerMid = rect(-13.10,-2.22,-8.57,2.15);
const belfry = rect(-12.97,-2.10,-8.57,2.11);
const towerDeck = rect(-13.20,-2.33,-8.33,2.36);
const spireFoot = circle([-11.09,-.03],1.61,8,Math.PI/8);
const spireShoulder = circle([-11.17,-.05],1.25,8,Math.PI/8);
const tower = [
  prism(towerFoot,base,rel(7.05)),
  loft(towerFoot,6.85,towerMid,7.53),
  prism(towerMid,rel(7.36),rel(12.13)),
  loft(towerMid,11.98,belfry,12.41),
  prism(belfry,rel(12.28),rel(17.91)),
  loft(belfry,17.74,towerDeck,18.16),
  prism(towerDeck,rel(18.16),rel(18.29)),
  loft(spireFoot,18.24,spireShoulder,19.01),
  hull([...ring(spireShoulder,18.96),[-11.36,-.06,rel(32.20)]]),
];

const communityWing = [
  roofed([[-3.75,-16.23],[4.15,-16.21],[4.15,-31.46],[-3.70,-31.49]],
    [[-.003,0,3.629]]),
  roofed([[3.80,-16.23],[14.43,-16.13],[14.42,-20.00],[13.77,-20.00],
    [13.77,-22.26],[18.54,-22.24],[18.50,-30.71],[8.70,-30.77],
    [8.71,-31.45],[6.26,-31.47],[6.27,-22.52],[3.80,-22.54]],[[.004,.011,3.443]]),
  roofed(rect(3.90,-31.49,6.48,-22.47),[[.003,.009,2.825]]),
  roofed([[6.65,-5.48],[6.68,-16.31],[8.60,-16.28],[8.57,-5.47]],
    [[0,-.013,2.48]]),
];

const parts = [nave,choir,gable,...tower,...communityWing];
const cuts = [
  arch([-13.36,-.07],[-1,0],1.57,.14,3.14,.86,.54),
  arch([-13.36,-.08],[-1,0],1.72,3.46,6.75,1.07,.59),
  window([-13.36,-.08],[-1,0],1.00,6.93,7.29,.21),
  arch([14.24,.08],[1,0],1.80,2.04,6.24,1.21,.50),
  arch([12.31,-3.77],[.51,-.86],1.50,2.03,6.19,1.19,.47),
  arch([12.34,3.86],[.51,.86],1.53,2.00,6.20,1.20,.47),
  window([6.65,-9.41],[-1,0],3.18,.61,2.37,.28),
  window([6.67,-13.94],[-1,0],3.18,.61,2.40,.28),
  window([8.59,-9.48],[1,0],3.23,.61,2.37,.28),
  window([8.60,-13.94],[1,0],3.14,.61,2.39,.28),
];
for (const x of [-9.36,-5.42,-1.49,2.46,6.42]) {
  cuts.push(arch([x,-5.58],[0,-1],1.73,2.03,6.41,1.24,.50));
  cuts.push(arch([x+.01,5.52],[0,1],1.70,2.08,6.32,1.23,.50));
}
for (const x of [-11.11,-7.41,-3.47,.47,4.43,8.52]) {
  parts.push(pier([x,-5.57],[0,-1],.57,6.83,.24));
  parts.push(pier([x,5.51],[0,1],.58,6.78,.24));
}
for (const [p,n] of [[[9.55,-5.44],[.51,-.86]],[[9.65,5.42],[.51,.86]],
  [[13.91,-2.77],[.51,-.86]],[[13.94,2.93],[.51,.86]]]) {
  parts.push(pier(p,n,.58,6.67,.24));
}
for (const [p,n] of [[[-12.97,-.03],[-1,0]],[[-8.57,.03],[1,0]],
  [[-10.83,-2.10],[0,-1]],[[-10.83,2.11],[0,1]]]) {
  cuts.push(arch(p,n,1.21,13.43,15.10,.51,.71));
  cuts.push(recess(p,n,circle([0,16.76],.77,20),.31,z=>z>=16.76));
}
for (const y of [-1.02,.90]) {
  cuts.push(arch([-13.10,y],[-1,0],1.13,7.76,11.55,.62,.31));
}
for (const [p,n] of [[[-12.11,-2.22],[0,-1]],[[-12.12,2.15],[0,1]]]) {
  cuts.push(arch(p,n,.94,7.83,11.43,.57,.27));
}
for (const x of [-1.66,1.21,4.05,10.38,12.93]) {
  cuts.push(window([x,-16.19],[0,1],1.92,.56,2.90,.35));
}
for (const y of [-19.49,-23.00,-26.46,-29.46]) {
  cuts.push(window([-3.73,y],[-1,0],1.93,.75,2.75,.34));
}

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

const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Nederlands Hervormde Kerk (Westmaas)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.72,-6.49],[-16.01,-2.90],[-16.01,1.13],[-15.28,5.95],[-10.87,8.04],
    [-6.56,8.15],[-2.15,8.06],[2.28,8.10],[6.71,8.08],[11.27,7.50],[15.65,4.80],
    [16.67,1.06],[16.66,-3.14],[13.22,-6.74],[10.23,-9.32],[10.29,-13.15],[16.68,-15.60],
    [16.68,-19.35],[20.26,-24.60],[20.12,-29.67],[12.68,-33.32],[6.0,-33.56],
    [-.45,-33.57],[-5.48,-30.34],[-5.87,-24.91],[-5.97,-19.24],[-6.08,-12.15],[-10.22,-8.07]],
  replacesBuildings:['NL.IMBAG.Pand.0585100001328293','NL.IMBAG.Pand.0585100001329534'],
  description:'Eenbeukige Dorpskerk met driezijdig koor, westtoren met naaldspits en via een lage corridor gekoppeld kerkelijk centrum De Munnik.',
  realWorld:{address:'Breestraat 7 en de Roolaan 2, Westmaas',bagConstruction:1650,
    architect:'Jacob Hermens van Driel',monument:38856,communityCentreRenovation:2012,
    currentUse:'Protestantse Gemeente Nieuwland',groundNapM:groundNap,naveRidgeNapM:14.56,
    towerShoulderNapM:18.29,highestAHNNapM:31.497,spireRoofTopNapM:32.20},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/38856',
    'https://www.vriendendorpskerkwestmaas.nl/?page_id=26',
    'https://www.pkn-nieuwland.nl/verhuur/',
    'https://www.openmonumentendag.nl/monument/dorpskerk-5/',
    'https://www.kerkrentmeester.nl/app/uploads/2020/06/ZUIDHOLLAND.pdf#page=95',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk%2C_Westmaas',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001328293',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001329534',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
