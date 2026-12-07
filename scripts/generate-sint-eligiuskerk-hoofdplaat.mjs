import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-eligiuskerk-hoofdplaat';
const origin = [34803,377010];
const angle = 72.87 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.116;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(40)));
}

const naveRoof = [[.001,1.029,18.138],[-.001,-1.023,18.521]];
const nave = roofed([[-13.73,-7.16],[-8.73,-7.16],[-3.13,-7.20],
  [-2.32,-7.08],[7.60,-7.06],[15.50,-6.96],[15.66,7.90],[12.25,7.62],
  [-13.67,7.67]],naveRoof);
const choir = roofed([[-16.07,-1.09],[-15.98,1.10],[-13.76,3.98],[-12.94,3.85],
  [-12.93,-3.44],[-13.75,-3.54]],[
  ...naveRoof,[1.211,.875,34.817],[1.513,-.731,39.338],
]);
const choirLowWing = roofed([[-14.28,3.66],[-8.85,3.65],[-8.85,7.51],
  [-13.64,7.56]],[[.009,-.614,10.41]]);
const southAnnex = roofed([[-13.71,-10.06],[-8.59,-10.11],[-8.58,-6.52],
  [-13.73,-6.53]],[[0,.013,6.707]]);
const annexHead = roofed([[-10.35,-8.79],[-8.58,-8.79],[-8.58,-6.88],[-10.40,-6.90]],
  [[1.124,-.031,18.065]]);

// Vierkante geveltoren met een licht ingesnoerde achtzijdige spits.
const towerFoot = rect(11.13,-2.14,15.70,2.50);
const towerShoulder = rect(11.14,-2.02,15.76,2.43);
const belfryFoot = rect(11.38,-1.64,15.50,2.16);
const belfryTop = rect(11.47,-1.58,15.41,2.10);
const tower = hull([...ring3(towerFoot,base),...ring3(towerShoulder,relative(18.47))]);
const belfry = hull([...ring3(belfryFoot,relative(18.27)),...ring3(belfryTop,relative(23.62))]);
const cornice = hull([
  ...ring3(rect(11.48,-1.57,15.40,2.09),relative(23.27)),
  ...ring3(rect(11.31,-1.76,15.59,2.29),relative(23.56)),
  ...ring3(rect(11.31,-1.76,15.59,2.29),relative(23.76)),
]);

function clippedCorners([x,y],halfWidth,chamfer) {
  const corner = halfWidth-chamfer;
  return [[-corner,-halfWidth],[corner,-halfWidth],[halfWidth,-corner],[halfWidth,corner],
    [corner,halfWidth],[-corner,halfWidth],[-halfWidth,corner],[-halfWidth,-corner]]
    .map(([dx,dy]) => [x+dx,y+dy]);
}

const spireFoot = clippedCorners([13.43,.25],1.53,.39);
const spireNeck = clippedCorners([13.37,.23],.78,.27);
const spireBoot = hull([...ring3(spireFoot,relative(23.69)),...ring3(spireNeck,relative(25.49))]);
const needle = hull([
  ...ring3(spireNeck,relative(25.43)),[13.289,.172,relative(33.342)],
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


const piers = [];
for (const [x,width,reach] of [[-7.44,.95,.79],[-2.59,.78,.74],
  [2.30,.64,.76],[7.09,.65,.71],[11.94,.71,.80]]) {
  piers.push(pier([x,7.64],[0,1],width,9.98,reach));
}
for (const [x,width] of [[-7.27,.68],[-2.75,.80],[2.14,.68],[7.15,.72],[12.02,.76]]) {
  piers.push(pier([x,-7.12],[0,-1],width,10.26,.59));
}
piers.push(
  pier([-15.94,-1.10],[-.94,-.34],.75,12.76,.75),
  pier([-14.50,3.30],[-.72,.69],.78,12.80,.65),
  pier([-14.49,-2.73],[-.67,-.74],.77,12.51,.59),
);

const openings = [
  niche([15.73,.19],[1,0],2.20,1.93,6.48,1.13,.66,1.39),
  niche([15.76,.19],[1,0],1.39,8.75,13.43,1.01,.50,1.57),
  niche([15.76,-4.63],[1,0],1.44,4.52,10.51,.88,.36,1.47),
  niche([15.76,4.84],[1,0],1.44,4.52,10.51,.88,.35,1.47),
  niche([-15.99,.12],[-1,0],1.21,6.17,11.38,.83,.50,1.55),
  niche([-14.91,2.50],[-.78,.63],1.17,6.13,11.23,.82,.59,1.51),
  niche([-14.97,-2.30],[-.72,-.70],1.15,6.22,11.31,.84,.59,1.51),
];
for (const x of [-5.01,-.14,4.72,9.53,13.81]) {
  openings.push(niche([x,7.65],[0,1],1.45,3.95,9.65,1.01,.42,1.57),
    niche([x,-7.12],[0,-1],1.48,3.90,9.63,.98,.46,1.59));
}
for (const [point,normal] of [[[15.45,.25],[1,0]],[[11.43,.25],[-1,0]],
  [[13.45,-1.60],[0,-1]],[[13.45,2.13],[0,1]]]) {
  openings.push(niche(point,normal,1.47,19.04,22.94,.86,.54,1.58));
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

const solid = union([nave,choir,choirLowWing,southAnnex,annexHead,
  tower,belfry,cornice,spireBoot,needle,...piers]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Eligiuskerk (Hoofdplaat)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-3.23],[-18.02,-.52],[-17.99,1.92],[-16.36,3.57],
    [-15.68,5.91],[-14.99,8.72],[-12.60,9.23],[-9.87,9.29],[-7.27,9.89],
    [-4.02,9.23],[-2.58,9.78],[.16,9.21],[2.26,9.83],[4.90,9.23],[7.07,9.91],
    [9.41,9.31],[11.99,9.90],[14.07,9.41],[16.29,9.02],[17.31,6.09],
    [17.30,3.51],[17.18,.79],[17.12,-2.21],[17.02,-4.99],[16.88,-8.30],
    [14.00,-8.48],[11.94,-9.12],[9.67,-8.53],[7.12,-9.17],[4.70,-8.55],
    [2.16,-9.17],[-.16,-8.55],[-2.95,-9.23],[-5.20,-8.68],[-7.71,-9.10],
    [-7.00,-10.67],[-9.29,-11.48],[-11.78,-11.57],[-14.63,-11.12],
    [-15.11,-8.78],[-15.13,-6.22]],
  replacesBuildings:['NL.IMBAG.Pand.1714100000723077'],
  description:'Neogotische driebeukige kerk met driezijdig koor, lage sacristie en vierkante geveltoren met ingesnoerde spits.',
  realWorld:{address:'Kersenlaan 8, Hoofdplaat',construction:'1860–1861',monumentStatus:'gemeentelijk monument',
    bagRecordedYear:1862,bagFootprintM2:464.36,groundNapM:groundNap,naveRidgeNapM:18.34,
    highestAHNNapM:33.342,spireTopNapM:33.342},
  sources:['https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01.pdf#page=235',
    'https://www.duurzamemonumenten.nl/ontspannen-in-een-voormalige-kerk',
    'https://commons.wikimedia.org/wiki/Category:Sint-Eligiuskerk_(Hoofdplaat)',
    'https://www.vastgoednederland.nl/koopwoningen/hoofdplaat/woning-678689-kersenlaan-8',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1714100000723077',
    'https://www.ahn.nl/ahn-viewer'],
}});
