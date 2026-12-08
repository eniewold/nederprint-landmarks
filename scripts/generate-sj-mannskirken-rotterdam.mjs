import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'sj-mannskirken-rotterdam';
const origin = [91762,435931];
const angle = 22.17*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.03;
const base = Math.fround(-.78);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(25)));
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function centred(x,y,hx,hy=hx) {
  return rect(x-hx,y-hy,x+hx,y+hy);
}

function chamfer(x,y,hx,hy,r) {
  return [[-hx+r,-hy],[hx-r,-hy],[hx,-hy+r],[hx,hy-r],
    [hx-r,hy],[-hx+r,hy],[-hx,hy-r],[-hx,-hy+r]].map(([u,v])=>[x+u,y+v]);
}

const naveRoof = [[.002,-1.116,14.062],[-.006,1.124,18.487]];
const nave = roofed([[8.46,-6.79],[17.49,-6.81],[17.50,2.61],[15.62,2.66],[15.73,4.19],
  [8.44,4.20]],naveRoof);
const naveGables = [
  roofed(rect(17.37,-6.71,17.62,2.61),naveRoof.map(([a,b,c])=>[a,b,c+.25])),
  roofed(rect(8.42,-6.54,8.69,3.98),naveRoof.map(([a,b,c])=>[a,b,c+.14])),
];
const porch = roofed([[8.44,1.51],[10.78,1.52],[10.83,4.21],[8.46,4.22]],[[.031,-2.495,17.277]]);
const porchCanopy = roofed(rect(8.35,3.10,10.64,4.44),
  [[.77,0,-.17],[-.83,0,14.88],[.031,-2.495,17.56]]);
const choirRoof = [[1.134,-.010,-5.141],[-1.148,-.011,25.171]];
const choir = roofed([[10.26,-11.34],[15.52,-11.26],[15.52,-6.70],[10.27,-6.58]],choirRoof);
const choirGable = roofed([[10.31,-11.49],[15.45,-11.41],[15.50,-11.16],[10.29,-11.24]],
  choirRoof.map(([a,b,c])=>[a,b,c+.18]));

const hallRoof = [[.006,.573,9.777],[0,-.656,9.743]];
const hall = roofed([[-6.85,-4.91],[-6.59,-4.87],[-6.55,-5.61],[-2.16,-5.59],
  [-2.14,-4.81],[8.56,-4.92],[8.57,4.22],[-6.83,4.29]],hallRoof);

const rectoryRoof = [[.825,-.005,23.216],[-.804,-.009,5.746]];
const rectory = roofed([[-15.56,-4.88],[-6.38,-4.82],[-6.27,10.37],[-15.62,10.33],
  [-15.52,.40],[-16.29,-.21],[-16.24,-1.69],[-15.54,-2.32]],rectoryRoof);
const rectoryGables = [
  roofed(rect(-15.53,10.21,-6.34,10.48),rectoryRoof.map(([a,b,c])=>[a,b,c+.22])),
  roofed(rect(-15.45,-5.00,-6.45,-4.70),rectoryRoof.map(([a,b,c])=>[a,b,c+.16])),
];
const gardenPorch = roofed([[-16.33,-.21],[-15.45,.46],[-15.43,-2.35],[-16.30,-1.73]],
  [[.54,.01,16.65]]);
const bayWindow = roofed([[-13.20,-5.04],[-9.57,-5.03],[-9.52,-4.67],[-13.22,-4.70]],
  [[0,0,6.99]]);
const chimney = prism(rect(-10.93,-.76,-9.93,.29),rel(13.45),rel(15.60));

const tx = 13.29, ty = -1.90;
const towerFoot = centred(tx,ty,1.96,1.70);
const bell = centred(tx,ty,1.78,1.49);
const crown = centred(tx,ty,1.87,1.57);
const lowerCap = chamfer(tx,ty,1.77,1.49,.18);
const capBend = chamfer(13.31,-1.89,1.42,1.22,.25);
const topSlope = chamfer(13.39,-1.87,.82,.71,.22);
const topRing = chamfer(13.40,-1.88,.32,.28,.10);
const tower = [
  prism(towerFoot,rel(13.48),rel(16.50)),
  loft(centred(tx,ty,1.94,1.68),16.42,bell,16.91),
  prism(bell,rel(16.79),rel(18.22)),
  loft(centred(tx,ty,1.75,1.46),18.11,crown,18.44),
  loft(lowerCap,18.40,capBend,19.49),
  loft(chamfer(13.31,-1.89,1.40,1.20,.25),19.43,topSlope,21.04),
  loft(chamfer(13.39,-1.87,.80,.69,.22),20.98,topRing,21.95),
  hull([...ring(chamfer(13.40,-1.88,.30,.26,.10),21.89),[13.43,-1.90,rel(22.54)]]),
];

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,rise) {
  const inner = shape.map(([w,z])=>[w,rise(z)?z-1.76*depth:z]);
  const outer = shape.map(([w,z])=>[w,rise(z)?z+.79:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.57)]);
}

function window(point,normal,width,sill,head,depth) {
  return recess(point,normal,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function roundArch(point,normal,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill]];
  for(let i=0;i<=10;i++) {
    const a=Math.PI*i/10;
    shape.push([w*Math.cos(a),head-rise+rise*Math.sin(a)]);
  }
  return recess(point,normal,shape,depth,z=>z>sill+.02);
}

function sill(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.13),
    ...facePoints(point,normal,rect(-w,bottom+1.40*(.13+depth),w,top),depth)]);
}

function post(point,normal,width,head,depth) {
  const low = groundNap+base,w=width/2;
  return hull([...facePoints(point,normal,rect(-w,low,w,head),-.27),
    ...facePoints(point,normal,rect(-w,low,w,head-depth*1.72),depth)]);
}

const parts = [nave,...naveGables,porch,porchCanopy,choir,choirGable,hall,rectory,
  ...rectoryGables,gardenPorch,bayWindow,chimney,...tower];
const cuts = [
  roundArch([9.57,4.41],[0,1],1.78,3.17,6.01,.73,.60),
  roundArch([9.56,4.41],[0,1],.91,6.42,7.53,.39,.39),
  window([-16.32,-.96],[-1,0],.93,3.21,6.27,.39),
];
for (const y of [-5.11,-2.25,.58]) {
  const width = Math.abs(y+2.25)<.2?1.52:1.28;
  cuts.push(window([17.61,y],[1,0],width,5.28,7.77,.57));
  parts.push(sill([17.62,y],[1,0],width+.35,4.99,5.46,.17));
}
cuts.push(roundArch([17.61,-2.10],[1,0],.79,11.38,12.96,.31,.33));
for (const x of [11.65,14.15]) {
  cuts.push(recess([x,-11.48],[0,-1],circle([0,5.95],.55,8),.37,z=>z>=5.95));
}
for (const x of [10.78,12.89,14.99]) {
  parts.push(post([x,-11.47],[0,-1],.63,7.65,.21));
}
for (const x of [-5.56,-3.72,-1.69,.13,1.93,3.73,5.52,7.31]) {
  cuts.push(window([x,4.22],[0,1],1.05,4.51,6.21,.43));
}
for (const x of [-5.19,-3.22,-1.30,.72,2.64,4.58,6.48]) {
  const y = x<-2.18?-5.58:-4.88;
  cuts.push(window([x,y],[0,-1],1.07,4.58,6.19,.41));
}
for (const y of [-3.19,1.16,3.31,5.54,7.92]) {
  cuts.push(window([-15.60,y],[-1,0],1.22,7.57,9.49,.45),
    window([-15.60,y],[-1,0],1.22,4.25,6.11,.42));
}
for (const x of [-14.04,-11.84,-9.54,-7.77]) {
  cuts.push(window([x,10.47],[0,1],1.26,4.51,6.09,.43),
    window([x,10.47],[0,1],1.26,7.41,9.35,.44));
}
for (const x of [-11.47,-9.69]) {
  cuts.push(window([x,10.47],[0,1],1.26,10.68,12.51,.44));
}
for (const x of [-13.94,-11.68,-9.76,-7.78]) {
  cuts.push(window([x,-4.98],[0,-1],1.29,7.41,9.35,.43),
    window([x,-4.98],[0,-1],1.26,4.40,6.06,.40));
}
for (const [point,n] of [[[11.51,ty],[-1,0]],[[15.07,ty],[1,0]],
  [[tx,-3.39],[0,-1]],[[tx,-.41],[0,1]]]) {
  cuts.push(window(point,n,1.62,17.05,18.02,.37));
}
for (const [x,y,n] of [[17.59,-6.36,[1,0]],[17.60,2.31,[1,0]],
  [15.35,4.14,[0,1]],[10.58,4.14,[0,1]]]) {
  parts.push(post([x,y],n,.63,8.91,.24));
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

const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Sjømannskirken (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.63,-4.95],[-18.06,-.85],[-17.82,3.43],[-17.88,7.62],
    [-17.19,11.68],[-12.73,12.42],[-8.37,12.56],[-4.32,10.31],[-3.61,6.34],[1.43,6.44],[5.60,6.39],
    [9.56,6.40],[13.84,6.24],[17.94,5.59],[19.71,2.40],[19.71,-1.83],[19.66,-6.09],[17.74,-9.37],
    [17.02,-12.97],[11.79,-13.21],[8.16,-10.65],[6.58,-7.15],[1.56,-7.02],[-3.75,-7.54],
    [-8.81,-7.12],[-13.98,-7.21]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000253875'],
  description:'Houten Noorse Zeemanskerk met een steile kerk- en koorkap, klokkenlantaarn, lagere leeszaal en aansluitende pastorie.',
  realWorld:{address:'Westzeedijk 300–304, Rotterdam',construction:1914,moved:1937,
    architects:['Arnstein Arneberg','Magnus Poulsson'],monument:513906,groundNapM:groundNap,
    churchRidgeNapM:16.40,rectoryRidgeNapM:14.42,readingRoomRidgeNapM:9.78,
    choirRidgeNapM:10.04,highestAHNNapM:22.025,towerRoofTopNapM:22.54},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/513906',
    'https://stadsherstel-rotterdam.nl/monumenten/noorse-kerk/',
    'https://www.sjomannskirken.no/nederland/',
    'https://commons.wikimedia.org/wiki/Category:Noorse_Zeemanskerk_(Rotterdam)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000253875',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
