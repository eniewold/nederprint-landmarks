import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'kerkje-van-deil';
const origin = [145343,432918];
const angle = 14.66 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.45;
const base = Math.fround(-1.60);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(38)));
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

const naveRoof = [[.011,.931,19.645],[-.011,-.952,19.198]];
const navePlan = [[-9.72,-6.50],[13.426,-6.51],[13.32,5.975],[-2.65,5.975],[-9.64,5.88]];
const nave = roofed(navePlan,naveRoof);
const eastGable = roofed([[13.02,-6.51],[13.45,-6.51],[13.34,5.98],[12.93,5.98]],
  naveRoof.map(([a,b,c])=>[a,b,c+.16]));
const vestry = roofed(rect(-5.59,5.75,-2.65,8.41),[[-.033,-.098,8.671]]);
const chimney = prism(rect(11.91,-.79,12.85,.13),rel(18.14),rel(20.24));

const towerPlan = [[-15.856,-3.281],[-9.49,-3.279],[-9.43,3.142],[-15.856,3.146]];
const shaft = prism(towerPlan,base,rel(25.44));
const roofEdge = [[-15.97,-3.37],[-9.38,-3.365],[-9.32,3.23],[-15.97,3.24]];
const roofShoulder = [[-14.86,-2.15],[-11.26,-2.19],[-10.89,-1.62],[-10.86,1.42],
  [-11.50,2.01],[-14.62,2.11],[-15.12,1.62],[-15.12,-1.63]];
const cornice = hull([...ring(towerPlan,25.15),...ring(roofEdge,25.47),...ring(roofEdge,25.64)]);
const spireFoot = hull([...ring(roofEdge,25.54),...ring(roofShoulder,26.86)]);
const spire = hull([...ring(roofShoulder,26.77),[-12.93,-.33,rel(33.81)]]);

const parts = [nave,eastGable,vestry,chimney,shaft,cornice,spireFoot,spire];
const cuts = [];
for (const x of [-7.35,-2.78,1.75,6.12,10.58]) {
  const y = x< -2.65 ? 5.88+(x+9.64)*.014 : 5.975;
  cuts.push(arched([x,y],[0,1],1.61,8.33,12.71,1.07,.42));
  cuts.push(arched([x,-6.50],[0,-1],1.63,8.42,12.62,1.02,.45));
}
cuts.push(arched([13.395,-.25],[1,.009],1.93,5.98,9.42,.51,.45));
for (const y of [-3.61,3.13]) {
  cuts.push(arched([13.4-.009*y,y],[1,.009],1.38,8.54,12.67,.88,.40));
}
cuts.push(arched([13.43,-.26],[1,.009],1.42,13.18,16.35,.86,.37));
cuts.push(recess([13.42,-.25],[1,.009],rect(-.40,9.76,.40,10.23),.24,z=>z>9.77));
cuts.push(recess([-4.12,8.41],[0,1],rect(-.57,5.09,.57,7.36),.31,z=>z>5.11));

const towerFaces = [
  { point:[-15.856,-.07], normal:[-1,0] },
  { point:[-12.72,-3.28], normal:[0,-1] },
  { point:[-12.72,3.145], normal:[0,1] },
  { point:[-9.46,-.08], normal:[1,-.009] },
];
function shift([x,y],[nx,ny],w) {
  return [x-w*ny,y+w*nx];
}
for (const {point,normal} of towerFaces) {
  for (const w of [-.65,.65]) {
    cuts.push(arched(shift(point,normal,w),normal,.90,21.98,24.07,.60,.57));
  }
  cuts.push(arched(shift(point,normal,1.97),normal,.29,24.05,24.79,.11,.14));
}
for (const face of towerFaces.slice(0,3)) {
  const {point,normal} = face;
  cuts.push(arched(point,normal,2.18,17.74,21.30,1.10,.33));
  for (const w of [-1.40,1.40]) {
    const p = shift(point,normal,w);
    cuts.push(arched(p,normal,2.22,5.00,9.10,1.16,.33));
    cuts.push(arched(p,normal,2.23,9.38,13.26,1.09,.32));
    cuts.push(arched(p,normal,2.20,13.55,17.48,1.08,.32));
  }
}
cuts.push(arched([-15.856,-.07],[-1,0],.89,10.08,14.91,.54,.56));
cuts.push(arched([-12.9,3.145],[0,1],.91,4.52,6.90,.43,.55));

const facingSouth = towerFaces[1];
const facingWest = towerFaces[0];
for (const {point,normal} of [facingSouth,facingWest]) {
  const clock = shift(point,normal,1.95);
  const lip = rect(-.48,23.12,.48,24.06);
  const rim = rect(-.41,23.46,.41,24.06);
  parts.push(hull([...alongWall(clock,normal,lip,-.12),...alongWall(clock,normal,rim,.14)]));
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
  name:'Kerkje van Deil (Deil)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-3.63],[-17.89,-.77],[-17.85,2.42],[-14.62,4.24],[-10.12,4.48],
    [-8.68,6.71],[-6.94,7.39],[-4.09,9.25],[-1.59,7.07],[2.52,7.36],[6.41,7.47],
    [10.26,7.32],[14.78,6.34],[15.27,3.28],[15.35,-.10],[15.04,-3.35],[13.05,-7.72],
    [8.78,-8.07],[4.29,-8.02],[-.01,-8.24],[-4.85,-8.10],[-9.69,-7.65],[-13.55,-4.88]],
  replacesBuildings:['NL.IMBAG.Pand.0236100000004559'],
  description:'Sint-Michaëlskerk met een vijf traveeën lange kerkzaal, een lage noordaanbouw en een romaanse westtoren met rondboognissen en ingesnoerde spits.',
  realWorld:{address:'Deilsedijk 25, Deil',naveConstruction:1843,towerConstruction:'twaalfde eeuw',
    nationalMonuments:[16498,16496],groundNapM:groundNap,naveRidgeNapM:19.42,
    towerShoulderNapM:25.64,highestAHNNapM:33.23,spireRoofTopNapM:33.81},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/16498',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/16496',
    'https://kerkdeilenenspijk.nl/contact/',
    'https://dorpdeil.nl/wp-content/uploads/2025/10/Folder-Ommetje-Deil.pdf#page=2',
    'https://commons.wikimedia.org/wiki/Category:Dutch_Reformed_Church,_Deil',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000004559',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
