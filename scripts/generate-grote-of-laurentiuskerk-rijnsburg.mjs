import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-of-laurentiuskerk-rijnsburg';
const origin = [90462, 467237];
const angle = 8.5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.64;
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

// De snijlijnen van de twee langsdakvlakken en de drie schilden begrenzen het hoge koordak.
const choirWalls = [[6.92,-7.91],[8.93,-7.91],[15.039,-2.548],[15.072,4.569],
  [9.123,10.709],[6.92,10.709]];
const navePlanes = [[-.001,-1.37,18.899],[-.006,1.398,15.678]];
const nave = fromPlanes(rectangle(-11.49,8.65,-5.30,7.02),[
  ...navePlanes,[1.382,.004,32.425],[-1.356,.545,25.768],[-1.021,-.905,25.003],
]);

const westNorth = [[-11.961,9.914],[-11.935,6.608],[-11.229,6.682],[-11.232,.778],
  [-3.23,.778],[-3.566,9.933]];
const northAisle = fromPlanes(westNorth,[[-.002,-.696,14.711]]);
const southAisle = fromPlanes([[-11.222,-7.606],[-7.27,-7.598],[-7.27,-7.84],[2.12,-7.84],
  [2.12,1.06],[-11.235,1.06]],[[-.004,.858,13.992]]);

const northTransept = fromPlanes([[-3.566,4.02],[9.128,4.02],[9.152,16.267],[-3.182,16.303],
  [-3.519,15.684],[-3.51,12.919],[-3.571,9.905]],
  [[.836,.002,10.834],[-.817,-.007,15.412],[.003,-.825,21.26]]);
const southTransept = fromPlanes(rectangle(-3.609,8.945,-16.209,-2.31),
  [[.832,.005,10.8],[-.818,-.007,15.145],[.008,.817,23.685]]);
const sidePorch = fromPlanes(rectangle(-7.277,-3.56,-11.207,-7.432),
  [[.012,1.095,18.216],[1.056,-.014,13.385],[.051,-1.107,-1.72],[-1.058,-.014,2.539]]);

const choirAisle = fromPlanes(choirWalls,[
  [-.48,.533,16.416],[-.572,-.553,18.92],[-.769,.054,19.295],[-.002,-.696,14.711],
]);

// De consistorie heeft een eigen BAG-contour. De lage doorgang komt uit in de kooromgang.
const consistory = fromPlanes([[16.04,-3.053],[21.644,-3.107],[21.724,5.131],[16.118,5.184]],
  [[.922,-.016,-9.015],[-.98,.011,27.024],[-.026,-.898,10.746],[.007,.919,8.542]]);
const connection = fromPlanes(rectangle(14.86,16.88,-1.64,.55),[[.025,.091,5.216]]);

function buttress([x,y],[nx,ny],width,depth,nap) {
  const edge = (out,half,nt)=>[
    [x+out*nx-half*ny,y+out*ny+half*nx,nt],
    [x+out*nx+half*ny,y+out*ny-half*nx,nt],
  ];
  return hull([...edge(-.29,width*.5,base),...edge(depth,width*.53,base),
    ...edge(-.28,width*.46,z(nap)),...edge(depth*.96,width*.40,z(nap-depth*.95))]);
}

const piers = [
  buttress([-7.176,9.922],[0,1],.86,.80,7.52),
  ...[-.01,5.243].map(u=>buttress([u,16.283],[0,1],.87,.88,7.37)),
  buttress([-3.519,12.60],[-1,0],.85,.74,7.1),
  buttress([-3.34,15.90],[-.644,.765],.92,1.05,7.27),
  buttress([-.025,-16.21],[0,-1],.87,.49,7.25),
  buttress([5.246,-16.21],[0,-1],.86,.47,7.18),
  buttress([-3.55,-15.86],[-.663,-.748],.89,.52,6.97),
  buttress([8.87,-15.87],[.662,-.749],.84,.51,7.04),
  buttress([15.061,4.333],[.89,.456],.83,.38,7.63),
  buttress([15.023,-2.404],[.897,-.442],.83,.41,7.51),
  buttress([9.11,10.37],[.819,.574],.83,.37,7.28),
  buttress([8.96,-7.70],[.839,-.544],.83,.40,7.36),
];

// De tufstenen schacht heeft rondboogvelden en dunnere lantaarn boven het vierkante bordes.
const towerX = -14.319, towerY = 3.566;
const square = (hx,hy) => rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
function octagon(radius) {
  return Array.from({length:8},(_, i)=>{
    const a = i*Math.PI/4+Math.PI/8;
    return [towerX+radius*Math.cos(a),towerY+radius*Math.sin(a)];
  });
}
const towerShaft = loft([
  [groundNap+base,square(3.125,3.305)],[12.5,square(3.102,3.276)],
  [20.05,square(3.076,3.250)],[27.83,square(3.060,3.244)],
  [28.59,square(3.307,3.478)],[29.58,square(3.276,3.447)],
]);
const westTowerPier = hull([
  ...ring3([[-17.512,6.304],[-16.046,6.287],[-16.063,7.538],[-16.559,7.530],
    [-16.581,8.713],[-17.529,8.731]],base),
  ...ring3([[-17.394,6.307],[-16.128,6.269],[-16.305,7.327],[-17.368,7.516]],z(13.71)),
]);
const southTowerPier = buttress([-16.943,.304],[0,-1],.98,.264,11.76);

const lantern = loft([
  [28.54,octagon(2.954)],[32.17,octagon(2.936)],
  [32.89,octagon(3.231)],[33.05,octagon(3.218)],[33.28,octagon(2.520)],
]);
const apexNap = 42.84;
const spire = loft([
  [32.91,octagon(2.462)],[33.37,octagon(2.249)],[35.30,octagon(1.612)],
  [37.76,octagon(1.025)],[40.36,octagon(.513)],[apexNap,[[-14.296,3.596]]],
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
  arch([-17.452,3.566],[-1,0],1.53,2.77,4.69,.67,.40,false),
  arch([-17.455,3.575],[-1,0],.91,6.22,7.37,.17,.27,false),
  arch([-11.964,8.071],[-1,0],1.34,2.81,4.33,.68,.39,false),
  arch([-5.385,-11.203],[0,-1],1.19,2.71,4.27,.53,.42,false),
  arch([21.667,1.04],[1,0],1.17,3.20,4.83,.22,.38,false),
  arch([17.87,-3.078],[0,-1],1.18,3.17,4.39,.38,.35,false),
  arch([20.20,-3.101],[0,-1],1.18,3.17,4.39,.39,.35,false),
];
for (const [x0,y0,nx,ny] of [
  [-17.404,3.566,-1,0],[-11.249,3.566,1,0],[-14.319,.311,0,-1],[-14.319,6.813,0,1],
]) {
  const recess = (shift,w,low,top,rise,deep) =>
    arch([x0-ny*shift,y0+nx*shift],[nx,ny],w,low,top,rise,deep,false);
  recesses.push(recess(0,2.33,22.26,25.09,1.18,.53),recess(0,2.42,16.43,18.30,1.12,.33));
  for (const shift of [-1.57,1.57]) {
    recesses.push(recess(shift,1.14,16.48,18.38,.42,.25),
      recess(shift*1.15,.88,22.54,25.58,.40,.25));
  }
  const clockX=towerX+nx*2.731, clockY=towerY+ny*2.731;
  recesses.push(arch([clockX,clockY],[nx,ny],1.57,30.18,31.38,.48,.33,false));
}

for (const [x,y,nx,ny,width,sill,shoulder,rise] of [
  [-9.49,-7.605,0,-1,1.68,3.40,5.70,.57],
  [-6.31,9.931,0,1,1.73,3.51,5.89,.57],
  [-9.59,9.925,0,1,1.75,3.47,5.88,.59],
  [6.52,-16.205,0,-1,1.99,3.50,5.92,.56],
  [1.731,-16.205,0,-1,1.42,3.43,4.52,.41],
  [3.748,-16.205,0,-1,1.42,3.43,4.54,.41],
  [1.731,-16.205,0,-1,1.44,5.75,8.05,.80],
  [3.748,-16.205,0,-1,1.48,5.74,8.06,.80],
  [-1.89,-16.205,0,-1,1.18,7.32,7.73,.46],
  [6.52,-16.205,0,-1,1.19,7.32,7.74,.47],
  [-1.89,-16.205,0,-1,1.88,3.53,5.91,.54],
  [2.78,16.29,0,1,2.38,3.42,7.67,.88],
  [-1.92,16.302,0,1,1.86,3.43,5.93,.59],
  [7.28,16.271,0,1,1.82,3.45,5.90,.57],
  [8.948,-11.74,1,0,1.74,3.35,6.18,.61],
  [9.141,13.23,1,0,1.77,3.41,6.21,.61],
  [12.126,-5.086,.665,-.747,2.08,3.50,6.36,.63],
  [12.262,7.302,.720,.694,2.05,3.45,6.33,.61],
  [15.062,2.579,1,0,1.66,3.44,6.08,.56],
]) {
  recesses.push(arch([x,y],[nx,ny],width,sill,shoulder,rise,.47,false));
}
const church = union([nave,northAisle,southAisle,northTransept,southTransept,sidePorch,
  choirAisle,consistory,connection,...piers,towerShaft,westTowerPier,southTowerPier,lantern,spire])
  .subtract(union(recesses)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Grote of Laurentiuskerk (Rijnsburg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.2,-2.7],[-20.8,.11],[-20.1,3.15],[-20.2,6.14],[-20.1,9.42],
    [-16.7,10.6],[-13.4,11.3],[-9.3,11.9],[-6.0,13.8],[-6.4,16.5],[-5.3,19.26],
    [-2.4,19.50],[.66,19.50],[3.38,19.32],[6.76,19.26],[10.49,17.92],[11.68,14.1],
    [11.77,10.64],[15.12,8.65],[18.16,7.37],[21.34,7.66],[24.20,5.90],[24.38,2.10],
    [24.35,-1.12],[23.65,-4.88],[20.65,-6.69],[16.57,-6.18],[13.7,-9.03],[11.15,-10.82],
    [11.17,-14.47],[10.47,-18.80],[7.17,-19.09],[3.81,-18.89],[.91,-18.85],[-2.21,-19.05],
    [-5.7,-18.3],[-6.21,-14.25],[-8.37,-12.58],[-9.6,-10.16],[-13.38,-9.68],
    [-14.04,-6.94],[-14.6,-3.18]],
  replacesBuildings:['NL.IMBAG.Pand.0537100000000110','NL.IMBAG.Pand.0537100001216071',
    'NL.IMBAG.Pand.0537100000020421'],
  description:'Driebeukige bakstenen kruiskerk met romaanse abdijtoren, lagere dwarsschilddaken, kooromgang en aangebouwde consistorie.',
  realWorld:{address:'Kerkstraat 32–32 A, Rijnsburg',churchYear:1578,towerCentury:12,
    churchMonumentNumber:33009,towerMonumentNumber:33010,groundNapM:groundNap,naveRidgeNapM:17.34,
    transeptRidgeNapM:13.12,spireApexNapM:apexNap,highestTowerAHN5NapM:43.016},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33009',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/33010',
    'https://extra.katwijk.nl/fileadmin/user_upload/20230525_Kerkenvisie_Katwijk.pdf#page=104',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Rijnsburg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000000110',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100001216071',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0537100000020421',
    'https://www.ahn.nl/ahn-viewer'],
}});
