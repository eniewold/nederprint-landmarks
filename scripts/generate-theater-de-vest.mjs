import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'theater-de-vest';
const origin = [111456,516460];
const angle = -33.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.23;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const plan = [
  [-45.07,-30.55],[-14.26,-30.57],[-14.25,-28.40],[24.41,-28.44],[24.35,-30.60],
  [41.10,-30.60],[41.07,18.18],[30.40,18.26],[30.38,34.32],[-25.35,34.30],
  [-49.45,-23.02],[-49.43,-23.31],[-45.07,-23.38],
];
function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(36)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const bottom=Math.min(...shape.map(([,z])=>z));
  const inner=shape.map(([w,z])=>[w*.96,z>bottom+.10? z-1.42*depth:z]);
  const outer=shape.map(([w,z])=>[w*1.02,z>bottom+.10? z+.65:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.62)]);
}

function arch(width,sill,spring) {
  const r=width/2;
  return [[-r,sill],[r,sill],...Array.from({length:9},(_,i) => [
    r*Math.cos(i*Math.PI/8),spring+r*Math.sin(i*Math.PI/8),
  ])];
}

function window(p,n,width,sill,head,depth) {
  return recess(p,n,rect(-width/2,sill,width/2,head),depth);
}


const limits = prism(plan,base,rel(36));
const inPlan = mesh => mesh.intersect(limits);

const foyer = inPlan(above([
  [-49.59,-28.48],[25.64,-28.53],[25.71,-16.62],[-46.25,-15.60],
],[[0,-.003,8.321]]));
const westEntrySide = inPlan(above([
  [-45.10,-30.64],[-14.15,-30.64],[-14.15,-28.17],[-45.10,-28.18],
],[[0,1.725,57.438]]));
const rightCafe = inPlan(above([
  [24.01,-30.72],[41.19,-30.75],[41.17,-14.14],[27.16,-14.20],[24.01,-13.64],
],[[.010,-.002,10.398]]));
const rightOffices = [
  above([[23.91,-14.10],[41.15,-14.33],[41.11,18.30],[26.28,18.28],[24.87,9.81]],[[0,-.003,8.321]]),
  above([[23.60,-10.29],[24.34,-13.90],[27.02,-13.94],[27.12,-11.27],[33.83,-10.84],
    [33.57,-8.80],[24.12,-8.79]],[[.027,.048,9.603]]),
  above([[19.77,16.33],[25.2,16.36],[25.51,26.75],[19.71,26.79]],[[ -.015,.008,9.342]]),
].map(inPlan);

const smallHall = above([
  [-31.27,-16.33],[-14.0,-16.25],[-14.06,12.48],[-31.27,13.01],
],[[.003,-.001,14.403]]);
const smallHallFlanks = [
  above([[-46.25,-15.79],[-31.14,-15.58],[-31.14,-9.03],[-43.61,-8.91]],[[0,-.003,6.906]]),
  above([[-43.1,-8.14],[-31.17,-8.14],[-31.18,-1.60],[-40.42,-1.60]],[[0,-.003,8.321]]),
  above([[-41.31,-3.69],[-31.16,-3.67],[-31.2,-1.58],[-40.48,-1.58]],[[ -.006,1.701,10.9]]),
  above([[-37.81,4.76],[-31.23,4.78],[-28.85,12.83],[-28.98,22.58],[-30.31,22.65]],
    [[.012,-.001,7.068]]),
  above([[-39.03,1.72],[-31.24,1.69],[-31.26,-1.64],[-40.54,-1.66]],[[.005,.007,8.485]]),
].map(inPlan);
const courtyardRoofs = [
  above([[-14.12,-16.28],[-11.55,-16.26],[-11.67,-2.83],[-14.16,-2.88]],[[0,.003,9.067]]),
  above([[-14.17,-3.06],[-6.02,-2.87],[-6.05,11.19],[-14.17,11.24]],[[-.001,.002,12.345]]),
  above([[-12.99,12.39],[-4.0,12.32],[-4.0,26.72],[-13.06,26.68]],[[-.003,0,9.108]]),
].map(inPlan);

const auditorium = above([
  [-8.38,-8.45],[-4.99,-8.51],[-5.03,-9.81],[17.71,-9.76],[19.91,-9.46],[19.88,11.31],
  [-5.01,11.28],[-8.37,11.30],
],[[0,0,14.199],[1.744,.004,22.90],[-1.747,0,43.848]]);
const sawtoothFaces = [
  {points:[[-8.32,-8.30],[-5.04,-9.78],[-5.03,-16.29],[-8.31,-16.28]], planes:[[1.719,0,22.832]]},
  {points:[[-5.07,-8.91],[-.18,-8.92],[-.17,-15.46],[-4.94,-16.22]],
    planes:[[0,0,14.199],[.010,1.681,30.249]]},
  {points:[[.31,-8.99],[4.30,-8.99],[4.25,-16.34],[.32,-16.32]],
    planes:[[0,0,14.199],[0,1.35,34.85]]},
  {points:[[4.23,-9.08],[9.36,-9.51],[9.58,-10.74],[9.43,-16.02],[4.31,-15.44]],
    planes:[[0,0,14.199],[-.013,1.708,30.639]]},
  {points:[[9.61,-8.91],[16.98,-8.92],[16.99,-16.38],[15.83,-16.38],[15.78,-10.77],[9.61,-11.08]],
    planes:[[0,0,14.199],[0,1.34,34.95]]},
].map(({points,planes})=>above(points,planes));
const flyTower = above([
  [-9.79,11.15],[19.61,11.07],[19.69,26.72],[-4.10,26.60],
],[[0,-.001,23.426]]);
const plant = [
  prism(rect(19.42,21.94,22.24,26.42),base,rel(24.83)),
  prism(rect(19.41,12.00,24.86,13.63),base,rel(14.20)),
  prism(rect(22.33,26.5,26.92,29.03),base,rel(10.43)),
  prism(rect(-7.59,29.94,-.42,31.72),base,rel(10.48)),
];

const rearFloors = [
  above([[-31.27,12.93],[-13.02,12.94],[-13.01,26.59],[-15.98,26.58],[-15.96,24.07],[-29.33,24.22]],
    [[0,-.003,8.321]]),
  above([[-29.58,23.91],[-12.60,23.92],[-12.19,34.46],[-25.36,34.36]],
    [[-.002,-1.691,49.338],[0,0,8.321],[0,.056,3.54]]),
  above([[-16.07,26.26],[30.50,26.23],[30.49,34.42],[-12.88,34.36]],[[0,-.003,8.321]]),
  above([[19.64,8.98],[30.43,8.97],[30.43,26.99],[19.71,26.79]],[[0,-.003,8.321]]),
  above([[30.01,15.88],[41.18,15.88],[41.12,18.23],[30.37,18.31]],
    [[-.003,-1.625,35.512],[0,0,8.29]]),
].map(inPlan);

// The recessed glazing and a larger, rounded revolving-door volume follow the 2025 frontage.
const entrance = hull([
  [-11.49,-28.56,base],[-7.26,-28.50,base],[-7.27,-29.07,base],
  [-7.87,-29.64,base],[-10.86,-29.61,base],[-11.49,-29.06,base],
  [-11.49,-28.10,rel(4.29)],[-7.26,-28.10,rel(4.29)],[-7.27,-29.07,rel(4.29)],
  [-7.87,-29.64,rel(4.29)],[-10.86,-29.61,rel(4.29)],[-11.49,-29.06,rel(4.29)],
  [-11.49,-28.10,base],[-7.26,-28.10,base],
]);


const glass = [];
for (const x of [-42.57,-39.55,-36.52,-33.5,-30.48,-27.45,-24.43,-21.4,-18.38,-15.36]) {
  glass.push(window([x,-30.55],[0,-1],2.20,1.78,4.95,.36));
}
for (const x of [-12.66,-5.95,-2.20,1.55,5.30,9.05,12.80,16.55,20.30,23.04]) {
  glass.push(window([x,-28.43],[0,-1],x< -12?1.69:2.61,1.74,4.50,.48));
  glass.push(window([x,-28.43],[0,-1],x< -12?1.69:2.61,5.13,7.57,.48));
}
for (const x of [26.93,30.49,34.05,37.61]) {
  glass.push(recess([x,-30.60],[0,-1],arch(2.58,1.80,3.28),.53));
  glass.push(window([x,-30.60],[0,-1],2.50,6.67,9.52,.47));
}
for (const y of [-26.77,-22.58,-18.39,-14.20,-10.01,-5.82,-1.63,2.56,6.75,10.94,15.13]) {
  glass.push(window([41.10,y],[1,0],2.57,2.12,4.42,.51));
}
for (const x of [-11.01,-7.61,-4.21,-.81,2.59,5.99,9.39,12.79,16.19,19.59,22.99,26.39]) {
  glass.push(window([x,34.31],[0,1],1.61,2.07,3.76,.39));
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
const assembled = union([prism(plan,base,rel(4.41)),foyer,westEntrySide,rightCafe,...rightOffices,
  smallHall,...smallHallFlanks,...courtyardRoofs,auditorium,...sawtoothFaces,flyTower,...plant,...rearFloors]);
const theater = weldExportSolid(union([assembled.subtract(union(glass)),entrance]).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Theater De Vest (Alkmaar)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-50.94,-23.85],[-47.20,-31.62],[-35.41,-32.80],[-23.09,-32.98],
    [-12.29,-31.50],[-.19,-31.41],[13.17,-31.47],[25.31,-33.12],[36.32,-33.03],
    [43.37,-29.73],[43.50,-21.50],[43.47,-11.15],[43.38,-1.3],[43.43,9.21],[43.27,16.66],
    [38.53,20.21],[32.39,30.51],[29.21,36.69],[19.09,36.78],[8.95,36.95],
    [-1.76,36.81],[-12.61,36.94],[-24.19,36.60],[-30.60,25.89],[-34.61,17.42],
    [-38.11,9.37],[-41.82,.79],[-45.69,-8.62],[-48.07,-17.07]],
  replacesBuildings:['NL.IMBAG.Pand.0361100000017799'],
  description:'Theater De Vest met de nieuwe glazen voorzijde aan het Canadaplein, afzonderlijke zaalblokken, verspringende bakstenen dakvormen en de hoge toneeltoren.',
  realWorld:{address:'Canadaplein 2, Alkmaar',opening:1978,mecanooRenovation:2000,
    entranceRenovation:2025,entranceArchitect:'TenBrasWestinga',groundNapM:groundNap,
    flyTowerRoofNapM:23.42,roofPlantNapM:24.83,auditoriumRoofNapM:14.20,smallHallRoofNapM:14.37},
  sources:['https://www.mecanoo.nl/Projects/project/81/Culture-Building-Canadaplein-Theatre-de-Vest',
    'https://tenbraswestinga.nl/project/foyer-theater-de-vest/',
    'https://kdbv.nl/nieuws/renovatie-theater-de-vest-bouwen-aan-zekerheid-in-een-kwetsbare-omgeving/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0361100000017799',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
