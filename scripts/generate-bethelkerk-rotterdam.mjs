import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'bethelkerk-rotterdam';
const origin = [91842, 433915];
const angle = -17.12 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.85;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(46)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Langskap en de lagere verhoogde muren van beide zijbeuken.
const nave = fromPlanes([[-18.115,-4.04],[-17.04,-6.12],[-3.14,-6.12],[2.43,-1.03],
  [2.45,2.13],[-3.08,7.10],[-17.33,7.19],[-17.19,5.755],[-18.106,5.784]],
  [[.001,.998,14.67],[-.001,-1.016,15.725]]);
const southAisle = fromPlanes([[-17.46,-8.044],[-3.06,-7.849],[-2.97,-5.64],[-16.38,-5.65]],
  [[-.005,.123,9.513]]);
const northAisle = fromPlanes([[-16.57,6.83],[-3.13,6.83],[-3.08,8.936],[-6.74,8.95],
  [-15.79,8.874]],[[.010,-.068,9.191]]);
const frontPorch = fromPlanes([[-17.92,7.50],[-17.45,6.92],[-15.46,6.91],[-15.34,8.94],
  [-15.74,9.492]],[[.699,-.668,22.723],[-.01,0,6.255]]);

// Breed dwarsschip. Aan de straat eindigt de kap in het verhoogde zijfront.
const transept = fromPlanes([[-3.24,-11.777],[8.65,-11.777],[9.85,12.95],[-3.242,12.851]],
  [[1.036,.003,11.92],[-1.034,-.007,18.552],[.014,.72,21.706],[-.001,-.774,23.223]]);
const backRoof = fromPlanes([[3.09,-2.31],[8.35,-4.86],[12.68,-4.969],[15.42,-4.50],
  [15.66,-2.70],[16.27,-2.70],[16.11,-1.33],[17.182,-1.268],[17.08,.734],
  [16.30,.716],[16.02,7.807],[9.51,7.523],[3.108,2.22]],
  [[.012,1.033,14.699],[.007,-1.055,15.844],[-1.018,.004,25.042]]);
const southRear = fromPlanes([[8.21,-11.776],[17.611,-11.776],[17.343,-3.499],
  [16.251,-3.579],[16.158,-2.431],[15.43,-2.63],[12.67,-4.71],[8.19,-4.56]],
  [[-.027,.002,10.079]]);
const upperNorthRear = fromPlanes([[9.46,7.05],[13.62,7.02],[14.12,7.30],[9.51,10.13]],
  [[-.031,-.036,7.134]]);
const northRear = fromPlanes([[9.66,9.97],[13.89,7.193],[16.03,7.738],[16.07,12.984],[9.81,12.943]],
  [[.039,.047,2.766]]);
const eastWing = fromPlanes([[15.7,12.977],[16.229,.521],[18.485,.747],[20.695,2.584],
  [19.914,14.803],[18.129,16.970],[15.882,16.952],[16.074,12.977]],
  [[-.007,-.005,1.918]]);
const northwestWing = fromPlanes([[-15.92,8.79],[-6.73,8.83],[-7.003,13.871],[-14.752,14.092]],
  [[-.03,.009,1.026]]);

function buttress([x,y],[nx,ny],width,depth,nap) {
  const edge = (out,half,nt)=>[
    [x+out*nx-half*ny,y+out*ny+half*nx,nt],
    [x+out*nx+half*ny,y+out*ny-half*nx,nt],
  ];
  return hull([...edge(-.32,width*.5,base),...edge(depth,width*.53,base),
    ...edge(-.29,width*.46,z(nap)),...edge(depth*.96,width*.40,z(nap-depth*.95))]);
}
const piers = [];
for (const x of [-16.995,-13.379,-10.045,-6.679]) {
  piers.push(buttress([x,-7.864],[0,-1],.91,.558,8.48));
}
for (const y of [-1.322,2.426]) {
  piers.push(buttress([-18.092,y],[-1,0],.92,.557,8.26));
}
piers.push(buttress([-6.65,8.945],[0,1],.91,.53,8.44),
  buttress([-17.22,-7.998],[0,-1],1.02,.459,8.66));

// Zuidwestelijke bakstenen toren met vier rondboogtoppen aan de voet van de naaldspits.
const towerX = -18.925, towerY = -6.039;
function shaft(hx,hy) {
  return rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
}
function octagon(radius) {
  return Array.from({length:8},(_, i)=>{
    const a=i*Math.PI/4+Math.PI/8;
    return [towerX+radius*Math.cos(a),towerY+radius*Math.sin(a)];
  });
}
const towerBottom = [[-20.999,-8.469],[-20.431,-8.455],[-20.447,-8.040],[-17.291,-8.040],
  [-16.777,-7.739],[-16.48,-6.06],[-16.56,-4.37],[-17.69,-4.255],[-18.087,-3.702],[-20.998,-3.806]];
const tower = loft([
  [groundNap+base,towerBottom],[8.72,towerBottom],[9.42,shaft(2.01,2.265)],
  [19.72,shaft(1.965,2.157)],[21.03,shaft(1.974,2.183)],[21.52,shaft(2.022,2.224)],
]);
const towerGables = [
  fromPlanes(shaft(1.979,2.155),[[.52,0,33.18],[-.52,0,13.50],
    [1.50,0,52.26],[-1.50,0,-4.43]]),
  fromPlanes(shaft(1.948,2.181),[[0,.54,26.569],[0,-.54,20.054],
    [0,1.28,31.54],[0,-1.28,16.09]]),
];
const apexNap = 39.38;
const towerSpire = loft([
  [20.95,octagon(2.103)],[23.58,octagon(1.822)],[27.73,octagon(1.326)],
  [33.20,octagon(.662)],[37.99,octagon(.179)],[apexNap,[[-19.08,-5.95]]],
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth,pointed=true) {
  const r=width/2;
  const curve=pointed ? [[r,shoulder],[.70*r,shoulder+.61*rise],[.33*r,shoulder+.90*rise],
    [0,shoulder+rise],[-.33*r,shoulder+.90*rise],[-.70*r,shoulder+.61*rise],[-r,shoulder]] :
    Array.from({length:9},(_,i)=>{
      const a=i*Math.PI/8;
      return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
    });
  const outline=[[-r,sill],[r,sill],...curve];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.76 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.53)]);
}


const recesses = [
  arch([-20.991,-5.892],[-1,0],1.98,-.25,1.58,.65,.43,false),
  arch([-20.989,-5.932],[-1,0],.96,5.44,9.58,.62,.40,false),
  arch([-18.119,.815],[-1,0],2.42,-.22,2.09,1.10,.49,false),
  arch([-18.112,.787],[-1,0],1.31,5.02,11.56,1.01,.57,false),
  arch([-18.111,2.78],[-1,0],1.08,5.85,9.83,.56,.45,false),
  arch([-18.114,-1.26],[-1,0],1.12,5.85,9.86,.59,.45,false),
  arch([-.65,-11.765],[0,-1],1.55,-.26,1.58,.55,.44,false),
  arch([3.156,-11.765],[0,-1],1.19,4.52,11.19,.73,.47,false),
  arch([1.397,-11.768],[0,-1],.98,4.57,9.95,.58,.47,false),
  arch([4.923,-11.767],[0,-1],.98,4.54,9.93,.62,.47,false),
  arch([-3.24,-9.64],[-1,0],1.20,5.35,6.18,.54,.42,false),
  arch([-.38,12.87],[0,1],1.49,-.23,1.53,.61,.41,false),
  arch([3.174,12.891],[0,1],1.31,4.45,10.83,.84,.42,false),
  arch([1.294,12.88],[0,1],1.01,4.51,9.38,.56,.40,false),
  arch([5.056,12.913],[0,1],1.01,4.48,9.37,.57,.40,false),
];
for (const [x,y,nx,ny] of [
  [-20.88,-6.039,-1,0],[-16.966,-6.039,1,0],[-18.925,-8.194,0,-1],[-18.925,-3.88,0,1],
]) {
  recesses.push(arch([x,y],[nx,ny],1.23,17.41,20.52,1.10,.59,false),
    arch([x,y],[nx,ny],.93,11.77,12.61,.22,.33,false));
}
for (const x of [-15.03,-11.711,-8.334,-4.994]) {
  for (const shift of [-.65,.65]) {
    recesses.push(arch([x+shift,-7.863],[0,-1],.91,4.53,7.49,.47,.44,false),
      arch([x+shift,-7.862],[0,-1],.91,.46,2.89,.37,.36,false));
  }
}
for (const x of [-13.84,-10.54,-7.73,-5.01]) {
  recesses.push(arch([x,8.913],[0,1],1.13,3.98,7.21,.56,.47,false));
}
for (const x of [10.26,12.82,15.199]) {
  recesses.push(arch([x,-11.765],[0,-1],1.02,.44,2.52,.42,.41,false));
}

const church = union([nave,southAisle,northAisle,frontPorch,transept,backRoof,southRear,upperNorthRear,
  northRear,eastWing,northwestWing,...piers,tower,...towerGables,towerSpire])
  .subtract(union(recesses)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Bethelkerk (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-23.44,-9.56],[-24.16,-6.87],[-23.86,-3.68],[-22.84,-.74],
    [-21.39,2.13],[-21.45,5.17],[-20.2,8.51],[-18.58,11.21],[-17.85,13.43],
    [-15.92,16.53],[-12.51,16.42],[-9.14,16.45],[-6.02,16.39],[-2.44,15.73],
    [.76,15.95],[3.95,15.96],[7.07,15.86],[10.23,15.90],[13.22,15.57],[15.32,19.01],
    [18.4,19.54],[21.8,17.88],[23.16,14.85],[23.21,11.36],[23.36,8.07],[23.29,4.47],
    [23.38,1.27],[21.49,-1.52],[19.9,-4.51],[20.14,-7.64],[20.36,-11.12],
    [18.79,-14.4],[15.56,-14.24],[12.49,-14.37],[9.21,-14.3],[6.06,-14.33],
    [2.89,-14.38],[-.33,-14.32],[-3.89,-13.5],[-5.7,-10.65],[-9.1,-10.65],
    [-12.41,-10.6],[-15.41,-10.65],[-18.75,-10.61],[-21.75,-10.88]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000611197'],
  description:'Gereformeerde kerk van Tjeerd Kuipers in Oud-Charlois met bakstenen hoekklokkentoren, vier rondboogtoppen, leien naaldspits en dwarskap.',
  realWorld:{address:'Boergoensevliet 24 / Portlandstraat 57, Rotterdam',architect:'Tjeerd Kuipers',
    builtYearBAG:1909,openedYear:1910,bagFootprintM2:860.7,groundNapM:groundNap,naveRidgeNapM:15.19,
    transeptRidgeNapM:15.32,spireApexNapM:apexNap,highestAHN5NapM:39.481},
  sources:['https://www.bethelkerkcharlois.nl/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0152.php',
    'https://commons.wikimedia.org/wiki/Category:Bethelkerk_(Oud-Charlois)',
    'https://www.archimon.nl/architects/tjkuipers.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000611197',
    'https://www.ahn.nl/ahn-viewer'],
}});
