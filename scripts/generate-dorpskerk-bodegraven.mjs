import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-bodegraven';
const origin = [110972,455503];
const angle = 1.29 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .95;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}



const spireNap = 35.74;
const navePlanes = [[-.014,-1.201,19.482],[-.007,1.312,16.894]];
// Het driebeukige schip en koor delen een nok. De zijbeuken hebben lagere dakvlakken.
const nave = fromPlanes([[-19.17,-3.69],[7.43,-3.67],[7.46,7.53],[-18.83,7.71]],navePlanes);
const choir = fromPlanes([[6.72,-4.29],[19.31,-4.29],[22.14,-3.20],[24.05,-.40],
  [24.06,3.17],[21.84,5.85],[18.99,6.73],[6.71,6.79]],
  [...navePlanes,[-.912,-1.003,36.12],[-.87,1.008,33.051],[-1.31,-.051,42.532]]);
const southAisle = fromPlanes([[-21.32,-8.60],[6.79,-8.60],[7.58,-4.45],
  [6.82,-2.62],[-17.44,-2.57],[-20.66,-6.03]],
  [[-.005,.818,15.339],[1.015,.110,32.018],[.17,.905,18.845]]);
const northAisle = fromPlanes([[-21.09,6.69],[6.79,6.31],[6.79,10.91],[-21.06,10.91]],
  [[-.01,-.717,16.313],[.565,-.603,26.097]]);
const northWest = fromPlanes([[-23.55,4.37],[-18.73,4.28],[-17.88,7.86],[-17.84,10.91],
  [-21.06,10.91],[-23.55,8.37]],[[1.007,-.088,31.813],[.565,-.603,26.097],[-.01,-.717,16.543]]);
const southWest = fromPlanes([[-23.55,-5.94],[-21.35,-8.60],[-18.43,-8.60],
  [-18.25,-2.18],[-23.55,-2.18]],[[1.015,.110,32.018],[.17,.905,18.845]]);
const southChapel = fromPlanes(rect(-9.24,-8.60,-2.95,-3.23),
  [[1.822,-.121,23.801],[-1.86,-.033,2.337]]);
const northChapel = fromPlanes(rect(-9.18,5.40,-2.91,10.91),
  [[1.624,.044,22.974],[-1.719,-.001,3.559]]);

// Het noordelijke koorbijgebouw heeft een puntgevel; de consistorie aan de markt een schilddak.
const choirNorth = fromPlanes(rect(14.20,6.52,18.99,12.50),
  [[1.375,-.019,-12.311],[-1.364,.03,32.79]]);
const consistory = fromPlanes([[6.69,-8.59],[17.59,-8.59],[17.59,-4.23],[7.12,-4.24]],
  [[.004,-1.151,-.668],[.013,1.291,16.488],[-1.123,.021,23.971],[1.208,.056,-3.703]]);
const marketPortal = fromPlanes([[-7.50,-8.49],[-8.52,-10.48],[-7.67,-12.09],
  [-7.68,-12.75],[-4.33,-12.71],[-3.51,-10.53],[-4.43,-8.49]],[[0,.013,5.372]]);
const portalPediment = fromPlanes(rect(-7.71,-12.79,-4.33,-12.13),
  [[1.006,0,11.50],[-.98,0,-.43],[0,0,5.49]]);

// De vierkante westtoren draagt een houten achtkant en een geribde spits uit 1925.
const towerX = -20.24;
const towerY = 1.11;
function octagon(radius, shift = 0) {
  const corner = radius*(Math.sqrt(2)-1);
  const x = towerX + shift;
  const y = towerY;
  return [[x-radius,y-corner],[x-corner,y-radius],[x+corner,y-radius],[x+radius,y-corner],
    [x+radius,y+corner],[x+corner,y+radius],[x-corner,y+radius],[x-radius,y+corner]];
}
const tower = loft([
  [base+groundNap,rect(-23.55,-2.82,-16.95,4.62)],
  [10.80,rect(-23.55,-2.81,-16.93,4.60)],
  [11.36,rect(-23.45,-2.70,-17.01,4.47)],
  [21.72,rect(-23.45,-2.70,-17.01,4.47)],
]);
const shoulder = loft([
  [20.82,rect(-23.38,-2.62,-17.09,4.37)],
  [21.21,rect(-23.66,-2.90,-16.81,4.65)],
  [22.47,rect(-23.66,-2.90,-16.81,4.65)],
  [22.66,rect(-23.55,-2.79,-16.92,4.54)],
]);
const drum = loft([[22.14,octagon(2.07)],[24.72,octagon(2.08)],[25.83,octagon(2.21)]]);
const lantern = loft([[25.35,octagon(2.11,-.012)],[25.66,octagon(2.23,-.012)],
  [28.58,octagon(2.23,-.012)]]);
const cornice = loft([[28.22,octagon(2.15,.023)],[28.68,octagon(2.48,.023)],
  [28.85,octagon(2.43,.023)]]);
const spire = loft([[28.61,octagon(2.33)],[30.25,octagon(1.63)],
  [34.59,octagon(.35)],[spireNap,[[-20.23,1.15]]]]);

function pilaster([x,y],[nx,ny],width,depth,top) {
  const face = (along,reach) => [x+nx*reach-ny*along,y+ny*reach+nx*along];
  return prism([face(-width/2,-.37),face(width/2,-.37),face(width/2,depth),
    face(-width/2,depth)],base,z(top));
}
const pilasters = [
  pilaster([-23.55,-2.15],[-1,0],.93,.19,10.11),
  pilaster([-23.55,3.87],[-1,0],.94,.19,10.07),
  ...[-17.92,-13.68,-9.41,-2.84,1.68,6.46].map(x =>
    pilaster([x,10.91],[0,1],.96,.28,8.43)),
  ...[-17.60,-13.68,-9.31,-2.86,1.39,6.59].map(x =>
    pilaster([x,-8.60],[0,-1],.96,.28,8.43)),
  pilaster([21.84,5.85],[.52,.854],.93,.32,9.78),
  pilaster([24.021,3.213],[.894,.448],.91,.37,9.89),
  pilaster([24.05,-.40],[.89,-.456],.93,.36,9.77),
  pilaster([22.14,-3.20],[.518,-.855],.91,.29,9.58),
];

const cuts = [
  roman([-23.55,.91],[-1,0],1.80,1.03,4.02,1.01,.50),
  opening([-23.55,.91],[-1,0],2.65,4.75,6.94,8.24,.39),
  roman([-23.55,6.42],[-1,0],1.53,2.76,5.47,.84,.42),
  roman([-23.55,-4.14],[-1,0],1.53,2.76,5.38,.85,.42),
  roman([-6.0,-12.76],[0,-1],1.52,1.06,3.85,.30,.42),
  opening([-5.99,-8.60],[0,-1],2.72,5.66,9.06,11.21,.47),
  opening([-6.01,10.91],[0,1],2.65,3.62,8.68,10.83,.48),
  opening([23.99,1.37],[1,0],2.08,4.70,9.18,10.55,.53),
  opening([23.0,4.63],[.817,.577],1.93,4.77,9.25,10.59,.48),
  opening([23.11,-1.79],[.822,-.569],1.85,4.77,9.12,10.66,.47),
  opening([20.49,6.27],[.298,.955],1.76,4.75,8.94,10.21,.46),
  opening([20.52,-3.83],[.359,-.933],1.76,4.69,8.95,10.19,.47),
  opening([16.62,12.50],[0,1],1.63,3.13,6.15,7.22,.44),
];
for (const x of [-15.84,-11.59,-.84,3.85]) {
  for (const [y,side] of [[-8.60,-1],[10.91,1]]) {
    cuts.push(opening([x,y],[0,side],1.77,3.10,6.03,7.25,.44));
  }
}
for (const x of [8.44,11.89,15.09]) {
  cuts.push(opening([x,6.78],[0,1],1.79,3.47,8.22,9.60,.48));
  cuts.push(opening([x,-4.29],[0,-1],1.77,7.05,8.91,10.15,.49));
}
for (const x of [8.49,11.58,14.61]) {
  cuts.push(roman([x,-8.59],[0,-1],1.38,1.66,4.04,.14,.35));
}
for (const [p,n] of [
  [[-23.45,.90],[-1,0]],[[-17.03,.90],[1,0]],
  [[towerX,-2.68],[0,-1]],[[towerX,4.46],[0,1]],
]) {
  cuts.push(opening(p,n,1.16,15.05,16.82,18.16,.41));
  for (const u of [-2.30,-1.14,0,1.14,2.30]) {
    const [x,y]=p, [nx,ny]=n;
    cuts.push(roman([x-ny*u+nx*.17,y+nx*u+ny*.17],n,.66,21.39,21.71,.27,.39));
  }
}
const clocks = [];
for (let i=0;i<8;i++) {
  const phi=i*Math.PI/4;
  const normal=[Math.cos(phi),Math.sin(phi)];
  const p = [towerX+2.23*normal[0],towerY+2.23*normal[1]];
  cuts.push(roman(p,normal,1.30,26.11,27.30,.64,.54));
  if (i%2===0) {
    const dialPoint = [towerX+2.19*normal[0],towerY+2.19*normal[1]];
    const dial = Array.from({length:16},(_,index) => {
      const t=index*Math.PI/8;
      return [.615*Math.cos(t),25.06+.615*Math.sin(t)];
    });
    const rim = dial.map(([x,h]) => [.83*x,25.25+.83*(h-25.06)]);
    clocks.push(hull([...reliefProfile(dialPoint,normal,dial,-.21),
      ...reliefProfile(dialPoint,normal,rim,.081)]));
  }
}

const church = union([nave,choir,southAisle,northAisle,northWest,southWest,southChapel,northChapel,
  choirNorth,consistory,marketPortal,portalPediment,tower,shoulder,drum,lantern,cornice,spire,
  ...pilasters,...clocks]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Bodegraven)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25,-6],[-25,-3.5],[-25,-1],[-25,1.5],[-25,4],[-25,6.5],
    [-21.9,-10.2],[-19.4,-10.7],[-16.9,-10.7],[-14.4,-10.7],[-11.9,-10.7],[-9.4,-10.7],
    [-8.2,-14.2],[-5.7,-14.2],[-3.2,-13.4],[-.7,-10.5],[1.8,-10.5],[4.3,-10.5],
    [6.8,-10.5],[9.3,-10.5],[11.8,-10.5],[14.3,-10.5],[16.8,-10.5],[19.3,-8.3],
    [22.8,-5.3],[25.5,-2.8],[26.5,-.3],[26.5,2.2],[24.3,5.5],[20.7,8]],
  replacesBuildings:['NL.IMBAG.Pand.0497100000000541'],
  description:'Laatgotische driebeukige kerk met vijfzijdig koor, dwarskapellen, consistorie en westtoren met houten lantaarn.',
  realWorld:{address:'Oude Markt 1, Bodegraven',builtYearBAG:1674,rebuiltYear:1674,
    nationalMonuments:[9751,9752],bagFootprintM2:854.6,groundNapM:groundNap,naveRidgeNapM:18.43,
    highestAHN5NapM:36.127,spireApexNapM:spireNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9751',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/9752',
    'https://www.pge.nu/index.php/gebouwen/dorpskerk',
    'https://www.burgy.nl/nieuws/onderhoud-aan-de-dorpskerk-van-bodegraven',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Dorpskerk_in_Bodegraven',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0497100000000541',
    'https://www.ahn.nl/ahn-viewer'],
}});
