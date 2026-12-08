import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'woudtse-kerk-schipluiden';
const origin = [79940, 445887];
const angle = 17.576 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.40;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(35)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.62*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.87:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.51)]);
}

function arched(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.76*w,head-.58*rise],[.45*w,head-.29*rise],
    [0,head],[-.45*w,head-.29*rise],[-.76*w,head-.58*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.20),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.55*depth),depth)]);
}

const naveRoof = [[-.008,1.329,16.727],[.042,-1.312,14.919]];
const nave = roofed([[-9.22,-6.42],[9.74,-6.40],[9.80,5.08],[-9.22,5.05]],naveRoof);
const westGable = roofed(rect(-9.31,-6.43,-8.92,5.05),naveRoof.map(([a,b,c])=>[a,b,c+.17]));
const eastGable = roofed(rect(9.42,-6.42,9.82,5.07),naveRoof.map(([a,b,c])=>[a,b,c+.32]));
const vestry = roofed([[-8.35,4.90],[-4.53,4.91],[-5.09,8.74],[-7.66,8.80]],[
  [-1.062,-.202,1.801],[1.069,-.14,15.311],[.068,-.87,13.589],
]);

const towerPlan = [[-9.22,-3.93],[-3.97,-3.86],[-4.04,2.29],[-9.23,2.30]];
const parapet = [[-9.34,-4.04],[-3.86,-3.96],[-3.94,2.40],[-9.35,2.41]];
const shaft = prism(towerPlan,base,rel(18.14));
const cornice = hull([...ring(towerPlan,17.92),...ring(parapet,18.24),...ring(parapet,18.43)]);
const spireLower = [[-8.42,-1.62],[-7.64,-2.53],[-5.94,-2.51],[-5.05,-1.61],
  [-5.08,.04],[-5.90,.96],[-7.63,.93],[-8.42,.09]];
const spireMid = spireLower.map(([x,y])=>[-6.74+.75*(x+6.74),-.81+.76*(y+.81)]);
const spireFoot = hull([...ring(spireLower,18.36),...ring(spireMid,20.44)]);
const spire = hull([...ring(spireMid,20.37),[-6.85,-.91,rel(32.00)]]);

const parts = [nave,westGable,eastGable,vestry,shaft,cornice,spireFoot,spire];
const cuts = [
  arched([-9.31,-.74],[-1,0],1.54,-.58,2.78,.87,.58),
  arched([-9.31,-.74],[-1,0],1.14,3.54,4.91,.42,.31),
  arched([-9.31,-4.93],[-1,0],1.45,2.43,7.36,1.14,.47),
  arched([-9.31,3.61],[-1,0],1.46,2.36,7.57,1.10,.47),
  arched([9.82,-.66],[1,0],3.02,1.04,9.10,1.85,.44),
  arched([-5.27,8.61],[0,1],.98,.97,2.89,.30,.32),
];

for(const y of [-2.25,-.73,.79]) {
  cuts.push(arched([-9.31,y],[-1,0],.93,8.40,11.44,.75,.32));
}
for(const x of [-6.25,-2.44,.99,4.40,7.67]) {
  cuts.push(arched([x,-6.42],[0,-1],1.84,1.91,7.68,1.38,.54));
}
for(const x of [-2.49,.89,4.31,7.65]) {
  cuts.push(arched([x,5.06],[0,1],1.77,1.87,7.49,1.20,.52));
}
for(const x of [-8.46,-4.06,-.62,2.73,6.04,9.34]) {
  parts.push(buttress([x,-6.40],[0,-1],.86,7.05,1.09));
}
for(const x of [-.83,2.61,6.00,9.40]) {
  parts.push(buttress([x,5.04],[0,1],.84,6.83,1.15));
}
for(const [x,y] of [[-8.51,5.06],[-4.22,5.06]]) {
  parts.push(buttress([x,y],[0,1],.82,6.62,1.10));
}
for(const y of [-6.13,4.53]) {
  parts.push(buttress([-9.20,y],[-1,0],.83,6.55,.80));
}
for(const [x,y] of [[-7.66,8.78],[-5.17,8.75]]) {
  parts.push(buttress([x,y],[0,1],.55,3.48,.35));
}
for(const [p,n] of [[[-9.22,-.75],[-1,0]],[[-4.00,-.75],[1,0]],
  [[-6.57,-3.90],[0,-1]],[[-6.60,2.30],[0,1]]]) {
  for(const w of [-1.12,1.12]) {
    const q=[p[0]-w*n[1],p[1]+w*n[0]];
    cuts.push(arched(q,n,1.15,15.63,17.55,.48,.54));
  }
}
for(const [p,n] of [[[-9.22,-.76],[-1,0]],[[-6.63,-3.91],[0,-1]]]) {
  cuts.push(recess(p,n,circle([0,13.81],.77,20),.31,z=>z>=13.81));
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
  name:'Woudtse Kerk (Schipluiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12,-7.2],[-12,-4],[-12,0],[-12,4],[-12,8],[-9,11],[-5,11],
    [-1,8.5],[3,8.5],[7,8.5],[11,8.5],[12,4],[12,0],[12,-3],[8,-9.6],
    [5,-9.6],[3,-9.6],[-1,-9.6],[-5,-9.6],[-9,-9.6]],
  replacesBuildings:['NL.IMBAG.Pand.1842100000002738'],
  description:'Laatmiddeleeuwse Woudtse Kerk met een eenbeukig schip, ingebouwde westtoren met naaldspits, steunberen en lage noordelijke aanbouw.',
  realWorld:{address:"'t Woudt 25, Schipluiden",bagConstruction:1510,monument:33389,
    groundNapM:groundNap,naveRidgeNapM:15.99,towerShoulderNapM:18.43,
    highestAHNNapM:31.21,spireRoofTopNapM:32.00},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33389',
    'https://www.woudtsekerk.nl/over-ons/kerkje-van-t-woudt/',
    'https://monumenten.middendelfland.net/monumenten/twoudtkerk.php',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk%2C_%27t_Woudt',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1842100000002738',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
