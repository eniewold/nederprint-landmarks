import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'immanuel-tholen';
const origin = [74063,394309];
const angle = 33.56 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.687;
const base = -.78;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(30)));
}

const roof = [[.019,1.410,8.345],[.004,-1.465,19.997]];
const nave = roofed([[-9.30,.79],[3.15,.53],[3.10,-.04],[6.21,.05],
  [6.43,7.92],[-8.12,8.00],[-9.54,7.89]],roof);
const westGable = roofed([[-9.75,7.90],[-9.49,4.52],[-9.30,.80],[-8.85,.78],
  [-8.87,8.06],[-9.52,8.37]], [[-.055,1.283,7.91],[.004,-1.465,20.23]]);
const eastGable = roofed([[5.79,.16],[6.24,.12],[6.45,8.60],[5.91,8.59]],[
  [.019,1.410,8.46],[.004,-1.465,20.14],
]);
const gableCaps = [
  roofed(rect(-9.45,3.98,-8.60,4.73),[[0,0,15.10]]),
  roofed(rect(5.43,3.61,6.36,4.45),[[0,0,15.08]]),
];
const passage = roofed([[2.39,-10.16],[5.94,-10.18],[6.21,.22],[3.13,.58],
  [3.10,-1.72],[2.57,-2.03]], [[1.323,-.030,.346],[-1.304,.031,12.203]]);
const rearHouse = roofed([[-2.87,-10.50],[-2.75,-14.08],[5.85,-13.72],
  [5.96,-9.88],[2.62,-9.88]],[
  [.071,-1.083,-5.408],[-.046,1.186,22.565],
]);
const rearChimney = roofed(rect(-1.85,-12.88,-1.01,-12.02),[[0,0,8.77]]);

function octagon([x,y],radius) {
  return Array.from({length:8},(_,i) => {
    const phi=(i+.5)*Math.PI/4;
    return [x+radius*Math.cos(phi),y+radius*Math.sin(phi)];
  });
}

const turretCentre = [-2.26,4.27];
const turretBase = hull([
  ...ring3(rect(-3.00,3.45,-1.51,5.08),relative(12.12)),
  ...ring3(octagon(turretCentre,.84),relative(14.55)),
]);
const lantern = hull([
  ...ring3(octagon(turretCentre,.78),relative(14.42)),
  ...ring3(octagon(turretCentre,.79),relative(15.70)),
]);
const rim = hull([
  ...ring3(octagon(turretCentre,.77),relative(15.39)),
  ...ring3(octagon(turretCentre,.89),relative(15.59)),
  ...ring3(octagon(turretCentre,.89),relative(15.75)),
]);
const spireFoot = octagon(turretCentre,.82);
const spireShoulder = octagon(turretCentre,.54);
const spireBoot = hull([
  ...ring3(spireFoot,relative(15.67)),...ring3(spireShoulder,relative(16.13)),
]);
const spire = hull([
  ...ring3(spireShoulder,relative(16.07)),[-2.298,4.224,relative(18.705)],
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
// Afgeschuinde steunberen met een bredere aanzet langs de Kerkstraat.
for (const [x,y,width,reach] of [[-7.71,7.99,.84,.74],[-3.10,7.97,.83,.72],
  [1.50,7.94,.83,.73],[6.02,7.92,.84,.70]]) {
  piers.push(pier([x,y],[0,1],width,7.92,reach*.57)
    .add(pier([x,y],[0,1],width+.10,4.63,reach)));
}
const openings = [
  niche([1.13,.57],[0,-1],2.08,1.76,6.42,1.02,.52,1.57),
  niche([-7.91,.76],[0,-1],.86,1.72,4.21,.22,.33),
  niche([2.50,-5.28],[-1,0],.98,2.50,4.53,.32,.45),
  niche([2.42,-7.77],[-1,0],.98,2.49,4.51,.29,.45),
  niche([-.28,-10.29],[0,1],1.23,2.87,5.07,.20,.63),
];
for (const [x,width,head] of [[-5.43,2.36,7.39],[-.79,2.38,7.41],[3.78,2.60,7.45]]) {
  openings.push(niche([x,7.98],[0,1],width,3.04,head,1.26,.59,1.57));
}
for (const [nx,ny] of [[0,1],[0,-1],[1,0],[-1,0]]) {
  openings.push(niche([turretCentre[0]+nx*.72,turretCentre[1]+ny*.72],
    [nx,ny],.47,14.73,15.54,.22,.19,1.11));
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

const solid = union([nave,westGable,eastGable,passage,rearHouse,rearChimney,
  turretBase,lantern,rim,spireBoot,spire,...gableCaps,...piers]).subtract(union(openings));
const church = weldExportSolid(solid.simplify(.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported.slice(0,30)));
const sections = church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(section => section.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Immanuël (Tholen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-10.19,9.69],[-8.96,9.89],[-7.43,10.06],[-5.65,9.76],
    [-4.02,9.72],[-2.96,10.01],[-1.30,9.70],[.08,9.70],[1.56,10.06],
    [3.09,9.68],[4.77,9.65],[6.03,9.95],[7.42,9.34],
    [-8.16,-.60],[-6.57,-.62],[-4.82,-.67],[-3.06,-.70],[-1.43,-.80],
    [.26,-.86],[1.72,-.99],[1.52,-2.65],[1.04,-4.50],[1.08,-6.32],
    [1.01,-8.15],[-1.20,-8.99],[-2.96,-9.03],[-4.22,-9.93],[-4.05,-11.63],
    [-4.02,-13.42],[-3.62,-14.85],[-1.98,-15.19],[-.12,-15.11],
    [1.72,-15.02],[3.49,-14.91],[5.49,-14.86]],
  replacesBuildings:['NL.IMBAG.Pand.0716100000177823'],
  description:'Laatgotische Sint-Laurensgasthuiskapel met steunberen langs de Kerkstraat, een slanke dakruiter en lagere achterbouwen.',
  realWorld:{address:'Kerkstraat 15, Tholen',construction:'herbouwd na 1452 en gerestaureerd in 1974–1975',
    monumentStatus:'rijksmonument 35347',bagRecordedYear:1312,bagFootprintM2:184.42,
    groundNapM:groundNap,naveRidgeNapM:14.13,highestAHNNapM:18.705,spireTopNapM:18.705},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/35347',
    'https://www.erfgoedzeeland.nl/media/3xnnaw2g/kerkenvisie-tholen-aangepast-20042023.pdf#page=81',
    'https://commons.wikimedia.org/wiki/Category:Gasthuiskapel_St_Laurens_(Tholen)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000177823',
    'https://www.ahn.nl/ahn-viewer'],
}});
