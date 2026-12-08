import { Manifold, ccw, circle, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'koepelkerk-arkel';
const origin = [127783, 429238];
const angle = 21.5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.80;
const base = Math.fround(-.75);
const relative = nap => nap - groundNap;
const centre = [.12,.34];
const walls = [[3.923,-7.785],[8.137,-3.129],[8.329,4.220],[3.226,8.929],
  [-3.814,8.447],[-7.881,3.976],[-8.069,-3.386],[-2.861,-8.142]];
const lantern = circle(centre, 1, 8, -65 * Math.PI / 180);
const Mesh = prism(rect(0,0,1,1),base,1).getMesh().constructor;

function shell(points, stations) {
  const ring = ccw(points);
  const vertices = stations.flatMap(([scale,nap]) => ring.flatMap(([x,y]) =>
    [centre[0] + scale*(x-centre[0]),centre[1] + scale*(y-centre[1]),relative(nap)]));
  const triangles = [];
  const n = ring.length;
  for (let i=0;i<stations.length-1;i++) {
    for (let j=0;j<n;j++) {
      const current=i*n+j, next=i*n+(j+1)%n;
      triangles.push(current,next,next+n,current,next+n,current+n);
    }
  }
  const last = (stations.length-1)*n;
  for (let i=1;i<n-1;i++) triangles.push(0,i+1,i,last,last+i,last+i+1);
  return new Manifold(new Mesh({numProp:3,vertProperties:Float32Array.from(vertices),
    triVerts:Uint32Array.from(triangles)}));
}

function side(points, i) {
  const [x,y] = points[i];
  const [xx,yy] = points[(i+1)%points.length];
  const length = Math.hypot(xx-x,yy-y);
  return {point:[(x+xx)/2,(y+yy)/2],normal:[(yy-y)/length,(x-xx)/length],length};
}

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap]) => [x - w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h]) => [w,top(h) ? h-depth*1.98 : h]);
  const outer=profile.map(([w,h]) => [w,top(h) ? h+.64 : h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.41)]);
}

function lancet(point,normal,width,sill,head,rise,depth) {
  const half=width/2;
  const spring=head-rise;
  const outline=[[-half,sill],[half,sill],[half,spring],[.69*half,spring+.58*rise],
    [.33*half,head-.17*rise],[0,head],[-.33*half,head-.17*rise],
    [-.69*half,spring+.58*rise],[-half,spring]];
  return cut(point,normal,outline,depth,h => h >= spring);
}

function shifted([x,y],[nx,ny],d) {
  return [x-d*ny,y+d*nx];
}

const masonry = shell(walls,[[1,groundNap+base],[1,6.12],[.979,6.30],[.979,11.93],[1,12.13],[1,12.34]]);
// De zichtbare koepel bestaat uit een doorlopende kap met een hol-bolle doorsnede.
const dome = shell(walls,[[.986,12.12],[1.013,12.38],[1.018,12.51],[.970,13.07],
  [.918,13.59],[.869,14.18],[.825,14.62],[.775,15.10],[.725,15.52],
  [.675,15.88],[.600,16.29],[.525,16.65],[.450,17.04],[.375,17.56],
  [.325,17.96],[.275,18.48],[.225,19.05],[.190,19.63],[.167,20.23]]);
const crown = shell(lantern,[[1.15,19.65],[1.54,20.23],[1.54,20.38],[1.39,20.58],[1.39,22.94],
  [1.50,23.12],[1.50,23.33],[1.34,23.47],[1.25,23.56],[1.25,25.50],
  [1.32,25.61],[1.32,25.74],[1.23,25.94],[1.01,26.29],[.77,26.58],[.45,26.86],[.10,27.05]]);
const apex = hull([...circle(centre,.105,8,-65*Math.PI/180).map(p=>[...p,relative(27.02)]),
  [...centre,relative(27.16)]]);

const details = [], cuts = [];
for (let i=0;i<walls.length;i++) {
  const {point,normal,length} = side(walls,i);
  const upperWall=[centre[0]+.979*(point[0]-centre[0]),centre[1]+.979*(point[1]-centre[1])];
  for (const sign of [-1,1]) {
    const pos = shifted(point, normal, sign*(length/2-.45));
    details.push(hull([...facePoints(pos,normal,rect(-.42,6.02,.42,11.86),-.38),
      ...facePoints(pos,normal,rect(-.42,6.56,.42,11.86),.026)]));
  }
  if (i===3) {
    cuts.push(lancet(point,normal,1.58,4.20,7.88,.77,.29));
    cuts.push(cut(upperWall,normal,circle([0,9.52],.69,16),.32,h=>h>=9.51));
  } else {
    cuts.push(lancet(upperWall,normal,1.48,7.21,11.20,.83,.47));
  }
  if (i===2) {
    cuts.push(lancet(point,normal,1.17,4.33,6.03,.47,.23));
    for (const d of [-1.17,1.17]) cuts.push(lancet(shifted(point,normal,d),normal,.55,4.43,5.75,.41,.19));
  }

  for (const [radius, width, sill, head] of [[1.39,.65,20.75,22.91],[1.25,.57,23.61,25.52]]) {
    const ring=lantern.map(([x,y])=>[centre[0]+radius*(x-centre[0]),centre[1]+radius*(y-centre[1])]);
    const face=side(ring,i);
    cuts.push(lancet(face.point,face.normal,width,sill,head,.43,.30));
  }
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

const solid = union([masonry,dome,crown,apex,...details]).subtract(union(cuts));
const church = weldExportSolid(solid.simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part => part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Koepelkerk (Arkel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[4.5,-9.6],[7,-7.1],[9.9,-4.1],[10.3,1.6],[9.9,5.4],[6.8,8.5],
    [3.7,10.6],[-.5,10.2],[-4.8,10.2],[-8.0,7.2],[-9.7,4.6],[-9.7,0],
    [-9.9,-4.1],[-6.2,-7.5],[-3.4,-9.5],[.4,-9.55]],
  replacesBuildings:['NL.IMBAG.Pand.0689100000001731'],
  description:'Achthoekige kerk met hol-bolle koepelkap, tweedelige klokkenlantaarn, spitsboogvensters en hoekpilasters.',
  realWorld:{address:'Kerkeind 29, Arkel',construction:'1855–1856',rebuilt:'1922',
    architect:'Gerrit van Haarlem',domeRebuildArchitect:'H.C. Gaikhorst',bagRecordedYear:1921,monument:'rijksmonument 8282',
    groundNapM:groundNap,roofCorniceNapM:12.4,highestAHNNapM:26.886,lanternRoofTopNapM:27.16},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8282',
    'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/8282',
    'https://koepelkerkarkel.nl/gebouwen/historie/',
    'https://arkelseverhalen.nl/kerkbrand.html',
    'https://koepelkerkarkel.nl/wp-content/uploads/2024/11/KoepelNieuws-2024-06-november-december-januari-2025.pdf#page=12',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000001731',
    'https://www.ahn.nl/ahn-viewer'],
}});
