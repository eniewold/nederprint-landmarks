import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-krabbendijke';
const origin = [66506,382952];
const angle = 76.24 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.163;
const base = -1.08;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const nave = roofed([[-5.65,-8.40],[3.00,-8.49],[17.78,-8.64],
  [17.78,5.22],[-5.65,5.28]], [[-.009,1.065,16.431],[.002,-1.069,13.370]]);
const gable = roofed(rect(17.16,-8.66,17.90,5.24),
  [[-.009,1.070,16.601],[.002,-1.074,13.535]]);
const rear = roofed([[-13.89,-7.36],[-5.67,-7.36],[-5.60,-8.40],[-5.41,-8.40],
  [-5.39,4.85],[-13.90,4.85]],[
  [.517,.002,11.845],[-.002,-.837,9.620],[-.017,.796,11.758],
]);
const hall = roofed([[-14.94,4.23],[-14.94,11.99],[-2.88,12.05],[-2.47,4.93],
  [-5.60,4.38],[-13.93,4.45]], [[-.002,-.004,4.579]]);
const chimney = roofed(rect(-3.87,-1.91,-2.99,-1.02),[[0,0,15.72]]);

// De leien voet verbreedt naar de geveltop toe, onder de houten galmgeleding.
const towerFoot = rect(14.55,-2.80,17.48,-.10);
const towerTop = rect(15.15,-2.50,17.03,-.33);
const tower = hull([...ring3(towerFoot,relative(13.01)),...ring3(towerTop,relative(17.18))]);
const belfry = hull([
  ...ring3(rect(15.21,-2.44,16.98,-.39),relative(17.07)),
  ...ring3(rect(15.23,-2.40,16.95,-.43),relative(18.65)),
]);
const rim = hull([
  ...ring3(rect(15.25,-2.39,16.94,-.44),relative(18.25)),
  ...ring3(rect(15.04,-2.58,17.16,-.25),relative(18.61)),
  ...ring3(rect(15.04,-2.58,17.16,-.25),relative(18.80)),
]);
const spireFoot = rect(15.11,-2.51,17.08,-.32);
const spireShoulder = rect(15.36,-2.28,16.83,-.55);
const spireBoot = hull([
  ...ring3(spireFoot,relative(18.74)),...ring3(spireShoulder,relative(19.25)),
]);
const spire = hull([
  ...ring3(spireShoulder,relative(19.21)),[16.061,-1.472,relative(24.29)],
]);
function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx,y + w*nx + d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,topIndices) {
  const inner = profile.map(([w,h],i) => [w,topIndices(i) ? h-depth*1.52 : h]);
  const outer = profile.map(([w,h],i) => [w,topIndices(i) ? h+0.46 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,0.34)]);
}

function niche(point,normal,width,sill,head,rise,depth=0.36,power=1) {
  const r = width/2;
  const profile = [[-r,sill],[r,sill]];
  for (let i=0;i<=8;i++) {
    const angle=Math.PI*i/8;
    profile.push([r*Math.cos(angle),head-rise+rise*Math.sin(angle)**power]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}

function pier(point,normal,width,head,reach) {
  const r=width/2;
  const foot=base+groundNap;
  const face=[[-r,foot],[r,foot],[r,head],[-r,head]];
  const front=[[-r,foot],[r,foot],[r,head-1.42*reach],[-r,head-1.42*reach]];
  return hull([...facePoints(point,normal,face,-0.22),...facePoints(point,normal,front,reach)]);
}


const sidePiers = [];
for (const [x,width] of [[-2.80,.50],[-.23,.50],[2.16,.60],[4.62,.45],
  [7.05,.43],[9.73,.45],[12.10,.49],[14.61,.48],[17.18,.49]]) {
  const edge = -8.46-.010*x;
  sidePiers.push(pier([x,edge],[0,-1],width,7.18,.53));
}
for (const [x,width] of [[-.23,.48],[2.23,.62],[4.67,.43],[7.12,.43],
  [9.78,.44],[12.13,.49],[14.66,.48],[17.20,.49]]) {
  sidePiers.push(pier([x,5.25],[0,1],width,7.12,.54));
}

const openings = [
  niche([17.90,-1.48],[1,0],2.42,1.14,5.38,1.20,.62,1.58),
  niche([17.90,-1.48],[1,0],1.53,6.69,11.82,1.26,.55,1.52),
  niche([17.90,-3.04],[1,0],.79,6.67,10.73,.61,.41,1.58),
  niche([17.90,.06],[1,0],.79,6.67,10.73,.61,.41,1.58),
  niche([17.90,-4.05],[1,0],.68,6.69,9.53,.61,.39,1.58),
  niche([17.90,1.08],[1,0],.68,6.69,9.53,.61,.39,1.58),
  niche([17.90,-1.46],[1,0],.59,12.67,13.63,.32,.28,1.51),
];
for (const y of [-6.54,-5.90,-5.26,2.38,3.02,3.66]) {
  openings.push(niche([17.90,y],[1,0],.42,2.55,3.83,.38,.35,1.56));
}
for (const x of [-4.12,-1.58,1.01,3.41,5.87,8.38,10.95,13.38,15.92]) {
  const edge = -8.46-.010*x;
  openings.push(niche([x,edge],[0,-1],1.52,2.64,6.73,.95,.50,1.51));
  if (x > -1.65) openings.push(niche([x,5.25],[0,1],1.49,2.70,6.72,.92,.44,1.52));
}
for (const [point,normal] of [[[16.96,-1.41],[1,0]],[[15.23,-1.41],[-1,0]],
  [[16.1,-2.43],[0,-1]],[[16.1,-.40],[0,1]]]) {
  openings.push(niche(point,normal,.87,17.42,18.48,.13,.31,1.44));
}
openings.push(niche([-14.94,7.0],[-1,0],1.77,.66,3.52,.18,.38),
  niche([-14.94,9.73],[-1,0],1.81,1.55,3.55,.19,.38));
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

const solid = union([nave,gable,rear,hall,chimney,tower,belfry,rim,spireBoot,spire,
  ...sidePiers]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Kerk (Krabbendijke)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.28,-8.37],[-15.46,-5.53],[-15.60,-2.71],[-15.60,.31],
    [-15.58,2.99],[-16.26,5.23],[-16.47,7.95],[-16.45,10.47],[-16.17,13.32],
    [-13.30,13.45],[-10.22,13.52],[-7.27,13.49],[-4.29,13.65],[-1.40,13.13],
    [-1.34,10.54],[-1.17,8.35],[.25,6.93],[2.25,7.27],[4.64,7.22],
    [7.13,7.30],[9.75,7.29],[12.21,7.25],[14.69,7.23],[17.43,7.20],
    [19.10,5.96],[19.25,3.58],[19.38,.93],[19.43,-1.65],[19.40,-4.31],
    [19.26,-6.87],[19.08,-9.60],[17.13,-10.65],[14.60,-10.62],
    [12.10,-10.65],[9.71,-10.64],[7.15,-10.60],[4.58,-10.59],[2.18,-10.58],
    [-.18,-10.57],[-2.68,-10.54],[-5.10,-10.22],[-6.93,-8.89],[-9.66,-8.87],
    [-12.22,-8.91]],
  replacesBuildings:['NL.IMBAG.Pand.0703100000021688'],
  description:'Gereformeerde zaalkerk van H. Onvlee met hoge spitsboogvensters, houten galmgeleding, scherpe spits en lagere achterbouwen.',
  realWorld:{address:'Dorpsstraat 5, Krabbendijke',construction:'in gebruik genomen in 1924',
    architect:'H. Onvlee',bagRecordedYear:1924,bagFootprintM2:513.53,groundNapM:groundNap,
    naveRidgeNapM:14.93,highestAHNNapM:24.29,spireTopNapM:24.29},
  sources:['https://protestantsekerk.nl/kerkzoeker/gereformeerde-kerk-krabbendijke/',
    'https://gereformeerdekerken.info/2018/02/10/iets-uit-krabbendijkes-gereformeerde-kerkgeschiedenis/',
    'https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_(Krabbendijke).jpg',
    'https://www.gereformeerdekerkkrabbendijke.nl/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000021688',
    'https://www.ahn.nl/ahn-viewer'],
}});
