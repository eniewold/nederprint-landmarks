import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-josephkerk-utrecht';
const origin = [136482, 457011];
const angle = 72.05 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.70;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a, b, height]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(height) / length);
  }, prism(outline, base, z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap, upper], i) => {
    const [lowerNap, lower] = stations[i];
    return hull([...ring3(lower, z(lowerNap)), ...ring3(upper, z(upperNap))]);
  }));
}

function ring([x, y], radius, yFactor = 1) {
  return Array.from({ length: 8 }, (_, i) => {
    const angle = 2 * Math.PI * i / 8 + Math.PI / 8;
    return [x + radius * Math.cos(angle), y + yFactor * radius * Math.sin(angle)];
  });
}

function recess([x,y], [nx,ny], width, sill, shoulder, apex, depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.72*half,shoulder+.50*(apex-shoulder)],[0,apex],
    [-.72*half,shoulder+.50*(apex-shoulder)],[-half,shoulder]];
  const profile = (d,rise) => outline.map(([along,h]) =>
    [x + nx*d - ny*along, y + ny*d + nx*along, z(h+(h>shoulder-.45?rise:0))]);
  return hull([...profile(-depth,-.16),...profile(.32,depth+.30)]);
}

// Het middenschip en het aangehechte koor delen één doorlopende nok.
const mainRoof = [[-.004,1.694,25.536],[.002,-1.732,22.732]];
const nave = fromPlanes([[-26.07,-5.90],[-20.25,-6.14],[13.70,-6.28],[17.55,-6.16],
  [17.90,-5.86],[19.42,-5.88],[19.98,-5.64],[21.60,-3.96],[22.70,-2.61],[22.68,.88],[22.32,2.50],
  [20.27,3.98],[17.0,5.64],[12.10,6.04],[-10,5.8],[-22,5.44],[-24.55,4.35],[-26.015,4.24]],
  [...mainRoof,[-1.385,-.960,47.759],[-1.187,1.134,45.811],[-1.645,.023,53.081]]);

const streetFront = fromPlanes([[-26.17,-5.73],[-25.51,-5.93],[-24.70,-5.92],
  [-24.68,4.43],[-25.75,4.34],[-26.14,3.75]],
  [[0,1.68,25.66],[0,-1.72,22.83]]);

// De zijbeuken zijn lagere lessenaardaken aan weerszijden van het schip.
const eastAisle = fromPlanes([[-21.70,-8.60],[-20.98,-10.48],[-4.59,-10.43],
  [1.73,-10.48],[3.32,-8.82],[2.43,-5.59],[-20.92,-5.16]],
  [[0,.771,18.775],[0,0,14.48]]);
const westAisle = fromPlanes([[-21.43,4.90], [1.83,5.13], [1.35,8.85],[-10.89,8.64],
  [-10.89,9.63],[-20.81,9.83]],
  [[0,-.759,17.324],[0,0,14.47]]);

// Het dwarsschip behoudt de nok en de afgeschuinde buitendaken.
const transept = fromPlanes([[.48,-10.86],[2.94,-13.02],[9.20,-12.89],[11.54,-10.73],
  [11.77,-7.55],[11.44,6.9],[11.18,9.21],[9.43,11.06],[3.49,11.34],
  [.76,9.69],[.51,8.83]],
  [[1.701,.017,13.259],[-1.718,.028,35.362],[.01,1.665,37.023],[.022,-1.67,34.039]]);
const eastChapel = fromPlanes([[10.74,-8.78],[11.10,-10.57],[15.86,-10.77],[16.65,-9.98],
  [17.51,-7.95],[16.23,-5.57],[13.59,-5.22],[11.19,-5.56]],
  [[.001,2.349,39.256],[-.043,-2.288,2.122],[-2.033,1.125,58.945],[1.971,1.022,2.448]]);
const westChapel = fromPlanes([[11.03,4.32],[15.67,4.37],[18.12,8.49],[17.43,9.36],
  [13.71,10.96],[11.27,11.34]],
  [[.013,-2.266,34.319],[-2.264,-.005,51.21],[2.523,-.079,-14.605],[.018,2.443,4.102]]);

// Lage dienstruimtes en de sacristie aan de koorzijde.
const rearConnector = fromPlanes([[16.32,1.28],[22.68,.88],[23.56,1.24],[23.25,5.98],
  [21.54,8.63],[18.80,9.60],[17.28,7.22],[16.28,6.75],[15.81,4.05]], [[-.013,.008,5.896]]);
const sacristy = fromPlanes([[15.37,8.28],[18.96,5.80],[23.25,5.84],[23.84,6.13],
  [23.67,11.12],[23.34,12.76],[18.92,12.60],[16.18,11.47],[15.08,11.59]],
  [[-.025,-1.523,25.316],[.005,1.503,-1.241],[-1.576,.03,45.061],[1.36,-.138,-12.656]]);
const annexRoof = fromPlanes([[11.36,9.22],[16.73,9.40],[17.28,12.65],[17.62,17.25],[11.36,17.32]],
  [[1.055,-.016,-5.767],[-1.064,-.002,23.446],[0,0,8.87]]);
const farRoof = fromPlanes([[17.14,12.38],[23.56,12.54],[23.53,18.23],[17.58,18.20]],
  [[.841,-.005,-8.339],[.005,1.039,-7.488],[-.875,.005,26.992],[-.001,-1.047,25.509]]);
const link = fromPlanes([[15.47,11.28],[19.25,11.96],[23.55,11.89],[23.56,13.35],
  [19.10,13.51],[16.08,16.59],[15.50,16.53]], [[-.003,.096,2.959]]);

// Achtkantige traptoren en de lagere doopkapel naast de straatgevel.
const towerCentre = [-22.38,-7.20];
const towerFoot = [[-24.24,-7.64],[-23.94,-6.12],[-22.87,-5.31],[-21.33,-5.39],
  [-20.72,-6.71],[-20.96,-8.35],[-22.65,-9.16],[-23.88,-8.58]];
const shaftTop = [[-24.16,-7.73],[-23.91,-6.15],[-22.91,-5.34],[-21.42,-5.51],
  [-20.69,-6.68],[-20.94,-8.31],[-22.49,-9.03],[-23.84,-8.68]];
const tower = loft([[groundNap+base,towerFoot],[14.58,towerFoot],[15.88,shaftTop],
  [22.30,shaftTop],[22.64,shaftTop.map(([x,y])=>[towerCentre[0]+1.055*(x-towerCentre[0]),
    towerCentre[1]+1.055*(y-towerCentre[1])])],
  [23.94,ring(towerCentre,1.42)],[27.58,ring(towerCentre,.86)],
  [30.10,ring(towerCentre,.40)],[33.65,[[-22.36,-7.25]]]]);
const baptistryFoot = [[-25.10,6.18],[-24.56,4.43],[-23.12,3.91],[-21.46,4.90],
  [-20.89,6.42],[-21.73,8.40],[-23.21,8.57],[-24.56,7.89]];
const baptistry = loft([[groundNap+base,baptistryFoot],[10.78,baptistryFoot],
  [16.12,[[-22.52,6.08]]]]);

// Steunberen lopen uit op schuine afdekkingen. De voorste twee pijlers
// gaan vrijwel tot de schouders van de straatgevel.
function buttress(point, normal, width, reach, lowTop, highTop) {
  const [x,y]=point;
  const [nx,ny]=normal;
  const profile = (d, h) => [-width/2,width/2].map(w =>
    [x + nx*d - ny*w,y + ny*d + nx*w,z(h)]);
  return hull([...profile(-.31,groundNap+base),...profile(reach,groundNap+base),
    ...profile(-.31,highTop),...profile(reach,lowTop)]);
}
const supports = [];
for (const x of [-20.54,-15.08,-9.51,-4.23]) {
  supports.push(buttress([x,-10.26],[0,-1],.79,x===-4.23?.98:1.19,9.16,11.08));
}
for (const x of [-9.55,-4.08]) {
  supports.push(buttress([x,8.54],[0,1],.77,1.06,9.04,10.76));
}
for (const [x,y,s] of [[3.11,-12.59,-1],[9.44,-12.59,-1],[3.13,11.00,1],[9.39,11.04,1],[16.36,-10.48,-1]]) {
  supports.push(buttress([x,y],[0,s],.87,1.15,13.90,15.95));
}
for (const [x,y,normal] of [[19.48,-5.54,[.53,-.85]],[22.43,-2.74,[.94,-.34]]]) {
  supports.push(buttress([x,y],normal,.81,.96,14.55,16.20));
}
for (const y of [-5.91,4.16]) {
  const p = [[-26.55,y],[-26.04,y-.61],[-25.39,y],[-25.99,y+.60]];
  supports.push(loft([[groundNap+base,p],[18.18,p],[20.24,[[-25.96,y]]]]));
}
supports.push(loft([[22.88,rect(-26.02,-1.49,-25.04,-.13)],[25.55,rect(-26.19,-1.50,-25.03,-.12)],
  [26.62,[[-25.62,-.81]]]]));

// Kleine vaste dakkapellen aan de oostzijde van het hoge schip.
for (const x of [-15.48,-7.18]) {
  supports.push(loft([[14.06,rect(x-.63,-6.04,x+.63,-4.49)],[18.71,rect(x-.54,-4.92,x+.54,-3.97)],
    [19.55,[[x,-4.37]]]]));
}

const cuts = [
  recess([-26.14,-.86],[-1,0],4.64,7.32,14.38,17.10,.64),
  recess([-26.14,-.86],[-1,0],2.65,2.02,4.82,6.28,.67),
  recess([-26.12,-4.02],[-1,0],.78,8.73,13.11,14.18,.32),
  recess([-26.12,2.36],[-1,0],.78,8.73,13.11,14.18,.32),
  recess([-26.12,-.86],[-1,0],1.22,18.40,21.02,22.43,.34),
  recess([6.43,-12.83],[0,-1],3.54,5.80,12.28,14.63,.66),
  recess([6.37,11.21],[0,1],3.56,5.70,12.16,14.57,.65),
  recess([22.68,-.91],[1,0],2.15,8.44,17.17,19.08,.54),
];
for (const x of [-17.79,-12.24,-6.75,-1.55]) {
  cuts.push(recess([x,-10.42],[0,-1],2.37,4.25,8.79,10.32,.56));
}
for (const x of [-17.22,-12.75,-7.22,-1.55]) {
  cuts.push(recess([x,x< -10.87?9.71:8.61],[0,1],2.06,4.25,8.93,10.18,.52));
}
for (const [p,n] of [[[4.30,-12.93],[0,-1]],[[8.18,-12.93],[0,-1]],
  [[4.29,11.23],[0,1]],[[8.23,11.23],[0,1]],
  [[14.11,-10.78],[0,-1]],[[13.44,10.55],[0,1]]]) {
  cuts.push(recess(p,n,1.28,5.51,11.45,12.78,.41));
}
for (const [i,a] of shaftTop.entries()) {
  const b = shaftTop[(i+1)%shaftTop.length];
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  cuts.push(recess(mid,[-dy/length,dx/length],Math.min(.94,.62*length),16.65,20.55,21.30,.35));
}
cuts.push(recess([-25.08,6.80],[-1,0],1.15,4.73,8.17,9.48,.41));

const church = union([nave,streetFront,eastAisle,westAisle,transept,eastChapel,westChapel,
  rearConnector,sacristy,annexRoof,farRoof,link,tower,baptistry,...supports])
  .subtract(union(cuts)).simplify(.00008);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'St. Josephkerk (Utrecht)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-28.8,-8],[-29,-4],[-28.5,0],[-28,4],[-26.7,8],[-23,-13],
    [-18,-14],[-13,-14],[-8,-14],[-3,-14],[2,-16],[6,-17],[11,-16],[15,-14],[20,-11],
    [23,-7],[25,-3],[26,1],[26,5],[26,9],[26,14]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000044509'],
  description:'Neogotische kruiskerk uit 1901 met hoge westgevel, achtkantige traptoren, lagere zijbeuken en schilddaken van het dwarsschip.',
  realWorld:{address:'Draaiweg 44, Utrecht', architect:'Gerardus Adrianus Ebbers',builtYear:1901,
    groundNapM:groundNap,naveRidgeNapM:24.18,towerRoofNapM:33.65,highestAHN5NapM:33.96},
  sources:['https://www.katholiekutrecht.nl/geloofsgemeenschappen/joseph/algemeen/',
    'https://molenbeek.nl/actueel/de-sint-josephkerk-verkocht',
    'https://www.duic.nl/cultuur/cultuur/15652/draaiwegkerk-einde-van-krachtig-katholiek-leven',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000044509',
    'https://www.ahn.nl/ahn-viewer'],
}});
