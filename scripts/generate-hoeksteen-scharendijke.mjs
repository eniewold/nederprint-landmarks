import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hoeksteen-scharendijke';
const origin = [48146,417614];
const angle = 34.28 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .131;
const base = -.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

// Het bestaande zadeldak stopt vóór het oostelijke uiteinde van de BAG-contour.
const naveRoof = [[.013,.802,9.119],[-.014,-.811,11.374]];
const nave = roofed([[-11.47,-4.59],[6.02,-4.75],[6.10,6.94],[-11.39,6.95]],naveRoof);
const westGable = roofed([[-11.93,-4.98],[-11.22,-4.94],[-11.14,7.33],[-11.84,7.34]],[
  [.012,.806,9.396],[-.015,-.813,11.667],
]);
const eastGable = roofed([[5.57,-4.71],[6.18,-4.75],[6.22,6.94],[5.60,6.94]],[
  [.013,.802,9.20],[-.014,-.813,11.48],
]);

// De korte open klokkenstoel krijgt een gesloten printkern.
const bellFoot = hull([
  ...ring3(rect(-11.59,.78,-10.07,2.52),relative(9.18)),
  ...ring3(rect(-11.55,.76,-10.10,2.56),relative(10.73)),
]);
const bellBody = prism(rect(-11.48,.86,-10.19,2.46),relative(10.57),relative(12.04));
const bellCap = hull([
  ...ring3(rect(-11.45,.88,-10.21,2.44),relative(11.82)),
  ...ring3(rect(-11.59,.77,-10.07,2.55),relative(12.10)),
  [-11.50,1.66,relative(12.316)],[-10.15,1.66,relative(12.316)],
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


const piers = [
  pier([-7.52,6.94],[0,1],.76,5.51,.37),
  pier([-3.39,6.94],[0,1],.72,5.49,.28),
  pier([.80,6.94],[0,1],.70,5.46,.28),
  pier([4.94,6.94],[0,1],.70,5.44,.27),
  pier([-11.47,6.97],[0,1],.74,5.57,.37),
  pier([-11.57,-4.57],[0,-1],.82,5.58,.42),
];
const openings = [
  niche([-11.89,1.42],[-1,0],3.08,.72,9.01,1.36,.40,1.49),
  niche([-11.50,1.43],[-1,0],1.22,5.23,7.38,.66,.48,1.48),
  niche([-11.50,1.41],[-1,0],1.56,1.04,4.14,.86,.61,1.53),
  niche([-11.87,-2.61],[-1,0],2.20,1.28,6.90,1.12,.35,1.59),
  niche([-11.86,5.41],[-1,0],2.18,1.25,6.89,1.10,.36,1.57),
  niche([-11.53,-2.61],[-1,0],1.39,1.89,5.15,.84,.61,1.56),
  niche([-11.50,5.41],[-1,0],1.39,1.87,5.14,.84,.59,1.56),
];
for (const x of [-9.46,-5.27,-1.02,3.21]) {
  openings.push(
    niche([x,-4.64],[0,-1],1.52,1.48,5.17,.91,.38,1.56),
    niche([x,6.94],[0,1],1.50,1.52,5.26,.91,.40,1.58),
  );
}
for (const [point,normal] of [[[-11.48,1.66],[-1,0]],[[-10.19,1.66],[1,0]],
  [[-10.84,.86],[0,-1]],[[-10.84,2.46],[0,1]]]) {
  openings.push(niche(point,normal,.68,10.81,11.91,.37,.22,1.37));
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

const solid = union([nave,westGable,eastGable,bellFoot,bellBody,bellCap,...piers])
  .subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hoeksteen (Scharendijke)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.43,-6.14],[-13.55,-3.76],[-13.65,-1.12],
    [-13.55,1.48],[-13.62,3.99],[-13.52,6.41],[-12.68,8.52],[-10.40,8.41],
    [-7.51,8.64],[-4.86,8.26],[-2.25,8.31],[.63,8.27],[3.32,8.23],
    [6.07,8.38],[7.65,7.39],[7.78,4.94],[7.76,2.41],[7.79,-.08],
    [7.77,-2.51],[7.76,-4.63],[7.14,-6.21],[4.49,-6.20],[1.84,-6.20],
    [-.86,-6.21],[-3.61,-6.18],[-6.27,-6.20],[-8.98,-6.21],[-11.58,-6.27]],
  replacesBuildings:['NL.IMBAG.Pand.1676100000456992'],
  description:'Voormalige gereformeerde zaalkerk met neogotische spitsboognissen en de huidige korte klokkenstoel aan de Dijkstraat.',
  realWorld:{address:'Dijkstraat 23, Scharendijke',construction:'omstreeks 1916 volgens Monumenten in Nederland',
    bagRecordedYear:1895,bagFootprintM2:295.57,groundNapM:groundNap,naveRidgeNapM:10.25,
    highestAHNNapM:12.316,bellTopNapM:12.316},
  sources:['https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0084.php',
    'https://www.pgschouwenaanzee.nl/kerken/bethlehemkerk-scharendijke',
    'https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk,_Scharendijke',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000456992',
    'https://www.ahn.nl/ahn-viewer'],
}});
