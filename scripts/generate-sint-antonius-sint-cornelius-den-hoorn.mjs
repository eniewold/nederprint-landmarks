import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='sint-antonius-sint-cornelius-den-hoorn';
const origin=[82542,446194];
const angle=20.48*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.08;
const base=Math.fround(-.90);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

const outline=[[18.834,-16.008],[18.827,-13.192],[19.078,-13.191],[19.066,-8.521],
  [16.979,-8.527],[16.958,-.432],[17.114,-.431],[17.112,.242],[16.378,.240],
  [16.367,4.389],[15.085,4.386],[15.084,7.739],[16.051,7.738],[16.049,8.499],
  [15.110,8.500],[15.110,11.770],[16.069,11.770],[16.067,12.532],[15.126,12.532],
  [15.128,15.987],[15.651,15.987],[15.653,21.093],[10.572,21.094],[10.573,20.417],
  [8.420,20.416],[8.421,20.745],[4.379,20.746],[4.379,20.470],[1.930,20.470],
  [1.930,20.862],[1.218,20.861],[1.216,18.800],[-2.460,18.802],[-2.461,20.302],
  [-15.623,20.304],[-15.624,21.215],[-18.791,21.216],[-18.789,20.391],
  [-19.704,20.392],[-19.705,8.352],[-13.291,8.394],[-13.270,5.065],
  [-11.003,5.079],[-11.001,8.601],[-6.288,8.596],[-6.287,7.311],[-2.625,7.307],
  [-2.628,4.030],[-3.540,4.030],[-3.540,3.755],[-3.917,3.758],[-3.921,.069],
  [-4.714,.069],[-4.715,-.827],[-4.574,-.828],[-4.582,-9.030],[-22.018,-9.013],
  [-22.029,-20.703],[-12.877,-20.711],[-12.873,-16.299],[-9.388,-16.300],
  [-9.391,-19.736],[-.708,-19.745],[-.704,-15.873],[.209,-15.874],[.209,-16.093],
  [1.201,-16.094],[1.841,-18.404],[1.218,-18.875],[1.718,-19.418],[2.363,-18.931],
  [4.339,-20.488],[4.175,-21.354],[4.810,-21.473],[4.973,-20.605],[7.421,-20.540],
  [7.810,-21.434],[8.425,-21.166],[8.088,-20.393],[10.154,-19.005],[10.740,-19.441],
  [11.127,-18.918],[10.431,-18.428],[11.136,-16.018]];
const footprint=prism(outline,base,relative(43));

function roofed(zone,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(zone,base,relative(43))).intersect(footprint);
}

const navePlanes=[[1.358,.003,10.30],[-1.331,.002,26.67]];
const eastAisle=[-.733,.003,19.78], westAisle=[.718,.004,10.80];
const nave=roofed(rect(.72,-4.79,11.42,20.91),navePlanes);
const choir=roofed(rect(.04,-21.63,11.43,-4.33),[
  [1.355,.007,10.222],[-1.347,.012,26.931],[.801,1.175,31.708],
  [-.631,1.345,43.327],[.005,1.36,39.84],
]);
const transeptWest=roofed(rect(-7.82,-9.37,6.48,.20),[[.002,1.334,23.662],[-.016,-1.382,12.092]]);
const transeptEast=roofed(rect(6.10,-9.65,17.16,.27),[[.019,1.354,23.645],[-.012,-1.338,12.221]]);
const aisles=[
  roofed(rect(-3.01,.14,.95,18.92),[westAisle]),
  roofed(rect(11.15,.12,15.21,17.31),[eastAisle]),
  roofed(rect(15.06,.08,16.47,17.26),[[-.053,.003,4.449]]),
  roofed(rect(-4.76,-.22,-2.75,4.05),[[.004,.010,3.499]]),
  roofed([[-3.34,-13.18],[.46,-13.12],[.78,-12.58],[-.12,-8.65],[-3.35,-8.69]],
    [[.711,.004,10.855]]),
  roofed([[11.10,-16.08],[11.92,-16.08],[15.46,-13.00],[15.37,-9.13],[11.05,-9.13]],
    [[-.742,-.004,19.882]]),
];

const northGable=roofed(rect(1.18,20.03,10.62,20.99),
  [[1.358,.003,10.62],[-1.331,.002,26.99]]);
const armGables=[
  roofed(rect(-4.76,-9.45,-4.25,.13),[[.002,1.334,23.94],[-.016,-1.382,12.40]]),
  roofed(rect(16.61,-9.64,17.17,.27),[[.019,1.354,23.94],[-.012,-1.338,12.52]]),
];
// Langs de kerk liggen lagere aanbouwen aan weerszijden van het dwarsschip.
const wings=[
  roofed(rect(-22.15,-20.85,-12.70,-8.86),
    [[1.007,-.008,25.498],[-.995,.006,-9.541],[.006,1.683,37.83],[-.003,-1.721,-12.057]]),
  roofed(rect(-13.14,-16.37,-6.53,-8.86),[[.002,-.002,3.055]]),
  roofed(rect(-9.57,-20.03,-3.10,-11.79),[[.958,.001,14.085],[-.942,.005,1.438]]),
  roofed(rect(-6.82,-12.06,-3.09,-8.87),[[.398,-.044,5.748]]),
  roofed(rect(-3.35,-20.06,1.73,-12.59),[[.004,.007,4.522]]),
  roofed(rect(11.03,-16.18,19.20,-8.45),[[-.004,-.004,5.803]]),
  roofed(rect(15.30,-13.54,19.23,-8.45),
    [[-.06,1.102,21.199],[-.094,-1.046,-1.488],[-1.069,-.015,25.996]]),
  roofed(rect(-19.88,7.14,-2.37,21.36),[[.003,.831,-2.902],[-.001,-.834,21.118]]),
  roofed(rect(-13.41,4.94,-10.88,8.46),[[.005,.010,3.498]]),
  roofed(rect(-12.15,9.22,-2.80,19.77),[[.004,.001,6.755]]),
  roofed(rect(-2.51,17.13,1.38,20.96),[[1.372,1.532,-20.221],[1.371,-1.363,34.27],[0,0,9.66]]),
  roofed(rect(8.42,16.72,15.70,21.26),[[.021,.049,13.451]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[13.06,18.55];
const shaft=rect(10.61,16.03,15.61,21.06);
const topShaft=rect(10.71,16.14,15.49,20.97);
const towerRim=rect(10.57,15.99,15.64,21.11);
const spireRing=r=>circle(tc,r,8,Math.PI/8);
const tower=[
  taper(shaft,groundNap+base,topShaft,22.58),
  taper(topShaft,22.33,towerRim,22.73),
  taper(rect(10.60,16.02,15.61,21.08),22.705,spireRing(2.17),25.03),
  taper(spireRing(2.164),25.015,spireRing(1.36),31.53),
  taper(spireRing(1.356),31.515,spireRing(.13),40.28),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=profile.map(([w,h])=>[w,top(h)?h+.69:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}

function lancet(point,normal,width,sill,head,rise,depth) {
  const r=width/2,spring=head-rise;
  const outline=[[-r,sill],[r,sill],[r,spring],[.70*r,spring+.60*rise],
    [.33*r,head-.17*rise],[0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]];
  return cut(point,normal,outline,depth,h=>h>sill+.02);
}

function pier(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.20),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.52),depth)]);
}

function pediment(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.20),
    ...facePoints(point,normal,[[-w,sill+depth*2.13],[w,sill+depth*2.13],[0,head]],depth)]);
}

const cuts=[], projections=[];
for(const [p,n] of [[[10.71,18.55],[-1,0]],[[15.49,18.55],[1,0]],
  [[13.06,16.14],[0,-1]],[[13.06,20.97],[0,1]]]) {
  const [x,y]=p,[nx,ny]=n;
  const gable=[[-1.25,22.09],[1.25,22.09],[.90,23.68],[0,25.04],[-.90,23.68]];
  const outer=gable.map(([w,z])=>[w,z+.61]);
  projections.push(hull([...facePoints(p,n,gable,-.94),...facePoints(p,n,outer,.035)]));
  cuts.push(cut(p,n,circle([0,23.45],.67,20),.31,h=>h>=23.43));
  for(const d of [-.88,.88]) {
    const pos=[x-d*ny,y+d*nx];
    cuts.push(lancet(pos,n,1.27,16.75,21.90,.94,.71));
  }
  if(n[0]===1 || n[1]===1) cuts.push(lancet(p,n,1.02,6.85,13.51,.85,.58),
    lancet(p,n,.89,2.52,4.02,.37,.38));
}

const front=[6.32,20.745];
cuts.push(lancet(front,[0,1],2.65,.21,5.87,1.66,.68),
  cut(front,[0,1],circle([0,9.49],1.61,28),.53,h=>h>=9.47),
  lancet(front,[0,1],.79,13.60,16.60,.55,.31));
for(const x of [4.45,8.18]) cuts.push(lancet([x,20.42],[0,1],.82,12.66,15.36,.54,.34));
projections.push(pediment(front,[0,1],4.20,4.02,7.12,.38));

for(const [x,n] of [[-4.58,-1],[16.97,1]]) {
  const y=-4.43;
  cuts.push(cut([x,y],[n,0],circle([0,11.10],1.82,28),.55,h=>h>=11.08));
  for(const d of [-1.03,0,1.03]) {
    cuts.push(lancet([x,y+d],[n,0],.89,4.42,9.90,.92,.41),
      lancet([x,y+d],[n,0],.69,13.37,16.20-Math.abs(d)*.83,.56,.27));
  }
  for(const d of [-3.45,3.44]) projections.push(pier([x,y+d],[n,0],.93,11.76,.49));
}
for(const [x,n,ys] of [
  [15.10,1,[2.65,6.10,10.17,14.18]],
  [-2.83,-1,[2.24,5.66]],
]) {
  for(const y of ys) cuts.push(lancet([x,y],[n,0],1.43,3.02,8.12,1.05,.48));
}
for(const [p,n,w] of [
  [[6.18,-20.58],[0,-1],1.58],[[3.48,-19.83],[-.61,-.79],1.32],
  [[1.95,-17.79],[-.966,-.261],1.24],[[9.18,-19.66],[.63,-.778],1.35],
  [[10.66,-17.38],[.953,-.302],1.32],
]) cuts.push(lancet(p,n,w,5.13,10.63,1.08,.46));
for(const x of [-18.01,-15.22,-11.68,-7.95,-4.73]) cuts.push(lancet([x,20.30],[0,1],1.10,1.04,3.49,.39,.33));

function dormer(x,y,half,ridge) {
  return roofed(rect(x-.65,y-half,x+.67,y+half),[
    [-.16,.83,ridge+.16*x-.83*y],[-.16,-.83,ridge+.16*x+.83*y],
  ]);
}
const dormers=[
  ...[4.28,9.26,14.26].map(y=>dormer(9.43,y,.59,15.31)),
  ...[2.62,6.05,10.08,14.12].map(y=>dormer(14.02,y,.52,10.35)),
  dormer(9.42,-12.35,.59,15.31),
];

// Maak bij de overgang naar float32 alleen bruikbare driehoeken aan.
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}


const solid=union([nave,choir,transeptWest,transeptEast,northGable,...armGables,
  ...aisles,...wings,...tower,...projections,...dormers]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint Antonius & Sint Cornelius (Den Hoorn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[20.37,-17.61],[20.80,-13.48],[20.87,-9.57],[18.70,-6.35],[18.71,-2.33],
    [18.57,1.65],[17.82,5.41],[17.46,9.37],[17.35,13.39],[17.77,17.10],[17.20,22.67],
    [12.49,22.87],[8.53,22.40],[3.95,22.49],[-.70,22.03],[-5.65,22.01],[-9.89,22.04],
    [-14.45,22.04],[-19.12,22.67],[-21.45,19.57],[-21.43,15.15],[-21.40,10.20],
    [-17.32,6.67],[-11.91,3.53],[-8.37,6.84],[-5.75,3.41],[-6.47,-2.36],
    [-7.17,-7.13],[-12.04,-7.47],[-17.12,-7.31],[-22.95,-8.94],[-23.70,-13.44],
    [-23.74,-18.68],[-22.47,-22.46],[-17.81,-22.40],[-13.00,-22.48],[-8.78,-21.44],
    [-4.25,-21.40],[-.07,-21.05],[3.08,-21.62],[6.88,-23.00],[10.68,-21.38],[14.79,-17.75]],
  replacesBuildings:['NL.IMBAG.Pand.1842100000002112'],
  description:'Neogotische driebeukige kruiskerk met terzijde geplaatste klokkentoren, zijbeuken onder lessenaardaken en driezijdige koorsluiting.',
  realWorld:{address:'Hoornseweg 12, Den Hoorn',architects:['Nicolaas Molenaar sr.','Nicolaas Molenaar jr.'],
    construction:'1916–1922',firstUse:1917,towerCompletion:1922,monument:'GM1842-134',
    groundNapM:groundNap,naveRidgeNapM:18.58,highestAHNNapM:38.951,spireTopNapM:40.28},
  sources:['https://cuatro.sim-cdn.nl/middendelfland/uploads/rapport_kerkenvisie.pdf?cb=G3hBF0ae#page=108',
    'https://monumenten.middendelfland.net/monumenten/denhoornrkkerk.php',
    'https://cultuur.middendelfland.net/denhoorn/antoniuscorneliuskerk.htm',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1842100000002112',
    'https://www.ahn.nl/ahn-viewer'],
}});
