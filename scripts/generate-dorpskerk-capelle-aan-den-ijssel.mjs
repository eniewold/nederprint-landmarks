import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug='dorpskerk-capelle-aan-den-ijssel';
const origin=[100550,437840];
const angle=4.10*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.46;
const base=Math.fround(-.78);
const relative=nap=>nap-groundNap;
const ring=(outline,nap)=>ring3(outline,relative(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(20)));
}

function facet([x0,y0],[x1,y1],wallTop,slope) {
  const d=Math.hypot(x1-x0,y1-y0);
  const a=-(y1-y0)*slope/d, b=(x1-x0)*slope/d;
  return [a,b,wallTop-a*x0-b*y0];
}

const navePlanes=[[.010,1.395,13.43],[-.005,-1.413,15.54]];
const nave=roofed([[-13.54,-5.40],[6.68,-5.39],[6.66,6.49],[-13.55,6.57]],navePlanes);
const choirPlan=[[6.45,-3.97],[10.63,-3.89],[14.65,-3.87],[16.56,-3.30],[18.38,-1.21],
  [18.60,-.38],[18.64,1.55],[18.40,2.28],[17.31,3.86],[16.73,4.24],[14.84,4.86],
  [10.71,4.94],[6.45,5.06]];
const choirPlanes=[[-.032,1.554,12.65],[-.034,-1.626,14.95],
  facet([16.56,-3.30],[18.60,-.38],6.42,1.65),
  facet([18.60,-.38],[18.64,1.55],6.55,1.67),
  facet([18.64,1.55],[16.73,4.24],6.46,1.67)];
const choir=roofed(choirPlan,choirPlanes);
const eastGable=roofed([[6.35,-5.40],[6.76,-5.39],[6.75,6.51],[6.35,6.53]],
  [[.010,1.395,13.76],[-.005,-1.413,15.87]]);

const wings=[
  roofed([[-17.55,-5.46],[-13.11,-5.40],[-13.11,-1.82],[-17.56,-1.82]],[[-.018,.838,8.63]]),
  roofed([[-17.57,3.19],[-13.11,3.19],[-13.11,6.56],[-17.60,6.57]],[[-.056,-.86,9.34]]),
];

function taper(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const tc=[-14.64,.73];
const towerFoot=rect(-17.58,-2.24,-11.72,3.57);
const shaft=rect(-17.57,-1.91,-11.87,3.33);
const cornice=rect(-17.73,-2.08,-11.71,3.50);
const octagon=r=>circle(tc,r,8,Math.PI/8);
const spire=[[2.10,17.90],[1.76,18.64],[1.30,20.36],[.87,22.58],[.43,25.79],[.13,28.30],[.055,29.24]];
const tower=[
  prism(towerFoot,base,relative(9.13)),
  taper(towerFoot,9.08,shaft,9.58),
  prism(shaft,relative(9.45),relative(17.92)),
  taper(shaft,17.80,cornice,18.09),
  ...spire.slice(1).map(([r,h],i)=>taper(octagon(spire[i][0]),spire[i][1]-.015,octagon(r),h)),
];

function facePoints([x,y],[nx,ny],profile,d) {
  return profile.map(([w,nap])=>[x-w*ny+d*nx,y+w*nx+d*ny,relative(nap)]);
}

function cut(point,normal,profile,depth,top) {
  const inner=profile.map(([w,h])=>[w,top(h)?h-depth*2.00:h]);
  const outer=profile.map(([w,h])=>[w,top(h)?h+.68:h]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,profile,0),
    ...facePoints(point,normal,outer,.49)]);
}

function arch(point,normal,width,sill,head,rise,depth,pointed=false) {
  const r=width/2,spring=head-rise;
  const outline=[[-r,sill],[r,sill]];
  if(pointed) {
    outline.push([r,spring],[.70*r,spring+.60*rise],[.33*r,head-.17*rise],
      [0,head],[-.33*r,head-.17*rise],[-.70*r,spring+.60*rise],[-r,spring]);
  } else {
    for(let i=0;i<=10;i++) {
      const a=Math.PI*i/10;
      outline.push([r*Math.cos(a),spring+rise*Math.sin(a)]);
    }
  }
  return cut(point,normal,outline,depth,h=>h>sill+.02);
}

function buttress(point,normal,width,head,depth) {
  const floor=groundNap+base, half=width/2;
  return hull([...facePoints(point,normal,rect(-half,floor,half,head),-.17),
    ...facePoints(point,normal,rect(-half,floor,half,head-depth*1.52),depth)]);
}

function pediment(point,normal,width,sill,head,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,[[-w,sill],[w,sill],[0,head]],-.19),
    ...facePoints(point,normal,[[-w,sill+depth*2.13],[w,sill+depth*2.13],[0,head]],depth)]);
}

const cuts=[], projections=[];
for(const [y,n,piers,windows] of [
  [-5.37,-1,[-12.64,-8.87,-5.22,-1.44,2.22,6.00],[-10.75,-7.06,-3.38,.40,4.08]],
  [6.52,1,[-12.40,-8.75,-4.98,-1.31,2.44,6.25],[-10.57,-6.86,-3.12,.56,4.32]],
]) {
  const normal=[0,n];
  for(const x of piers) projections.push(buttress([x,y],normal,.76,6.03,.86));
  for(const x of windows) cuts.push(arch([x,y],normal,1.69,2.20,5.70,.96,.46,true));
}
cuts.push(arch([-3.38,-5.39],[0,-1],1.16,.52,1.95,.36,.33));

for(const [point,normal] of [
  [[10.17,-3.91],[0,-1]],[[14.24,-3.88],[0,-1]],[[10.33,4.98],[0,1]],[[14.44,4.88],[0,1]],
  [[16.83,-2.98],[.754,-.657]],[[18.50,-.84],[.954,-.300]],
  [[18.50,1.91],[.954,.300]],[[17.01,4.04],[.800,.600]],
]) projections.push(buttress(point,normal,.76,6.18,.85));
for(const [point,normal,width] of [
  [[8.36,-3.94],[0,-1],1.57],[[12.17,-3.88],[0,-1],1.65],[[8.36,5.01],[0,1],1.57],
  [[12.38,4.91],[0,1],1.62],[[16.00,-3.48],[.285,-.959],1.41],[[17.73,-2.08],[.754,-.657],1.26],
  [[18.63,.58],[1,0],1.15],[[17.85,3.05],[.833,.553],1.26],[[15.93,4.49],[.288,.957],1.43],
]) cuts.push(arch(point,normal,width,2.13,5.91,.86,.43,true));

for(const [p,n] of [[[-17.57,.73],[-1,0]],[[-11.87,.73],[1,0]],
  [[-14.63,-1.91],[0,-1]],[[-14.63,3.33],[0,1]]]) {
  cuts.push(arch(p,n,1.47,12.48,15.53,.73,.60),
    cut(p,n,circle([0,16.75],.56,16),.21,h=>h>=16.73));
  if(n[0] !== 1) cuts.push(arch(p,n,.64,9.83,11.46,.32,.27));
}
cuts.push(arch([-17.58,.73],[-1,0],1.23,.56,3.61,.40,.48),
  arch([-17.57,-3.79],[-1,0],.87,.53,2.53,.23,.34),
  arch([-17.59,4.93],[-1,0],.87,.52,2.58,.25,.34),
  arch([-17.57,-3.79],[-1,0],.59,3.37,4.40,.26,.23),
  arch([-17.59,4.93],[-1,0],.59,3.37,4.48,.26,.23));
projections.push(pediment([-17.57,.73],[-1,0],1.88,3.72,4.76,.36));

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


const solid=union([nave,choir,eastGable,...wings,...tower,...projections]).subtract(union(cuts));
const church=weldExportSolid(solid.simplify(.0015));
const unsupported=downFaces(church,base);
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,40)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({status:church.status(),genus:church.genus(),
    sections:church.decompose().map(part=>part.boundingBox())}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Capelle aan den IJssel)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19.40,-6.13],[-18.96,-2.45],[-19.20,1.48],[-19.11,5.88],
    [-17.99,8.20],[-14.23,8.83],[-10.33,9.03],[-6.47,8.89],[-2.63,8.83],[1.17,8.79],[5.00,8.85],
    [8.44,7.36],[11.79,7.15],[15.22,7.03],[18.53,6.37],[20.56,3.29],[20.88,.75],
    [20.82,-2.12],[19.25,-3.94],[16.40,-5.08],[12.25,-5.60],[8.05,-5.68],
    [4.57,-7.71],[.74,-7.68],[-2.95,-7.68],[-6.65,-7.67],[-10.46,-7.68],[-14.25,-7.40]],
  replacesBuildings:['NL.IMBAG.Pand.0502100000021055'],
  description:'Eenbeukige dorpskerk met vijfzijdig koor, steunberen en een vierkante westtoren met twee lessenaardaken en ingesnoerde spits.',
  realWorld:{address:'Kerklaan 2, Capelle aan den IJssel',naveConstruction:'1593–1594',
    choirConstruction:'1664–1665',currentTower:'1806–1807',bagRecordedYear:1700,
    monuments:['11473','11474'],groundNapM:groundNap,naveRidgeNapM:14.55,
    choirRidgeNapM:13.52,highestAHNNapM:28.529,spireRoofTopNapM:29.24},
  sources:['https://www.dorpskerkcapelle.nl/geschiedenis-kerkgebouw/',
    'https://www.capelleaandenijssel.nl/geschiedenis-capelle',
    'https://lokaleregelgeving.overheid.nl/CVDR748196',
    'https://rijksmonumenten.nl/monument/11473/hervormde-of-dorpskerk/capelle-aan-den-ijssel/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0502100000021055',
    'https://www.ahn.nl/ahn-viewer'],
}});
