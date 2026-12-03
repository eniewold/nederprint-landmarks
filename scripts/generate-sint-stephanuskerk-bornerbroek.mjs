import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-stephanuskerk-bornerbroek';
const origin = [241530.2, 480820.1];
const angle = -8.60 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.33;
const base = -.67;
const z = nap => nap - groundNap;
const footRect = (left,right,bottom,top) => rect(left,bottom,right,top);

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const normal = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  }, prism(outline, base, z(26)));
}

const nave = roofed([
  [-26.52,-1.75],[-8.75,-1.54],[-8.77,-3.23],[2.76,-3.24],[2.77,-1.84],
  [7.47,-1.68],[7.38,11.86],[-8.93,12.25],[-8.93,12.05],[-26.52,12.03],
], [[.002,1.107,19.135],[.003,-1.115,30.862]]);
const choir = roofed([
  [6.91,.37],[8.95,1.33],[10.97,1.81],[12.52,3.68],[11.65,4.0],
  [11.62,6.44],[12.46,6.82],[12.25,7.40],[11.36,7.08],[10.36,8.17],
  [7.03,9.34],
], [[-.808,-.048,27.34],[-.445,.536,21.76],[-.306,-.691,27.11]]);
const sacristySouth = roofed([
  [7.12,-1.64],[8.48,-1.63],[11.41,-10.51],[16.36,-10.56],
  [16.54,-1.55],[12.54,-1.6],[12.49,3.65],[8.44,3.76],[7.15,.42],
], [[-.018,.001,14.61]]);
const sacristyNorth = roofed([
  [6.91,8.76],[10.28,8.43],[15.43,8.44],[15.4,14.26],[9.41,14.23],[7.05,12.44],
], [[-.039,-.024,15.10]]);
const northAisle = roofed(footRect(-8.88,2.4,11.77,13.75), [[0,-.004,15.34]]);
const northChapel = roofed(footRect(2.14,9.45,11.75,17.1), [[-.001,1.315,-1.065],[-.001,-1.34,38.357]]);

const link = roofed([[11.35,-10.15],[11.23,-20.3],[15.99,-20.35],[16.39,-10.19]],
  [[.59,-.01,7.345],[-.574,.009,23.671]]);
const rearLink = roofed([[15.97,-17.44],[16,-20.3],[19.95,-20.27],[19.97,-17.47]],
  [[-.018,.001,14.594]]);
const parishWing = roofed([[10.67,-27.07],[27.7,-27.15],[27.79,-20.1],[10.77,-20.05]],
  [[.001,.631,34.156],[-.003,-.627,4.571]]);

const towerFoot = footRect(-26.52,-21.65,11.76,16.56);
const tower = union([
  prism(towerFoot,base,z(30.79)),
  hull([...ring3(towerFoot,z(30.2)),...ring3(footRect(-26.68,-21.49,11.6,16.72),z(30.87)),
    [-24.12,14.16,z(43.16)]]),
]);

function pointedNiche(u, v, centre, width, sill, head, depth) {
  const shape = [[-width/2,sill],[width/2,sill],[width/2,head-width*.72],
    [0,head],[-width/2,head-width*.72]];
  return hull(shape.flatMap(([lateral,nap]) => [-.18,depth].map(d =>
    [centre[0]+u[0]*lateral+v[0]*d,centre[1]+u[1]*lateral+v[1]*d,z(nap)])));
}

const ribs = [];
const cuts = [];
for (const x of [-21.0,-15.65,-9.8,-4.55,.65,5.3]) {
  const outer = x > -8.7 && x < 2.7 ? -3.2 : -1.68;
  ribs.push(hull([
    ...ring3(footRect(x-.55,x+.55,outer-.56,outer+.27),base),
    ...ring3(footRect(x-.55,x+.55,outer-.56,outer+.29),z(15.27)),
    ...ring3(footRect(x-.5,x+.5,outer-.12,outer+.32),z(16.29)),
  ]));
}
for (const x of [-18.25,-12.7,-6.8,-1.93,3.04]) {
  const outer = x > -8.7 && x < 2.7 ? -3.18 : -1.68;
  cuts.push(pointedNiche([1,0],[0,1],[x,outer],1.29,13.91,16.64,.42));
}
cuts.push(
  pointedNiche([0,1],[1,0],[-26.52,4.23],2.08,11.53,15.19,.47),
  pointedNiche([0,1],[1,0],[-26.52,5.42],1.62,17.06,22.58,.48),
);
for (const [centre,u,v] of [
  [[-26.52,14.16],[0,1],[1,0]], [[-21.65,14.16],[0,1],[-1,0]],
  [[-24.09,16.56],[1,0],[0,-1]], [[-24.09,11.76],[1,0],[0,1]],
]) {
  cuts.push(pointedNiche(u,v,centre,1.28,26.01,29.24,.47));
}
const portal = hull([
  ...ring3(footRect(-27.10,-26.35,2.73,5.73),base),
  ...ring3(footRect(-27.10,-26.35,2.73,5.73),z(14.55)),
  ...ring3(footRect(-26.54,-26.29,2.90,5.56),z(15.22)),
]);
const chimney = box(8.35,-1.35,base,9.27,-.43,z(20.24));
const landmark = union([nave,choir,sacristySouth,sacristyNorth,northAisle,northChapel,
  link,rearLink,parishWing,tower,portal,chimney,...ribs]).subtract(union(cuts));

console.log('Overhang',downFaces(landmark,base));
await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint-Stephanuskerk (Bornerbroek)', origin,xAxis,groundHeight:groundNap,groundOffsetMetres:0,
  groundSamplePoints:[[-28,2],[-28,12],[-19.5,-4.6],[-8,-5.7],[.3,-4.8],[5.7,-4.7],
    [-17.2,14.1],[-4.2,15.6],[2.9,19.1],[10.5,16.4],[16.8,11.2],[28.8,-22.2],[18.3,-28.5]],
  replacesBuildings:['NL.IMBAG.Pand.0141100000027474'],
  description:'Zaalkerk met toren naast de westgevel, lange zadeldaken, lagere nevenruimten en verbonden parochiegebouw.',
  realWorld:{churchRebuilt:1919,bagFootprintM2:883.22,groundNapM:groundNap,naveRidgeNapM:24.99,
    highestAHNReturnNapM:43.258,modelSpireNapM:43.16},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/507917',
    'https://kennis.cultureelerfgoed.nl/index.php/Complexen/507916',
    'https://commons.wikimedia.org/wiki/Category:Sint_Stephanuskerk_(Bornerbroek)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0141100000027474',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
