import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'katholiek-apostolische-kerk-utrecht';
const origin = [137969,456148];
const angle = 39.85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.007;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(19)));
}

const nave = roofed([[-9.77,-2.79],[7.99,-2.79],[7.97,6.50],[-9.53,6.50]],[
  [-0.016,-0.923,12.900],[0.010,0.937,9.339],
]);
const northAisle = roofed([[-9.54,6.32],[8.02,6.34],[7.98,8.48],[11.86,8.55],[-9.40,8.55]],
  [[-0.007,0,5.151]]);
const rear = roofed([[7.77,-3.47],[11.63,-3.40],[11.86,8.55],[7.82,8.55]],
  [[-0.007,0,5.151]]);
const southAisle = roofed([[0.72,-3.61],[7.93,-3.48],[8.08,-2.44],[0.61,-2.31]],
  [[-0.006,0.669,6.584]]);
const southVestibule = roofed([[-9.87,-4.88],[-4.71,-4.89],[-4.42,-2.59],[-9.62,-2.26]],
  [[-0.094,-0.032,4.164]]);
const northVestibule = roofed([[-9.65,5.97],[-7.32,6.02],[-7.31,8.54],[-9.42,8.54]],[[0,0,5.51]]);
const southernLink = roofed([[-4.96,-5.11],[-2.29,-5.17],[-2.25,-2.10],[-5.12,-2.00]],
  [[0.124,-0.023,5.354]]);
const lowerLink = roofed([[-2.62,-5.62],[0.85,-5.63],[0.80,-3.60],[1.56,-3.56],[1.56,-1.69],[-2.62,-1.70]],
  [[-0.003,-0.015,4.581]]);

// Nummer 10 heeft een eigen dwarskap en valt binnen hetzelfde BAG-pand.
const house = roofed([[-9.99,-10.31],[0.95,-10.33],[0.84,-5.58],[-2.47,-5.61],[-2.39,-4.76],
  [-9.84,-4.71]],[[0.489,-0.006,15.751],[-0.501,0.017,11.121]]);
const houseRear = roofed([[0.77,-9.12],[2.42,-9.12],[2.49,-5.59],[0.75,-5.60]],
  [[-1.505,0.044,11.074]]);

// De trapgevel en de gebogen schouders volgen de bouwtekening en straatfoto's.
const frontOutline = [
  [-4.78,base],[8.54,base],[8.54,relative(5.42)],[6.06,relative(5.49)],
  [6.06,relative(7.31)],[5.50,relative(8.35)],[4.66,relative(9.26)],[3.71,relative(10.03)],
  [3.71,relative(10.86)],[3.14,relative(10.86)],[3.14,relative(11.64)],
  [2.66,relative(11.64)],[2.66,relative(12.58)],[2.38,relative(12.58)],
  [2.38,relative(13.45)],[1.46,relative(13.45)],[1.46,relative(12.58)],[1.18,relative(12.58)],
  [1.18,relative(11.64)],[0.68,relative(11.64)],[0.68,relative(10.86)],[0.10,relative(10.86)],
  [0.10,relative(10.03)],[-0.85,relative(9.26)],[-1.69,relative(8.35)],[-2.25,relative(7.31)],
  [-2.25,relative(5.49)],[-4.78,relative(5.42)],
];
const facade = prism(frontOutline,-9.91,-9.48)
  .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
const parapet = hull([
  ...ring3(rect(-9.89,1.52,-9.50,2.32),relative(13.08)),
  ...ring3(rect(-9.99,1.45,-9.43,2.39),relative(13.28)),
  ...ring3(rect(-9.94,1.47,-9.46,2.37),relative(13.57)),
]);
const finials = [-1.98,5.78].map(y => hull([
  ...ring3(rect(-9.86,y-0.33,-9.51,y+0.33),relative(4.70)),
  ...ring3(rect(-9.99,y-0.46,-9.32,y+0.46),relative(5.01)),
  ...ring3(rect(-9.99,y-0.46,-9.32,y+0.46),relative(8.51)),
  ...ring3(rect(-9.82,y-0.24,-9.45,y+0.24),relative(9.71)),
]));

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

const facadeRecesses = [
  niche([-9.91,1.92],[-1,0],2.08,2.14,6.50,0.57,0.52),
  niche([-9.91,1.92],[-1,0],2.72,7.10,10.68,1.15,0.26,1.65),
  niche([-9.68,1.92],[-1,0],1.03,7.22,10.44,0.46,0.38,1.54),
  niche([-9.69,1.02],[-1,0],0.92,7.24,9.13,0.37,0.38),
  niche([-9.69,2.82],[-1,0],0.92,7.24,9.13,0.37,0.38),
  niche([-9.91,-0.77],[-1,0],1.01,3.55,5.94,0.25,0.30),
  niche([-9.91,4.61],[-1,0],1.01,3.55,5.94,0.25,0.32),
  niche([-9.91,-3.46],[-1,0],1.12,2.20,4.92,0.36,0.37),
  niche([-9.91,7.26],[-1,0],1.12,2.20,4.93,0.36,0.37),
  cut([-9.91,-0.82],[-1,0],circle([0,7.06],0.63,16),0.29,i => i<=8),
  cut([-9.91,4.62],[-1,0],circle([0,7.06],0.63,16),0.29,i => i<=8),
];
const houseRecesses = [
  niche([-9.965,-9.35],[-1,0],1.02,2.15,4.94,0.15,0.38),
  niche([-9.955,-7.76],[-1,0],1.20,3.20,5.36,0.12,0.29),
  niche([-9.955,-7.76],[-1,0],1.21,6.55,8.70,0.12,0.30),
  niche([-9.955,-7.76],[-1,0],1.19,9.20,10.73,0.13,0.29),
];
const naveRecesses = [
  cut([7.98,2.04],[1,0],circle([0,8.45],0.91,18),0.35,i => i<=9),
];
for (const x of [-5.91,-2.28,1.40,5.24]) {
  naveRecesses.push(niche([x,6.50],[0,1],1.25,5.53,7.56,0.51,0.34,1.42));
  naveRecesses.push(niche([x,-2.79],[0,-1],1.25,5.45,7.57,0.51,0.33,1.42));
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

// De rooilijn ligt in het lokale stelsel licht schuin ten opzichte van de kap.
const streetAlignment = [1,0,0,0, 0.029,1,0,0, 0,0,1,0, 0.13862,0,0,1];
const streetFront = union([facade,parapet,...finials]).transform(streetAlignment);
const streetRecesses = union(facadeRecesses).transform(streetAlignment);
const church = weldExportSolid(union([nave,northAisle,rear,southAisle,southVestibule,northVestibule,
  southernLink,lowerLink,house,houseRear,streetFront])
  .subtract(union([streetRecesses,...houseRecesses,...naveRecesses])).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Katholiek Apostolische Kerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.10,-10.21],[-11.36,-7.37],[-11.46,-4.69],[-11.52,-2.55],
    [-11.56,-0.33],[-11.55,1.92],[-11.39,4.74],[-11.38,7.38],[-11.31,9.95],
    [6.28,9.81],[9.67,10.14],[13.17,8.84],[13.17,5.93],[13.17,2.72],
    [13.20,-0.99],[12.35,-4.85],[8.67,-4.86],[5.10,-4.91],[3.57,-7.25]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000074281'],
  description:'Neogotische zaalkerk met gemetselde trapgevel, groot spitsboogvenster en twee kleine rondlichten, met de aangebouwde woning.',
  realWorld:{address:'Oudwijkerlaan 8, Utrecht',construction:'Gebouwd in 1890',bagRegistrationYear:1920,
    monumentStatus:'gemeentelijk monument',bagFootprintM2:335.34,groundNapM:groundNap,naveRidgeNapM:11.16,
    houseRidgeNapM:13.44,highestAHNRoofDetailNapM:13.476,facadeTopNapM:13.57},
  sources:['https://archimon.nl/utrecht/utrecht2.html',
    'https://architecthoutzagers.nl/wp-content/uploads/1890-bouwtekening-oudwijkerlaan-8-scaled.jpg',
    'https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/thematisch-beleid/erfgoed/2017-04-utrechtse-visie-religieus-erfgoed.pdf#page=27',
    'https://www.nieuws030.nl/nieuws/pinkstergemeente-trekt-in-karakteristiek-pand-op-oudwijkerlaan/',
    'https://commons.wikimedia.org/wiki/File:KAK_Katholiek-Apostolische-Kerk_Utrecht.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000074281',
    'https://www.ahn.nl/ahn-viewer'],
}});
