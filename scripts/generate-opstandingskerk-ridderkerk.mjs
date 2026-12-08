import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'opstandingskerk-ridderkerk';
const origin = [100417, 429409];
const angle = 52.46 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .115;
const base = Math.fround(-.85);
const relative = nap => nap - groundNap;
const ring = (outline, nap) => ring3(outline, relative(nap));

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(23)));
}

const naveRoof = [[-.002,.786,11.343],[.005,-.805,11.945]];
const rearRoof = [[-.106,.817,9.043],[-.093,-.824,9.734]];
const nave = roofed([[-10.39,-5.43],[5.28,-5.70],[14.67,-5.76],
  [14.77,6.11],[-9.98,6.17]], naveRoof);
const rear = roofed([[-12.82,-5.42],[-9.54,-5.32],[-9.56,6.19],[-12.82,6.31]], rearRoof);
// De zijvleugels uit 1916 liggen terug achter de hoofdgevel.
const wings = [
  roofed([[-10.28,-5.18],[5.32,-5.58],[5.32,-10.16],[-10.28,-9.98]], [[.001,.001,6.289]]),
  roofed([[-9.92,5.97],[5.44,6.04],[5.44,10.03],[-9.92,10.08]], [[-.001,-.006,6.249]]),
];
const facade = roofed([[14.51,-5.71],[14.85,-5.76],[14.89,6.10],[14.52,6.12]],
  naveRoof.map(([a,b,c]) => [a,b,c+.36]));
const portico = prism([[14.53,-5.78],[15.04,-5.77],[15.06,5.99],[14.54,6.05]],base,relative(3.21));
const backGable = roofed(rect(-12.98,-5.32,-12.65,6.21),
  rearRoof.map(([a,b,c]) => [a,b,c+.22]));

function taper(outline, low, other, high) {
  return hull([...ring(outline, low), ...ring(other, high)]);
}

// De gesloten bovenbouw houdt de galmgaten herkenbaar als schuine gevelnissen.
const towerShaft = rect(12.73,-.84,14.86,1.53);
const bell = rect(12.98,-.75,14.76,1.44);
const cornice = rect(12.86,-.87,14.88,1.55);
const tower = [
  prism(towerShaft,base,relative(12.46)),
  taper(rect(12.75,-.81,14.83,1.49),12.40,bell,12.79),
  prism(bell,relative(12.70),relative(14.20)),
  taper(rect(13.00,-.73,14.74,1.42),14.03,cornice,14.35),
  taper(rect(12.88,-.85,14.86,1.53),14.33,rect(13.03,-.69,14.71,1.37),14.58),
  hull([...ring(rect(13.03,-.69,14.71,1.37),14.56),[13.95,.36,relative(18.64)]]),
];

function facePoints([x,y], [nx,ny], shape, d) {
  return shape.map(([w,nap]) => [x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point, normal, shape, sill, depth) {
  const top = z => z > sill + .03;
  const inner = shape.map(([w,z]) => [w,top(z)?z-depth*1.72:z]);
  const outer = shape.map(([w,z]) => [w,top(z)?z+.77:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.55)]);
}

function arch(point, normal, width, sill, head, rise, depth) {
  const radius = width/2;
  const shape = [[-radius,sill],[radius,sill]];
  for(let i=0;i<=10;i++) {
    const a = Math.PI*i/10;
    shape.push([radius*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return cut(point,normal,shape,sill,depth);
}

function pier(point, normal, width, height, depth) {
  const level = groundNap + base;
  return hull([
    ...facePoints(point,normal,rect(-width/2,level,width/2,height),-.17),
    ...facePoints(point,normal,rect(-width/2,level,width/2,height-1.6*depth),depth),
  ]);
}

const positive = [nave, rear, ...wings, facade, portico, backGable, ...tower];
const cuts = [
  arch([15.06,.36],[1,0],2.65,.31,3.54,.99,.43),
  arch([-12.98,.43],[-1,0],2.77,3.03,8.30,1.16,.47),
  arch([-12.98,-3.38],[-1,0],1.26,.66,3.78,.65,.38),
  arch([-12.98,4.44],[-1,0],1.24,.66,3.87,.64,.38),
];
for (const y of [-.47,.36,1.19]) {
  cuts.push(arch([14.87,y],[1,0],.67,4.72,7.23,.37,.31));
}
for (const y of [-.17,.82]) {
  cuts.push(arch([14.87,y],[1,0],.73,8.46,10.68,.37,.37));
}
for (const [y,z] of [[-4.37,5.91],[-3.13,6.75],[-1.95,6.10],[2.67,6.10],[3.86,6.75],[5.13,5.91]]) {
  cuts.push(arch([14.87,y],[1,0],.78,3.56,z,.42,.33));
}
for (const y of [-.19,.88]) {
  cuts.push(arch([14.76,y],[1,0],.62,12.88,13.72,.34,.33),
    arch([12.98,y],[-1,0],.62,12.88,13.72,.34,.25));
}
for (const [y,n] of [[-.75,-1],[1.44,1]]) {
  cuts.push(arch([13.84,y],[0,n],.91,12.88,13.71,.28,.32));
}
for (const [y,n] of [[-9.98,-1],[10.02,1]]) {
  for (const x of [-7.88,-3.52,-.04,3.31]) {
    cuts.push(arch([x,y],[0,n],1.75,1.34,5.52,.68,.44));
  }
}
for (const [xs,y,n] of [[[-5.66,-1.74,1.62],-9.99,-1], [[-5.43,-1.52,1.88],10.03,1]]) {
  for (const x of xs) positive.push(pier([x,y],[0,n],.66,6.09,.36));
}
for (const [x,y,n] of [[6.38,6.14,1],[10.48,6.12,1],[8.65,-5.72,-1],[12.10,-5.74,-1]]) {
  positive.push(pier([x,y],[0,n],.66,6.1,.35));
}
for (const y of [-5.37,5.75]) {
  positive.push(pier([14.86,y],[1,0],.69,7.36,.42));
  const centre = [14.94,y];
  positive.push(taper(circle(centre,.25,12),6.62,circle(centre,.37,12),7.12),
    taper(circle(centre,.36,12),7.10,circle(centre,.20,12),7.66));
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

const church = weldExportSolid(union(positive).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Opstandingskerk (Ridderkerk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.67,-5.46],[-14.71,-1.36],[-14.78,2.50],[-14.70,6.82],
    [-11.87,10.95],[-6.93,11.58],[-2.90,11.72],[1.92,11.60],[6.79,11.16],
    [8.36,8.49],[12.02,8.17],[16.51,7.62],[16.84,3.75],[16.88,-2.62],[16.65,-6.69],
    [12.42,-7.39],[8.12,-7.40],[6.72,-11.34],[2.29,-11.51],[-2.40,-11.52],[-7.24,-11.69],[-11.75,-11.32]],
  replacesBuildings:['NL.IMBAG.Pand.0597100000204284'],
  description:'Voormalige gereformeerde zaalkerk in Rijsoord met rondbooggevel, smalle klokkenlantaarn, tentdak en platte zijvleugels.',
  realWorld:{address:'Rijksstraatweg 95–97, Rijsoord',construction:1889,bagConstruction:1884,
    architect:'Abraham Pijl',groundNapM:groundNap,naveRidgeNapM:11.66,sideWingNapM:[6.22,6.28],
    highestAHNNapM:17.726,spireRoofTopNapM:18.64},
  sources:['https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0597100000204284',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    'https://raad.ridderkerk.nl/Documenten/Paspoorten-Gebedshuizen-Ridderkerk-2024-1.pdf#page=26',
    'https://gereformeerdekerken.info/2024/03/20/de-gereformeerde-kerk-te-rijsoord-3/',
    'https://www.openmonumentendag.nl/monument/opstandingskerk/',
    'https://www.ridderkerk.nl/actueel/capitulatie-nederland-herdacht-in-rijsoord/'],
}});
