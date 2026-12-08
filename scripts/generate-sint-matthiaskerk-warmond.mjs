import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'sint-matthiaskerk-warmond';
const origin = [94515,468078];
const angle = 10.00*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .96;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;
const ring = (outline,nap) => ring3(outline,rel(nap));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(35)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth,rise) {
  const inner = shape.map(([w,z]) => [w,rise(z)?z-1.64*depth:z]);
  const outer = shape.map(([w,z]) => [w,rise(z)?z+.93:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.56)]);
}

function arch(point,n,width,sill,head,rise,depth) {
  const w = width/2;
  const shape = [[-w,sill],[w,sill],[w,head-rise],[.87*w,head-.48*rise],
    [.50*w,head-.15*rise],[0,head],[-.50*w,head-.15*rise],[-.87*w,head-.48*rise],[-w,head-rise]];
  return recess(point,n,shape,depth,z=>z>sill+.02);
}

function window(point,n,width,sill,head,depth) {
  return recess(point,n,rect(-width/2,sill,width/2,head),depth,z=>z>sill+.02);
}

function buttress(point,n,width,head,depth) {
  const w = width/2, bottom = groundNap+base;
  return hull([...alongWall(point,n,rect(-w,bottom,w,head),-.20),
    ...alongWall(point,n,rect(-w,bottom,w,head-1.60*depth),depth)]);
}

function loft(lower,bottom,upper,top) {
  return hull([...ring(lower,bottom),...ring(upper,top)]);
}

const naveWestRoof = [[.002,1.361,26.774],[-.008,-1.363,9.471]];
const naveEastRoof = [[.001,1.342,26.819],[-.011,-1.342,9.762]];
const transeptRoof = [[1.550,.001,19.594],[-1.533,.001,16.943]];
const choirRoof = [[...naveEastRoof[0]],[...naveEastRoof[1]],
  [-1.268,.646,36.511],[-1.052,-.859,24.263]];
const nave = [
  roofed(rect(-21.55,-11.01,-.76,-1.72),naveWestRoof),
  roofed(rect(-1.06,-11.42,11.38,-1.37),naveEastRoof),
  roofed([[10.86,-11.34],[11.37,-11.34],[13.76,-10.19],[15.53,-7.84],[15.54,-5.01],
    [13.89,-2.78],[11.69,-2.04],[11.69,-1.36],[10.86,-1.37]],choirRoof),
  roofed(rect(-21.70,-10.72,-21.24,-1.84),naveWestRoof.map(([a,b,c])=>[a,b,c+.36])),
  roofed([[-4.98,-18.58],[3.57,-18.57],[3.58,-10.98],[5.90,-10.98],
    [5.91,-8.13],[3.54,-8.13],[3.54,5.91],[-5.09,5.91],[-5.08,-11.02],[-4.98,-11.02]],transeptRoof),
  roofed(rect(-4.75,-18.74,3.54,-18.33),transeptRoof.map(([a,b,c])=>[a,b,c+.39])),
  roofed(rect(-4.79,5.65,3.35,6.06),transeptRoof.map(([a,b,c])=>[a,b,c+.34])),
];

const outbuildings = [
  roofed(rect(-21.56,-14.91,-4.78,-10.63),[[.001,.634,18.027]]),
  roofed(rect(-21.51,-1.93,-4.95,2.42),[[-.001,-.633,10.009]]),
  roofed(rect(3.43,-18.57,11.37,-10.91),[[-.001,-1.063,-4.211],[-.008,1.064,27.694]]),
  roofed(rect(-25.26,-9.38,-20.97,-3.16),[[.004,.615,13.054],[.024,-.622,5.769]]),
  roofed([[11.00,-16.94],[11.37,-16.94],[12.90,-15.94],[12.90,-13.68],[11.37,-12.68],
    [11.37,-11.37],[10.90,-11.37]],[[-.676,.070,17.07]]),
  roofed(rect(-17.01,2.11,-6.51,6.53),[[-.010,-.061,5.72]]),
  roofed(rect(-17.00,6.19,-14.44,12.05),[[-.254,-.031,-.393]]),
  roofed(rect(-7.02,-.26,2.88,5.91),[[-.002,-.621,10.06]]),
  roofed(rect(1.63,-3.37,11.69,1.95),[[.005,.895,9.229],[-.039,-.995,9.43]]),
  roofed(rect(9.19,-2.11,11.69,1.95),[[-.955,-.035,18.13]]),
];

const northChapel = roofed([[-3.39,9.88],[-3.30,7.93],[-1.82,6.44],[-1.84,5.67],
  [.11,5.67],[.10,6.49],[1.56,7.93],[1.60,9.76],[.26,11.18],[-1.88,11.26]],[
  [.494,-.470,13.208],[-.661,-.085,8.908],[.569,.519,4.799],
  [-.142,.767,2.155],[-.177,-.665,14.505],
]);

const connector = [
  roofed([[2.58,5.73],[7.95,5.70],[10.07,8.29],[10.99,10.99],[2.73,10.98]],[[.004,.004,6.236]]),
  roofed([[7.77,3.9],[7.98,4.59],[13.26,10.10],[11.24,12.02],[7.02,10.99],
    [2.73,10.98],[2.73,6.14]],[
    [-.775,.715,9.24],[.765,-.717,8.78],[.864,.897,-4.318],
  ]),
];

const rectory = [
  roofed([[7.78,15.10],[9.54,13.55],[7.02,10.95],[13.20,10.03],[16.99,6.50],[26.43,16.36],
    [14.56,27.72],[11.15,24.16],[13.94,21.50]],[
    [-.580,.550,18.091],[.702,-.675,16.233],[.316,-.307,15.591],
  ]),
  roofed([[16.94,6.51],[17.23,6.75],[19.04,6.68],[20.42,8.13],[20.28,9.93],[19.97,10.29],
    [16.77,7.66]],[[-.580,.550,18.091],[0,0,10.96]]),
  roofed([[11.15,24.16],[13.94,21.41],[16.50,23.99],[14.56,27.72]],
    [[-.001,0,6.741]]),
];

function octagon(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
const ruiter = [
  loft(octagon(-.87,-6.30,1.67),16.33,octagon(-.87,-6.30,1.25),20.80),
  prism(octagon(-.87,-6.30,1.23),rel(20.64),rel(21.79)),
  loft(octagon(-.87,-6.30,1.22),21.57,octagon(-.87,-6.30,1.36),21.91),
  loft(octagon(-.87,-6.30,1.33),21.86,octagon(-.87,-6.30,.72),23.64),
  hull([...ring(octagon(-.87,-6.30,.71),23.58),[-.78,-6.29,rel(29.08)]]),
];

const parts = [...nave,...outbuildings,northChapel,...connector,...rectory,...ruiter];
const cuts = [
  arch([-.74,-18.74],[0,-1],3.80,5.18,13.04,2.44,.62),
  arch([-.73,-18.74],[0,-1],.91,14.12,15.73,.46,.39),
  arch([-.74,6.06],[0,1],3.52,5.64,12.75,2.16,.60),
  arch([-.74,6.06],[0,1],.91,14.02,15.52,.40,.37),
  arch([-25.26,-6.25],[-1,0],2.14,1.14,5.13,1.13,.54),
  arch([-21.70,-6.24],[-1,0],2.89,6.32,13.21,1.72,.45),
  arch([15.53,-6.41],[1,0],1.61,4.18,11.42,1.23,.54),
  arch([-1.01,11.23],[0,1],1.01,4.17,6.81,.68,.37),
];
for (const x of [-18.52,-14.57,-10.62,-6.71]) {
  cuts.push(arch([x,-14.91],[0,-1],1.54,3.20,8.34,1.09,.43));
  cuts.push(arch([x,2.42],[0,1],1.52,3.05,8.19,1.00,.41));
}
for (const x of [4.70,7.21,9.84]) {
  cuts.push(arch([x,-18.57],[0,-1],1.30,3.38,7.96,1.10,.44));
}
for (const [p,n] of [[[14.97,-8.92],[.83,-.55]],[[15.10,-4.14],[.84,.54]]]) {
  cuts.push(arch(p,n,1.38,4.14,11.30,1.26,.46));
}
for (const x of [-20.72,-16.65,-12.59,-8.62,-5.17]) {
  parts.push(buttress([x,-14.90],[0,-1],.80,7.91,.54));
}
for(const [x,y] of [[-4.24,-18.57],[2.83,-18.57]]) {
  parts.push(buttress([x,y],[0,-1],.88,10.20,.50));
}
for (const [p,n] of [[[17.96,7.16],[.73,-.69]],[[22.37,12.28],[.73,-.69]],
  [[24.44,18.13],[.69,.72]],[[21.41,21.19],[.69,.72]],[[18.50,24.00],[.69,.72]]]) {
  cuts.push(window(p,n,1.27,2.73,5.18,.36),window(p,n,1.23,5.99,8.41,.34));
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
  name:'Sint Matthiaskerk (Warmond)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-27.8,-11.2],[-28,-7.3],[-28,-2.5],[-25.2,2.2],[-20.6,5.3],[-19.4,14.4],
    [-14,14.5],[-8.3,9],[-4,12.6],[.6,13.2],[3,15.2],[8,22],[12.5,28.5],[16.4,30.2],
    [20.7,27.7],[24.6,23.8],[29,18.3],[23.6,6.6],[17.4,-5.7],[14.5,-18.5],
    [-8.3,-17.6],[-13.4,-17.4],[-19.8,-17.3],[-24.4,-15.8]],
  replacesBuildings:['NL.IMBAG.Pand.1525100000000236'],
  description:'Neogotische katholieke kruiskerk met dakruiter, veelhoekig koor, kapellen en via een lage gang verbonden pastorie.',
  realWorld:{address:'Herenweg 76 en 78, Warmond',bagConstruction:1859,architect:'Theo Molkenboer',
    currentUse:'Rooms-katholieke kerk, Parochie Sint Maarten',heritage:'gemeentelijk monument',
    groundNapM:groundNap,naveRidgeNapM:18.29,highestAHNNapM:24.625,spireRoofTopNapM:29.08},
  sources:['https://parochiesintmaarten.nl/onze-kerken/sint-matthias/',
    'https://parochiesintmaarten.nl/onze-kerken/sint-matthias/over-de-kerk-sint-matthias/',
    'https://www.teylingen.nl/fileadmin/user_upload/Tuinhistorisch_onderzoek_Groot_Seminarie.pdf#page=93',
    'https://kerkfotografie.nl/sint-matthias-warmond/',
    'https://commons.wikimedia.org/wiki/Category:Sint-Matthiaskerk_(Warmond)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000236',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
