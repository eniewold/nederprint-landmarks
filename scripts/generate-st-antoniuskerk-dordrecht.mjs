import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-antoniuskerk-dordrecht';
const origin = [105563,424633];
const angle = -16.12 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .32;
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




const spireNap = 28.95;
// Viering, schip en dwarsarmen. De brede kappen komen samen op NAP +19,3 m.
const naveRoof = [[.004,-.581,18.953],[-.006,.58,19.563],[.599,-.001,27.266],[-.592,-.011,25.908]];
const axialRoof = [[.575,.001,19.885],[-.573,.002,18.707]];
const transept = fromPlanes([[-18.89,-5.81],[-16.12,-5.80],[-16.43,-10.49],
  [13.05,-10.56],[14.78,-8.51],[13.74,-5.84],[16.36,-5.79],[16.38,4.96],
  [14.15,5.08],[14.04,10.36],[-11.12,10.83],[-16.81,10.07],[-18.84,7.53]],naveRoof);
const nave = fromPlanes([[-13.96,-15.60],[11.27,-15.52],[11.62,-11.67],[10.23,-7.95],
  [10.33,17.90],[3.86,17.84],[-4.82,17.58],[-9.26,16.40],
  [-11.46,14.61],[-12.38,12.34],[-11.55,7.55],[-11.74,-7.65],[-13.93,-11.67]],axialRoof);
const entry = fromPlanes([[-6.43,-20.79],[3.78,-20.84],[3.84,-16.70],[4.43,-15.39],
  [-7.04,-15.35],[-6.41,-16.71]],[[.592,.001,17.089],[-.585,.008,15.983]]);
const choir = fromPlanes([[-6.79,15.22],[3.91,15.18],[3.94,17.83],[2.43,20.18],
  [.40,21.32],[-2.28,21.35],[-4.77,20.01],[-6.16,18.75],[-6.62,17.19]],[
  ...axialRoof,[.151,-.566,28.35],[-.342,-.495,26.869],[.36,-.47,27.10],
]);
const southwestChapel = fromPlanes([[-17.13,-8.56],[-16.67,-10.29],[-14.56,-11.96],[-13.95,-12.78],
  [-10.66,-11.24],[-11.16,-5.81],[-16.52,-5.76]],[[.145,-.019,15.687]]);
const northwestChapel = fromPlanes([[-17.77,6.53],[-16.79,10.18],[-13.96,12.35],[-12.38,12.32],
  [-11.56,14.68],[-9.18,15.34],[-6.78,16.72],[-5.15,14.19],[-6.95,8.05]],
  [[.081,-.107,15.79],[.205,.013,16.95]]);
const southeastChapel = fromPlanes([[6.56,-9.41],[8.49,-13.18],[11.45,-13.68],[11.41,-11.81],
  [13.55,-11.04],[14.76,-8.50],[13.72,-5.89],[8.00,-5.85]],[[.042,.002,13.43],[-.127,-.007,15.256]]);
const northeastChapel = fromPlanes([[6.0,12.51],[7.23,15.59],[9.85,15.90],[10.61,12.76],
  [13.14,12.60],[13.26,9.71],[14.15,9.41],[15.18,7.62],[15.28,5.51],[13.43,4.88],[8.36,5.62]],
  [[-.176,.004,15.943],[-.018,-.133,15.75]]);

// Twee gemetselde hoektorens sluiten aan op de kapellen aan de koorzijde.
const westernStair = fromPlanes([[-13.73,10.48],[-12.85,9.87],[-11.75,9.96],
  [-11.21,11.44],[-11.67,13.36],[-12.47,12.37],[-13.21,12.24]],[[.003,.009,17.90]]);
const easternStair = fromPlanes([[9.10,11.72],[9.90,9.98],[10.98,9.94],[12.69,11.58],
  [11.36,11.77],[11.40,12.70],[10.26,12.41],[9.79,12.21]],[[.002,-.018,18.16]]);

// Lagere verbindingsstukken en dienstruimten; de pastorie blijft een afzonderlijk BAG-pand.
const westService = fromPlanes([[-20.43,7.43],[-18.69,7.47],[-18.72,3.98],[-17.58,3.99],
  [-17.52,6.23],[-14.02,6.40],[-12.68,12.14],[-13.58,12.38],[-13.57,15.78],[-20.42,15.75]],[[.009,-.017,5.454]]);
const northService = fromPlanes([[-9.19,15.18],[-5.02,15.17],[-4.81,19.71],[-3.14,20.97],[-9.19,20.24]],[[ -.064,.028,4.264]]);
const southeastService = fromPlanes([[9.84,-12.80],[11.39,-12.50],[11.34,-13.54],[15.74,-13.51],
  [15.76,-15.39],[11.32,-15.41],[9.84,-15.40]],[[.034,-.015,4.483]]);
const southwestService = fromPlanes([[-13.94,-15.52],[-11.16,-15.54],[-11.19,-12.26],[-13.91,-11.65]],[[.005,-.007,4.991]]);
const eastChapel = fromPlanes([[16.12,-2.49],[18.70,-2.47],[18.71,1.93],[16.10,1.94],[15.86,-.56]],
  [[.028,-1.128,5.713],[-.016,1.158,7.698],[-1.10,.026,25.44]]);
const sacristyLink = fromPlanes([[13.46,5.14],[16.15,4.71],[16.24,10.52],[13.12,10.38]],[[ -.030,-.011,6.527]]);
const sacristy = fromPlanes([[9.11,14.32],[10.29,14.35],[10.30,19.10],[16.33,19.12],
  [16.28,9.82],[12.15,9.92],[10.25,10.88],[8.91,11.50]],[
  [1.234,.015,-5.558],[-1.233,.013,27.444],[-.018,1.222,-6.155],
]);
const northLink = fromPlanes([[3.80,13.66],[9.47,13.72],[10.36,15.02],[10.38,17.77],[4.06,17.75]],
  [[.016,-.462,12.286]]);

// Gemetselde steunberen van koor en schip met een afgeschuinde steenafdekking.
function buttress([x,y],[nx,ny],w,projection,top) {
  const section = (width,d) => [[-width/2,-.41],[width/2,-.41],[width/2,d],[-width/2,d]]
    .map(([along,reach]) => [x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,section(w,projection)],[top-1.42,section(w,projection)],
    [top-.62,section(w*.95,projection*.62)],[top,section(w*.87,.15)]]);
}
const piers = [
  buttress([-17.06,-8.18],[-.993,.118],.94,.83,12.5),
  buttress([-16.30,-10.48],[-.701,-.713],.97,.78,11.8),
  buttress([-11.58,-15.48],[0,-1],1.02,.92,12.91),
  buttress([13.59,-10.81],[.701,-.713],.96,.79,11.9),
  buttress([14.60,-8.24],[1,0],.99,.84,12.63),
  buttress([2.57,20.02],[.704,.71],.98,.91,12.25),
  buttress([.34,21.29],[.286,.958],.94,.97,13.25),
  buttress([-2.47,21.26],[-.293,.956],.96,.91,13.24),
  buttress([-5.06,19.85],[-.686,.727],.99,.86,12.16),
  buttress([-11.39,14.56],[-.694,.720],.91,.73,12.8),
];

const towerX = -1.14;
const towerY = -.60;
function octagon(radius) {
  const corner = radius*(Math.sqrt(2)-1);
  return [[-radius,-corner],[-corner,-radius],[corner,-radius],[radius,-corner],
    [radius,corner],[corner,radius],[-corner,radius],[-radius,corner]]
    .map(([x,y])=>[x+towerX,y+towerY]);
}
// Samenhangende dakruiter: opgetrokken voet, open lantaarn als reliëf en gefacetteerde spits.
const crossingHat = loft([[14.7,rect(-5.30,-4.89,3.01,3.85)],[17.5,rect(-5.60,-5.19,3.28,4.13)],
  [20.68,rect(-3.60,-3.22,1.23,2.58)],[21.69,octagon(1.48)]]);
const lowerTower = loft([[20.73,octagon(1.41)],[22.20,octagon(1.28)],[22.62,octagon(1.11)]]);
const belfry = loft([[22.40,octagon(1.03)],[24.27,octagon(1.04)],
  [24.57,octagon(1.22)],[24.70,octagon(1.22)]]);
const spire = loft([[24.61,octagon(1.19)],[25.29,octagon(.85)],[27.87,octagon(.28)],
  [spireNap,[[towerX,towerY]]]]);
const cuts = [
  opening([-18.87,-.57],[-1,0],4.12,7.06,12.12,15.19,.67),
  opening([16.36,-.58],[1,0],3.71,7.42,12.11,15.42,.66),
  opening([-1.22,-20.82],[0,-1],5.50,6.08,11.04,14.25,.78),
  opening([-1.28,-20.81],[0,-1],2.20,.34,2.25,3.98,.72),
  opening([-4.50,-20.81],[0,-1],1.36,.40,1.98,3.36,.54),
  opening([1.98,-20.83],[0,-1],1.40,.41,1.99,3.38,.55),
  opening([13.89,-9.72],[.851,-.526],1.48,4.71,9.63,11.10,.48),
  opening([-8.85,-15.55],[0,-1],1.41,4.51,9.45,11.29,.49),
  opening([7.25,-15.51],[0,-1],1.43,4.48,9.46,11.34,.49),
  opening([-16.78,10.41],[-.807,.592],1.50,4.98,9.77,11.38,.45),
  opening([-10.72,14.90],[-.713,.701],1.53,4.99,9.85,11.39,.42),
];
for (const [point,normal] of [
  [[-.98,21.34],[0,1]],[[-3.42,20.84],[-.49,.87]],[[1.65,20.58],[.536,.844]],
  [[3.30,18.65],[.864,.503]],[[-5.34,18.53],[-.901,.434]]
]) cuts.push(opening(point,normal,1.59,5.20,10.16,12.92,.51));
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const normal=[Math.cos(a),Math.sin(a)];
  const p = [towerX+1.035*normal[0],towerY+1.035*normal[1]];
  cuts.push(roman(p,normal,.46,22.95,23.44,.24,.13));
}
const church = union([nave,transept,entry,choir,southwestChapel,northwestChapel,southeastChapel,
  northeastChapel,westService,northService,southeastService,southwestService,eastChapel,sacristyLink,
  sacristy,northLink,westernStair,easternStair,...piers,crossingHat,lowerTower,belfry,spire]).subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'St. Antoniuskerk (Dordrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22,10],[-22,5],[-22,0],[-22,-5],[-20,-9],[-18,-14],[-16,-17],
    [-13,-19],[-8,-22],[-4,-23],[0,-23],[4,-23],[7,-20],[10,-20],[14,-18],[17,-15],[19,-11],
    [20,-6],[21,-2],[21,3],[19,8],[19,13],[19,19],[15,21],[10,21],[6,22],[2,24],[-2,24],
    [-6,23],[-10,22],[-14,19],[-18,18],[-22,16]],
  replacesBuildings:['NL.IMBAG.Pand.0505100000019477'],
  description:'Late neogotische kruiskerk met breed dwarsschip, vijfzijdig koor, straalkapellen en een achtkantige dakruiter.',
  realWorld:{address:'Burgemeester de Raadtsingel 45, Dordrecht',builtYearBAG:1920,construction:'1920–1921',
    architect:'Nicolaas Molenaar',bagFootprintM2:1212.4,groundNapM:groundNap,naveRidgeNapM:19.30,
    highestAHN5NapM:29.993,spireApexNapM:spireNap},
  sources:['https://www.openmonumentendag.nl/monument/antonius-van-paduakerk-dordrecht/',
    'https://www.katholiekdrechtsteden.nl/onze-parochie/locaties/heilige-antoniuskerk',
    'https://www.ensie.nl/monumenten-in-zuid-holland/de-rk-kerk-st-antonius-van-padua-in-dordrecht',
    'https://beeldbank.regionaalarchiefdordrecht.nl/search/detail/id/A6C4628EA58EDA6DE20A87137EA1962D/showbrowse',
    'https://www.kerk-en-orgel.nl/record.php?action=display&id=9414',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000019477',
    'https://www.ahn.nl/ahn-viewer'],
}});
