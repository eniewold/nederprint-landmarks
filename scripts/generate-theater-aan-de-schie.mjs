import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'theater-aan-de-schie';
const origin = [87325,437126];
const angle = 2.90 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.52;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const plan = [
  [-60.47,-45.41],[-60.03,-48.44],[-58.47,-51.05],[-56.01,-52.88],[-53.05,-53.62],
  [46.75,-53.73],[46.83,-42.16],[47.29,-38.20],[48.27,-34.34],[51.40,-27.59],
  [50.80,-27.24],[50.47,-27.77],[48.43,-27.78],[48.36,-25.77],[56.17,-25.77],
  [56.20,43.20],[23.33,43.19],[23.31,55.23],[22.14,55.24],[22.16,54.58],[-8.61,54.53],
  [-8.62,55.23],[-9.78,55.23],[-9.80,-25.63],[-8.63,-25.64],[-8.63,-25.11],[-7.18,-25.10],
  [-7.19,-27.76],[-30.03,-27.77],[-29.99,-35.85],[-27.94,-35.83],[-27.90,-43.13],
  [-29.95,-43.12],[-29.95,-43.60],[-45.14,-43.59],[-46.56,-40.88],[-48.40,-39.23],
  [-50.67,-38.23],[-53.27,-38.00],[-56.22,-38.83],[-58.49,-40.59],[-59.84,-42.69],
];
const limit = prism(plan,base,rel(64));
function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(64)));
}
const mass = (outline,height) => prism(outline,base,rel(height)).intersect(limit);
const slope = (outline,planes) => roofed(outline,planes).intersect(limit);
const raised = (outline,low,top) => prism(outline,rel(low),rel(top));

function wallFace([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}
function recess(point,n,width,sill,head,depth) {
  const box = (w,h) => rect(-w/2,sill,w/2,h);
  return hull([...wallFace(point,n,box(width*.95,head-1.6*depth),-depth),
    ...wallFace(point,n,box(width,head),0),...wallFace(point,n,box(width*1.03,head+1.35),.71)]);
}
function stripWindows(start,end,pitch,make) {
  return Array.from({length:Math.floor((end-start)/pitch)+1},(_,i) => make(start+i*pitch));
}

const theaterHall = [
  mass([[-9.87,-28.43],[24.37,-28.36],[24.38,-15.58],[27.39,-16.10],[27.09,26.86],
    [24.51,26.85],[24.61,43.27],[23.38,43.27],[23.45,55.34],[-9.91,55.43]],15.24),
  mass([[-4.70,29.42],[18.70,29.42],[18.55,44.10],[-4.68,44.21]],23.98),
  ...[-.86,7.23,14.18].flatMap(x => [32.44,40.86].map(y =>
    raised(rect(x-1.65,y-1.23,x+1.64,y+1.23),23.78,24.38))),
  raised(rect(-3.52,-14.98,-1.13,-13.21),15.08,18.16),
  raised(rect(7.10,7.41,9.42,8.86),15.09,16.39),
];

const arcadeFront = slope(plan,[[.0003,.012,15.683]])
  .intersect(prism(rect(-61.1,-54.1,49.12,-37.80),base,rel(16)));
const plazaRooms = [
  arcadeFront,
  mass(rect(-30.17,-45.20,47.41,-27.64),15.11),
  slope([[-28.08,-43.23],[46.94,-43.23],[48.00,-35.70],[-28.12,-35.77]],[[0,-.015,17.625]]),
  slope([[-30.17,-37.37],[48.37,-37.42],[48.76,-34.13],[-30.18,-33.95]],[[0,.41,33.20]]),
  slope([[-31.55,-44.52],[46.92,-45.05],[47.06,-42.25],[-31.62,-42.60]],
    [[0,-.366,2.50],[0,.015,19.40]]),
  slope([[15.86,-34.25],[48.53,-34.37],[51.57,-27.49],[50.28,-26.44],
    [15.91,-26.27]],[[0,-.01,14.76]]),
  slope([[-2.63,-34.29],[16.19,-34.34],[16.62,-26.02],[-1.49,-25.85]],
    [[0,.134,22.64]]),
  raised(rect(2.26,-40.51,8.56,-38.91),18.11,20.06),
  raised([[-55.34,-50.79],[-53.81,-50.76],[-54.40,-46.13],[-55.42,-46.80]],14.90,16.06),
  ...stripWindows(-25.54,44.9,5.47,x => raised(rect(x-1.45,-41.43,x+1.45,-39.22),18.03,18.64)),
];
const officeBase = [
  slope([[24.37,-26.73],[56.39,-25.96],[56.33,43.44],[24.30,43.33]],[
    [-.005,-.003,8.86]]),
  mass([[31.22,18.43],[50.10,18.44],[50.04,37.94],[31.44,37.95]],11.07),
  ...[34.79,46.29].map(x => raised(rect(x-1.58,28.10,x+1.58,34.49),10.99,11.86)),
];

const officeOutline = [[31.39,-19.58],[50.20,-19.11],[50.24,14.70],[42.93,20.62],
  [40.27,21.42],[38.82,19.23],[37.60,19.28],[31.24,14.49]];
const officeCore = mass(officeOutline,54.82);
const roofWall = raised(officeOutline,54.68,55.82)
  .subtract(raised([[32.47,-18.48],[49.14,-18.07],[49.18,14.15],[42.52,19.51],
    [40.69,20.07],[39.34,18.15],[38.01,18.18],[32.31,13.97]],54.74,58.02));
const officeTower = [
  officeCore,roofWall,
  raised([[40.66,-7.07],[42.62,-7.15],[42.73,3.48],[40.69,3.51]],54.74,56.07),
  raised(rect(40.44,7.81,45.43,13.68),54.75,55.62),
  raised(rect(43.74,-5.27,45.36,-3.69),54.78,57.96),
  raised(rect(41.38,-16.05,42.71,-14.73),54.78,57.13),
  raised(rect(34.85,12.77,36.16,14.08),54.75,56.69),
];

// The canopy follows the long south arcade. The apertures taper upwards and
// towards the glazing so the beams and their undersides remain printable.
function arcadeOpening(center) {
  const opening = (y,scale,head) => [
    [center-1.20*scale,y,rel(-.48)],[center+1.20*scale,y,rel(-.48)],
    [center+1.20*scale,y,rel(head-1.95)],[center,y,rel(head)],
    [center-1.20*scale,y,rel(head-1.95)],
  ];
  return hull([...opening(-54.67,1.05,11.90),...opening(-53.11,1.0,10.19),
    ...opening(-49.48,.93,6.20)]);
}
const arcadeVoids = stripWindows(-49.02,45.50,3.48,arcadeOpening);
const glass = [];
glass.push(...stripWindows(-45.55,44.47,3.48,x => recess([x,-49.49],[0,-1],2.08,.40,5.86,.49)));
glass.push(...stripWindows(-42.25,44.47,3.48,x => recess([x,-53.63],[0,-1],2.37,11.40,13.36,.44)));
glass.push(...stripWindows(-22.60,51.57,3.38,y => recess([-9.82,y],[-1,0],2.36,11.02,14.45,.53)));
glass.push(...stripWindows(-7.20,19.55,3.03,x => recess([x,55.17],[0,1],2.16,10.85,14.48,.52)));
glass.push(...stripWindows(-6.60,20.90,3.22,x => recess([x,55.17],[0,1],1.27,3.85,5.14,.42)));
glass.push(...stripWindows(28.08,52.26,3.14,x => recess([x,43.22],[0,1],2.06,2.02,5.78,.55)));
glass.push(...stripWindows(-20.94,40.91,3.21,y => recess([56.18,y],[1,0],2.06,2.00,5.70,.57)));
for (const x of [-27.88,-22.30,-16.72,-11.14]) {
  glass.push(recess([x,-27.78],[0,1],2.52,4.14,7.14,.55));
}
for (const deg of [133,164,195,225,249]) {
  const phi = deg*Math.PI/180;
  const n = [Math.cos(phi),Math.sin(phi)];
  glass.push(recess([-52.82+7.58*n[0],-45.77+7.58*n[1]],n,2.52,.62,10.36,.74));
}
const officeGlass = [];
for (let i=0;i<15;i++) {
  const sill=9.86+2.94*i, head=sill+1.58;
  for (const [x,n] of [[31.31,[-1,0]],[50.21,[1,0]]]) {
    const xAt = y => x+(x<40?-.0045:.0011)*(y+2);
    officeGlass.push(...stripWindows(-14.67,10.68,8.48,y => recess([xAt(y),y],n,7.26,sill,head,.45)));
  }
  for (const x of [36.43,45.21]) {
    officeGlass.push(recess([x,-19.59+(x-31.30)*.025],[.025,-1],7.28,sill,head,.43));
  }
  for (const [x,y,n] of [[34.84,17.41,[-.6,.8]],[46.37,17.86,[.62,.78]]]) {
    officeGlass.push(recess([x,y],n,3.14,sill,head,.42));
  }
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

const building = union([...theaterHall,...plazaRooms,...officeBase,...officeTower]);
const theater = weldExportSolid(building.subtract(union([...arcadeVoids,...glass,...officeGlass])).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug,base,nodes:[['building:theater',theater]],catalog:{
  name:'Theater aan de Schie (Schiedam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-62.41,-45.14],[-60.84,-51.02],[-55.30,-54.89],[-45.77,-55.53],
    [-35.33,-55.59],[-24.99,-55.69],[-13.53,-55.66],[-2.70,-55.71],[8.47,-55.65],
    [19.10,-55.65],[30.40,-55.69],[41.06,-55.73],[48.47,-53.14],[49.17,-42.98],
    [50.73,-34.70],[58.11,-24.39],[58.20,-14.44],[58.25,-3.53],[58.29,7.12],
    [58.27,17.29],[58.25,27.50],[58.44,39.75],[49.11,45.29],[36.87,45.31],
    [25.45,48.86],[22.41,57.30],[11.65,56.65],[.40,56.68],[-10.93,56.52],[-11.90,44.25],
    [-11.93,33.78],[-11.93,22.95],[-11.97,12.27],[-12.02,1.74],[-12.01,-8.99],
    [-12.03,-19.44],[-17.85,-25.79],[-28.52,-25.61],[-31.77,-32.83],[-35.10,-41.48]],
  replacesBuildings:['NL.IMBAG.Pand.0606100000016091'],
  description:'Theater aan de Schie met zaal en toneeltoren, de doorlopende arcade van het Stadserf en de oudere stadskantoortoren binnen hetzelfde complex.',
  realWorld:{address:'Stadserf 1, Schiedam',officeTower:1973,theaterOpening:1998,
    architect:'Hans Ruijssenaars',groundNapM:groundNap,hallRoofNapM:15.24,
    flyTowerRoofNapM:23.98,officeMainRoofNapM:54.82,officePlantNapM:57.96},
  sources:['https://www.ruijssenaars.nl/pdf-downloads/9124.pdf',
    'https://theateraandeschie.nl/geschiedenis-theater-aan-de-schie',
    'https://theateraandeschie.nl/nieuws/een-eigen-entree-komt-dichterbij',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000016091'],
}});
