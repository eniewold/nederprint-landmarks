import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlands-hervormde-kerk-ameide';
const origin = [125787,441074];
const angle = 18.4 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.92;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}
const northRoof = [-.005,-1.502,17.27];
const nave = roofed([[-16.95,-7.28],[2.98,-7.26],[3.34,4.78],[-16.95,4.15]],[
  northRoof,[.02,1.481,18.392],
]);
const choir = roofed([[3.06,-6.70],[8.18,-5.24],[18.26,-5.26],[20.6,-4.45],
  [22.38,-2.02],[22.56,-1.47],[22.48,1.00],[20.97,3.15],[18.26,4.46],[16.94,4.55],
  [7.77,4.58],[3.06,5.04]],[
  northRoof,[-.053,1.524,18.953],[-1.22,.899,39.475],[-1.457,-.608,43.673],
]);
const northAisle = roofed([[-15.75,4.01],[7.86,4.04],[7.79,6.91],[-15.75,6.76]],[
  [-.009,-1.278,16.195],
]);
const southTransept = roofed([[-1.27,-14.77],[8.12,-14.8],[8.06,-2.4],[-1.27,-2.4]],[
  [1.304,-.002,13.228],[-1.289,.02,22.447],
]);
const southGable = roofed(rect(-1.27,-14.94,8.15,-14.37),[
  [1.304,0,13.55],[-1.289,0,22.73],
]);
const consistorie = roofed([[7.75,3.82],[16.96,3.83],[16.93,10.51],[7.75,10.44]],[
  [.016,-.796,14.206],
]);

function steppedBox(outer, upper, napBottom, napSide, napTop) {
  return hull([...ring3(outer,z(napBottom)),...ring3(outer,z(napSide)),...ring3(upper,z(napTop))]);
}
const towerGround = rect(-21.82,-3.78,-15.60,3.37);
const towerShaft = rect(-21.60,-3.57,-15.72,3.20);
const belfry = rect(-21.45,-3.36,-15.79,3.11);
const rim = rect(-21.52,-3.44,-15.72,3.19);
const tower = union([
  prism(towerGround,base,z(11.98)),
  steppedBox(towerGround,towerShaft,11.38,11.97,12.41),
  prism(towerShaft,z(12.32),z(18.64)),
  steppedBox(towerShaft,belfry,18.32,18.62,19.01),
  prism(belfry,z(18.95),z(23.01)),
  hull([...ring3(belfry,z(22.84)),...ring3(rim,z(23.08)),...ring3(rim,z(23.54))]),
]);
const towerButtresses = [];
for (const [low,high] of [[-3.78,-2.63],[2.25,3.37]]) {
  const foot=rect(-24.47,low,-21.58,high);
  const ledge=rect(-23.56,low,-21.57,high);
  const neck=rect(-22.36,low+.08,-21.41,high-.08);
  towerButtresses.push(steppedBox(foot,ledge,groundNap+base,4.94,6.67));
  towerButtresses.push(steppedBox(ledge,neck,6.54,10.34,17.02));
}
for (const [x,y] of [[-21.51,-3.43],[-21.51,2.24],[-16.69,-3.43],[-16.69,2.24]]) {
  towerButtresses.push(box(x,y,z(23.30),x+.96,y+.95,z(24.26)));
}
function octagon(x,y,rX,rY) {
  return [[-rX,-rY*.55],[-rX*.55,-rY],[rX*.55,-rY],[rX,-rY*.55],
    [rX,rY*.55],[rX*.55,rY],[-rX*.55,rY],[-rX,rY*.55]].map(([u,v])=>[x+u,y+v]);
}
const spireX = -18.64;
const spireY = -.14;
const spireBase = octagon(spireX,spireY,2.62,2.87);
const spireShoulder = octagon(spireX,spireY,1.91,2.07);
const spireNarrow = octagon(spireX,spireY,1.06,1.13);
const spire = union([
  hull([...ring3(spireBase,z(23.36)),...ring3(spireShoulder,z(26.39))]),
  hull([...ring3(spireShoulder,z(26.34)),...ring3(spireNarrow,z(32.75))]),
  hull([...ring3(spireNarrow,z(32.70)),[spireX,spireY,z(40.65)]]),
]);

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.10*r],[0,head],[-r,head-1.10*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-21.82,-.18,[0,1],[1,0],1.70,2.26,5.23,.56),
  arch(3.43,-14.94,[1,0],[0,1],3.09,4.25,14.31,.57),
  arch(22.54,-.22,[0,1],[-1,0],1.77,4.42,11.59,.48),
  arch(8.06,-11.56,[0,1],[-1,0],1.62,4.08,9.52,.38),
];
for (const offset of [-.67,.67]) {
  recesses.push(arch(-21.45,offset-.16,[0,1],[1,0],1.02,19.9,22.45,.42));
  recesses.push(arch(-15.79,offset-.16,[0,1],[-1,0],1.02,19.9,22.45,.42));
  recesses.push(arch(spireX+offset,-3.36,[1,0],[0,1],1.02,19.9,22.45,.42));
  recesses.push(arch(spireX+offset,3.11,[1,0],[0,-1],1.02,19.9,22.45,.42));
}
for (const x of [-12.17,-7.35,-3.04,1.06,5.68]) {
  recesses.push(arch(x,6.84,[1,0],[0,-1],1.62,3.93,9.32,.42));
}
for (const x of [-12.12,-7.55,-3.35]) {
  recesses.push(arch(x,-7.28,[1,0],[0,1],1.63,3.73,6.98,.40));
}
for (const [x,y,w] of [[10.31,-5.26,1.58],[15.81,-5.28,1.7],[19.25,-4.94,1.2]]) {
  recesses.push(arch(x,y,[1,0],[0,1],w,4.11,9.94,.46));
}
recesses.push(arch(21.54,-3.16,[.6,.8],[-.8,.6],1.23,4.3,10.63,.43));
recesses.push(arch(21.78,2.42,[-.69,.72],[-.72,-.69],1.24,4.3,10.55,.40));
for (const x of [10.50,13.85,15.92]) {
  recesses.push(arch(x,10.51,[1,0],[0,-1],1.05,3.49,5.48,.29));
}

const buttresses = [];
for (const [x,y,a,top] of [
  [-14.22,-7.25,-90,7.23],[-9.49,-7.25,-90,7.23],[-5.08,-7.22,-90,7.25],
  [-14.53,6.80,90,9.25],[-9.80,6.84,90,9.34],[-5.40,6.88,90,9.41],[-1.14,6.88,90,9.45],[3.27,6.91,90,9.55],
  [-.73,-14.8,-90,11.31],[7.51,-14.8,-90,11.26],[8.1,-8.84,0,10.50],
  [13.5,-5.27,-90,9.3],[17.84,-5.26,-90,10.1],[20.77,-4.28,-46,10.0],[22.48,-1.9,-28,10.65],
  [22.48,1.31,26,10.65],[20.69,3.33,46,10.46],[17.98,4.5,73,9.93],
]) {
  const foot=rect(-.43,-.47,.78,.47);
  const head=rect(-.43,-.42,.24,.42);
  buttresses.push(steppedBox(foot,head,groundNap+base,top-.86,top).rotate([0,0,a]).translate([x,y,0]));
}
const walls = union([nave,choir,northAisle,southTransept,southGable,consistorie,tower,spire,...towerButtresses,...buttresses]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Nederlands Hervormde Kerk (Ameide)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.96,-4.49],[-26.05,-.3],[-25.96,3.9],[-21.7,4.88],[-17.01,4.78],[-16.95,8.4],
    [-12.1,8.5],[-7.47,8.55],[-3.4,8.6],[1.14,8.6],[6.36,8.59],[6.47,11.72],[11.52,11.95],
    [16.39,11.97],[18.34,9.88],[18.52,6.73],[22.01,5.43],[24.35,2.18],[24.59,-2.73],
    [21.56,-6.14],[17.47,-7.13],[13.46,-7.04],[9.69,-7.0],[10.23,-10.51],[9.7,-14.97],
    [7.95,-16.75],[3.43,-16.62],[-1.8,-16.6],[-2.63,-13.6],[-2.74,-9.41],[-7.45,-9.38],[-12.52,-9.42],[-16.91,-8.78]],
  replacesBuildings:['NL.IMBAG.Pand.0707100000377066'],
  description:'Laatgotische Sint Janskerk met vijfzijdig koor, asymmetrisch zuidtransept, consistorie en laatromaanse westtoren met ingesnoerde spits.',
  realWorld:{address:'Kerkstraat 10, Ameide',monument:7571,naveConstruction:'Omstreeks 1500, herbouw na brand in 1953',
    groundNapM:groundNap,naveRidgeNapM:18.01,highestAhnReturnNapM:40.103,modelSpireTipNapM:40.65},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/7571',
    'https://www.openmonumentendag.nl/monument/hervormde-kerk-ameide-sint-janskerk/',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Ameide',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000377066','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
