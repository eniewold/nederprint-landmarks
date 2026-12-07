import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-maria-en-sint-arsenius-kerk-kapelle';
const origin = [55896,389005];
const angle = 7.85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.67;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(30)));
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

// Het schip loopt onder één kap met een schild aan de achterzijde.
const nave = fromPlanes([[-16.95,-7.00],[-7.10,-7.02],[.91,-6.91],[7.93,-7.29],
  [7.95,2.73],[4.32,2.66],[.89,2.44],[-7.30,2.64],[-16.95,2.44]],
  [[-.002,.879,12.932],[.001,-.861,8.558],[-1.084,-.006,14.501]]);
const crossArm = fromPlanes([[-7.13,-9.41],[.91,-9.39],[.87,4.73],[-7.21,4.73]],
  [[1.03,0,13.656],[-1.041,0,7.777]]);
const hall = fromPlanes([[3.57,-7.29],[3.95,-7.29],[3.95,-8.88],[12.10,-8.88],
  [12.13,7.86],[4.30,7.80],[4.34,2.40],[3.57,2.40]],[[-.003,.001,3.735]]);
const backHall = fromPlanes(rect(12.04,-8.88,19.01,7.86),[[.176,.002,2.196]]);

// De vierkante torenschacht krijgt de afgeschuinde kroonlijst en
// aansluitende, smalle piramidekap van het bestaande gebouw.
const towerLower = [[-17.61,.71],[-14.91,.54],[-14.94,3.10],[-17.63,3.10]];
const towerCrown = rect(-17.72,.42,-14.69,3.25);
const shoulder = rect(-17.47,.67,-14.93,3.02);
const tower = loft([
  [groundNap+base,towerLower],[13.55,towerLower],[14.12,towerCrown],[14.30,towerCrown],
  [15.62,shoulder],
]);
const spire = loft([[15.45,shoulder],[21.62,[[-16.20,1.76]]]]);

// De voorgevel staat voor de kap en eindigt in een korte gemetselde top.
const front = fromPlanes(rect(-17.055,-6.95,-16.46,.82),
  [[0,.883,13.12],[0,-.872,8.77]]);
const frontCrest = loft([
  [9.98,rect(-17.045,-3.11,-16.48,-1.98)],
  [10.98,rect(-17.045,-2.98,-16.48,-2.10)],
  [11.18,rect(-17.04,-2.86,-16.53,-2.24)],
]);
function pier(x,y,sx,sy,width,depth,top) {
  function block(length,w) {
    return [[-w/2,-.25],[w/2,-.25],[w/2,length],[-w/2,length]]
      .map(([along,offset])=>[x+sx*offset-sy*along,y+sy*offset+sx*along]);
  }
  return loft([[groundNap+base,block(depth,width)],[2.34,block(depth,width)],
    [2.67,block(depth*.70,width)],[top-.47,block(depth*.70,width)],
    [top,block(.08,width)]]);
}
const piers = [
  pier(-16.99,-6.71,-1,0,.62,.34,7.25),pier(-17.60,.77,-1,0,.57,.27,4.05),
  pier(-17.66,2.98,-1,0,.61,.35,4.10),pier(-15.13,3.09,0,1,.62,.31,4.12),
  pier(-13.73,-7.01,0,-1,.49,.28,6.70),pier(-10.37,-7.01,0,-1,.44,.28,6.70),
  pier(-13.83,2.49,0,1,.45,.28,6.61),pier(-10.33,2.60,0,1,.44,.23,6.62),
  pier(-6.93,4.72,0,1,.59,.30,6.85),pier(.55,4.71,0,1,.62,.32,6.79),
  pier(-6.89,-9.36,0,-1,.53,.19,6.80),pier(.68,-9.34,0,-1,.50,.16,6.75),
];

const cuts = [
  opening([-17.055,-2.82],[-1,0],1.66,.77,3.27,3.80,.43),
  opening([-17.61,1.86],[-1,0],1.03,.79,2.85,3.12,.41),
  opening([-17.055,-2.64],[-1,0],.49,8.83,9.34,9.47,.32),
  opening([-17.61,1.84],[-1,0],.43,5.75,6.47,6.64,.29),
  opening([4.32,5.72],[-1,0],1.37,.78,2.45,2.61,.36),
];
for (const y of [-6.09,-4.74,-1.24]) {
  cuts.push(opening([-17.055,y],[-1,0],.53,2.00,3.01,3.17,.30));
}
for (const y of [-4.26,-3.59,-2.92,-2.25,-1.58]) {
  cuts.push(opening([-17.055,y],[-1,0],.51,5.02,6.96,7.17,.32));
}
for (const [y,low] of [[1.20,8.41],[1.82,7.99],[2.43,8.40]]) {
  cuts.push(opening([-17.61,y],[-1,0],.39,low,9.26,9.41,.30));
}
for (const [x,y,nx,ny] of [
  [-17.62,1.84,-1,0],[-14.93,1.84,1,0],[-16.28,.628,0,-1],[-16.28,3.1,0,1],
]) {
  for (const shift of [-.67,0,.67]) {
    cuts.push(opening([x-ny*shift,y+nx*shift],[nx,ny],.47,12.29,13.23,13.39,.38));
  }
}
for (const [y,side] of [[4.73,1],[-9.40,-1]]) {
  for (const x of [-4.35,-3.59,-2.83,-2.07,-1.31]) {
    cuts.push(opening([x,y],[0,side],.50,5.25,7.62,7.83,.34));
  }
  for (const x of [-5.62,-2.84,-.63]) {
    cuts.push(opening([x,y],[0,side],.68,1.72,3.48,3.66,.29));
  }
}
for (const [x,y,side] of [[-12.40,2.55,1],[-11.73,2.57,1],[-9.40,2.62,1],[-8.75,2.64,1],
  [-12.37,-7.02,-1],[-11.70,-7.02,-1],[-9.32,-7.02,-1],[-8.65,-7.02,-1]]) {
  cuts.push(opening([x,y],[0,side],.48,3.32,5.57,5.72,.30));
}
for (const x of [13.51,15.78,17.90]) {
  cuts.push(opening([x,7.86],[0,1],1.53,1.65,2.94,3.12,.26));
}

const church = union([nave,crossArm,hall,backHall,front,frontCrest,tower,spire,...piers])
  .subtract(union(cuts)).simplify(.00010);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Heilige Maria en Sint Arsenius Kerk (Kapelle)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.8,-7.8],[-20.5,-4.0],[-20.8,0],[-20.2,3.8],[-17.3,5.2],
    [-13.4,4.9],[-8.6,6.38],[-4.4,7.21],[-.65,6.71],[2.65,6.85],[5.3,9.62],
    [8.8,9.68],[13,9.60],[17.6,9.64],[20.6,7.6],[20.75,3.9],[20.61,-.3],
    [20.78,-4.45],[20.63,-8.18],[17.90,-10.66],[13.1,-10.53],[8.46,-10.58],
    [4.1,-10.75],[-.41,-11.23],[-4.56,-11.32],[-8.65,-10.05],[-12.6,-9.70],[-17.4,-9.15]],
  replacesBuildings:['NL.IMBAG.Pand.0678100000003922'],
  description:'Rationalistische voormalige gereformeerde kerk uit 1917 aan de Biezelingsestraat, in 2014 in gebruik genomen als Koptisch-orthodoxe kerk.',
  realWorld:{address:'Biezelingsestraat 67, Kapelle',builtYearHistoricalSource:1917,builtYearBAG:1925,koptischInGebruikYear:2014,
    groundNapM:groundNap,naveRidgeNapM:10.73,spireApexNapM:21.62,highestAHN5NapM:22.055},
  sources:['https://www.kapelle.nl/sites/kapelle/files/2023-12/def.kerkenvisiekapelle.klein_.pdf#page=51',
    'https://www.koptischekerk.nl/kerk/koptisch-orthodoxe-kerk-van-de-heilige-maria-en-st-arsenius-kerk/',
    'https://reliwiki.nl/index.php/Kapelle,_Biezelingsestraat_67_-_Gereformeerde_Kerk',
    'https://commons.wikimedia.org/wiki/File:Koptische_kerk_Kapelle.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0678100000003922',
    'https://www.ahn.nl/ahn-viewer'],
}});
