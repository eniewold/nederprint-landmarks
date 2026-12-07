import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hope-church-utrecht';
const origin = [136861,456277];
const angle = -12.0 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.175;
const base = -0.75;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

// De kosterswoning aan de straat heeft vier schilden en een plat op de kap.
const houseOutline = [[-14.695,-5.858],[-4.23,-5.941],[-4.25,9.597],[-14.655,9.530]];
const house = roofed(houseOutline,[
  [0.964,0,26.996],[-1.087,0.005,9.170],[0.005,-1.022,22.549],
  [0.010,0.996,18.752],[0.009,0.008,15.393],
]);
const gable = roofed([[-14.851,-0.236],[-14.68,-0.23],[-12.02,-0.23],[-12.02,4.36],
  [-14.74,4.36],[-14.927,3.937],[-14.909,3.437],[-14.995,3.449],
  [-14.978,0.361],[-14.868,0.319]],[
  [-0.172,1.018,10.788],[-0.164,-1.009,14.794],
]);
const gableCap = hull([
  ...ring3(rect(-14.96,1.42,-14.00,2.38),relative(14.55)),
  ...ring3(rect(-14.88,1.47,-14.07,2.31),relative(15.79)),
]);
const chimney = roofed(rect(-10.69,3.24,-9.75,4.19),[[0,0,16.27]]);
const vents = roofed(rect(-6.54,3.48,-5.60,4.42),[[0,0,15.87]]);

// De kerkzaal erachter heeft een ondiep zadeldak en twee lagere tussenleden.
const hall = roofed([[-4.56,-8.60],[15.120,-8.743],[15.245,5.423],[-4.48,5.402]],[
  [-0.001,0.131,14.028],[-0.001,-0.152,13.815],
]);
const southPassage = roofed([[-5.106,-5.935],[-5.144,-8.589],[-4.45,-8.61],[-3.25,-8.61],
  [-3.25,-5.83],[-6.02,-5.78]],[[0.452,-0.003,13.464]]);
const northPassage = roofed([[-4.42,5.28],[5.53,5.35],[5.461,9.727],[4.26,9.743],
  [-0.472,9.596],[-4.46,9.599]],[[0.005,0.005,6.400]]);

function moulding(y0,y1,nap,sweep) {
  const x = y => -14.68 + (y-1.6)*0.0026;
  return hull([
    ...ring3([[x(y0)+0.05,y0],[x(y1)+0.05,y1],[-14.43,y1],[-14.43,y0]],relative(nap-0.44)),
    ...ring3([[x(y0)-sweep,y0],[x(y1)-sweep,y1],[-14.43,y1],[-14.43,y0]],relative(nap-0.10)),
    ...ring3([[x(y0)-sweep,y0],[x(y1)-sweep,y1],[-14.43,y1],[-14.43,y0]],relative(nap+0.12)),
  ]);
}

const facadeMouldings = [[-5.73,-0.24],[3.96,9.39]].flatMap(([y0,y1]) =>
  [moulding(y0,y1,12.76,0.25),moulding(y0,y1,7.77,0.13)]);
const jambs = [0.37,3.06].map(y => roofed(rect(-15.084,y-0.455,-14.52,y+0.455),
  [[0,0,11.20],[0,1.018,13.82],[0,-1.009,17.26]]));
const portalSill = hull([
  ...ring3(rect(-15.26,0.81,-14.61,3.04),base),
  ...ring3(rect(-15.17,0.84,-14.61,3.01),relative(3.43)),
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

const recesses = [
  niche([-14.991,1.88],[-1,0],1.61,3.50,6.80,0.25,0.43),
  niche([-14.991,1.88],[-1,0],1.78,6.98,7.99,0.79,0.28),
  niche([-14.991,1.26],[-1,0],0.97,8.36,11.04,0.36,0.30),
  niche([-14.991,2.53],[-1,0],0.97,8.36,11.04,0.36,0.30),
  niche([-14.99,1.89],[-1,0],1.04,11.37,12.43,0.57,0.37),
];
for (const y of [-3.83,-1.62,5.22,7.49]) {
  const x = -14.680+(y-1.60)*0.0026;
  recesses.push(niche([x,y],[-1,0],1.40,4.23,7.21,0.43,0.34));
  recesses.push(niche([x,y],[-1,0],1.43,8.44,11.65,0.50,0.34));
}
for (const x of [-1.23,3.02,7.27,11.51]) {
  recesses.push(niche([x,5.413],[0,1],1.49,6.95,11.88,0.72,0.34));
  recesses.push(niche([x,-8.65],[0,-1],1.41,6.99,11.82,0.72,0.42));
}
for (const y of [-5.90,2.58]) {
  const x=15.12+(y+8.743)*0.125/14.166;
  recesses.push(niche([x,y],[1,0],1.51,6.91,11.70,0.73,0.34));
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

const church = weldExportSolid(union([house,gable,gableCap,chimney,vents,hall,southPassage,northPassage,
  ...facadeMouldings,...jambs,portalSill]).subtract(union(recesses)).simplify(0.00005));
const unsupported = downFaces(church,base);
if (unsupported.length > 0) throw new Error(JSON.stringify(unsupported));
const sections=church.decompose();
if (sections.length !== 1 || church.genus() !== 0 || church.status() !== 'NoError') {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:sections.map(s => s.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Hope Church (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.85,-5.58],[-16.83,-3.04],[-16.91,-0.60],[-16.94,1.98],[-16.80,4.33],
    [-16.71,6.64],[-16.72,9.03],[-16.74,10.20],[6.68,9.69],[7.09,7.84],[9.56,6.64],
    [12.26,6.86],[14.19,7.02],[16.77,6.18],[16.45,3.76],[16.94,1.25],[16.55,-0.96],
    [16.56,-3.14],[16.52,-6.43],[16.26,-9.51],[13.93,-10.07],[11.27,-10.17]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000039434'],
  description:'Het voormalige bondsgebouw van de Nederlandsche Protestantenbond met een vijf traveeën brede straatgevel, centrale topgevel en de daarachter gelegen kerkzaal.',
  realWorld:{address:'Boothstraat 7, Utrecht',architect:'Albertus Nijland',municipalMonument:3440947,
    construction:'Gebouwd in 1899 en ingewijd op 23 september 1900',bagRegistrationYear:1905,
    bagFootprintM2:479.41,groundNapM:groundNap,naveRidgeNapM:13.97,
    highestAHNRoofDetailNapM:16.27,highestModelNapM:16.27},
  sources:['https://www.huizenaanhetjanskerkhof.nl/huizen/boothstraat-utrecht/boothstraat-7/',
    'https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/thematisch-beleid/erfgoed/2017-04-utrechtse-visie-religieus-erfgoed.pdf#page=27',
    'https://www.hopechurchutrecht.nl/go/over-ons/leiders/',
    'https://www.nd.nl/geloof/protestant/1177222/hoe-de-gereformeerde-gemeenten-op-een-achternamiddag-in-1953-',
    'https://centrumutrecht.nl/de-zalen-van-zeven/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000039434',
    'https://www.ahn.nl/ahn-viewer'],
}});
