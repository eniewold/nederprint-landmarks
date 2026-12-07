import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'het-lam-aardenburg';
const origin = [19494,366740];
const angle = -101.47 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.59;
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
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

function circularRecess(point,normal,r,centre,depth) {
  const outline = Array.from({length:12},(_,i) => {
    const angle = 2*Math.PI*i/12;
    return [r*Math.cos(angle),centre+r*Math.sin(angle)];
  });
  const lifted = outline.map(([w,h]) => [w,h + (h>centre+.25*r?depth+.38:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.24)]);
}

// De achterste schuurkerk staat onder een vierzijdig schilddak.
const hall = fromPlanes([[-2.40,-2.95],[14.36,-2.94],[14.39,5.02],[.24,5.04],[.58,2.66],[-2.48,1.82]],
  [[-.013,-1.251,13.401],[.003,1.258,11.026],[-1.428,.021,28.018],[1.658,.179,5.416]]);
const passage = fromPlanes([[-12.48,-3.52],[-8.26,-3.59],[-2.36,-2.66],[.78,-2.72],
  [.76,2.66],[-2.96,2.11],[-3.41,2.19],[-6.43,1.65],[-12.51,-.14]],[[.016,-.05,7.39]]);

// De straatgevel ligt scheef ten opzichte van de oudere zaal.
const faceNormal = [-.9903,-.1390];
const front = y => [-16.60-.141*y,y];
const frontOutline = (start,end,y0,y1) => {
  const at = (depth,y) => [front(y)[0]+depth,y];
  return [at(start,y0),at(end,y0),at(end,y1),at(start,y1)];
};
const streetBlock = fromPlanes([[-17.22,4.40],[-15.98,-3.938],[-7.68,-3.15],
  [-3.34,-2.71],[-3.58,6.56]],
  [[.238,-1.314,16.378],[-.249,1.356,4.739],[-1.343,-.188,4.64]]);

// Steile puntgevel naast het hoge portaal. De kleine gemetselde kroon
// boven de nok is uit twee getrapte bouwdelen en een dekstuk opgebouwd.
const gable = fromPlanes(frontOutline(-.052,.45,-.66,4.38),
  [[.238,-1.314,16.54],[-.249,1.356,4.97]]);
const gableCrest = loft([
  [9.58,frontOutline(-.034,.58,.67,1.87)],
  [9.80,frontOutline(-.078,.58,.67,1.87)],
  [10.89,frontOutline(-.078,.58,.67,1.87)],
  [11.02,frontOutline(-.043,.55,.72,1.82)],
  [11.42,frontOutline(-.032,.53,.94,1.53)],
  [11.60,[[-16.58,1.24]]],
]);

// Het torenportaal draagt een ingesnoerde kap met een korte, langgerekte nok.
const towerShaft = frontOutline(.0,4.12,-4.03,-.68);
const tower = loft([
  [groundNap+base,towerShaft],[9.10,towerShaft],
  [9.40,frontOutline(-.11,4.27,-4.10,-.58)],
  [9.53,frontOutline(-.09,4.19,-4.04,-.66)],
  [10.48,frontOutline(.42,3.79,-3.58,-.99)],
  [12.10,frontOutline(.98,3.39,-2.96,-1.38)],
  [14.06,[[-14.99,-2.25],[-13.23,-1.98]]],
]);

// Twee dakkapellen behoren bij de portaalspits. De lager gelegen
// schuilkerk heeft twee kleine gemetselde dakventilaties op de nok.
const details = [
  loft([[10.93,rect(-15.53,-2.63,-14.45,-1.83)],
    [12.17,rect(-15.53,-2.64,-14.89,-1.85)],[12.68,[[-15.20,-2.23]]]]),
  loft([[10.23,rect(-14.65,-3.63,-13.75,-2.72)],
    [11.90,rect(-14.65,-3.26,-13.76,-2.71)],[12.43,[[-14.20,-2.93]]]]),
];
for (const [x,y,peak] of [[5.68,.90,13.10],[9.29,.89,13.12]]) {
  const p = rect(x-.40,y-.39,x+.40,y+.39);
  details.push(loft([[11.35,p],[12.66,p],[12.82,rect(x-.47,y-.46,x+.47,y+.46)],
    [peak,[[x,y]]]]));
}

const cuts = [
  opening(front(-2.39),faceNormal,1.63,2.77,4.96,6.05,.48),
  circularRecess(front(1.63),faceNormal,.60,8.03,.31),
];
for (const y of [-3.38,-2.39,-1.45]) {
  cuts.push(opening(front(y),faceNormal,.57,6.59,8.14,8.59,.34));
}
for (const y of [.44,2.72]) {
  const point=front(y);
  cuts.push(opening(point,faceNormal,1.25,3.29,5.76,6.42,.41));
}
for (const x of [3.00,6.84,10.84]) {
  cuts.push(opening([x,5.034],[0,1],1.22,4.30,5.63,6.01,.31));
}

const church = union([hall,passage,streetBlock,gable,gableCrest,tower,...details])
  .subtract(union(cuts)).simplify(.00007);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Het Lam (Aardenburg)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-19.7,-3.2],[-19.7,-1],[-19.7,1.8],[-19.7,4.0],[-18.7,5.8],
    [0.8,7.2],[4.0,7.3],[7.0,7.3],[10.7,7.3],[14.1,7.3],[16.6,5.3],
    [16.6,2.6],[16.7,0],[16.6,-2.1],[12.4,-5.1],[8.7,-5.1],[5.3,-5.2],[2.5,-5.5]],
  replacesBuildings:['NL.IMBAG.Pand.1714100000740836'],
  description:'Doopsgezinde schuilkerk uit 1636, herbouwd in 1793, met neogotische puntgevel en torenportaal uit 1888.',
  realWorld:{address:'Weststraat 37, Aardenburg',rijksmonument:6889,
    hallBuiltYear:1636,hallRebuiltYear:1793,streetFrontYear:1888,groundNapM:groundNap,
    hallRidgeNapM:12.20,towerRidgeNapM:14.06,highestAHN5NapM:15.56},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/6889',
    'https://nl.wikipedia.org/wiki/Doopsgezinde_kerk_(Aardenburg)',
    'https://commons.wikimedia.org/wiki/Category:Het_Lam_(Aardenburg)',
    'https://commons.wikimedia.org/wiki/File:Zij_en_achtergevel_-_Aardenburg_-_20003785_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1714100000740836',
    'https://www.ahn.nl/ahn-viewer'],
}});
