import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'julianakerk-soest';
const origin = [148106,466445];
const angle = 68.60 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 10.874;
const base = -1;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(36)));
}

// De lange nok loopt van de gevel aan de Julianalaan naar de achterbouw.
const frontNave = roofed(rect(-23.62,-10.06,-3.74,2.87),[
  [0,-0.784,22.938],[0.003,0.782,29.257],
]);
const rearNave = roofed(rect(-3.87,-15.05,7.94,8.69),[
  [-0.012,-0.764,23.043],[0.011,0.779,29.316],
]);
const leftTransept = roofed([[-10.88,-4.18],[2.83,-4.18],[2.83,8.68],[-10.87,8.68]],[
  [0.780,0.001,29.063],[-0.776,0.003,23.101],
]);
const rightTransept = roofed([[-10.83,-15.91],[2.70,-15.91],[2.70,-4.02],[-10.83,-4.02]],[
  [0.784,-0.006,29.049],[-0.778,0,23.096],
]);
const leftSideRoof = roofed(rect(-13.77,2.73,-10.62,7.80),[[0.758,0.011,27.726]]);
const rightSideRoof = roofed([[-14.03,-15.11],[-10.65,-15.10],[-10.64,-9.88],[-14.03,-9.91]],
  [[0.746,0.003,27.659]]);

// De lage daken en het zadeldak achter de kerk vormen samen de Credo-aanbouw.
const lowRear = roofed([ [7.78,-15.05],[13.77,-15.05],[13.77,7.16],[7.78,7.16] ],
  [[-0.006,0,15.46]]);
const lowPassage = roofed([[2.76,8.19],[7.60,6.85],[8.65,6.77],[9.85,6.73],[18.75,6.72],
  [18.76,11.38],[2.83,11.21]],[[0,-0.006,14.034]]);
const credo = roofed([[2.06,11.01],[2.06,19.56],[18.76,19.56],[18.75,10.53],
  [13.52,10.53],[13.52,9.43],[2.84,9.43],[2.84,11.01]],
  [[0.004,0.944,4.975],[-0.005,-0.937,32.65]]);

// De viering krijgt een compacte dakruiter en een spits volgens AHN en luchtfoto.
const turretCentre = [-4.02,-4.01];
const turretBase = rect(-5.23,-5.22,-2.81,-2.80);
const turret = prism(turretBase,relative(24.77),relative(27.27));
const spireFoot = circle(turretCentre,1.30,8,Math.PI/8);
const spireShoulder = circle(turretCentre,0.58,8,Math.PI/8);
const turretRoof = union([
  hull([...ring3(turretBase,relative(27.11)),...ring3(spireFoot,relative(27.48)),
    ...ring3(spireShoulder,relative(28.64))]),
  hull([...ring3(spireShoulder,relative(28.58)),[...turretCentre,relative(31.86)]]),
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

function niche(point,normal,width,sill,head,rise,depth=0.36) {
  const r = width/2;
  const profile = [[-r,sill],[r,sill]];
  for (let i=0;i<=8;i++) {
    const angle=Math.PI*i/8;
    profile.push([r*Math.cos(angle),head-rise+rise*Math.sin(angle)]);
  }
  return cut(point,normal,profile,depth,i => i>=2);
}

const entrance = hull([
  ...ring3(rect(-24.63,-6.54,-23.48,-1.45),base),
  ...ring3(rect(-24.48,-6.39,-23.49,-1.61),relative(11.04)),
  ...ring3(rect(-23.83,-6.30,-23.49,-1.71),relative(11.48)),
]);
const recesses = [
  niche([-23.62,-3.97],[-1,0],2.42,11.43,14.38,0.40,0.49),
  cut([-23.62,-3.98],[-1,0],circle([0,18.22],1.39,18),0.51,i => i<=9),
  niche([-23.62,-3.98],[-1,0],0.92,22.74,23.61,0.13,0.24),
  niche([-23.62,-7.77],[-1,0],1.01,12.12,13.33,0.13,0.27),
  niche([-23.62,-0.58],[-1,0],1.01,12.12,13.32,0.13,0.27),
  niche([-13.77,4.86],[-1,0],1.27,10.92,13.55,0.33,0.37),
  cut([-13.77,4.86],[-1,0],circle([0,15.22],0.49,12),0.23,i => i<=6),
  niche([-14.03,-12.56],[-1,0],1.29,10.94,13.45,0.34,0.38),
];
for (const [at,normal] of [
  [[-5.23,-4.01],[-1,0]],[[-2.81,-4.01],[1,0]],
  [[-4.02,-5.22],[0,-1]],[[-4.02,-2.80],[0,1]],
]) {
  recesses.push(niche(at,normal,0.92,26.24,27.13,0.20,0.23));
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

const church = weldExportSolid(union([frontNave,rearNave,leftTransept,rightTransept,leftSideRoof,rightSideRoof,
  lowRear,lowPassage,credo,turret,turretRoof,entrance]).subtract(union(recesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Julianakerk (Soest)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-24.62,-10.90],[-25.05,-6.33],[-25.1,-1.50],[-24.71,3.98],[-20.98,4.29],
    [-16.55,4.27],[-14.93,8.58],[-11.71,9.62],[-8.75,9.94],[-3.24,9.91],
    [0.90,9.92],[1.22,15.12],[1.14,19.95],[5.87,20.72],[11.52,20.59],
    [16.98,20.65],[19.85,19.53],[19.93,14.04],[19.81,10.27],[19.92,5.75],
    [14.82,5.70],[14.93,-1.57],[14.95,-7.26],[14.83,-12.42],[13.95,-16.20],[7.13,-16.32],
    [2.64,-17.07],[-2.70,-17.11],[-8.45,-17.18],[-13.8,-16.16],[-15.18,-15.86],
    [-16.48,-11.15],[-21.45,-11.40]],
  replacesBuildings:['NL.IMBAG.Pand.0342100000014929'],
  description:'Traditionalistische kruiskerk met bakstenen voorgevel, groot roosvenster, centrale dakruiter en de aangebouwde Credo-ruimten.',
  realWorld:{address:'Julianalaan 19A, Soest',architect:'P. Beekman',
    construction:'Eerste kerk in 1887, verbouwd in 1931 en 1951–1953',bagRegistrationYear:1910,
    bagFootprintM2:980.89,groundNapM:groundNap,naveRidgeNapM:26.16,highestAHNNapM:31.624,spireTopNapM:31.86},
  sources:['https://www.hvsoest.nl/encyclopedie/item/4662/julianakerk-ency','https://www.archimon.nl/utrecht/soest.html',
    'https://www.wijdra.com/referenties/julianakerk','https://www.evangeliegemeentesoest.nl/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0342100000014929',
    'https://www.ahn.nl/ahn-viewer'],
}});
