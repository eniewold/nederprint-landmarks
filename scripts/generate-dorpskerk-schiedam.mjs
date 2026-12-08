import { Manifold, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'dorpskerk-schiedam';
const origin = [85550,439236];
const angle = 2.37*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.28;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(29)));
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

function centred(x,y,hx,hy=hx) {
  return rect(x-hx,y-hy,x+hx,y+hy);
}

const southRoof = [[-.015,1.466,18.978],[.020,-1.489,8.212]];
const northRoof = [[-.037,1.494,4.734],[.030,-1.605,18.757]];
const southNave = roofed([[-7.46,-9.03],[11.68,-9.03],[11.67,1.39],[-7.81,1.40]],southRoof);
const northNave = roofed([[-7.80,.81],[11.66,.86],[11.65,7.81],[11.29,7.85],[11.28,8.73],
  [7.33,8.64],[7.32,7.69],[-6.96,7.39],[-7.78,7.50]],northRoof);
const gables = [
  roofed(rect(11.45,-8.99,11.86,1.35),southRoof.map(([a,b,c])=>[a,b,c+.32])),
  roofed([[11.35,.97],[11.82,1.01],[11.79,7.70],[11.42,7.70]],
    northRoof.map(([a,b,c])=>[a,b,c+.24])),
  roofed(rect(-7.91,-8.90,-7.47,-1.62),southRoof.map(([a,b,c])=>[a,b,c+.30])),
  roofed(rect(-7.99,1.12,-7.55,7.48),northRoof.map(([a,b,c])=>[a,b,c+.18])),
];
const finials = [
  loft(rect(11.49,-3.95,11.84,-3.21),12.71,rect(11.52,-3.91,11.81,-3.27),14.63),
  loft(rect(11.47,4.14,11.79,4.90),10.18,rect(11.53,4.21,11.76,4.84),12.28),
];

const vestryRoof = [[1.474,-.027,21.845],[-1.489,.003,-7.330],[-.433,-1.620,13.274]];
const vestry = roofed([[-12.68,-.08],[-11.66,-.10],[-11.64,-1.22],[-7.22,-1.20],
  [-7.21,7.59],[-8.70,8.83],[-10.82,8.92],[-12.58,7.19]],vestryRoof);
const westEntry = roofed([[-12.15,-1.26],[-11.65,-1.25],[-11.63,.19],[-12.62,.22],
  [-12.67,1.77],[-11.37,1.79],[-11.37,-1.21]],[[1.474,-.027,21.845],[0,0,4.50]]);

const towerFoot = [[-12.26,-6.56],[-7.39,-6.64],[-6.57,-5.56],[-6.53,-1.26],
  [-11.64,-1.20],[-12.15,-1.17]];
const shaft = rect(-11.50,-5.93,-6.33,-1.42);
const bell = rect(-11.39,-5.79,-6.37,-1.45);
const cornice = rect(-11.64,-6.01,-6.10,-1.23);
const spireFoot = rect(-11.58,-5.95,-6.16,-1.29);
const spireShoulder = centred(-8.88,-3.63,1.90,1.67);
const tower = [
  prism(towerFoot,base,rel(6.88)),
  loft([[-12.22,-6.52],[-7.39,-6.60],[-6.60,-5.53],[-6.57,-1.29],
    [-11.64,-1.24],[-12.12,-1.21]],6.69,shaft,8.38),
  prism(shaft,rel(8.27),rel(13.13)),
  loft(rect(-11.48,-5.91,-6.35,-1.44),12.97,bell,13.40),
  prism(bell,rel(13.31),rel(18.58)),
  loft(rect(-11.37,-5.77,-6.39,-1.47),18.30,cornice,18.86),
  loft(spireFoot,18.82,spireShoulder,20.23),
  hull([...ring(centred(-8.88,-3.63,1.87,1.64),20.17),[-8.89,-3.44,rel(24.16)]]),
];
const dormer = hull([...ring(rect(-7.44,-4.24,-6.91,-3.00),19.15),
  ...ring(rect(-7.44,-4.24,-6.91,-3.00),20.30),
  [-7.54,-3.62,rel(21.33)],[-6.86,-3.62,rel(20.64)]]);

function facePoints([x,y],[nx,ny],shape,d) {
  return shape.map(([w,z])=>[x-w*ny+d*nx,y+w*nx+d*ny,rel(z)]);
}

function recess(point,normal,shape,depth,rise) {
  const inner = shape.map(([w,z])=>[w,rise(z)?z-1.73*depth:z]);
  const outer = shape.map(([w,z])=>[w,rise(z)?z+.82:z]);
  return hull([...facePoints(point,normal,inner,-depth),...facePoints(point,normal,shape,0),
    ...facePoints(point,normal,outer,.64)]);
}

function pointed(point,normal,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.74*w,head-.63*rise],
    [.46*w,head-.34*rise],[0,head],[-.46*w,head-.34*rise],[-.74*w,head-.63*rise],[-w,head-rise]];
  return recess(point,normal,shape,depth,z=>z>sill+.02);
}

function window(point,normal,width,sill,head,depth) {
  return recess(point,normal,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function clock(point,normal,diameter,centre,depth) {
  return recess(point,normal,circle([0,centre],diameter/2,22),depth,z=>z>=centre);
}

function buttress(point,normal,width,head,depth) {
  const low = groundNap+base,w=width/2;
  return hull([...facePoints(point,normal,rect(-w,low,w,head),-.28),
    ...facePoints(point,normal,rect(-w,low,w,head-depth*1.63),depth)]);
}

function belt(point,normal,width,bottom,top,depth) {
  const w=width/2;
  return hull([...facePoints(point,normal,rect(-w,bottom,w,top),-.14),
    ...facePoints(point,normal,rect(-w,bottom+1.54*(.14+depth),w,top),depth)]);
}

const gutter = roofed(rect(-7.88,.78,11.67,1.51),[[0,0,6.96]]);
const westJunction = roofed(rect(-11.38,-1.63,-7.07,1.12),[[0,0,6.17]]);
const parts = [southNave,northNave,gutter,westJunction,...gables,...finials,vestry,westEntry,...tower,dormer];
const cuts = [
  pointed([-12.23,-4.12],[-1,0],1.53,-.01,3.54,.73,.60),
  pointed([-4.67,-9.03],[0,-1],1.40,-.02,3.18,.79,.53),
  pointed([11.86,-6.23],[1,0],1.93,2.50,7.35,1.43,.67),
  pointed([11.86,-1.31],[1,0],1.81,2.68,6.97,1.31,.63),
  pointed([11.80,4.44],[1,0],1.68,2.24,6.35,1.30,.60),
  window([-12.62,2.53],[-1,0],1.08,.64,3.59,.43),
];
for (const x of [-5.62,-1.17,3.33,7.87]) {
  cuts.push(pointed([x,-9.03],[0,-1],1.92,2.26,6.78,1.34,.59));
}
for (const x of [-4.78,-.31,4.06,8.49]) {
  const y = x>7.34?8.68:7.53;
  cuts.push(pointed([x,y],[0,1],1.75,2.32,6.42,1.16,.52));
}
for (const x of [-6.58,-3.34,1.04,5.63,10.05]) {
  parts.push(buttress([x,-9.02],[0,-1],1.02,5.68,.54));
}
for (const [x,y] of [[-6.46,7.40],[-2.65,7.50],[1.68,7.57],[5.87,7.66],[10.61,8.63]]) {
  parts.push(buttress([x,y],[0,1],.91,5.29,.48));
}
for (const [point,n] of [[[-11.39,-3.62],[-1,0]],[[-6.37,-3.62],[1,0]],
  [[-8.88,-5.79],[0,-1]],[[-8.88,-1.45],[0,1]]]) {
  cuts.push(pointed(point,n,1.33,13.67,17.04,1.13,.72));
  for (const w of [-1.60,1.60]) {
    const p = [point[0]-w*n[1],point[1]+w*n[0]];
    cuts.push(pointed(p,n,1.02,11.25,16.40,1.20,.32));
  }
  cuts.push(clock(point,n,1.46,17.79,.39));
  parts.push(belt(point,n,4.08,13.01,13.50,.14));
}
for (const y of [4.08,5.79,7.15]) {
  cuts.push(window([-12.60,y],[-1,0],.95,1.03,3.49,.42));
}
cuts.push(window([-8.83,8.83],[0,1],1.04,1.17,3.56,.36),
  window([-10.36,8.89],[0,1],1.04,1.19,3.54,.36));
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
if(unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if(church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Onverwachte topologie: '+[church.status(),church.decompose().length,church.genus()]);
}
await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Dorpskerk (Schiedam)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.64,-7.42],[-14.65,-4.56],[-14.67,-.86],[-14.68,3.07],
    [-14.45,7.49],[-12.96,9.45],[-9.47,10.86],[-6.19,9.98],[-2.64,9.56],
    [1.32,9.73],[5.51,9.81],[9.67,10.54],[13.74,9.98],[13.88,6.16],[13.91,2.10],
    [13.92,-2.61],[13.96,-6.57],[13.91,-9.36],[10.59,-11.08],[6.26,-11.05],
    [2.26,-11.04],[-1.78,-11.02],[-5.66,-10.95],[-9.28,-8.73],[-12.42,-8.62]],
  replacesBuildings:['NL.IMBAG.Pand.0606100000010339'],
  description:'Laatgotische Dorpskerk in Kethel met twee evenwijdige zadeldaken, westelijke klokkentoren en lagere consistorie.',
  realWorld:{address:'Noordeinde 10, Schiedam-Kethel',bagConstruction:1300,monument:33299,
    towerRebuilt:1601,naveRebuilt:1630,groundNapM:groundNap,southNaveRidgeNapM:13.67,
    northNaveRidgeNapM:11.53,vestryRidgeNapM:7.35,highestAHNNapM:23.126,
    spireRoofTopNapM:24.16},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33299',
    'https://www.openmonumentendag.nl/monument/dorpskerk-6/',
    'https://www.pgkethel.nl/Organisatie/Kerkrentmeesters',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Kethel',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000010339',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
