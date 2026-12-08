import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-pancratiuskerk-sassenheim';
const origin = [95756, 471054];
const angle = 2.71 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .55;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(65)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Langskap van het schip uit 1928–1929. Aan het westfront staat een toren aan iedere kant.
const nave = fromPlanes([[-32.731,-9.69],[-17.63,-9.62],[6.68,-9.67],[6.673,2.533],
  [-32.679,2.508]],[[-.001,-1.518,19.495],[.013,1.545,28.392]]);
const southAisle = fromPlanes([[-25.393,-14.634],[-8.007,-14.542],[-7.88,-8.84],[-25.360,-8.83]],
  [[.004,1.103,27.946],[.02,-1.061,4.41]]);
const northAisle = fromPlanes([[-26.215,2.462],[-7.665,2.471],[-7.714,9.151],[-24.198,9.372],
  [-26.212,9.392]],[[-.003,-1.084,21.575],[.007,1.063,9.918]]);
const southChapels = [
  [-25.394,-16.513,-14.633,-8.805,.895,-.852,34.596,-2.386,-1.072,.70,4.16],
  [-16.867,-7.821,-14.552,-7.818,.869,-.846,26.298,6.092,-.987,.70,4.304],
];
const sideRoofs = [];
for (const [left,right,outer,inner,sa,sb,ca,cb,hip,t,hc] of southChapels) {
  sideRoofs.push(fromPlanes(rectangle(left,right,outer,inner),
    [[sa,.007,ca],[sb,.007,cb],[0,hip,hc],[0,t,15.68-t*outer]]));
}
sideRoofs.push(
  fromPlanes(rectangle(-27.099,-16.402,3.0,9.277),[
    [.805,-.017,32.858],[-.798,-.012,-1.253],[.007,1.063,9.918],[0,-.8,20.07],
  ]),
  fromPlanes(rectangle(-16.589,-7.696,3.037,9.145),[
    [.854,-.029,26.063],[-.865,-.034,5.468],[.01,1.036,9.996],[0,-.8,20.02],
  ]),
);
const westVestibule = fromPlanes([[-31.09,2.39],[-25.75,2.43],[-25.91,6.55],
  [-27.09,6.88],[-30.73,6.88],[-31.09,5.15]],[[-.002,.020,6.982]]);
const chapelSouth = fromPlanes([[-24.684,-14.614],[-24.320,-17.323],[-21.368,-19.005],
  [-18.421,-17.295],[-18.078,-14.444]],[
  [.421,.713,26.863],[-.459,.634,6.864],[-.695,-.087,-9.492],
]);
const chapelNorth = fromPlanes([[-24.199,9.17],[-24.072,12.065],[-21.138,13.579],
  [-18.273,11.934],[-17.966,9.151]],[
  [.746,-.193,24.52],[-.424,-.754,5.734],[.419,-.754,23.542],
]);

// Lager dwarsschip en koor uit 1913 met aparte schilden aan de uiteinden.
const transept = fromPlanes([[.891,-17.470],[3.567,-20.282],[7.993,-20.335],
  [10.986,-17.553],[12.72,-15.937],[12.233,-7.11],[11.643,9.929],[9.024,12.803],
  [8.300,13.504],[4.337,13.59],[1.73,10.987],[1.041,-3.87]],[
  [1.554,-.007,14.173],[-1.565,.013,33.882],
  [.012,-1.473,35.954],[-.196,1.510,48.431],[1.099,.910,30.695],[-1.089,1.076,47.297],
  [1.053,-1.056,25.929],[-1.179,-.842,38.186],
]);
const southCrossArm = fromPlanes([[-7.996,-17.041],[.464,-16.932],[1.145,-16.891],
  [1.107,-8.986],[-7.974,-8.648]],[
  [-.911,.002,12.722],[.911,-.035,18.307],[.005,.792,25.315],[-.003,-.781,6.174],
]);
const northCrossArm = fromPlanes([[-7.665,11.127],[1.736,10.996],[1.712,2.274],[-7.689,2.308]],[
  [-.905,.005,12.815],[.896,.015,18.37],[-.011,-.822,20.687],[.019,.843,10.485],
]);
const southPassage = fromPlanes([[-4.241,-22.659],[-1.388,-25.617],[3.593,-20.305],[.918,-17.453]],[
  [.004,.003,3.511],
]);
const choir = fromPlanes([[6.554,-8.36],[21.035,-8.357],[27.468,-4.406],[27.470,-1.525],
  [26.279,.681],[25.940,.828],[23.250,2.021],[20.863,1.958],[6.56,2.725]],[
  [.021,1.547,28.366],[-.017,-1.55,19.435],[-.272,-1.537,23.646],
  [-.269,1.544,33.37],[-1.334,-.776,50.648],[-1.539,.7,60.545],
]);
const choirSouth = fromPlanes([[10.882,-17.555],[15.42,-17.631],[17.368,-16.88],
  [18.205,-14.637],[17.384,-12.49],[20.304,-12.539],[20.322,-7.819],[12.03,-7.772]],[
  [.001,.561,16.31],[-.282,-.035,14.185],
]);
const sacristyRoof = fromPlanes([[11.464,-17.583],[15.42,-17.633],[17.368,-16.886],
  [18.205,-14.631],[17.382,-12.49],[12.855,-12.36]],[
  [.017,.767,22.657],[-1.432,.266,39.014],[.606,-1.73,-22.137],[1.115,1.472,17.716],
]);
const choirNorth = fromPlanes([[11.13,1.790],[20.81,1.838],[20.752,4.319],[20.785,4.751],
  [20.504,5.552],[19.688,6.175],[18.55,6.463],[14.811,10.030],[11.583,9.840]],[
  [.001,-.585,12.901],[-.543,-.023,18.078],
]);
const rearNicheRooms = fromPlanes([[20.131,-7.858],[23.099,-7.862],[25.982,-6.759],[27.466,-4.408],
  [27.475,-1.519],[28.322,-1.547],[28.077,2.338],[25.814,4.222],[20.755,4.313]],[
  [0,-.021,4.731],
]);
const rearWing = fromPlanes([[27.723,-1.519],[34.058,-1.585],[34.066,4.091],[25.608,4.232]],[
  [-.009,1.219,8.097],[-.01,-1.206,10.882],[-1.159,.031,45.397],[1.152,0,-23.20],
]);
const churchLink = fromPlanes([[8.557,11.943],[10.124,13.887],[21.193,26.551],[31.357,17.694],
  [27.43,13.126],[25.912,14.458],[18.717,6.211],[11.635,9.43]],[[.016,-.024,8.96]]);
const rectory = fromPlanes([[13.676,16.932],[21.195,26.545],[31.357,17.694],[27.431,13.127],
  [25.912,14.457],[20.168,7.828],[17.092,10.502]],[
  [-.842,-.976,52.769],[.926,.989,-28.007],
  [.004,-.001,12.153],
]);
const rectoryMiddle = fromPlanes([
  [14.566,16.913],[18.190,21.224],[20.480,21.450],[22.018,21.896],[24.591,19.666],
  [27.889,16.225],[26.049,14.315],[25.910,14.443],[18.790,6.278],[17.013,7.526],
  [15.573,9.811],[13.783,9.845],[14.919,11.629],[14.708,14.383],
],[[.004,-.001,12.153],[1.037,-.886,8.8],[-.842,-.976,52.769]]);
const rectoryGable = fromPlanes([[9.051,12.601],[10.787,14.63],[13.698,17.824],[15.686,16.073],
  [13.092,12.038],[11.635,9.608]],[
  [.818,.976,-12.919],[-.852,-.98,38.081],[.004,-.001,12.363],
]);

// Hoge zuidwesttoren, lagere noordwestelijke traptoren en de gevel van het schip daartussen.
const towerX = -29.612, towerY = -11.192;
const square = (hx,hy) => rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
const tower = loft([
  [base+groundNap,[[-33.482,-14.654],[-24.688,-14.623],[-24.684,-6.231],
    [-32.718,-6.352],[-32.724,-6.433],[-33.423,-6.42]]],
  [11.77,square(3.895,4.127)],[18.63,square(3.871,4.116)],[24.30,square(3.826,4.099)],
  [33.35,square(3.777,4.071)],[33.81,square(3.469,3.722)],[38.78,square(3.423,3.696)],
  [39.71,square(3.608,3.854)],[39.97,square(3.590,3.829)],
]);
const tipNap = 61.98;
const steeple = loft([
  [39.74,square(3.534,3.787)],[41.32,square(3.222,3.399)],
  [45.71,square(2.437,2.58)],[52.98,square(1.208,1.266)],
  [57.47,square(.519,.548)],[59.79,square(.272,.278)],[tipNap,[[-29.659,-11.369]]],
]);
const stairX=-31.55, stairY=3.0;
const stairRing=(hx,hy)=>rectangle(stairX-hx,stairX+hx,stairY-hy,stairY+hy);
const stairTower=loft([
  [base+groundNap,stairRing(1.816,2.113)],[17.78,stairRing(1.793,2.084)],
  [20.21,stairRing(1.716,1.997)],[21.94,stairRing(1.655,1.898)],
  [22.53,stairRing(1.724,1.958)],[26.41,[[-31.58,3.337]]],
]);
const stairGable = fromPlanes(rectangle(-33.367,-31.31,.92,5.15),[
  [0,2.25,12.66],[0,-2.22,26.1],
]);
const frontBay = fromPlanes([[-32.755,-6.421],[-29.812,-6.421],[-29.801,9.385],
  [-30.169,9.404],[-31.54,8.687],[-32.618,6.875],[-32.624,5.132],[-32.667,3.018]],
  [[.003,1.564,28.37],[-.001,-1.518,19.495]]);
const frontNorthCap = fromPlanes([[-32.615,5.048],[-30.20,5.121],[-25.917,6.714],
  [-25.935,9.373],[-30.168,9.403],[-31.536,8.686],[-32.615,6.879]],[
  [.091,-1.624,23.071],[1.751,-.368,64.375],
]);
const steeplePedestal = loft([
  [20.68,rectangle(4.904,7.069,-4.174,-1.789)],[24.73,rectangle(4.904,7.069,-4.174,-1.789)],
  [25.47,rectangle(5.18,6.825,-3.896,-2.047)],
]);

function pilaster(x,y,side,w,reach,top) {
  const ring = (hw,depth) => rectangle(x-hw,x+hw,Math.min(y-side*.31,y+side*depth),
    Math.max(y-side*.31,y+side*depth));
  return loft([[base+groundNap,ring(w/2,reach)],[top-1.08,ring(w/2,reach)],
    [top,ring(w*.43,reach*.18)]]);
}
const piers = [];
for (const x of [-17.2,-13.93,-10.51,-7.29]) piers.push(pilaster(x,-14.56,-1,.91,.27,9.17));
for (const x of [-27.51,-16.38,-11.96,-8.31]) piers.push(pilaster(x,9.177,1,.91,.27,8.90));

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
  arch([-32.73,-2.838],[-1,0],7.75,.67,7.84,3.79,.36),
  arch([-32.72,-2.812],[-1,0],4.60,12.31,18.43,3.24,.72),
  arch([-33.363,2.98],[-1,0],1.22,17.88,21.46,1.03,.46),
  arch([-33.352,3.032],[-1,0],.92,4.27,7.27,.45,.32),
  arch([-33.351,3.031],[-1,0],.91,9.15,11.93,.44,.33),
  arch([-33.359,3.028],[-1,0],.92,14.22,16.27,.44,.34),
  arch([3.17,-20.112],[0,-1],1.85,7.63,12.61,.91,.54),
  arch([7.058,-20.30],[0,-1],2.96,9.17,16.40,1.76,.66),
  arch([6.53,13.545],[0,1],3.07,8.81,17.07,1.77,.69),
  arch([26.945,-5.012],[.844,-.536],1.54,5.18,11.43,1.32,.54),
];
for (const y of [-5.47,-2.813,-.049]) {
  recesses.push(arch([-32.704,y],[-1,0],1.84,.77,4.11,1.09,.61));
}
for (const y of [-4.02,-2.798,-1.566]) {
  recesses.push(arch([-32.75,y],[-1,0],.91,20.52,22.05,.51,.45,false));
}
for (const [x,y,nx,ny] of [
  [-33.389,towerY,-1,0],[-25.81,towerY,1,0],[towerX,-15.226,0,-1],[towerX,-7.117,0,1],
]) {
  for (const shift of [-.927,.928]) {
    recesses.push(arch([x-ny*shift,y+nx*shift],[nx,ny],1.34,25.41,31.42,1.20,.88),
      arch([x-ny*shift,y+nx*shift],[nx,ny],1.18,18.64,23.15,1.04,.57));
  }
  for (const shift of [-1.522,-.543,.554,1.531]) {
    recesses.push(arch([x-ny*shift,y+nx*shift],[nx,ny],.78,9.71,16.49,.62,.45,false));
  }
}
function clockInset(point,normal) {
  const shape=Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    return [.98*Math.cos(a),36.18+.98*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.75]);
  return hull([...relief(point,normal,shape,-.32),...relief(point,normal,shifted,.39)]);
}
recesses.push(clockInset([-33.05,towerY],[-1,0]),
  clockInset([towerX,-14.90],[0,-1]),clockInset([towerX,-7.48],[0,1]),clockInset([-26.151,towerY],[1,0]));
for (const x of [-21.26,-11.97,-3.43]) {
  recesses.push(arch([x,-14.56],[0,-1],2.62,6.71,11.98,1.46,.65),
    arch([x,9.234],[0,1],2.63,6.72,12.01,1.45,.63));
}
for (const x of [-20.95,-15.95,-11.177,-6.16,-1.414,3.12]) {
  recesses.push(arch([x,3.377],[0,1],1.59,14.91,16.65,.86,.54),
    arch([x,-9.658],[0,-1],1.56,15.12,16.66,.86,.53));
}
for (const [x,y] of [[22.86,25.10],[25.42,22.87],[28.01,20.61]]) {
  recesses.push(arch([x,y],[.656,.755],1.28,1.67,4.31,.31,.43,false),
    arch([x,y],[.656,.755],1.21,5.42,7.67,.31,.37,false));
}

const church = union([nave,southAisle,northAisle,...sideRoofs,westVestibule,chapelSouth,chapelNorth,transept,
  southCrossArm,northCrossArm,southPassage,choir,choirSouth,sacristyRoof,choirNorth,rearNicheRooms,rearWing,
  churchLink,rectory,rectoryMiddle,rectoryGable,tower,steeple,stairTower,stairGable,frontBay,frontNorthCap,
  steeplePedestal,...piers]).subtract(union(recesses)).simplify(.00018);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Pancratiuskerk (Sassenheim)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-36.21,-15.94],[-36.28,-12.56],[-36.18,-9.17],[-35.93,-5.72],[-36.08,-2.47],
    [-36.16,.83],[-36.03,4.11],[-35.07,7.36],[-32.42,10.63],[-28.92,12.28],[-25.55,13.52],
    [-22.21,16.16],[-18.63,15.95],[-15.04,12.43],[-11.46,12.17],[-7.86,14.02],[-4.22,13.98],
    [-.56,14.25],[2.25,16.12],[5.49,16.31],[9.1,17.38],[12.16,20.71],[14.78,23.84],
    [17.35,26.91],[20.79,29.24],[24.18,27.04],[27.25,24.57],[30.36,21.89],[34.44,18.25],
    [31.49,14.21],[28.33,10.24],[25.76,7.24],[29.21,7.37],[32.76,7.19],[37.07,3.7],[37.10,.19],
    [36.72,-3.99],[33.21,-4.41],[29.47,-5.52],[26.66,-9.22],[23.40,-11.12],[22.87,-14.73],
    [20.92,-18.48],[17.76,-20.27],[14.26,-20.61],[10.58,-21.62],[6.77,-23.38],[2.07,-26.15],
    [-1.84,-28.56],[-5.37,-25.28],[-7.2,-21.69],[-10.93,-17.62],[-14.64,-17.49],
    [-18.26,-20.78],[-21.60,-22.18],[-25.09,-20.54],[-28.51,-17.48],[-32.06,-17.66]],
  replacesBuildings:['NL.IMBAG.Pand.1525100000021068'],
  description:'Neogotische katholieke kruiskerk met asymmetrisch torenfront, hoog opgaande naaldspits, oude apsis en verbonden pastorie.',
  realWorld:{address:'Hoofdstraat 186–188, Sassenheim',architects:['Jos Tonnaer','P. Witteman'],
    churchPhases:['1913','1928–1929'],builtYearBAG:1877,municipalMonument:true,bagFootprintM2:1807.1,
    groundNapM:groundNap,naveRidgeNapM:23.93,spireApexNapM:tipNap,highestAHN5NapM:62.043},
  sources:['https://parochiesintmaarten.nl/onze-kerken/sint-pancratius/over-de-kerk-sint-pancratius/',
    'https://www.openmonumentendag.nl/monument/rk-pancratiuskerk/',
    'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0154.php',
    'https://commons.wikimedia.org/wiki/Category:Pancratiuskerk,_Sassenheim',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000021068',
    'https://www.ahn.nl/ahn-viewer'],
}});
