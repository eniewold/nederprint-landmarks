import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'koptische-kerk-utrecht';
const origin = [134908,458228];
const angle = -25.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.48;
const base = -.72;
const z = nap => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

function loft(stations) {
  return union(stations.slice(1).map(([zTop,top],i) => {
    const [zBottom,bottom] = stations[i];
    return hull([...ring3(bottom,z(zBottom)),...ring3(top,z(zTop))]);
  }));
}

function ringAt([x,y],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [x - ny*w + nx*d,y + nx*w + ny*d,z(h)]);
}

function opening(point,normal,width,bottom,top,depth = .31) {
  const full = high => [[-width/2,bottom],[width/2,bottom],[width/2,high],[-width/2,high]];
  return hull([...ringAt(point,normal,full(top-.43),-depth),
    ...ringAt(point,normal,full(top+.32),.25)]);
}

function ledge(point,normal,width,nap,depth) {
  const profile = (min,max) => [[-width/2,min],[width/2,min],[width/2,max],[-width/2,max]];
  return hull([...ringAt(point,normal,profile(nap-.56,nap),-.15),
    ...ringAt(point,normal,profile(nap-.085,nap-.025),depth)]);
}

// Twee langskappen met een lagere afsluiting aan de achterzijde.
const nave = roofed([[-13.84,-5.99],[-13.52,-6.02],[-13.52,-7.05],[-12.70,-7.08],
  [-9.94,-6.54],[8.46,-6.48],[8.47,7.36],[-8.11,7.38],[-13.56,7.76],[-13.56,6.74],[-13.82,6.74]],
  [[.001,1.081,17.560],[.001,-1.083,18.391]]);
const eastNave = roofed(rect(8.42,-4.58,13.173,5.23),
  [[.019,1.076,15.355],[.005,-1.081,16.331]]);
const southClerestory = roofed(rect(-9.65,-5.90,7.55,-4.12),[[-.001,-.004,13.054]]);
const northClerestory = roofed(rect(-8.14,4.52,7.88,6.55),[[.002,.005,13.053]]);
const southWing = roofed([[-12.72,-9.07],[13.17,-9.104],[13.17,-4.45],[8.31,-4.47],
  [8.29,-6.02],[-12.72,-6.04]], [[0,.019,5.04]]);
const northWing = roofed([[-10.74,9.25],[-7.97,7.15],[7.91,7.15],[7.82,9.80],[-5.86,9.88],
  [-5.855,10.76],[-10.89,10.57]], [[-.001,-.046,5.436]]);
const eastWing = roofed([[7.78,5.11],[13.17,5.12],[13.17,9.748],[7.76,9.789]],[[0,-.019,5.627]]);
const towerLink = roofed(rect(-10.875,8.87,-7.91,10.62),[[.028,.714,.079]]);

const shaft = rect(-11.46,6.38,-7.984,9.586);
const tower = loft([[base+groundNap,shaft],[14.49,shaft],
  [14.80,rect(-11.535,6.32,-7.914,9.651)]]);
const towerRoof = loft([[14.69,rect(-11.49,6.355,-7.949,9.615)],
  [16.04,[[-9.65,7.88]]]]);
// De gemeten verhoging op de overgang naar de lagere achterkap.
const rearRidgeCap = loft([[base+groundNap,rect(7.81,-.43,8.64,1.05)],[18.06,rect(7.86,-.39,8.62,1.02)],
  [18.78,[ [8.25,.25] ]]]);

const detail = [
  ledge([-13.811,.09],[-1,0],6.39,4.25,.22),
  ledge([-13.810,5.74],[-1,0],1.70,10.56,.14),
  ledge([-13.813,-5.55],[-1,0],1.62,10.44,.14),
  ledge([-12.71,-7.82],[-1,0],2.08,4.83,.12),
  ledge([-10.862,9.94],[-1,0],1.07,6.23,.095),
  prism(rect(-14.11,-2.62,-13.59,2.88),base,z(1.59)),
];
// De ondiepe ribben op de toren zijn volledig tegen de schacht bevestigd.
for (const y of [6.79,7.48,8.18,8.88,9.44]) {
  const bottom = 13.47 + (Math.abs(y-8.08)>.99 ? .35 : 0);
  detail.push(hull([...ringAt([-11.458,y],[-1,0],[[-.13,bottom],[.13,bottom],[.13,14.53],[-.13,14.53]],-.05),
    ...ringAt([-11.458,y],[-1,0],[[-.12,bottom+.22],[.12,bottom+.22],[.12,14.53],[-.12,14.53]],.09)]));
}

// De kruisbalk op de voorgevel is als een dun reliëf in de muur opgenomen.
function crossRelief(y0,y1,low,high) {
  return loft([[low,rect(-13.812,y0+.025,-13.71,y1-.025)],
    [low+.19,rect(-13.924,y0,-13.688,y1)],[high,rect(-13.924,y0,-13.688,y1)]]);
}
detail.push(crossRelief(-4.52,-4.25,7.15,8.54),crossRelief(-4.93,-3.84,7.84,8.086));

const cuts = [];
const slots = [-1.6,-.93,-.26,.41,1.08,1.75,2.42];
for (const [i,y] of slots.entries()) {
  const face = [-13.815,y];
  cuts.push(opening(face,[-1,0],.46,5.52,7.65,.27));
  cuts.push(opening(face,[-1,0],.47,8.48,10.96,.28));
  cuts.push(opening(face,[-1,0],.46,11.44,14.71-.72*Math.abs(i-3),.28));
}
for (const y of [-4.62,-3.94,-3.20,3.54,4.25,5.08]) cuts.push(opening([-13.816,y],[-1,0],.51,2.91,3.87,.31));
for (const y of [-3.23,-2.77,3.69,4.16]) cuts.push(opening([-13.823,y],[-1,0],.31,9.28,10.39,.22));
for (const y of [-1.38,.29,1.92]) cuts.push(opening([-13.813,y],[-1,0],1.28,1.62,3.95,.36));

for (const x of [-7.83,-5.21,-2.60,.07,2.73,5.35]) {
  cuts.push(opening([x,-5.884],[0,-1],1.40,11.15,12.58,.29));
  if (x > -7) cuts.push(opening([x,6.533],[0,1],1.40,11.11,12.56,.29));
}
for (const x of [-10.2,-7.46,-4.72,-1.99,.76,3.50,6.25,9.04,11.52]) {
  cuts.push(opening([x,-9.075],[0,-1],.91,2.79,4.05,.27));
}

const church = union([nave,eastNave,southClerestory,northClerestory,southWing,northWing,eastWing,towerLink,
  tower,towerRoof,rearRidgeCap,...detail]).subtract(union(cuts)).simplify(.00006);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Koptische Kerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-8],[-17,-4],[-17,0],[-17,4],[-16,8],[-15,11],[-12,-11],[-8,-11],[-4,-11],
    [0,-11],[4,-11],[8,-11],[12,-11],[15,-11],[15.2,-8],[15.1,-4],[15.3,1],[15.2,5],[15.3,9]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000056044'],
  description:'Koptisch-orthodoxe kerk van Mar-Guirguis en Sint Demiana met raamrijke puntgevel, lage toren met piramidekap en platte zijaanbouwen.',
  realWorld:{address:'Adriaan van Bergenstraat 61, Utrecht',formerUse:'Noodkerk van de Sint-Salvatorparochie',
    copticSince:1998,reopenedAfterReconstruction:2014,groundNapM:groundNap,naveRidgeNapM:17.99,
    towerRoofNapM:16.04,rearRidgeTopNapM:18.78,highestAHN5NapM:18.841},
  sources:['https://www.koptischekerk.nl/kerk/koptisch-orthodoxe-kerk-van-de-heilige-mar-guirguis-en-st-demiana/',
    'https://www.museumvanzuilen.nl/qr-codes/straten-en-pleinen-in-zuilen/de-adriaan-van-bergenstraat/',
    'https://omgevingsvisie.utrecht.nl/fileadmin/uploads/documenten/zz-omgevingsvisie/thematisch-beleid/erfgoed/2025-08-utrechtse-visie-religieus-erfgoed-actualisatie-en-uitbreiding.pdf#page=124',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000056044',
    'https://www.ahn.nl/ahn-viewer'],
}});
