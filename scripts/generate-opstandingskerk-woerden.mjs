import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'opstandingskerk-woerden';
const origin = [120505,455199];
const angle = 11.28 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .93;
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
    [.7*half,shoulder + .6*(apex-shoulder)],[0,apex],
    [-.7*half,shoulder + .6*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.3?depth+.40:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.24)]);
}

function rectangularRecess(point,normal,width,bottom,top,depth) {
  const profile = roof => [[-width/2,bottom],[width/2,bottom],[width/2,roof],[-width/2,roof]];
  return hull([...reliefProfile(point,normal,profile(top-depth-.10),-depth),
    ...reliefProfile(point,normal,profile(top+.20),.22)]);
}

function clockFace(point,normal,width,nap) {
  const profile = (r, lift) => Array.from({length:10},(_,i) => {
    const a=2*Math.PI*i/10;
    return [r*Math.cos(a),nap + r*Math.sin(a) + lift];
  });
  return hull([...reliefProfile(point,normal,profile(width/2,0),-.20),
    ...reliefProfile(point,normal,profile(width/2-.155,.15),.045)]);
}

// Twee haakse zadeldaken op de kruisvormige hoofdromp.
const nave = fromPlanes([[-13.08,-3.86],[17.63,-3.75],[17.63,9.0],[-13.06,9.03]],
  [[.002,-1.15,17.799],[-.001,1.157,11.93]]);
const transept = fromPlanes([[-5.01,-9.57],[7.76,-9.58],[7.86,14.705],[-4.98,14.705]],
  [[1.150,-.003,13.211],[-1.157,.004,16.451]]);

// Aangebouwde kosterswoning en vergaderzaal langs de Julianastraat.
const caretaker = fromPlanes([[-15.81,-11.755],[-9.80,-11.72],[-9.75,12.73],
  [-15.72,12.74]],[[1.143,0,26.56],[-1.143,.007,-2.760],[.001,-1.133,22.941],[-.010,1.131,21.632]]);
const lowNorth = fromPlanes([[-10.28,7.99],[-4.84,8.35],[-4.95,11.93],[-9.74,11.95],[-10.28,11.96]],
  [[.007,.015,5.189]]);
const lowSouth = fromPlanes([[-9.98,-9.29],[-4.81,-9.29],[-4.80,-3.11],[-9.99,-3.02]],
  [[-.002,.018,8.646]]);

// De twee hoekportalen hebben elk een eigen korte schildkap.
const northPorch = fromPlanes([[7.65,8.62],[10.61,8.81],[10.57,11.70],[7.87,11.73]],
  [[1.56,.003,-3.99],[.06,1.746,-8.007],[-2.406,-.002,33.002],[0,-2.203,33.562]]);
const southPorch = fromPlanes([[7.58,-6.49],[10.46,-6.45],[10.46,-3.58],[7.55,-3.68]],
  [[1.701,-.142,-5.623],[-2.052,-.053,28.956],[.035,-1.821,.970],[.011,1.722,19.228]]);

// De vierkante torenschacht verjongt net onder het uurwerk. De spits
// behoudt de lichte ronding van de vier grote dakvlakken.
const shaft = rect(14.94,8.585,18.43,12.075);
const body = rect(14.96,8.59,18.41,12.05);
const clockShaft = rect(15.15,8.77,18.22,11.85);
const spireFoot = rect(15.14,8.75,18.23,11.87);
const spireTip = [16.68,10.31];
const tower = loft([
  [groundNap+base,shaft],[7.00,shaft],[7.19,body],[13.17,body],
  [13.36,shaft],[17.44,shaft],[18.58,clockShaft],[22.29,clockShaft],
  [22.57,spireFoot],[24.53,rect(15.25,8.88,18.12,11.74)],
  [26.26,rect(15.53,9.18,17.83,11.44)],[27.83,rect(15.97,9.60,17.39,11.02)],
  [29.05,[spireTip]],
]);

const cuts = [];
// Het oostelijke toegangsportaal met zeven oplopende vensters erboven.
cuts.push(opening([17.63,2.52],[1,0],2.65,1.18,4.25,5.30,.66));
for (const [y,high] of [[-.15,9.37],[.74,9.97],[1.63,10.53],[2.52,10.83],[3.41,10.53],[4.30,9.97],[5.19,9.37]]) {
  cuts.push(opening([17.63,y],[1,0],.70,6.17,high-.67,high,.42));
}
for (const mid of [-1.24,6.30]) {
  for (const shift of [-.56,0,.56]) {
    cuts.push(opening([17.63,mid+shift],[1,0],.37,2.67,4.14,4.49,.28));
  }
}
for (const y of [2.26,2.52,2.78]) {
  cuts.push(rectangularRecess([17.63,y],[1,0],.13,11.76,13.10,.19));
}

// De voorzijde aan de Wilhelminaweg heeft een brede middelste spitsboog.
for (const [x,width,high] of [[-1.80,.72,8.74],[-.75,.78,9.63],[1.43,2.90,11.84],
  [3.59,.78,9.63],[4.66,.72,8.74]]) {
  cuts.push(opening([x,14.705],[0,1],width,4.18,high-.93,high,.47));
  cuts.push(opening([x,-9.575],[0,-1],width,4.15,high-.95,high-.19,.43));
}
for (const x of [1.13,1.43,1.73]) {
  cuts.push(rectangularRecess([x,14.705],[0,1],.13,12.27,13.60,.19));
}

for (const y of [-7.71,-4.71,-1.10,3.83,6.73,9.48]) {
  cuts.push(rectangularRecess([-15.77,y],[-1,0],1.27,2.05,4.82,.38));
  cuts.push(rectangularRecess([-15.77,y],[-1,0],1.26,5.56,7.77,.36));
}
for (const x of [-14.45,-12.78,-11.12]) {
  cuts.push(rectangularRecess([x,12.735],[0,1],1.08,2.01,5.04,.38));
}
cuts.push(rectangularRecess([-12.79,12.735],[0,1],2.42,5.94,7.80,.40));
cuts.push(rectangularRecess([-7.42,11.933],[0,1],1.03,1.27,4.24,.39));

// Galmroosters en de dubbele lancetten in de toren zijn ondiepe sleuven.
const towerFaces = [
  [[18.415,10.33],[1,0]],[[14.954,10.33],[-1,0]],
  [[16.685,12.057],[0,1]],[[16.685,8.59],[0,-1]],
];
for (const [point,normal] of towerFaces) {
  const [x,y]=point;
  const [nx,ny]=normal;
  for (const shift of [-.66,0,.66]) {
    cuts.push(rectangularRecess([x-ny*shift,y+nx*shift],normal,.37,14.55,17.38,.29));
  }
  for (const shift of [-.54,.54]) {
    cuts.push(opening([x-ny*shift,y+nx*shift],normal,.65,7.46,10.91,12.30,.36));
  }
}
cuts.push(opening([18.43,10.33],[1,0],1.27,1.15,3.40,4.22,.47));
cuts.push(opening([16.71,11.77],[0,1],.70,23.16,23.83,24.26,.24));

const clocks = [
  clockFace([18.22,10.31],[1,0],1.14,20.36),
  clockFace([16.68,11.85],[0,1],1.14,20.36),
];
const church = union([nave,transept,caretaker,lowNorth,lowSouth,northPorch,southPorch,tower,...clocks])
  .subtract(union(cuts)).simplify(.00007);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Opstandingskerk (Woerden)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-17.9,-12],[-18,-8],[-18.1,-4],[-18.1,0],[-18.1,4],[-18.1,8],
    [-17.8,12],[-13.4,15],[-9,15],[-4.1,17],[.8,17],[5.3,17],[9.6,14.3],
    [13.3,14.8],[17.5,14.8],[20.7,11],[20.3,7],[20.3,3],[20.3,-1],[18.3,-6]],
  replacesBuildings:['NL.IMBAG.Pand.0632100000010407'],
  description:'Kruiskerk van Herman Onvlee uit 1924 met kruisende zadeldaken, een hoge hoektoren en een aangebouwde kosterswoning.',
  realWorld:{address:'Wilhelminaweg 8, Woerden', architect:'Herman Onvlee',inauguratedYear:1924,
    groundNapM:groundNap,naveRidgeNapM:14.88,towerRoofNapM:29.05,highestAHN5NapM:27.20,highestAHN4NapM:28.95},
  sources:['https://rhcrijnstreek.nl/bronnen/lokale-historie/woerden/woerden/opstandingskerk/',
    'https://www.openmonumentendag.nl/monument/opstandingskerk-gereformeerde-kerk-woerden/',
    'https://gereformeerdekerken.info/2024/06/12/de-opstandingskerk-te-woerden-100-jaar/',
    'https://www.woerdensecourant.nl/agenda/2024/9/7/feest-voor-kerk-en-buurt-397330',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0632100000010407',
    'https://www.ahn.nl/ahn-viewer'],
}});
