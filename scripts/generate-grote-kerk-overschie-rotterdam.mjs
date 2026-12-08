import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-overschie-rotterdam';
const origin = [88485, 439406];
const angle = 14.22 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.18;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(58)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Langskap van het kerkschip met een vlakkere doorsnede ter hoogte van de viering.
const westNave = fromPlanes([[-20.126,-15.026],[-7.717,-15.013],[-7.417,17.177],
  [-10.199,17.177],[-10.711,10.546],[-20.089,10.218]],
  [[.004,.890,19.283],[-.002,-.872,23.239]]);
const centreNave = fromPlanes([[-7.796,-12.695],[9.558,-12.695],[9.699,-1.055],[10.025,2.4],[9.551,17.184],[-7.444,17.181]],
  [[0,.662,19.585],[.006,-.657,22.674]]);
const eastNave = fromPlanes([[9.486,-15.009],[12.566,-15.007],[12.575,-8.786],
  [13.026,-8.781],[13.016,13.414],[12.855,17.194],[9.482,17.19]],
  [[.004,.89,19.281],[.020,-.877,23.145]]);

const southTransept = fromPlanes([[-7.805,-13.460],[9.614,-13.463],[9.639,-.997],
  [-7.495,-.998]],[[.671,-.024,16.128],[-.667,-.022,17.548]]);
const northTransept = fromPlanes([[-7.459,-1.088],[9.686,-1.084],[9.534,17.187],
  [-7.493,17.176]],[[.673,.025,15.979],[-.671,.025,17.395]]);
const southGallery = fromPlanes([[-8.462,-15.013],[9.091,-15.008],[9.106,-12.49],
  [2.609,-12.17],[-7.69,-12.40]],[[ -.004,.580,13.355]]);
const northWestAisle = fromPlanes([[-20.091,9.94],[-10.691,10.18],[-10.165,17.177],[-10.552,17.177],
  [-10.552,13.487],[-20.088,13.499]],[[.0,-.849,17.251]]);
const northPorch = fromPlanes([[-2.906,16.78],[4.90,16.78],[4.899,19.617],
  [-2.872,19.606]],[[-.001,-.516,14.713]]);
const northEastPorch = fromPlanes([[12.763,10.43],[17.263,10.43],[17.263,13.45],
  [14.897,13.514],[14.881,17.201],[12.762,17.195]],[
  [-.474,-.024,12.213],[.014,-.395,9.805],
]);

// Lager oostelijk kerkdeel met naar buiten afgeschilde kap en een eigen middenfront.
const eastHall = fromPlanes([[12.404,-6.40],[22.701,-6.401],[22.694,10.431],[12.408,10.431]],[
  [-.004,.878,16.026],[-.008,-.874,20.286],[-.865,-.002,30.471],
]);
const eastGable = fromPlanes([[17.49,-3.22],[22.700,-3.218],[22.694,8.094],[17.486,8.092]],[
  [.048,.899,12.578],[.044,-.894,16.976],
]);
const eastNorthRoom = fromPlanes([[17.076,9.992],[22.694,9.994],[22.691,13.5],
  [17.075,13.510]],[[.003,-.849,17.197]]);
const eastSouthRoom = fromPlanes([[12.569,-8.799],[22.701,-8.765],[22.701,-6.178],
  [12.574,-6.106]],[[.001,.341,7.855]]);
const eastSouthGable = fromPlanes([[19.042,-8.785],[22.702,-8.765],[22.701,-6.214],
  [19.530,-6.198]],[[-.002,.791,12.861]]);

function buttress([x,y],[nx,ny],width,depth,nap,taper=.73) {
  const edge = (out,half,nt)=>[
    [x+out*nx-half*ny,y+out*ny+half*nx,nt],
    [x+out*nx+half*ny,y+out*ny-half*nx,nt],
  ];
  return hull([...edge(-.32,width*.5,base),...edge(depth,width*.53,base),
    ...edge(-.26,width*.46,z(nap)),...edge(depth*taper,width*.40,z(nap-depth*.95))]);
}
const piers = [
  buttress([-20.071,-13.974],[-1,0],1.29,.40,12.27),
  buttress([-19.043,-14.964],[0,-1],1.26,.43,12.54),
  buttress([-11.405,-14.963],[0,-1],1.25,.39,11.67),
  buttress([-20.060,-5.644],[-1,0],1.21,.38,10.86),
  buttress([12.53,-14.235],[1,0],1.14,.36,9.55),
  buttress([12.49,16.15],[1,0],1.12,.42,8.79),
  buttress([-9.485,16.973],[0,1],1.06,.30,7.68),
  buttress([21.88,13.448],[0,1],1.05,.26,7.13),
];

const towerX = -14.968, towerY = -9.948;
const shaft = (hx,hy) => rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
function octagon(radius) {
  return Array.from({length:8},(_, i)=>{
    const a=i*Math.PI/4+Math.PI/8;
    return [towerX+radius*Math.cos(a),towerY+radius*Math.sin(a)];
  });
}

// De bakstenen toren heeft gelede muren, een bordes en vier stenen hoekpinakels.
const shaftBody = loft([
  [groundNap+base,shaft(5.15,5.076)],[11.52,shaft(5.115,5.072)],
  [11.84,shaft(5.175,5.12)],[12.28,shaft(5.104,5.052)],
  [17.25,shaft(5.092,5.037)],[17.68,shaft(5.173,5.117)],[18.00,shaft(5.085,5.025)],
  [26.80,shaft(5.062,5.014)],[27.87,shaft(5.192,5.135)],[28.24,shaft(5.140,5.072)],
  [29.21,shaft(5.102,5.054)],[29.43,shaft(5.116,5.062)],
]);
const pinnacles = [];
for (const x of [-19.580,-10.370]) {
  for (const y of [-14.483,-5.406]) {
    const post = half => rectangle(x-half,x+half,y-half,y+half);
    pinnacles.push(loft([[28.92,post(.47)],[30.80,post(.44)],[31.12,post(.50)],
      [31.42,post(.37)],[32.60,[[x+.018,y+.011]]]]));
  }
}

// Welse helm met klokvoet, onderste ui, lantaarn en de kleinere ui die in een naald uitloopt.
const clockBase = loft([
  [28.85,octagon(3.355)],[30.25,octagon(3.19)],[32.34,octagon(2.84)],
  [34.35,octagon(2.38)],[35.55,octagon(2.12)],
]);
const lowerBulb = loft([
  [35.34,octagon(2.08)],[35.93,octagon(2.35)],[36.67,octagon(2.82)],
  [37.59,octagon(2.92)],[38.44,octagon(2.78)],[39.30,octagon(2.38)],
  [40.35,octagon(1.59)],[41.39,octagon(1.36)],
]);
const lantern = loft([
  [41.09,octagon(1.365)],[41.73,octagon(1.325)],[43.95,octagon(1.335)],
  [44.39,octagon(1.410)],[44.61,octagon(1.378)],
]);
const apexNap = 53.82;
const upperBulb = loft([
  [44.45,octagon(1.339)],[45.09,octagon(1.62)],[45.89,octagon(1.735)],
  [46.79,octagon(1.50)],[47.56,octagon(.949)],[48.17,octagon(.595)],
  [49.56,octagon(.388)],[51.23,octagon(.296)],[apexNap,[[-15.116,-9.913]]],
]);
const bellDormers = [];
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const baseRing = (distance,half) => [
    [towerX+nx*distance-ny*half,towerY+ny*distance+nx*half],
    [towerX+nx*distance+ny*half,towerY+ny*distance-nx*half],
  ];
  bellDormers.push(hull([
    ...ring3(baseRing(1.91,.54),z(37.40)),...ring3(baseRing(2.40,.53),z(38.26)),
    ...ring3(baseRing(2.43,.47),z(39.16)),...ring3(baseRing(2.42,.23),z(39.60)),
    ...ring3(baseRing(2.02,.52),z(39.43)),
  ]));
}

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
  arch([-15.053,-15.021],[0,-1],2.42,1.30,3.54,1.48,.68),
  arch([-16.667,-15.021],[0,-1],.91,2.25,4.23,.56,.40),
  arch([-13.456,-15.021],[0,-1],.91,2.26,4.24,.55,.41),
  arch([-20.109,-12.824],[-1,0],1.14,2.83,6.52,.62,.49),
  arch([-20.108,-8.575],[-1,0],.93,4.21,6.56,.60,.48),
  arch([-20.105,-8.573],[-1,0],.93,8.49,10.34,.59,.47),
  arch([-20.104,-8.568],[-1,0],.93,12.72,14.62,.55,.46),
  arch([-20.097,2.29],[-1,0],3.02,6.73,15.54,1.81,.68),
  arch([-20.096,8.393],[-1,0],1.72,1.33,3.16,1.02,.55),
  arch([1.019,19.607],[0,1],2.05,1.31,3.37,1.01,.57),
  arch([-1.073,19.606],[0,1],.96,2.26,3.08,.56,.41),
  arch([3.183,19.614],[0,1],.96,2.27,3.09,.57,.41),
  arch([1.077,17.185],[0,1],3.95,6.44,11.31,1.75,.65),
  arch([10.493,17.197],[0,1],1.87,6.18,10.17,1.36,.51),
  arch([22.697,2.394],[1,0],3.21,4.05,11.26,1.46,.63),
  arch([22.695,11.989],[1,0],1.37,1.34,3.89,.89,.53),
  arch([22.701,-7.19],[1,0],1.47,1.34,4.18,.88,.51),
  arch([.533,-15.012],[0,-1],1.73,1.3,3.16,.81,.48),
];
for (const x of [-18.89,-17.57,-16.24,-14.91,-13.57,-12.26]) {
  const edgeY = 10.218+(x+20.089)*.0350;
  recesses.push(arch([x,edgeY],[0,1],.94,10.23,12.58,.62,.44));
}
for (const x of [-6.051,-4.543,-3.037,-1.544,2.587,4.081,5.57,7.061]) {
  recesses.push(arch([x,-15.011],[0,-1],.91,1.92,3.31,.45,.34));
}
for (const x of [-4.18,-2.62,-1.063,.493,2.047,3.602,5.159,6.716]) {
  const top = 14.80-Math.abs(x-1.09)*.59;
  recesses.push(arch([x,-13.460],[0,-1],.91,top-1.29,top,.43,.28));
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const r = nx ? 5.052 : 5.005;
  const point = [towerX+r*nx,towerY+r*ny];
  recesses.push(arch(point,[nx,ny],2.21,19.44,24.30,1.28,.68));
  for (const shift of [-1.77,1.77]) {
    recesses.push(arch([point[0]-ny*shift,point[1]+nx*shift],[nx,ny],.93,13.26,15.13,.37,.31));
  }
  const lampFace = [towerX+nx*1.231,towerY+ny*1.231];
  recesses.push(arch(lampFace,[nx,ny],.96,42.01,43.68,.37,.32,false));
}
for (const side of [-1,1]) {
  const clockFace = [towerX+side*2.52,towerY];
  recesses.push(arch(clockFace,[side,0],1.69,30.78,32.01,.89,.34,false));
}

const church = union([westNave,centreNave,eastNave,southTransept,northTransept,southGallery,
  northWestAisle,northPorch,northEastPorch,eastHall,eastGable,eastNorthRoom,eastSouthRoom,
  eastSouthGable,...piers,shaftBody,...pinnacles,clockBase,lowerBulb,lantern,upperBulb,...bellDormers])
  .subtract(union(recesses)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Grote Kerk Overschie (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.97,-15.12],[-23.09,-11.91],[-23.31,-8.66],[-23.10,-5.43],
    [-23.08,-2.11],[-23.02,1.13],[-23.18,4.32],[-23.00,7.67],[-23.08,11.19],[-21.74,16.31],
    [-18.51,16.40],[-15.17,16.40],[-12.42,16.72],[-11.99,19.84],[-8.51,19.99],
    [-5.37,19.95],[-4.3,22.38],[-1.28,22.6],[2.10,22.6],[5.50,22.27],[7.09,20.0],
    [10.47,19.81],[13.87,19.96],[17.27,19.66],[18.28,16.36],[21.52,16.46],[24.8,15.51],
    [25.64,11.87],[25.71,8.49],[25.70,5.08],[25.62,1.66],[25.64,-1.85],[25.62,-5.29],
    [25.13,-9.37],[22.00,-11.76],[18.73,-11.82],[15.42,-12.05],[15.49,-16.99],
    [11.82,-18.04],[8.46,-18.05],[5.11,-18.04],[1.71,-18.05],[-1.74,-18.06],
    [-5.17,-18.04],[-8.56,-18.05],[-11.94,-18.06],[-15.34,-18.05],[-18.79,-18.06]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000660220'],
  description:'Neogotische kruiskerk met lage galerijen en bakstenen zuidwesttoren, bekroond door een koperen Welse helm met dubbele ui.',
  realWorld:{address:'Overschiese Dorpsstraat 95, Rotterdam',architect:'Barend Hooijkaas jr.',
    builtYearBAG:1900,churchMonumentNumber:527171,towerMonumentNumber:32932,bagFootprintM2:1270.1,
    groundNapM:groundNap,naveRidgeNapM:21.39,transeptRidgeNapM:17.12,spireApexNapM:apexNap,
    highestAHN5NapM:54.995},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/527171',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/32932',
    'https://omdrotterdam.nl/monument/grote-kerk-overschie/',
    'https://commons.wikimedia.org/wiki/Category:Grote_Kerk_(Overschie)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000660220',
    'https://www.ahn.nl/ahn-viewer'],
}});
