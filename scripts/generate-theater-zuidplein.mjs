import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'theater-zuidplein';
const origin = [93075,433630];
const angle = -21.60 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.77;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const plan = [
  [-30.81,-47.10],[-9.99,-47.12],[-9.97,-44.13],[-2.87,-44.19],[-2.80,-35.93],
  [30.98,-35.92],[31.00,-14.24],[33.89,-14.21],[33.93,40.14],[-30.79,40.15],
  [-30.77,26.37],[-30.30,26.52],[-27.78,18.23],[-30.79,17.31],
];

function above(outline,[a,b,c],bottom=base) {
  const n = Math.hypot(a,b,1);
  return prism(outline,bottom,rel(30)).trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
}

const theaterWall = [.002,.001,16.615];
const foyerWall = [.002,-.002,12.332];
const towerWall = [0,-.004,25.014];
const envelope = prism(plan,base,rel(30));

const front = above([[-31.1,-47.35],[-9.59,-47.35],[-9.59,-43.99],[-2.70,-44.32],
  [-2.60,-36.10],[31.18,-36.10],[31.21,-14.20],[34.06,-14.28],[34.06,-6.83],
  [-7.16,-6.83],[-7.11,-14.78],[-30.81,-14.78]],foyerWall).intersect(envelope);
const hall = above([[-30.80,-14.96],[-7.24,-14.95],[-7.15,-7.05],[33.89,-7.20],
  [33.92,13.50],[-4.40,13.55],[-4.39,17.84],[-28.13,17.55],[-28.30,18.07],
  [-30.81,17.33]],theaterWall).intersect(envelope);
const tower = above([[-4.47,13.55],[33.91,13.49],[33.93,34.93],[-4.46,34.87]],towerWall);
const back = above([[-11.46,17.56],[33.94,17.56],
  [33.94,40.18],[-11.44,40.15]],[.001,0,9.013]).intersect(envelope);
const lowBack = above([[-30.80,26.36],[-30.30,26.56],[-27.77,18.23],[-28.25,18.06],
  [-28.17,17.53],[-11.21,17.74],[-11.33,40.18],[-30.83,40.17]],[-.002,-.001,5.476]).intersect(envelope);
const connection = above([[-11.38,17.51],[-4.42,17.51],[-4.41,18.29],[-11.38,18.29]],[0,0,9.02]);

const plantRoom = above([[-6.58,-10.17],[-6.04,-13.15],[5.23,-12.81],
  [5.42,-7.12],[-5.68,-7.01],[-5.22,-9.41]],[-.002,-.025,15.022]);
const upperPlantRoom = above([[-4.39,-7.30],[-4.53,-13.07],[2.52,-12.76],[1.93,-8.73]],
  [-.002,-.005,16.426]);
const roofEquipment = [
  above(rect(-16.00,-43.93,-12.31,-40.79),[.006,-.012,12.729]),
  above([[27.78,-13.83],[28.68,-13.02],[22,-11.85],[21.49,-13.68]],[-.011,-.011,13.908]),
  above(rect(18.64,-12.87,20.33,-10.38),[0,0,13.27]),
  above(rect(28.98,-12.85,30.88,-9.28),[0,0,13.17]),
  above(rect(-1.22,-11.74,.19,-10.01),[0,0,17.48]),
  above(rect(-3.17,-10.55,-1.92,-9.04),[0,0,17.27]),
  above(rect(-2.10,30.40,-.64,31.98),[0,0,25.36]),
  above(rect(28.98,23.01,31.15,25.50),[0,0,25.45]),
  above(rect(-17.05,29.03,-15.43,31.00),[0,0,6.39]),
  above(rect(-15.29,32.15,-13.18,33.85),[0,0,6.38]),
  above(rect(-28.19,34.19,-24.94,36.69),[0,0,6.47]),
];
const solar = [
  [rect(-28.3,-43.88,-9.77,-16.31),[.002,-.002,12.62]],
  [rect(-9.28,-34.30,29.03,-16.35),[.002,-.002,12.64]],
  [rect(5.78,-13.53,18.53,-7.54),[.002,-.002,12.62]],
  [rect(-28.73,-13.76,-8.58,15.94),[.002,.001,16.92]],
  [rect(-7.75,-5.85,31.68,12.26),[.002,.001,16.96]],
  [rect(-3.18,15.73,15.07,33.15),[0,-.004,25.27]],
  [rect(15.73,15.73,31.36,33.15),[0,-.004,25.27]],
].map(([outline,roof])=>above(outline,roof));

function sweepFacade([x,y],[nx,ny],from,to,profile) {
  const extrusion = prism(profile.map(([d,z])=>[d,rel(z)]),from,to);
  // Doorsnede langs diepte en hoogte, geëxtrudeerd langs de gevel.
  return extrusion.transform([-nx,-ny,0,0, 0,0,1,0, -ny,nx,0,0, x,y,0,1]);
}

const curtain = [
  { point:[-20.51,-47.10],normal:[0,-1],from:-9.91,to:9.93,cols:[-8,-4.8,-1.6,1.6,4.8,8] },
  { point:[13.98,-35.923],normal:[0,-1],from:-16.61,to:16.69,
    cols:[-14.9,-11.5,-8.1,-4.7,-1.3,2.1,5.5,8.9,12.3,15.6] },
  { point:[30.985,-25.91],normal:[1,0],from:-9.89,to:8.03,cols:[-8,-4.65,-1.30,2.05,5.40] },
];
const profileCut = [[-.65,groundNap+base],[.96,groundNap+base],[.96,5.45],
  [.81,6.78],[.48,7.80],[.17,8.62],[-.38,9.37],[-.72,9.82]];
const profileRib = [[.52,groundNap+base],[1.16,groundNap+base],[1.16,7.18],[.93,8.12],[.58,8.85],[.16,9.49],
  [.11,10.06],[-.18,10.06],[-.19,9.43],[.06,8.86],[.26,8.20],[.52,6.83]];
const glazingProfile = [[.52,.33],[1.37,.33],[1.37,2.51],[1.00,3.08],[.52,3.79]];

const cuts = [];
const ribs = [];
for(const {point,normal,from,to,cols} of curtain) {
  cuts.push(sweepFacade(point,normal,from,to,profileCut));
  for (const t of cols) {
    ribs.push(sweepFacade(point,normal,t-.34,t+.34,profileRib));
    if (t+.91 < to-.98) cuts.push(sweepFacade(point,normal,t+.90,Math.min(t+2.12,to-.16),glazingProfile));
  }
}

function panel([x,y],[nx,ny],width,sill,head,depth) {
  const ends = [];
  for (const w of [-width/2,width/2]) {
    for (const [d,z] of [[-.31,sill],[-.31,head+.40],[depth,sill],[depth,head-depth*1.41]]) {
      ends.push([x-w*ny-d*nx,y+w*nx-d*ny,rel(z)]);
    }
  }
  return hull(ends);
}

for(const y of [-38.80,-32.62,-26.44,-20.26,-14.08,-7.90,-1.72,4.46,10.64]) {
  const tall = y> -15;
  cuts.push(panel([-30.80,y],[-1,0],1.61,.14,3.98,.40));
  cuts.push(panel([-30.80,y],[-1,0],1.71,5.19,tall?12.68:10.66,.47));
  cuts.push(panel([-30.80,y-2.14],[-1,0],.39,4.09,tall?15.70:11.90,.23));
}
for(const y of [-10.63,-6.14,-1.65,2.84,7.33,11.82,16.31,20.80,25.29,29.78,34.27]) {
  const top = y>14 && y<34 ? 24.36 : y>34 ? 8.44 : 15.95;
  cuts.push(panel([33.91,y],[1,0],.44,5.22,top,.26));
  cuts.push(panel([33.91,y],[1,0],1.11,.12,3.37,.36));
}
for(const x of [-27.02,-21.02,-15.02,-9.02,-3.02,2.98,8.98,14.98,20.98,26.98,30.84]) {
  cuts.push(panel([x,40.146],[0,1],1.63,.37,4.22,.39));
}
cuts.push(panel([-30.80,13.80],[-1,0],2.65,-.48,3.78,.57));
cuts.push(panel([-30.80,-43.12],[-1,0],3.09,-.48,3.86,.55));
cuts.push(panel([33.93,38.16],[1,0],2.48,-.42,3.86,.49));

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
const commonBase = above(plan,[0,0,5.27]);
const solid = union([commonBase,front,hall,tower,back,lowBack,connection,plantRoom,upperPlantRoom,...solar,...roofEquipment])
  .subtract(union(cuts));
const theater = weldExportSolid(union([solid,...ribs]).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[theater.status(),theater.decompose().length,theater.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Theater Zuidplein (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-35,-43.8],[-34.02,-29.4],[-34.45,-11.7],[-34.97,4.7],[-34.34,22.58],
    [-34.2,36.66],[-31.21,44.50],[-18.02,44.40],[-3.4,43.32],[10.61,44.1],
    [23.84,44.05],[37.25,41.59],[37.18,29.09],[37.12,12.4],[37.28,-3.8],
    [34.89,-17.56],[35.12,-29.80],[34.13,-38.24],[22.4,-40.25],[9.3,-39.09],
    [.09,-42.14],[-12.25,-51.62],[-24.42,-51.36]],
  replacesBuildings:['NL.IMBAG.Pand.0599100100018465'],
  description:'Het Kunstenpand aan Gooilandsingel met de gebogen aluminium sluiergevel aan het plein, publieksfoyer en bibliotheek, gesloten zaalvolume en rechthoekige toneeltoren.',
  realWorld:{address:'Gooilandsingel 95, Rotterdam',opening:2020,bagConstruction:2021,
    architect:'De Zwarte Hond',groundNapM:groundNap,foyerRoofNapM:12.41,
    hallRoofNapM:16.66,stageRoofNapM:24.92,highestAHNNapM:25.577},
  sources:['https://www.theaterzuidplein.nl/bereikbaarheid-l2gp',
    'https://dezwartehond.nl/projecten/theater-zuidplein-2/',
    'https://www.metadecor.nl/projecten/theater-zuidplein-kunstenpand-hart-van-zuid-rotterdam/',
    'https://www.locaties.nl/media/m5qh431x/plattegronden-theater-zuidplein.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100100018465',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
