import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hersteld-hervormde-kerk-vianen';
const origin = [134836,445170];
const angle = 10.08 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.475;
const base = -0.75;
const relative = nap => nap - groundNap;
function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}


// Zadeldak van de zaalkerk en de aansluitende, lagere kap met geknikte zuiddakhelft.
const nave = roofed([[-13.62,-5.18],[5.50,-5.19],[5.40,5.76],[-13.61,5.76]],
  [[-0.005,0.799,13.42],[-0.004,-0.799,13.729]]);
const annex = roofed([[5.20,-3.70],[10.90,-3.70],[10.86,8.44],[5.40,8.43]],
  [[0.003,0.800,11.304],[0.005,-0.682,11.285]]);
const annexLowerSlope = roofed([[5.25,-8.18],[10.89,-8.17],[10.90,-3.62],[5.24,-3.62]],
  [[0.001,0.310,9.516]]);
const rear = roofed([[10.80,-7.68],[13.54,-7.73],[13.66,-0.64],[10.80,-0.59]],
  [[-0.011,-0.001,6.446]]);

// De westelijke tuitgevel, gemetselde middenstrook en brede bovendorpel van de entree.
const westGable = roofed(rect(-13.67,-5.18,-13.02,5.76),
  [[0,0.81,13.51],[0,-0.81,13.81]]);
const facadeStrip = roofed(rect(-13.83,-1.03,-13.42,1.42),
  [[0,0.60,14.07],[0,-0.60,14.29]]);
const topCoping = hull([
  ...ring3(rect(-13.76,-.62,-13.48,1.00),relative(13.48)),
  ...ring3(rect(-13.94,-.86,-13.22,1.25),relative(13.82)),
  ...ring3(rect(-13.93,-.62,-13.24,1.01),relative(14.03)),
  [-13.59,.195,relative(14.31)],
]);
const doorFrame = roofed(rect(-14.01,-1.00,-13.58,1.30),
  [[1.05,0,20.52]]);
function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx,y + w*nx + d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,topIndices) {
  const inner = profile.map(([w,h],i) => [w,topIndices(i) ? h-depth*1.52 : h]);
  const outer = profile.map(([w,h],i) => [w,topIndices(i) ? h+0.46 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,0.34)]);
}


function panel(point,normal,width,sill,head,depth) {
  const edge = width/2;
  return cut(point,normal,[[-edge,sill],[edge,sill],[edge,head],[-edge,head]],depth,i => i>=2);
}

const openings = [
  panel([-14.01,.15],[-1,0],1.48,3.54,5.47,.47),
  cut([-13.83,.20],[-1,0],circle([0,11.91],.48,16),.32,i => i<=8),
];
for (const x of [-9.55,-6.64,-3.75,-.86,2.04,4.61]) {
  openings.push(
    panel([x,5.76],[0,1],1.91,4.46,8.15,.42),
    panel([x,-5.18],[0,-1],1.91,4.46,8.12,.42),
  );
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

const parts = [nave,annex,annexLowerSlope,rear,westGable,facadeStrip,topCoping,doorFrame];
const church = weldExportSolid(union(parts).subtract(union(openings)).simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hersteld Hervormde Kerk (Vianen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.99,-5.14],[-15.04,-3.39],[-15.05,-1.25],[-15.02,1.04],[-15.05,3.42],
    [-14.95,5.53],[-12.98,7.11],[-9.35,7.13],[-5.65,7.12],[-2.00,7.13],[1.68,7.10],
    [4.08,7.28],[5.82,9.59],[8.46,9.59],[11.74,9.56],[12.10,7.39],[12.09,4.81],
    [12.10,1.82],[14.71,.59],[14.72,-2.16],[14.68,-4.73],[14.67,-7.55],[11.62,-9.20],
    [8.84,-9.58],[5.22,-9.52],[4.00,-6.69],[1.12,-6.48],[-2.65,-6.46],[-6.34,-6.48],
    [-9.88,-6.49],[-12.98,-6.47]],
  replacesBuildings:['NL.IMBAG.Pand.0620100000017450'],
  description:'Zaalkerk Eben Haëzer uit 1888 met witte tuitgevel, rond bovenlicht en lagere bouwdelen aan de tuinzijde.',
  realWorld:{address:'Kerkstraat 22, Vianen',construction:'1888',bagFootprintM2:318.99,
    groundNapM:groundNap,naveRidgeNapM:13.63,highestAHNNapM:14.313,gableTopNapM:14.31},
  sources:['https://www.hersteldhervormdekerk.nl/hhk/gemeenten/hersteld-hervormde-gemeente-vianen',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0173.php',
    'https://www.ad.nl/vijfheerenlanden/gereformeerde-kerk-ergert-zich-aan-halloween-in-vianen-en-komt-als-tegenreactie-met-dienst-van-licht~a249c1c0a/',
    'https://kerkelijknieuws.weebly.com/uploads/4/4/6/0/44600787/nieuwsbrief_week_40_zaterdag_26_september_2015_tot_zaterdag_3_oktober_2015.pdf#page=4',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0620100000017450',
    'https://www.ahn.nl/ahn-viewer'],
}});
