import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'kijfhoekkerk-zwijndrecht';
const origin = [100134,426641];
const angle = -8.72 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .06;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(25)));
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
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.17),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.37*depth),depth)]);
}

const naveRoof = [[.004,1.237,9.915],[-.036,-1.275,10.134]];
const nave = roofed([[-9.56,-4.04],[1.73,-4.04],[1.82,4.32],[-9.46,4.28]],naveRoof);
const westGable = roofed([[-9.57,-4.01],[-9.20,-4.01],[-9.10,4.25],[-9.47,4.25]],
  naveRoof.map(([a,b,c])=>[a,b,c+.16]));

const choirPlan = [[1.63,-3.13],[4.75,-3.19],[8.87,-3.30],[11.28,-1.63],
  [11.34,1.33],[8.84,3.10],[4.81,3.32],[1.72,3.39]];
const choirRoof = [[-1.481,-.013,22.879],[-.656,1.235,15.794],[-.687,-1.157,15.958]];
const choir = roofed(choirPlan,[...naveRoof,...choirRoof]);

const turretPlan = rect(-9.24,-.87,-6.94,1.14);
const turret = prism(turretPlan,rel(7.21),rel(12.23));
const westPier = roofed([[-9.52,-.72],[-9.11,-.72],[-9.11,.90],[-9.51,.90]],[[0,0,10.55]]);
const spireFoot = rect(-9.33,-.95,-6.85,1.21);
const spireShoulder = [[-8.94,-.39],[-8.56,-.74],[-7.61,-.74],[-7.22,-.35],[-7.22,.58],
  [-7.61,.96],[-8.55,.96],[-8.94,.56]];
const spireBase = hull([...ring(turretPlan,11.99),...ring(spireFoot,12.21),...ring(spireShoulder,13.09)]);
const apex = [-8.05,.12,rel(18.03)];
const spire = hull([...ring(spireShoulder,13.00),apex]);

const parts = [nave,westGable,choir,westPier,turret,spireBase,spire];
const cuts = [
  arched([-7.38,-4.04],[0,-1],1.27,-.11,2.88,.55,.42),
  arched([-4.78,-4.04],[0,-1],1.02,1.49,3.52,.62,.31),
  arched([-4.27,4.30],[0,1],.93,1.55,3.40,.53,.31),
  arched([-.72,4.31],[0,1],.96,1.57,3.44,.55,.32),
  arched([-9.51,.04],[-1,0],.98,-.32,2.39,.62,.32),
  arched([-9.52,.14],[-1,0],.46,3.08,4.63,.37,.31),
  arched([-9.50,.14],[-1,0],.49,5.12,6.63,.37,.30),
];
for (const [x,y,n] of [[3.09,-3.16,[0,-1]],[6.68,-3.24,[0,-1]],
  [3.23,3.36,[0,1]],[6.89,3.20,[.046,.999]],[10.23,-2.36,[.553,-.833]],
  [10.26,2.10,[.577,.817]],[11.31,-.15,[1,-.02]]]) {
  cuts.push(arched([x,y],n,1.29,1.52,4.82,.82,x>11?.19:.39));
}

for (const [x,y,normal,w,d] of [
  [5.08,-3.20,[0,-1],.69,.83],[8.49,-3.27,[0,-1],.79,.74],
  [5.14,3.31,[0,1],.79,.75],[8.50,3.16,[0,1],.74,.72],
  [11.11,-1.75,[.60,-.80],.72,.69],[11.18,1.51,[.62,.785],.72,.68],
]) parts.push(buttress([x,y],normal,w,4.93,d));
for (const [p,n] of [[[-9.24,.15],[-1,0]],[[-6.94,.15],[1,0]],
  [[-8.09,-.87],[0,-1]],[[-8.09,1.14],[0,1]]]) {
  cuts.push(recess(p,n,rect(-.33,10.87,.33,11.72),.30,z=>z>10.9));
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
  name:'Kijfhoekkerk (Zwijndrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11,-4.75],[-11.25,-2.46],[-11.02,.18],[-11.02,2.57],[-10.8,5.4],
    [-7.74,5.83],[-3.61,5.76],[.24,5.75],[3.58,5.31],[7.03,5.10],[10.29,4.67],
    [12.69,2.73],[13.17,.23],[12.72,-2.91],[9.97,-5.06],[6.4,-5.36],
    [3.04,-5.32],[-.67,-5.48],[-4.34,-5.64],[-7.83,-5.47]],
  replacesBuildings:['NL.IMBAG.Pand.0642100000003158'],
  description:'Eenbeukig polderkerkje met een driezijdig gesloten en door steunberen geleed koor, een westelijke dakruiter en een slanke spits.',
  realWorld:{address:'Kijfhoek 30, Zwijndrecht',constructionPeriod:'veertiende eeuw',nationalMonument:41918,
    groundNapM:groundNap,naveRidgeNapM:10.1,turretShoulderNapM:12.21,
    highestAHNNapM:17.473,spireRoofTopNapM:18.03},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/41918',
    'https://www.kijfhoekkerk.nl/geschiedenis/',
    'https://www.kijfhoekkerk.nl/sbk/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Kijfhoek',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0642100000003158',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
