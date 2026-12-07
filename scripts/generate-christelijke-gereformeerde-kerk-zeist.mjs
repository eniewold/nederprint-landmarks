import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'christelijke-gereformeerde-kerk-zeist';
const origin = [145073,455907];
const angle = -47.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.49;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.65*half,shoulder + .66*(apex-shoulder)],[0,apex],
    [-.65*half,shoulder + .66*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.3?depth+.40:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.24)]);
}

function rectangularRecess(point,normal,width,bottom,top,depth) {
  const profile = roof => [[-width/2,bottom],[width/2,bottom],[width/2,roof],[-width/2,roof]];
  return hull([...reliefProfile(point,normal,profile(top-depth-.10),-depth),
    ...reliefProfile(point,normal,profile(top+.24),.22)]);
}

function lintel(point,normal,width,nap,reach) {
  const inset = [[-width/2,nap-.42],[width/2,nap-.42],[width/2,nap],[-width/2,nap]];
  const edge = [[-width/2,nap-.08],[width/2,nap-.08],[width/2,nap-.03],[-width/2,nap-.03]];
  return hull([...reliefProfile(point,normal,inset,-.14),...reliefProfile(point,normal,edge,reach)]);
}

// Het doorlopende zadeldak rust op de lange bakstenen zijgevels.
const nave = fromPlanes([[-14.85,-6.17],[6.62,-6.18],[6.65,7.97],[-14.82,8.02]],
  [[.003,-1.204,20.826],[-.002,1.205,18.704]]);
const streetGable = fromPlanes(rect(-14.97,-6.14,-14.56,7.966),
  [[0,-1.204,20.842],[0,1.205,18.738]]);
const rearRoof = fromPlanes([[6.35,-5.22],[12.72,-5.16],[12.71,5.63],[11.85,5.95],[6.35,6.00]],
  [[-.013,1.239,16.441],[-1.616,.004,30.655],[-.007,-1.246,18.604]]);

// Lage vergader- en dienstruimtes rondom de lagere achterkap.
const rearWing = fromPlanes([[6.08,-6.07],[6.00,-9.45],[13.93,-9.41],[13.92,-4.10],
  [18.69,-4.09],[18.66,5.52],[11.85,5.50],[11.85,5.95],[6.45,5.99]],
  [[-.015,-.013,9.92]]);

// De straatgevel heeft een hoger middenportaal en twee lage rechthoekige delen.
const vestibule = fromPlanes([[-16.95,-4.73],[-14.51,-4.55],[-14.51,6.45],[-16.93,6.59]],
  [[.002,.013,8.45]]);
const portal = fromPlanes([[-17.09,-1.72],[-14.64,-1.72],[-14.64,3.41],[-17.09,3.41]],
  [[-.001,.003,9.504]]);
const entranceLedge = lintel([-17.09,.84],[-1,0],4.64,8.67,.18);

function pier(x,y,width,outside) {
  const edge = (inset,reach) => rect(x-width/2,Math.min(y+inset,y+reach),x+width/2,Math.max(y+inset,y+reach));
  const direction = Math.sign(outside);
  const pierFront = edge(-.18*direction,outside);
  const inner = edge(-.22*direction,outside-.18*direction);
  return loft([[groundNap+base,pierFront],[10.98,pierFront],[11.41,inner],[11.51,inner]]);
}
const pillars = [];
for (const x of [-8.98,-6.13,-3.30,-.52]) {
  pillars.push(pier(x,7.96,.79,.72),pier(x,-6.13,.77,-.70));
}
pillars.push(pier(-14.54,-6.13,.55,-.075),pier(-14.52,7.94,.584,.105));

// De schoorstenen steken uit de zuidwestelijke en noordoostelijke dakvlakken.
const chimneys = union([
  loft([[11.35,rect(2.84,5.71,3.66,6.54)],[19.63,rect(2.84,5.71,3.66,6.54)],
    [19.72,rect(2.88,5.75,3.62,6.50)]]),
  loft([[12.31,rect(2.49,-5.19,3.33,-4.35)],[16.81,rect(2.49,-5.19,3.33,-4.35)],
    [16.90,rect(2.52,-5.16,3.30,-4.38)]]),
]);

const cuts = [
  rectangularRecess([-17.09,.84],[-1,0],2.42,5.55,8.16,.47),
  rectangularRecess([-14.97,.87],[-1,0],.49,18.07,19.22,.25),
];
for (const y of [-.90,.27,1.44,2.61]) {
  cuts.push(rectangularRecess([-14.97,y],[-1,0],.70,9.65,10.43,.34));
}
for (const y of [-4.18,-3.49,5.34,6.00]) {
  cuts.push(rectangularRecess([-16.94,y],[-1,0],.32,6.69,7.66,.25));
}
for (const side of [-1,1]) {
  const y=side===1?8.018:-6.166;
  for (const [x,width,sill,top] of [[-11.42,.77,7.60,10.12],[-7.55,1.00,7.42,10.65],
    [-4.74,1.05,7.41,10.65],[-1.91,1.04,7.41,10.65],[1.04,1.06,7.42,10.67],[3.93,1.03,7.42,10.60]]) {
    cuts.push(opening([x,y],[0,side],width,sill,top-.24,top,.34));
  }
}
for (const y of [-2.84,-.61,1.59,3.77]) {
  cuts.push(rectangularRecess([18.675,y],[1,0],1.52,6.44,8.43,.31));
}
for (const x of [7.62,9.92,12.33]) {
  cuts.push(rectangularRecess([x,-9.425],[0,-1],1.38,6.60,8.41,.33));
}

const church = union([nave,streetGable,rearRoof,rearWing,vestibule,portal,entranceLedge,...pillars,chimneys])
  .subtract(union(cuts)).simplify(.00007);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Christelijke Gereformeerde Kerk (Zeist)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-19.8,-6],[-19.7,-3],[-19.7,0],[-19.7,3],[-19.6,6],
    [-16.5,-8.7],[-13,-8.7],[-9,-8.7],[-5,-8.7],[-1,-8.7],[3,-8.8],
    [6,-11.2],[11,-11.2],[15,-10.7],[21,-5.2],[21,-1],[21,2.6],[20.7,6.9]],
  replacesBuildings:['NL.IMBAG.Pand.0355100000726030'],
  description:'Traditionele zaalkerk uit 1923 aan Bergweg 32 met steil zadeldak, hoge torenloze topgevel, rechthoekig portaal en lagere achteraanbouw.',
  realWorld:{address:'Bergweg 32, Zeist', architect:'Bureau Van Velze-Oskam',inauguratedYear:1923,
    groundNapM:groundNap,naveRidgeNapM:19.79,rearRidgeNapM:17.45,highestAHN5NapM:19.77,hasTower:false},
  sources:['https://www.dbnl.org/tekst/gron052utre02_01/gron052utre02_01_0005.php',
    'https://reliwiki.nl/index.php/Zeist,_Bergweg_32_-_Christelijke_Gereformeerde_Kerk',
    'https://www.cgkzeist.nl/uitnodiging-kerkdienst/',
    'https://www.rd.nl/artikel/1160954-christelijke-gereformeerde-kerk-zeist-houdt-voorlopig-laatste-dienst-in-eigen-kerkgebouw-en-ander-plaatselijk-kerknieuws',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0355100000726030',
    'https://www.ahn.nl/ahn-viewer'],
}});
