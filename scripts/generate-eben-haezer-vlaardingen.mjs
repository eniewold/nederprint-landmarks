import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'eben-haezer-vlaardingen';
const origin = [83872,436217];
const angle = 88.55*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .02;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(20)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.60*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.93:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.53)]);
}

function window(point,n,width,sill,head,depth) {
  return recess(point,n,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.17),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.62*depth),depth)]);
}

const naveRoof = [[-.010,1.191,10.752],[.019,-1.207,12.056]];
const rearHip = [1.582,.019,19.671];
const nave = roofed([[-9.54,-4.53],[12.25,-4.45],[12.19,5.54],[-9.48,5.47]],[
  ...naveRoof,rearHip,
]);
const frontGable = roofed(rect(11.89,-4.43,12.31,5.50),naveRoof.map(([a,b,c])=>[a,b,c+.16]));
const rearAnnex = roofed([[-12.32,-4.56],[-9.15,-4.52],[-9.15,4.80],[-12.40,4.80]],
  [[-.028,-.005,2.025]]);
const rearLink = roofed([[-9.63,4.70],[-9.29,4.70],[-9.29,5.44],[-9.49,5.47]],[
  ...naveRoof,rearHip,
]);

const towerPlan = [[9.75,-1.59],[14.09,-1.59],[14.06,2.76],[9.75,2.74]];
const towerCap = [[9.59,-1.73],[14.21,-1.72],[14.18,2.92],[9.59,2.91]];
const hip = [[.998,-.030,2.960],[-.987,-.006,26.239],
  [-.008,.980,14.085],[-.005,-.966,15.326]];
const shaft = prism(towerPlan,base,rel(12.28));
const cornice = hull([...ring(towerPlan,11.91),...ring(towerCap,12.17),...ring(towerCap,12.37)]);
const roof = roofed(towerPlan,hip);

const parts = [nave,frontGable,rearAnnex,rearLink,shaft,cornice,roof];
const cuts = [
  recess([14.08,.56],[1,0],[[-.86,.02],[.86,.02],[.86,1.98],[.57,2.44],[-.57,2.44],[-.86,1.98]],
    .53,z=>z>.04),
  window([12.31,3.98],[1,0],.57,2.21,4.13,.37),
  window([12.31,4.81],[1,0],.54,2.25,4.09,.34),
  window([12.29,-3.12],[1,0],.88,1.30,3.08,.31),
  window([-12.35,-1.74],[-1,0],1.16,.41,1.75,.27),
  window([-12.38,1.98],[-1,0],1.28,.41,1.75,.27),
];

for (const y of [-.54,.56,1.69]) {
  cuts.push(window([14.075,y],[1,0],.60,3.99,9.79,.38));
  cuts.push(window([14.075,y],[1,0],.63,10.16,11.13,.34));
}
for (const x of [-5.38,-1.30,2.81,5.99,9.69]) {
  parts.push(buttress([x,5.52],[0,1],.46,5.36,.27));
}
for (const x of [2.34,6.00,9.69]) {
  parts.push(buttress([x,-4.45],[0,-1],.48,5.42,.27));
}
for (const x of [-7.15,-3.34,.57,4.26,7.77,10.77]) {
  cuts.push(window([x,5.52],[0,1],1.46,1.58,4.72,.39));
}
for (const x of [-6.91,-3.33,.68,4.18,7.95,10.86]) {
  cuts.push(window([x,-4.48],[0,-1],1.28,1.65,4.64,.34));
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
  name:'Eben Haëzer (Vlaardingen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.45,-4.45],[-14.20,-1.9],[-14.22,.84],[-14.31,3.66],
    [-13.00,6.32],[-10.15,6.82],[-6.72,6.80],[-2.40,6.92],[1.29,6.84],
    [5.08,6.81],[8.93,6.73],[12.28,6.65],[15.51,5.81],[16.19,2.78],
    [16.28,.32],[16.20,-2.14],[14.70,-4.38]],
  replacesBuildings:['NL.IMBAG.Pand.0622100000055944'],
  description:'Christelijke gereformeerde kerk met een vierkante ingangstoren onder een laag schilddak, langwerpige kerkzaal onder een zadeldak en een lage achteraanbouw.',
  realWorld:{address:'Emmastraat 116, Vlaardingen',bagConstruction:1923,firstService:1921,
    renovation:1967,currentUse:'Christelijke Gereformeerde Kerk Vlaardingen',groundNapM:groundNap,
    naveRidgeNapM:11.44,highestAHNNapM:14.536,towerRoofTopNapM:14.63},
  sources:['https://cgk.nl/gemeenten/vlaardingen/',
    'https://hvv-vlaardingen.nl/wp-content/uploads/2022/01/TIJDschrift_89_september_2003.pdf#page=20',
    'https://hvv-vlaardingen.nl/fotos/kerken/',
    'https://www.ernstlohmann.nl/index.php/vlaardingen/emmastraat-in-vlaardingen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0622100000055944',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
