import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'greupkerk-oud-beijerland';
const origin = [89390, 425050];
const angle = 8.085 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .59;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(20)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De zaalkerk heeft vijf gevelvakken aan weerszijden van het doorgaande zadeldak.
const hall = fromPlanes([[-10.122,-5.216],[4.699,-5.215],[4.693,2.704],[-10.119,2.700]],[
  [.012,1.017,10.854],[-.008,-1.013,8.390],
]);
const frontGable = fromPlanes(rect(-10.180,-5.254,-9.821,2.735),[
  [0,1.017,11.028],[0,-1.013,8.645],
]);
const entrance = fromPlanes([[-11.524,-2.613],[-9.894,-2.602],[-9.894,.034],[-11.522,.015]],[
  [0,1.125,4.990],[.009,-1.126,2.191],
]);

// De eerste aanbouw heeft een lage kap. De later aangebouwde Tuinkamer heeft een plat dak.
const rearWing = fromPlanes([[4.590,-3.620],[10.248,-3.619],[10.250,2.622],[4.544,2.625]],[
  [.008,.969,7.171],[-.022,-.973,4.837],
]);
const rearWingWalls = prism([[4.525,-3.624],[10.227,-3.623],[10.237,2.628],[4.522,2.629]],base,z(3.75));
const gardenRoom = fromPlanes([[4.696,1.827],[11.279,1.828],[11.37,6.753],[4.773,6.884]],[
  [-.001,.012,3.923],
]);

function jamb(x,wallY,side) {
  return loft([
    [base+groundNap,rect(x-.454,Math.min(wallY-.38*side,wallY+.108*side),
      x+.451,Math.max(wallY-.38*side,wallY+.108*side))],
    [5.50,rect(x-.451,Math.min(wallY-.35*side,wallY+.108*side),
      x+.448,Math.max(wallY-.35*side,wallY+.108*side))],
    [5.59,rect(x-.449,Math.min(wallY-.343*side,wallY+.046*side),
      x+.446,Math.max(wallY-.343*side,wallY+.046*side))],
  ]);
}
const pilasters = [
  ...[-9.880,-7.254,-4.273,-1.315,1.625,4.428].map(x=>jamb(x,-5.216,-1)),
  ...[-9.869,-7.229,-4.248,-1.290,1.650,4.418].map(x=>jamb(x,2.701,1)),
];
const chimney = loft([
  [8.44,rect(4.060,-1.694,4.656,-1.111)],[10.00,rect(4.065,-1.691,4.651,-1.117)],
  [10.14,rect(4.011,-1.744,4.702,-1.067)],[10.34,rect(4.062,-1.690,4.655,-1.115)],
]);

// De kleine houten klokkenstoel op de westgevel is zichtbaar tussen de beukentakken.
const bellX = -9.539;
const bellY = -1.244;
const bellSquare = radius=>rect(bellX-radius,bellY-radius,bellX+radius,bellY+radius);
const bell = loft([
  [8.14,bellSquare(.558)],[9.24,bellSquare(.558)],[9.53,bellSquare(.618)],
  [10.79,bellSquare(.615)],[10.98,bellSquare(.778)],[11.13,bellSquare(.772)],
]);
const apexNap = 12.31;
const bellCap = loft([
  [11.00,bellSquare(.758)],[11.37,bellSquare(.52)],
  [12.00,bellSquare(.179)],[apexNap,[[bellX-.018,bellY-.012]]],
]);

function relief([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h])=>[x+nx*distance-ny*along,y+ny*distance+nx*along,z(h)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const outline=[[-r,sill],[r,sill],...Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  })];
  const raised=outline.map(([x,h])=>[x,h+(h>=shoulder ? depth+.72 : 0)]);
  return hull([...relief(point,normal,outline,-depth),...relief(point,normal,raised,.54)]);
}
function disc(point,normal,radius,level,depth) {
  const outline=shift=>Array.from({length:18},(_,i)=>{
    const a=i*Math.PI/9;
    return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
  });
  return hull([...relief(point,normal,outline(0),-depth),...relief(point,normal,outline(depth+.48),.43)]);
}
const cuts = [
  arch([-11.520,-1.300],[-1,0],1.70,.69,2.68,.65,.49),
  arch([-10.176,-2.968],[-1,0],.70,4.19,5.83,.43,.38),
  arch([-10.176,.403],[-1,0],.72,4.28,5.89,.42,.38),
  disc([-10.176,-1.24],[-1,0],.484,6.86,.34),
];
for (const x of [-8.574,-5.771,-2.798,.159,3.084]) {
  cuts.push(arch([x,-5.216],[0,-1],1.16,2.93,4.21,.58,.48));
  cuts.push(arch([x,2.700],[0,1],1.13,2.98,4.23,.57,.45));
}
for (const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const point=[bellX+nx*.615,bellY+ny*.615];
  cuts.push(arch(point,[nx,ny],.672,9.81,10.21,.17,.18));
}

const church = union([hall,frontGable,entrance,rearWing,rearWingWalls,gardenRoom,...pilasters,chimney,bell,bellCap])
  .subtract(union(cuts)).simplify(.00018);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Greupkerk (Oud-Beijerland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-12.6,-4.71],[-12.5,-2.63],[-12.47,-.40],[-12.35,2.39],[-11.13,3.97],
    [-8.53,4.13],[-5.58,4.27],[-2.75,4.16],[.09,4.22],[2.71,4.47],[3.14,7.40],
    [4.23,8.09],[6.71,8.43],[9.04,8.42],[11.85,8.32],[12.68,6.64],[12.78,4.11],
    [12.42,1.59],[12.06,-.93],[11.97,-3.49],[9.74,-5.03],[6.94,-5.10],[4.64,-6.49],
    [1.73,-6.56],[-1.38,-6.57],[-4.31,-6.56],[-7.26,-6.56],[-10.37,-6.55]],
  replacesBuildings:['NL.IMBAG.Pand.0584100001273459'],
  description:'Neoclassicistische zaalkerk met vijf rondboogvensters per zijgevel, klein westportaal, houten klokkenstoel en de lage Tuinkamer.',
  realWorld:{address:'Stougjesdijk 208, Oud-Beijerland',builtYearBAG:1921,inauguratedYear:1922,
    municipalMonumentSince:2004,groundNapM:groundNap,bagFootprintM2:179.7,naveRidgeNapM:9.59,
    gardenRoomYear:2012,bellCapApexNapM:apexNap},
  sources:['https://www.openmonumentendag.nl/monument/greupkerkje/',
    'https://www.hvobl.nl/wp-content/uploads/2025/08/Stougjesdijk-208.pdf',
    'https://archimon.nl/zuidholland/hoekschewaard.html',
    'https://www.hetkompasonline.nl/nieuws/algemeen/195704/greupmarkt-nieuwe-stijl',
    'https://www.s-gravendeel.net/nieuws/102579/2022-06-025496dit-jaar-dubbel-feest-bij-de-greupkerk',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0584100001273459','https://www.ahn.nl/ahn-viewer'],
}});
