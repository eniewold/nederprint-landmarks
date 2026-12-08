import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-thomaskerk-zierikzee';
const origin = [53548, 407674];
const angle = 59.35 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.94;
const base = Math.fround(-1.18);
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, base, relative(25)));
}

// De zaal loopt over de BAG-scheiding midden door het zadeldak heen.
const hallRoof = [[.005,.758,12.025],[.010,-.757,17.844]];
const nave = roofed([[-1.95,-1.34],[-1.56,-1.35],[-1.56,-2.62],[4.36,-2.62],
  [4.37,-4.40],[12.97,-4.21],[15.71,-4.15],[16.33,-4.13],[16.33,11.32],[4.14,11.32],[4.21,10.05],[-1.95,9.55],[-1.96,8.99]],hallRoof);
const northVestibule = roofed([[-14.05,3.98],[-1.83,3.98],[-1.83,8.99],
  [-13.96,8.75]], [[-.002,-.032,8.183]]);
const southVestibule = roofed([[-14.01,2.77],[-9.28,2.94],[-9.22,-1.35],[-1.49,-1.36],
  [-1.47,4.82],[-13.55,4.69]], [[.003,.024,7.891]]);
const sideShed = roofed([[-13.91,-.21],[-9.13,.18],[-9.11,3.01],[-13.91,2.83]], [[-.04,.998,4.627]]);
const streetWing = roofed([[-18.63,-1.65],[-13.39,-1.65],[-13.38,4.52],[-13.85,4.54],
  [-13.85,8.75],[-18.76,8.66]], [[.650,.019,19.837],[-.647,-.013,-.93]]);
const southPassage = roofed([[4.43,-4.42],[12.98,-4.30],[12.98,-6.33],[15.71,-6.32],
  [15.71,-4.12],[4.43,-4.08]], [[-.001,-.019,4.17]]);
const northAisle = roofed([[-1.95,9.52],[4.23,9.99],[4.14,11.32],[-1.92,11.33]],
  [[.003,-.641,15.298]]);

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny + d*nx, y + w*nx + d*ny, relative(nap)]);
}

function opening(point,normal,width,sill,head,depth) {
  const edge = rect(-width/2,sill,width/2,head);
  const inner = rect(-width/2,sill,width/2,head-depth*1.68);
  const outside = rect(-width/2,sill,width/2,head+.49);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,edge,0),
    ...facePoints(point,normal,outside,.29)]);
}

// De luifel rust in het vlak van de straatgevel en loopt steunvrij omhoog.
const streetCanopy = hull([
  ...facePoints([-18.66,1.24],[-1,0],rect(-1.23,3.08,1.23,3.91),-.18),
  ...facePoints([-18.66,1.24],[-1,0],rect(-1.23,3.98,1.23,4.18),.61),
]);
const cuts = [
  opening([-18.65,1.21],[-1,0],1.90,1.01,2.77,.36),
  opening([-18.63,-.43],[-1,0],1.09,1.26,4.36,.40),
  opening([-18.68,3.10],[-1,0],.54,2.10,3.45,.27),
  opening([-18.70,4.35],[-1,0],.56,2.10,3.45,.27),
  opening([-18.70,5.60],[-1,0],.56,2.10,3.45,.27),
];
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
const form = union([nave,northVestibule,southVestibule,streetWing,southPassage,northAisle,
  streetCanopy,sideShed]).subtract(union(cuts));
const church = weldExportSolid(form.simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Gereformeerde Thomaskerk (Zierikzee)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.03,-.52],[-20.13,1.58],[-20.22,3.65],[-20.27,5.92],[-20.3,8.12],
    [-17.79,9.64],[-15.17,9.73],[-12.44,10.02],[-9.74,10.11],[-7.11,10.13],[-4.34,10.42],
    [-2.64,11.77],[-.20,12.46],[2.43,12.48],[5.16,12.49],[7.95,12.49],[10.61,12.50],
    [13.32,12.50],[16.07,12.52],[17.71,10.52],[17.85,7.90],[17.82,5.40],[17.80,2.80],
    [17.81,.20],[17.76,-2.35],[17.53,-5.30],[16.61,-7.42],[13.93,-7.47],[12.05,-5.33],
    [9.18,-5.51],[6.68,-5.54],[4.87,-5.56],[2.52,-3.69],[.20,-3.71],[-2.08,-2.58],
    [-4.47,-2.53],[-7.21,-2.54],[-9.63,-2.31],[-12.45,-1.84],[-14.88,-2.57],[-17.77,-2.70]],
  replacesBuildings:['NL.IMBAG.Pand.1676100000430608','NL.IMBAG.Pand.1676100000431474'],
  description:'Stadskerk achter een lage straatvleugel, met een hoog zadeldak boven de achtergelegen zaal.',
  realWorld:{address:'Sint Domusstraat 35, Zierikzee',bagRecordedYear:1890,firstStoneYear:1893,
    renovationYear:2013,groundNapM:groundNap,naveRidgeNapM:15.10,highestAHNNapM:15.096},
  sources:['https://kerkeninzierikzee.nl/thomaskerk-pkn',
    'https://protestantsekerk.nl/kerkzoeker/gereformeerde-kerk-zierikzee/',
    'https://hervormdzierikzee.nl/gw/sb/doc/Artikel%20Wereldregio%2028-06-2013.PDF',
    'https://jokessterrenkruid.blogspot.com/2016/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000430608',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000431474',
    'https://www.ahn.nl/ahn-viewer'],
}});
