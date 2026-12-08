import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'kruiskerk-waddinxveen';
const origin = [104582,450962];
const angle = 74.87*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.66;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,base,rel(19)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function window(point,n,width,sill,head,depth) {
  const shape=rect(-width/2,sill,width/2,head);
  const inner=shape.map(([w,z])=>[w,z>sill+.02?z-1.60*depth:z]);
  const outer=shape.map(([w,z])=>[w,z>sill+.02?z+.76:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.49)]);
}

function pier(point,n,width,head,depth) {
  const w = width/2, sill=groundNap+base;
  return hull([...alongWall(point,n,rect(-w,sill,w,head),-.15),
    ...alongWall(point,n,rect(-w,sill,w,head-1.58*depth),depth)]);
}

const naveRoof = [[.001,1.371,13.313],[.001,-1.362,12.172]];
const transeptRoof = [[1.362,0,13.916],[-1.366,.003,11.56]];
const nave = roofed(rect(-14.98,-6.18,10.90,5.58),naveRoof);
const transept = roofed([[-6.79,-9.97],[5.01,-9.97],[5.01,9.35],[-6.76,9.36]],transeptRoof);
const frontGable = roofed(rect(10.47,-5.72,10.98,5.04),naveRoof.map(([a,b,c])=>[a,b,c+.12]));
const entrance = roofed(rect(10.72,-4.64,15.29,4.03),[[.006,.001,2.853]]);
const wings = [
  roofed([ [4.79,-8.66],[7.45,-8.66],[7.45,-6.21],[10.88,-6.21],[10.88,-5.55],[4.79,-5.56] ],
    [[.024,-.034,4.925]]),
  roofed([ [4.80,5.14],[10.89,5.13],[10.89,5.57],[7.44,5.58],[7.45,8.03],[4.80,8.04] ],
    [[.051,.020,4.87]]),
];
const chimney = prism(rect(-14.59,-.84,-13.67,.08),rel(11.45),rel(13.57));
const parts = [nave,transept,frontGable,entrance,...wings,chimney];
const cuts = [
  window([10.98,-.38],[1,0],.99,3.54,10.02,.37),
  window([10.98,-.38],[1,0],.94,10.44,11.38,.33),
  window([15.29,-.32],[1,0],1.77,-1.47,1.55,.47),
  window([15.29,-2.53],[1,0],2.20,-.94,1.62,.36),
  window([15.29,1.97],[1,0],2.20,-.94,1.62,.36),
  window([-14.98,-.30],[-1,0],1.26,6.69,9.66,.35),
];
for (const sign of [-1,1]) {
  for (const [shift,height] of [[1.26,7.99],[2.16,6.99],[3.02,6.09]]) {
    cuts.push(window([10.98,-.40+sign*shift],[1,0],.43,3.68,height,.28));
  }
}
for (const [y,n] of [[-9.97,[0,-1]],[9.36,[0,1]]]) {
  for (const [x,height] of [[-4.18,5.29],[-3.14,7.25],[-2.08,8.93],[-.93,9.79],
    [.24,8.91],[1.33,7.18],[2.39,5.26]]) {
    cuts.push(window([x,y],n,.60,.63,height,.38));
  }
}
for (const x of [-12.78,-10.20,-7.76]) {
  cuts.push(window([x,5.58],[0,1],1.35,.61,4.03,.31));
  cuts.push(window([x,-6.18],[0,-1],1.36,.63,4.08,.32));
}
for (const x of [6.24,8.85]) {
  cuts.push(window([x,8.03],[0,1],1.16,.19,3.09,.34));
  cuts.push(window([x,-8.66],[0,-1],1.19,.25,3.10,.33));
}
for (const y of [-3.61,2.92]) {
  cuts.push(window([-14.98,y],[-1,0],1.06,1.05,4.63,.37));
}
for (const x of [-13.03,-9.76]) {
  parts.push(pier([x,5.57],[0,1],.46,4.78,.18));
  parts.push(pier([x,-6.17],[0,-1],.46,4.76,.18));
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
  name:'Kruiskerk (Waddinxveen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.18,-6.60],[-17.04,-3.3],[-17.12,.02],[-17.18,3.32],[-16.33,7.87],
    [-12.20,7.95],[-8.94,7.91],[-8.09,11.60],[-3.28,11.64],[1.06,11.60],
    [5.06,11.41],[8.95,9.86],[12.68,6.34],[17.31,5.17],[17.27,1.73],
    [17.42,-1.89],[17.48,-5.30],[13.17,-6.76],[9.73,-8.54],[6.67,-11.93],
    [2.41,-12.24],[-1.63,-12.29],[-5.55,-12.22],[-8.91,-8.51],[-12.68,-8.21]],
  replacesBuildings:['NL.IMBAG.Pand.0627100000010631'],
  description:'Kruiskerk met twee kruisende zadeldaken, markante vensterstroken en de lage voorbouw aan de Passage.',
  realWorld:{address:'Passage 11, Waddinxveen',bagConstruction:1924,firstService:1925,
    architect:'P.D. Stuurman',currentUse:'Nederlandse Gereformeerde Kerk Waddinxveen',
    groundNapM:groundNap,naveRidgeNapM:12.75,highestAHNNapM:13.616},
  sources:['https://kruiskerk.nl/over-ons/routebeschrijving',
    'https://zoek.officielebekendmakingen.nl/gmb-2026-112031.pdf#page=21',
    'https://www.hartvanwaddinxveen.nl/nieuws/algemeen/29336/terugblik-op-honderd-jaar-kruiskerk-in-vogelvlucht',
    'https://gereformeerdekerken.info/2020/03/21/de-gereformeerde-kerk-te-waddinxveen-3/',
    'https://sleutelkwartier.waddinxveen.nl/projecten/passage-oude-pastorie/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0627100000010631',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
