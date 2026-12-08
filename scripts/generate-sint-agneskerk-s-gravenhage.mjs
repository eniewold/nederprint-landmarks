import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-agneskerk-s-gravenhage';
const origin = [79155,454519];
const angle = -50.25 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.24;
const base = -.72;
const relative = nap => nap - groundNap;
const roofPlanes = [[-1.247,-.001,17.855],[1.246,.005,29.226]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(55)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}


const nave = roofed(rect(-11.15,-22.46,2.1,25.63),roofPlanes);
const cross = roofed(rect(-18.05,-13.58,8.70,1.00),[
  [-.004,-1.249,15.77],[.014,1.251,31.61],
]);
const choir = roofed([[-10.52,-22.29],[1.28,-22.29],[.76,-25.03],[-2.25,-28.31],
  [-6.65,-28.86],[-9.67,-26.48]], [...roofPlanes,[0,1.09,46.84],[.86,.42,38.50],[-.89,.38,26.83]]);
const streetGable = roofed(rect(-11.20,24.84,2.11,25.80),[
  [-1.247,0,18.16],[1.246,0,29.57],
]);
const westAisle = roofed([[-15.17,.23],[-10.62,.23],[-10.72,24.49],[-12.36,25.10],
  [-15.19,23.31]],[[.055,-.002,10.61]]);
const eastAisle = roofed(rect(1.63,.18,6.27,25.37),[[-.058,.001,10.07]]);
const eastAisleVestibule = prism(rect(6.11,.22,8.60,25.49),base,relative(4.69));
const westChoirChapel = roofed(rect(-18.08,-22.80,-10.59,-12.39),[
  [1.29,0,29.055],[.06,-.008,12.77],
]);
const eastChoirChapel = roofed(rect(1.39,-22.77,6.26,-12.36),[
  [-1.271,-.014,16.9],[-.087,-.001,12.39],
]);
const eastChoirVestibule = prism(rect(6.02,-22.53,8.65,-12.45),base,relative(4.68));
const vestry = roofed([[-17.92,-31.44],[8.58,-31.44],[8.57,-22.34],[-9.10,-22.31],
  [-9.05,-21.45],[-17.93,-21.45]],[[0,0,6.65]]);
const apseRearLobby = prism(rect(-9.24,-31.50,.79,-27.1),base,relative(6.02));

const porchOutline = [[-9.02,25.23],[-.03,25.27],[-.25,27.56],[-2.51,30.01],
  [-6.21,30.08],[-8.88,27.60]];
const porch = prism(porchOutline,base,relative(7.92));
const portalCrown = roofed(rect(-6.19,28.95,-2.53,29.74),[
  [1.85,0,20.80],[-1.85,0,4.59],
],relative(7.65));
const baptistery = roofed([[1.04,25.18],[6.06,25.17],[6.05,27.28],[4.49,28.69],
  [2.41,28.58],[1.10,27.26]],[[1.243,-.96,31.269],[-1.313,-.979,41.065],
  [0,-1.22,43.72],[0,1.08,-16.39]]);

const rectory = roofed([[11.35,8.61],[14.16,7.99],[13.50,5.08],[22.14,3.04],
  [26.65,24.53],[19.89,25.94],[19.83,25.41],[11.81,27.12]],
  [[1.095,-.224,-2.023],[-1.065,.221,36.497],[-.298,-1.58,56.553]]);
const rectoryFlatRoof = roofed([[10.48,8.19],[14.20,7.83],[19.25,8.01],[19.49,24.51],[11.03,24.60]],[[.037,-.008,13.547]]);
const rectoryGable = roofed([[24.73,19.41],[25.56,19.26],[26.66,24.51],[25.85,24.72]],[
  [-.346,-1.315,54.847],[.32,1.32,-14.29],
]);
const rectoryLink = roofed([[8.46,8.67],[14.24,7.59],[15.05,10.23],[13.61,26.75],[8.41,26.85]],[
  [1.614,-.334,.414],[.037,-.008,13.63],
]);
const rectoryOutbuilding = prism([[13.52,5.0],[21.60,3.11],[22.15,5.71],[14.09,7.75]],base,relative(6.12));

const tx=-13.04, ty=22.38;
const towerPlan = r => Array.from({length:8},(_,i) => {
  const phi=(i+.5)*Math.PI/4;
  return [tx+r*Math.cos(phi),ty+r*Math.sin(phi)];
});
const towerBody = prism(towerPlan(3.21),base,relative(27.29));
const towerJoin = roofed(rect(-13.14,19.73,-10.69,23.72),[[1.246,.005,29.25]]);
const towerBand = taper(towerPlan(3.19),towerPlan(3.31),26.91,27.28);
const bellLevel = prism(towerPlan(3.24),relative(27.14),relative(38.12));
const crown = taper(towerPlan(3.23),towerPlan(3.40),37.61,38.15);
const spire = hull([...ring3(towerPlan(2.28),relative(37.95)),
  ...ring3(towerPlan(1.69),relative(41.55)),[-13.05,22.23,relative(52.4)]]);
const frontalGables = [], openings = [
  recess(-4.55,25.79,1,0,0,-1,5.80,9.30,21.10,.84),
  recess(-4.35,30.06,1,0,0,-1,2.53,1.48,6.42,.51),
  recess(-7.74,28.91,.73,-.68,.68,.73,1.67,1.52,5.95,.49),
  recess(-1.43,29.03,.72,.69,.69,-.72,1.65,1.52,5.95,.49),
];
for (let i=0;i<8;i++) {
  const phi=i*Math.PI/4, nx=Math.cos(phi),ny=Math.sin(phi), t=[-ny,nx];
  const d=3.24*Math.cos(Math.PI/8);
  const x=tx+d*nx,y=ty+d*ny;
  openings.push(recess(x,y,...t,-nx,-ny,1.31,29.16,36.93,.62));
  openings.push(recess(x-.04*nx,y-.04*ny,...t,-nx,-ny,1.18,20.40,25.63,.46));
  frontalGables.push(hull([
    [x-.98*t[0]+.03*nx,y-.98*t[1]+.03*ny,relative(37.75)],
    [x+.98*t[0]+.03*nx,y+.98*t[1]+.03*ny,relative(37.75)],
    [x-.11*nx,y-.11*ny,relative(40.76)],
    [x-1.23*nx,y-1.23*ny,relative(37.44)],
  ]));
}
for (const x of [-9.60,-3.22,.35,5.15]) {
  openings.push(recess(x,-31.48,1,0,0,1,1.37,2.37,5.02,.37));
}
for (const [x,ix] of [[-18.05,1],[8.7,-1]]) for (const y of [-9.36,-3.23]) {
  openings.push(recess(x,y,0,1,ix,0,2.25,7.52,18.75,.71));
}
for (const y of [2.12,7.64,12.65,17.51,22.31]) {
  for (const [x,ix,lo] of [[-15.17,1,3.69],[6.27,-1,4.92],[-11.15,1,11.76],[2.1,-1,11.76]]) {
    if (y > 20 && x < 0) continue;
    openings.push(recess(x,y,0,1,ix,0, x < -12 || x > 4 ? 2.4 : 1.6,lo,lo+3.38,.50));
  }
}
const buttresses = [];
for (const y of [4.67,9.94,14.92,19.93]) {
  buttresses.push(taper(rect(-16.02,y-.59,-14.74,y+.59),rect(-15.53,y-.46,-14.74,y+.46),
    groundNap+base,10.73));
  buttresses.push(hull([
    ...ring3(rect(-15.28,y-.37,-14.88,y+.37),relative(8.82)),
    ...ring3(rect(-11.39,y-.53,-10.85,y+.53),relative(14.55)),
    ...ring3(rect(-11.39,y-.53,-10.85,y+.53),relative(16.03)),
  ]));
}
for (const y of [-12.64,.15]) for (const x of [-17.79,8.28]) {
  buttresses.push(taper(rect(x-.65,y-.63,x+.66,y+.63),rect(x-.47,y-.46,x+.47,y+.46),
    groundNap+base,16.35));
}
const structure=union([nave,cross,choir,streetGable,westAisle,eastAisle,eastAisleVestibule,
  westChoirChapel,eastChoirChapel,eastChoirVestibule,vestry,apseRearLobby,porch,portalCrown,
  baptistery,rectory,rectoryFlatRoof,rectoryGable,rectoryLink,rectoryOutbuilding,towerBody,towerJoin,towerBand,bellLevel,
  crown,spire,...frontalGables,...buttresses]);
const church = new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==3) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Sint Agneskerk ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-8,31],[0,31],[8,29],[11,28],[-20,17],[-21,-7],[-19,-29],[0,-33],[28,24]],
  replacesBuildings:['NL.IMBAG.Pand.0518100001764160'],
  description:'Neogotische kruisbasiliek met achtkante zijtoren en naaldspits, vijfzijdig voorportaal, doopkapel, koor met zijkapellen en de verbonden pastorie.',
  realWorld:{address:'Beeklaan 186 en 188, Den Haag',monument:'WN717',construction:'1902–1903, dak en toren hersteld in 1983–1984',bagFootprintM2:1819.4,groundNapM:groundNap,nokNapM:23.65,ahn5SpireNapM:52.22},
  sources:['https://monumentenzorgdenhaag.nl/monumenten/beeklaan-186-en-188',
    'https://commons.wikimedia.org/wiki/Category:Sint-Agneskerk_(The_Hague)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100001764160','https://www.ahn.nl/ahn-viewer'],
}});
