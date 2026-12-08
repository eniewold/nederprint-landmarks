import { Manifold, circle, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'stadsschouwburg-groningen';
const origin = [234136,582232];
const angle = 32.96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.81;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const plan = [
  [-29.60,-3.65],[-26.53,-3.62],[-26.54,-8.76],[-27.01,-8.78],[-26.96,-10.46],
  [-25.22,-10.45],[-24.97,-14.78],[-18.70,-14.53],[-11.58,-14.77],[-11.57,-14.51],
  [-5.15,-14.55],[-5.17,-14.84],[-3.63,-14.58],[1.95,-14.85],[5.93,-14.60],
  [5.93,-14.89],[13.02,-14.87],[13.03,-12.88],[22.44,-13.00],[22.54,-7.74],
  [29.36,-7.74],[29.53,7.30],[29.00,7.31],[29.04,9.02],[31.72,9.03],[31.74,12.70],
  [12.96,12.85],[13.26,14.61],[11.96,14.66],[11.99,14.26],[1.83,14.26],
  [1.87,14.58],[-4.84,14.57],[-4.94,13.93],[-11.27,13.89],[-11.31,14.52],
  [-18.71,14.18],[-18.68,14.48],[-25.18,14.48],[-25.22,10.44],[-26.86,10.45],
  [-26.87,8.91],[-26.51,8.82],[-26.53,3.83],[-29.58,3.82],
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

const bounds = prism(plan,base,rel(36));
const plinth = above(plan,[[0,0,8.65]]);
const forebuilding = above(rect(-27.10,-10.55,-18.68,10.55),[
  [.453,-.006,29.148],[-.005,.537,22.411],[.021,-.393,21.55],[0,0,18.75],
]).intersect(bounds);
const entrance = above(rect(-29.62,-3.79,-25.94,3.83),[[.125,0,23.01],[0,0,19.60]]).intersect(bounds);
const crown = above(rect(-29.54,-3.37,-28.19,3.48),[
  [0,.49,20.87],[0,-.49,20.89],[0,0,20.19],
]);
const entranceFlanks = [
  above(rect(-25.22,-14.74,-19.26,-9.60),[[.104,.020,12.86]]),
  above(rect(-25.29,9.43,-19.43,14.52),[[.089,-.018,12.88]]),
].map(mesh=>mesh.intersect(bounds));
const porticoPosts = [-3.34,-1.89,1.94,3.44].map(y=>
  prism(rect(-29.79,y-.24,-29.47,y+.24),base,rel(14.58)));

const auditorium = above(rect(-19.86,-11.52,.88,11.99),[
  [-.005,-.423,24.374],[-.003,.425,24.583],[.715,0,38.44],
]);
const northLoggia = above(rect(-20.62,10.95,-10.95,14.61),[[.033,-.005,13.523]]).intersect(bounds);
const southLoggia = above(rect(-19.15,-14.78,-4.29,-10.92),[[.003,.234,16.562]]).intersect(bounds);
function glazedRoof(x0,x1,y0,y1,edgeNap,rounding) {
  const centre = (y0+y1)/2;
  const radius = (y1-y0)/2;
  const eave = [];
  for (let i=0;i<=6;i++) {
    const theta=i*Math.PI/6;
    const y=centre+radius*Math.cos(theta);
    const z=rel(edgeNap+rounding*Math.sin(theta));
    eave.push([x0,y,z],[x1,y,z]);
  }
  return hull([...eave,[x0,y0,rel(edgeNap-.85)],[x1,y0,rel(edgeNap-.85)],
    [x0,y1,rel(edgeNap-.85)],[x1,y1,rel(edgeNap-.85)]]);
}

const glazedRoofParts = [
  glazedRoof(-19.89,-11.39,10.96,14.06,12.58,1.31),
  glazedRoof(-18.98,-6.51,-14.53,-10.96,13.07,1.58),
].map(mesh=>mesh.intersect(bounds));
const sideFoyers = [
  above(rect(-11.44,11.48,-4.93,14.58),[[.023,-.217,21.58]]),
  above(rect(-5.28,11.30,1.03,14.62),[[0,-.032,22.579]]),
  above(rect(-4.38,-14.83,.87,-10.92),[[.015,.026,21.52]]),
].map(mesh=>mesh.intersect(bounds));
const auditoriumRoofBlock = above([
  [-7.82,-.29],[-4.83,-2.28],[-4.24,-1.05],[-3.02,-.70],[-4.10,1.10],[-5.16,1.71],
],[[0,0,26.26]],rel(21.3));

const stageRoof = [[0,-.417,30.204],[.003,.414,30.391]];
const flyTower = above(rect(.63,-10.61,18.95,10.51),stageRoof);
const flyTowerReturns = [
  above(rect(.66,9.95,18.93,12.93),[[0,.036,25.643]]),
  above(rect(.59,-14.21,18.78,-10.26),[[-.001,-.035,25.648]]).intersect(bounds),
];
const roofPanes = [4.23,9.53,14.48].flatMap(x=>[-3.44,3.44].map(y=>
  above(rect(x-1.24,y-.82,x+1.24,y+.82),stageRoof.map(([a,b,c])=>[a,b,c+.22]),rel(26.0))));

const backstage = above(rect(18.64,-11.04,21.39,10.93),[[-.030,.008,20.59]]);
const rearTurrets = [[20.05,-10.40],[20.26,10.55]].map(([x,y])=>
  above(circle([x,y],1.26,12,Math.PI/12),[[0,0,20.35]]));
const services = [
  above(rect(18.86,8.94,31.75,12.93),[[.006,.023,12.43]]),
  above(rect(18.70,-13.01,22.62,-7.83),[[-.037,0,16.15]]),
  above(rect(20.80,-9.78,29.59,9.18),[
    [-.024,-.24,15.376],[-.009,.274,15.328],[-.370,.016,23.994],
  ]),
].map(mesh=>mesh.intersect(bounds));

const relief = [
  recess([-29.61,.045],[-1,0],arch(2.93,3.19,8.14),.88),
  recess([-29.61,0],[-1,0],arch(2.30,10.17,13.91),.49),
  window([-29.61,2.77],[-1,0],1.03,4.2,8.39,.51),
  window([-29.61,-2.66],[-1,0],1.03,4.2,8.39,.51),
  window([-29.61,2.72],[-1,0],.92,10.28,13.41,.4),
  window([-29.61,-2.64],[-1,0],.92,10.28,13.41,.4),
];
for (const y of [-7.47,-5.24,5.29,7.47]) {
  relief.push(recess([-26.53,y],[-1,0],arch(1.37,9.33,12.1),.43));
  relief.push(window([-26.53,y],[-1,0],1.33,4.34,6.6,.38));
}
for (const y of [-12.37,12.44]) {
  relief.push(window([-25.16,y],[-1,0],1.40,4.64,6.42,.51));
}
for (const x of [-18.42,-16.71,-15.0,-13.29,-11.83]) {
  relief.push(window([x,14.29],[0,1],1.04,4.63,8.35,.61));
  relief.push(window([x,14.29],[0,1],1.12,9.03,12.00,.63));
}
for (const x of [-17.96,-16.27,-14.58,-12.89,-11.20,-9.51,-7.82,-6.13]) {
  relief.push(window([x,-14.59],[0,-1],1.02,4.63,8.29,.59));
  relief.push(window([x,-14.59],[0,-1],1.14,9.19,12.45,.64));
}
for (const x of [3.24,6.70,10.16,13.61,17.04]) {
  relief.push(window([x,12.93],[0,1],1.46,10.55,14.94,.34));
  relief.push(window([x,-14.20],[0,-1],1.44,10.47,14.83,.36));
}
for (const y of [-7.72,-4.11,-.54,3.04,6.64]) {
  relief.push(window([18.95,y],[1,0],1.17,20.71,23.01,.36));
}
for (const y of [-5.61,-2.97,-.29,2.41,5.06]) {
  relief.push(window([29.43,y],[1,0],1.17,5.34,8.30,.42));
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
const solid = union([plinth,forebuilding,entrance,crown,...entranceFlanks,...porticoPosts,auditorium,
  northLoggia,southLoggia,...glazedRoofParts,...sideFoyers,auditoriumRoofBlock,flyTower,...flyTowerReturns,...roofPanes,
  backstage,...rearTurrets,...services]).subtract(union(relief));
const theater = weldExportSolid(solid.simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Stadsschouwburg Groningen (Groningen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.98,-6.54],[-30.98,6.87],[-26.28,-16.03],[-20.14,-16.98],
    [-13.89,-16.91],[-6.58,-16.81],[.08,-16.89],[7.56,-17.07],[14.27,-15.83],
    [23.68,-14.56],[26.03,-10.05],[31.34,-7.36],[31.46,.60],[33.42,10.67],
    [31.69,14.12],[23.25,14.72],[16.18,14.58],[9.83,16.62],[3.22,16.61],
    [-4.33,16.43],[-11.52,16.32],[-18.19,16.43],[-24.16,16.35],[-27.10,11.97]],
  replacesBuildings:['NL.IMBAG.Pand.0014100010949652'],
  description:'De Stadsschouwburg aan de Turfsingel met de eclectische voorbouw, de glazen zijloggia’s, de zaalkap en het hoge toneelhuis met lagere achterbouw.',
  realWorld:{address:'Turfsingel 86, Groningen',opening:1883,architects:['F.W. van Gendt','H.P. Vogel'],
    rijksmonument:486489,registerDate:'1995-04-13',groundNapM:groundNap,auditoriumRidgeNapM:24.58,
    flyTowerRidgeNapM:30.39},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/486489',
    'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/486489',
    'https://www.spotgroningen.nl/stories/plafond-foyer-stadsschouwburg-gerestaureerd/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010949652',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
