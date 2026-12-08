import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'sint-jozefkerk-heeg';
const origin = [169622,553500];
const angle = 90 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .51;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(38)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.62*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.87:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.51)]);
}

function arched(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.76*w,head-.58*rise],[.45*w,head-.29*rise],
    [0,head],[-.45*w,head-.29*rise],[-.76*w,head-.58*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.17),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.37*depth),depth)]);
}


const naveRoof = [[-.010,1.624,15.901],[-.005,-1.623,15.964]];
const choirRoof = [[-.049,1.910,16.018],[-.045,-1.894,16.113]];
const nave = roofed([[-15.21,-4.59],[11.27,-4.53],[11.26,4.67],[-15.18,4.76]],naveRoof);
const choir = roofed([[9.08,-4.51],[14.68,-4.49],[17.56,-1.44],[17.56,1.49],
  [14.68,4.46],[9.08,4.56]],[
  ...choirRoof,[-1.883,1.462,43.14],[-1.959,-1.496,44.577],[-3.13,-.033,61.78],
]);
const eastTransept = roofed([[4.85,-3.96],[4.85,-7.53],[4.56,-7.86],[10.78,-7.92],
  [11.29,-7.59],[11.29,-4.12]],[
  [1.697,-.013,.033],[-1.691,-.001,27.417],[-.057,2.361,28.91],
]);
const westTransept = roofed([[4.67,4.09],[4.65,7.99],[4.53,8.16],[11.27,8.17],
  [11.27,4.10]],[
  [1.727,.016,-.145],[-1.638,.002,26.853],[.058,-2.238,27.255],
]);
const eastVestry = roofed([[11.15,-7.42],[15.62,-7.42],[16.56,-5.43],[16.56,-4.97],
  [15.65,-3.35],[11.15,-3.98]],[
  [-.042,.848,11.392],[-.865,.559,21.997],
]);
const westVestry = roofed([[11.17,4.06],[15.69,3.44],[16.51,5.46],[15.56,7.66],
  [11.17,7.66]],[[-.030,-.804,11.046],[-1.235,-.077,25.032]]);
const flatAnnex = roofed(rect(-.42,4.52,5.06,8.34),[[-.001,-.011,3.898]]);
const chapel = roofed([[-16.15,4.23],[-16.03,1.98],[-13.03,2.06],[-13.40,4.78],
  [-14.51,5.89]],[
  [1.180,-.64,26.82],[-1.29,-.77,-6.64],[.064,-1.14,12.87],
]);

const towerPlan = [[-17.905,-2.328],[-13.10,-2.328],[-13.10,2.47],[-17.895,2.495]];
const tower = prism(towerPlan,base,rel(21.33));
const towerCrown = [[-17.87,-2.39],[-13.03,-2.39],[-13.03,2.54],[-17.86,2.56]];
const spireShoulder = [[-16.62,-1.37],[-14.99,-1.34],[-14.37,-.72],[-14.39,.79],
  [-14.99,1.39],[-16.64,1.40],[-17.23,.87],[-17.22,-.72]];
const cornice = hull([...ring(towerPlan,21.04),...ring(towerCrown,21.39),...ring(towerCrown,21.55)]);
const spireSplay = hull([...ring(towerCrown,21.46),...ring(spireShoulder,23.64)]);
const spire = hull([...ring(spireShoulder,23.53),[-15.76,.04,rel(34.15)]]);

const transeptChimney = prism(rect(7.46,5.67,8.35,6.52),rel(11.64),rel(15.22));
const parts = [nave,choir,eastTransept,westTransept,eastVestry,westVestry,flatAnnex,transeptChimney,
  chapel,tower,cornice,spireSplay,spire];
const cuts = [
  arched([-17.90,.06],[-1,0],1.90,.65,4.84,1.16,.60),
  recess([-17.90,.06],[-1,0],circle([0,8.77],.84,20),.31,z=>z>8.38),
  arched([-16.13,3.51],[-1,.05],.87,1.26,3.80,.69,.36),
  arched([-15.18,-3.49],[-1,0],.90,.83,3.58,.63,.36),
  arched([9.18,-7.91],[0,-1],1.24,2.22,5.02,.58,.32),
  arched([6.46,8.17],[0,1],1.51,2.68,6.45,.82,.39),
  arched([13.14,-7.42],[0,-1],1.0,1.38,4.00,.55,.31),
  arched([13.38,7.66],[0,1],1.0,1.39,4.00,.55,.31),
  arched([16.06,6.57],[.86,.51],.82,1.23,3.93,.55,.24),
];

for (const x of [-11.56,-6.71,-1.71,2.72]) {
  cuts.push(arched([x,-4.56],[0,-1],1.65,2.74,7.64,1.07,.42));
}
for (const x of [-11.27,-6.55,-1.98]) {
  cuts.push(arched([x,4.74],[0,1],1.58,2.72,7.38,.95,.42));
}
for (const [point,normal] of [
  [[16.32,-2.78],[.72,-.70]],[[17.56,.19],[1,0]],[[16.53,2.59],[.72,.70]],
]) cuts.push(arched(point,normal,1.53,2.72,7.88,1.18,.48));
for (const [x,y,normal,w,d] of [
  [.78,-4.55,[0,-1],.55,.88],[-3.88,4.74,[0,1],.56,.92],[-8.51,4.76,[0,1],.57,.91],
  [4.70,-7.86,[-.69,-.72],.57,.57],[10.99,-7.93,[0,-1],.58,.90],
  [4.73,8.15,[-.63,.78],.64,.55],[11.02,8.17,[0,1],.56,.88],
  [17.53,-1.50,[.83,-.56],.58,.82],[17.52,1.55,[.83,.56],.58,.79],
]) parts.push(buttress([x,y],normal,w,6.79,d));

for(const [x,y,n] of [[-17.9,.05,[-1,0]],[-13.10,.07,[1,0]],
  [-15.49,-2.328,[0,-1]],[-15.49,2.48,[0,1]]]) {
  for (const w of [-.70,.70]) {
    const p = [x-w*n[1],y+w*n[0]];
    cuts.push(arched(p,n,1.04,15.45,20.51,.71,.63));
  }
}
for (const y of [-1.22,-.41,.41,1.22]) {
  cuts.push(arched([-17.90,y],[-1,0],.52,4.94,7.16,.55,.31));
}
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
const church = weldExportSolid(union(parts).subtract(union(cuts)).simplify(.0015));
const unsupported = downFaces(church,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Sint-Jozefkerk (Heeg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19.45,-2.75],[-19.55,-.33],[-19.46,2.66],[-17.79,4.19],[-15.98,6.98],
    [-12.03,6.54],[-6.04,6.85],[-1.52,6.53],[1.77,9.23],[4.21,9.88],[8.22,9.42],
    [12.42,8.93],[16.45,8.12],[19.25,4.24],[19.91,1.09],[19.82,-2.60],[17.23,-7.18],
    [13.65,-8.70],[8.12,-9.17],[4.04,-9.67],[-.70,-6.10],[-5.65,-5.62],[-9.79,-5.76],
    [-13.48,-5.71],[-16.51,-4.51]],
  replacesBuildings:['NL.IMBAG.Pand.0683100000294790'],
  description:'Neogotische kruiskerk met een noordelijk koor, een dwarsschip, een doopkapel en een zuidelijke geveltoren met ingesnoerde spits.',
  realWorld:{address:'Harinxmastrjitte 41, Heeg',construction:1876,architect:'P.J.H. Cuypers',
    currentUse:'Sint Antonius van Paduaparochie, locatie Heeg',groundNapM:groundNap,naveRidgeNapM:16.05,
    towerShoulderNapM:21.55,highestAHNNapM:33.045,spireRoofTopNapM:34.15},
  sources:['https://sintantoniusparochie.nl/heeg/',
    'https://sintantoniusparochie.nl/nieuws/feestelijke-viering-150-jaar-st-jozefkerk-heeg/',
    'https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0076.php',
    'https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk,_Heeg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000294790',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
