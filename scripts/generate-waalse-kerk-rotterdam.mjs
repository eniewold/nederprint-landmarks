import { downFaces, hull, prism, rect as outlineRect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'waalse-kerk-rotterdam';
const origin = [92579, 436547];
const angle = 68.92 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .37;
const base = -.72;
const z = nap => nap - groundNap;
const rectangle = (x0,x1,y0,y1) => outlineRect(x0,y0,x1,y1);

function fromPlanes(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(height)/length);
  },prism(outline,base,z(34)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// Het schip en de lagere zijbeuken lopen door van de Pierre Baylestraat tot de kosterswoning.
const nave = fromPlanes([[-10.174,-5.17],[11.184,-5.13],[11.245,4.87],[-10.111,4.875]],
  [[.005,1.169,13.604],[-.005,-1.170,13.272]]);
const leftAisle = fromPlanes([[-10.067,-7.641],[-6.56,-7.642],[-6.51,-7.491],
  [11.137,-7.623],[11.182,-4.994],[-10.182,-4.982]],[[.003,.637,8.324]]);
const rightAisle = fromPlanes([[-10.127,7.347],[-6.334,7.34],[-6.337,7.085],
  [11.239,7.097],[11.237,4.772],[-10.115,4.788]],[[-.003,-.607,7.959]]);
const frontReturnLeft = fromPlanes([[-10.067,-7.642],[-6.649,-7.657],[-6.539,-5.01],[-10.177,-5.012]],
  [[0,1.164,12.063],[1.118,-.343,12.636],[-1.201,-.222,-5.783]]);
const frontReturnRight = fromPlanes([[-10.127,7.347],[-6.319,7.34],[-6.247,4.78],[-10.111,4.78]],
  [[.044,-1.101,11.743],[1.111,.278,13.049],[-.835,.052,-1.715]]);

// De aangebouwde kosterswoning en de voormalige zondagsschool staan in een tweede BAG-pand.
const house = fromPlanes([[11.099,-8.905],[18.207,-8.939],[18.085,2.315],[18.98,2.325],
  [18.939,7.988],[11.248,8.132]],[[.989,-.002,-2.575],[-.989,.004,26.455],[.004,.97,17.453]]);
const houseFrontGable = fromPlanes([[10.997,-3.546],[14.409,-3.550],[14.392,3.239],[11.127,3.241]],
  [[.011,.982,11.955],[-.013,-1.025,11.955]]);
const houseBackGable = fromPlanes([[15.73,2.314],[18.980,2.325],[18.937,7.988],[15.74,7.838]],[
  [.013,.971,5.875],[-.006,-.964,16.389],
]);
const school = fromPlanes([[9.299,-15.703],[20.022,-15.745],[20.012,-8.966],
  [18.157,-8.875],[11.063,-8.846],[9.205,-8.901]],
  [[.001,.999,20.92],[-.005,-.976,-3.319]]);
const schoolReturn = fromPlanes([[7.873,-9.969],[9.330,-9.938],[9.397,-14.876],[7.933,-14.673]],
  [[.09,-.996,-6.185],[.06,1.052,19.278],[.63,0,1.64]]);
const houseLink = fromPlanes(rectangle(10.937,11.626,-5.65,7.28),[[0,0,6.12]]);

function chimney(x,y,w,d,top) {
  const ring = k => rectangle(x-w*k/2,x+w*k/2,y-d*k/2,y+d*k/2);
  return loft([[top-9.78,ring(.925)],[top-.47,ring(.94)],[top-.19,ring(1.09)],[top,ring(1.055)]]);
}
const houseChimneys = [chimney(16.19,-3.025,1.02,.91,15.59),chimney(11.57,5.83,.92,.87,15.33)];

function sidewaysDormer(x,y,side,width,edgeNap,ridgeNap,sliding) {
  const crestY = y+side*sliding;
  const returnY = y-side*1.29;
  return hull([
    [x-width,y,z(edgeNap-1.11)],[x+width,y,z(edgeNap-1.11)],
    [x-width,y,z(edgeNap)],[x+width,y,z(edgeNap)],
    [x,crestY,z(ridgeNap)],
    [x-width,returnY,z(edgeNap+.24)],[x+width,returnY,z(edgeNap+.24)],[x,returnY,z(ridgeNap+.19)],
  ]);
}
const dormers = [
  sidewaysDormer(-3.87,-3.631,-1,.88,10.48,12.04,.105),
  sidewaysDormer(1.47,-3.628,-1,.84,10.46,12.03,.095),
  sidewaysDormer(-3.88,3.001,1,.86,10.80,12.03,.08),
  sidewaysDormer(1.51,3.007,1,.88,10.78,12.06,.08),
];
const schoolDormers = [10.78,13.815,17.30].map(x=>
  sidewaysDormer(x,-14.182,-1,.698,6.79,7.98,.11));

const towerX = -8.587, towerY = -.219;
const square = (hx,hy) => rectangle(towerX-hx,towerX+hx,towerY-hy,towerY+hy);
function octagon(radius) {
  return Array.from({length:8},(_, i)=>{
    const a=i*Math.PI/4+Math.PI/8;
    return [towerX+radius*Math.cos(a),towerY+radius*Math.sin(a)];
  });
}
const tower = loft([
  [base+groundNap,square(1.598,1.907)],[7.52,square(1.602,1.908)],
  [9.13,square(1.555,1.831)],[17.74,square(1.552,1.827)],
  [18.33,square(1.700,1.942)],[18.60,square(1.692,1.929)],
]);
const steepleBase = loft([
  [18.39,square(1.646,1.876)],[19.25,octagon(1.854)],[20.36,octagon(1.486)],
]);
const apexNap=31.53;
const steeple = loft([
  [20.11,octagon(1.534)],[21.60,octagon(1.286)],[24.65,octagon(.913)],
  [27.98,octagon(.495)],[30.08,octagon(.208)],[apexNap,[[-8.305,-.267]]],
]);
const steepleDormers = [];
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const p = (distance,along,nap)=>[towerX+nx*distance-ny*along,towerY+ny*distance+nx*along,z(nap)];
  steepleDormers.push(hull([
    p(1.314,-.472,19.25),p(1.314,.472,19.25),p(1.505,-.485,20.40),p(1.505,.485,20.40),
    p(1.526,.0,21.09),p(.784,-.471,20.54),p(.784,.471,20.54),p(.784,.0,21.45),
  ]));
}

const portal = fromPlanes([[-11.46,1.51],[-10.35,1.523],[-10.205,1.869],[-9.963,1.899],
  [-9.967,-2.112],[-10.371,-1.789],[-11.428,-1.728]],[
  [-.009,1.253,5.746],[-.016,-1.270,5.312],
]);
const steps = loft([
  [base+groundNap,rectangle(-11.767,-10.910,-1.718,1.435)],
  [.42,rectangle(-11.767,-10.910,-1.718,1.435)],
  [.56,rectangle(-11.643,-10.903,-1.656,1.381)],
  [.72,rectangle(-11.495,-10.900,-1.590,1.315)],
]);

function pilaster(x,y,side,w,projection,top) {
  const ring = (hw,depth) => rectangle(x-hw,x+hw,Math.min(y-side*.24,y+side*depth),
    Math.max(y-side*.24,y+side*depth));
  return loft([[base+groundNap,ring(w/2,projection)],[top-.46,ring(w/2,projection)],
    [top,ring(w*.43,projection*.19)]]);
}
const piers = [];
for (const x of [-6.10,-3.562,-.604,2.482,5.416,8.31]) {
  piers.push(pilaster(x,-7.529,-1,.88,.18,3.58));
}
for (const x of [-6.093,-3.545,-.515,2.487,5.49,8.32]) {
  piers.push(pilaster(x,7.087,1,.89,.208,3.87));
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
  arch([-11.446,-.115],[-1,0],2.08,.72,3.19,.87,.59,false),
  arch([-10.183,-.184],[-1,0],.918,8.41,10.68,.56,.45,false),
  arch([-10.12,-6.053],[-1,0],.811,1.49,2.59,.48,.35,false),
  arch([-10.117,5.849],[-1,0],.810,1.51,2.64,.48,.35,false),
  arch([-8.395,-7.639],[0,-1],1.53,.70,3.29,.87,.56,false),
  arch([-8.467,7.339],[0,1],1.48,.63,3.32,.81,.51,false),
  arch([20.011,-12.46],[1,0],1.53,.87,3.50,.24,.46,false),
  arch([18.955,5.15],[1,0],2.04,3.65,5.49,.47,.42,false),
  arch([18.954,5.16],[1,0],1.17,6.21,8.67,.24,.36,false),
];
for (const y of [-1.22,-.186,.806]) {
  recesses.push(arch([-10.177,y],[-1,0],.66,5.53,7.53,.47,.43,false));
}
for (const y of [-4.33,-3.423,3.223,4.137]) {
  recesses.push(arch([-10.123,y],[-1,0],.651,5.33,6.75,.41,.42,false));
}
for (const [x,leftY,rightY,zLow] of [
  [-4.905,-7.507,7.080,1.53],[-2.052,-7.528,7.071,1.53],[.921,-7.519,7.061,1.51],
  [3.989,-7.489,7.059,1.55],[7.021,-7.489,7.064,1.54],[9.694,-7.598,7.085,1.49],
]) {
  for (const shift of [-.64,.012,.657]) {
    recesses.push(arch([x+shift,leftY],[0,-1],.51,zLow,2.74,.34,.41,false),
      arch([x+shift,rightY],[0,1],.51,zLow,2.71,.35,.40,false),
      arch([x+shift,-5.139],[0,-1],.52,5.75,7.11,.34,.38,false),
      arch([x+shift,4.875],[0,1],.52,5.53,6.89,.36,.38,false));
  }
}
for (const x of [10.349,13.112,15.874,18.614]) {
  recesses.push(arch([x,-15.713],[0,-1],1.40,1.32,3.66,.25,.44,false));
}
for (const [x,y,nx,ny] of [
  [-10.141,towerY,-1,0],[-7.035,towerY,1,0],[towerX,-2.046,0,-1],[towerX,1.608,0,1],
]) {
  for (const s of [-.627,.618]) {
    recesses.push(arch([x-ny*s,y+nx*s],[nx,ny],.99,15.06,16.99,.23,.47,false));
  }
}
function clockInset(point,normal) {
  const shape = Array.from({length:16},(_,i)=>{
    const a=2*Math.PI*i/16;
    return [.91*Math.cos(a),12.78+.91*Math.sin(a)];
  });
  const raised = shape.map(([w,h])=>[w,h+.72]);
  return hull([...relief(point,normal,shape,-.29),...relief(point,normal,raised,.37)]);
}
recesses.push(clockInset([-10.140,towerY],[-1,0]),
  clockInset([towerX,-2.047],[0,-1]),clockInset([towerX,1.608],[0,1]));
for (const x of [12.613,14.74,16.88]) {
  const y=8.139-(x-11.25)*.017;
  recesses.push(arch([x,y],[0,1],1.22,1.07,3.54,.18,.38,false),
    arch([x,y],[0,1],1.20,4.52,6.37,.17,.36,false));
}
for (const [x,y] of [[18.193,-6.770],[18.156,-3.803],[18.114,-.303]]) {
  recesses.push(arch([x,y],[1,0],1.19,1.06,3.51,.18,.41,false),
    arch([x,y],[1,0],1.21,4.55,6.55,.18,.39,false));
}

const church = union([nave,leftAisle,rightAisle,frontReturnLeft,frontReturnRight,tower,steepleBase,
  steeple,...steepleDormers,portal,steps,...piers,...dormers,house,houseFrontGable,houseBackGable,
  school,schoolReturn,houseLink,...houseChimneys,...schoolDormers]).subtract(union(recesses)).simplify(.00018);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Waalse Kerk (Rotterdam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.30,-7.36],[-14.52,-4.42],[-14.72,-1.42],[-14.66,1.61],[-14.05,4.52],
    [-13.48,7.85],[-10.98,10.19],[-7.78,10.28],[-4.37,10.30],[-1.21,10.25],[2.12,10.34],
    [5.24,10.34],[8.46,10.41],[11.69,11.05],[14.88,11.05],[18.34,10.84],[21.13,8.95],
    [22.30,5.70],[21.78,2.24],[21.52,-1.07],[21.51,-4.42],[22.87,-7.80],[23.16,-11.05],
    [22.52,-14.61],[20.93,-18.48],[17.72,-18.62],[14.44,-18.57],[11.26,-18.57],
    [7.71,-17.29],[5.01,-15.35],[4.91,-11.75],[1.58,-10.66],[-1.67,-10.69],
    [-4.99,-10.61],[-8.34,-10.57],[-11.56,-10.08]],
  replacesBuildings:['NL.IMBAG.Pand.0599100000662430','NL.IMBAG.Pand.0599100000671424'],
  description:'Traditionalistische Waalse basiliek met dubbele galmgaten, ingesnoerde achtkante naaldspits, lange zijbeuken, aangebouwde kosterswoning en zondagsschool.',
  realWorld:{address:'Schiedamse Vest 190 / Pierre Baylestraat 1, Rotterdam',architects:['Jan Verheul','J. van Wijngaarden'],
    builtYearBAG:1923,openedYear:1924,monumentNumber:513769,groundNapM:groundNap,naveRidgeNapM:13.45,
    spireApexNapM:apexNap,highestAHN5NapM:31.584},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/513769',
    'https://www.boei.nl/projecten/de-waalse-kerk-historische-blikvanger-in-modern-rotterdam/',
    'https://commons.wikimedia.org/wiki/Category:Waalse_Kerk_(Rotterdam)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000662430',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000671424',
    'https://www.ahn.nl/ahn-viewer'],
}});
