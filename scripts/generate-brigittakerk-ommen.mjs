import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'brigittakerk-ommen';
const origin = [225335,503928];
const angle = -9.6 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.47;
const base = -.8;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(38)));
}

const nave = roofed(rect(-16.59,-4.98,14.7,7.13),[
  [0,-.974,24.51],[0,.977,22.83],
]);
const choir = roofed([
  [11.88,-4.93],[16.61,-4.97],[19.9,-1.27],[20.06,2.77],[16.71,6.36],[11.84,6.57],
],[
  [0,-.974,24.51],[0,.977,22.83],[-1.078,-.946,42.59],
  [-1.021,.968,39.86],[-1.648,.03,51.25],
]);
const northAisle = roofed(rect(-16.55,6.44,4.52,11.53),[[.012,-.68,21.5]]);
const clockHouse = roofed(rect(-22.41,3.98,-16.08,10.74),[
  [.647,0,29.99],[0,.647,13.01],[0,-.642,22.98],
]);
const southAisle = roofed(rect(-1.74,-11.03,9.52,-4.55),[
  [0,-.47,8.06],[0,-.116,10.87],[0,.656,18.19],
]);
const consistory = roofed([
  [9.18,-10.73],[9.81,-11.10],[16.49,-10.46],[16.62,-5.17],[9.19,-4.72],
],[[1.064,0,2.55],[-1.096,0,31.28],[0,1.21,25.79]]);

const towerFoot = rect(-16.54,-1.48,-12.07,2.65);
const towerUpper = rect(-16.45,-1.42,-12.18,2.59);
const towerBand = rect(-16.59,-1.57,-12.06,2.74);
const tower = union([
  prism(towerFoot,z(17.2),z(23.6)),
  hull([...ring3(towerFoot,z(23.37)),...ring3(towerUpper,z(23.92))]),
  prism(towerUpper,z(23.74),z(26.56)),
  hull([...ring3(towerUpper,z(26.16)),...ring3(towerBand,z(26.81)),...ring3(towerBand,z(27.54))]),
  hull([...ring3(rect(-16.08,-1.07,-12.58,2.24),z(27.01)),[-14.14,.91,z(36.53)]]),
]);

const pinnacles = [];
for (const x of [-16.11,-12.57]) {
  for (const y of [-1.05,2.22]) {
    const panel = rect(x-.46,y-.46,x+.46,y+.46);
    const inner = rect(x-.35+Math.sign(-14.3-x)*.14,y-.35+Math.sign(.6-y)*.14,
      x+.35+Math.sign(-14.3-x)*.14,y+.35+Math.sign(.6-y)*.14);
    pinnacles.push(hull([...ring3(inner,z(26.33)),...ring3(panel,z(27.1)),
      ...ring3(panel,z(27.43)),[x,y,z(29.42)]]));
  }
}
function arch(centre, along, inside, width, sill, head, depth, peak=1.54) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch([-16.59,.61],[0,1],[1,0],2.08,7.74,11.83,.56),
  arch([-16.59,.6],[0,1],[1,0],1.39,12.65,15.2,.51),
  arch([-22.41,7.34],[0,1],[1,0],1.41,7.85,10.98,.44),
  arch([20.01,1.03],[0,1],[-1,0],1.76,10.66,16.75,.58),
];
const towerFacades = [
  [[-16.45,.59],[0,1],[1,0]], [[-12.18,.59],[0,1],[-1,0]],
  [[-14.32,-1.42],[1,0],[0,1]], [[-14.32,2.59],[1,0],[0,-1]],
];
for (const [centre,along,inside] of towerFacades) {
  for (const shift of inside[0] === -1 ? [] : [-.62,.62]) {
    const p = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    recesses.push(arch(p,along,inside,.92,21.06,23.64,.33));
  }
  recesses.push(arch(centre,along,inside,1.42,24.75,26.21,.33,1.02));
}
for (const x of [-13.84,-8.56,-3.84,1.67,7.1,10.71]) {
  if (x<1.6) recesses.push(arch([x,-4.87],[1,0],[0,1],1.7,10.29,16.16,.54));
  if (x>4.65) recesses.push(arch([x,7.13],[1,0],[0,-1],1.64,10.72,16.6,.6));
  if (x<4.2) recesses.push(arch([x,11.53],[1,0],[0,-1],1.24,9.89,13.42,.51));
}
for (const [y,x,s] of [[5.07,-22.41,1],[9.46,-22.41,1],[5.06,-16.08,-1],[9.44,-16.08,-1]]) {
  if (s===1) recesses.push(arch([x,y],[0,1],[s,0],1.13,11.28,15.66,.47));
}
for (const x of [-20.66,-18.54]) {
  recesses.push(arch([x,10.74],[1,0],[0,-1],1.13,11.31,15.01,.45));
  recesses.push(arch([x,3.98],[1,0],[0,1],1.13,11.31,15.01,.45));
}
const buttresses = [];
for (const [x,y,dx,dy,height] of [
  [-16.32,-4.68,-.52,-.65,21.9],[-16.44,3.98,-.53,.22,21.4],[-10.69,-4.84,0,-.82,13.47],
  [-5.91,-4.84,0,-.84,13.36],[-1.33,-4.84,0,-.78,13.44],[4.12,11.4,.31,.52,13.45],
  [-16.32,11.39,-.29,.41,13.45],[12.77,6.46,.01,.75,13.52],[16.58,6.2,.35,.77,14.01],
  [19.73,3.08,.72,.44,13.56],[19.85,-1.1,.71,-.36,13.61],[17.31,-4.36,.3,-.56,13.64],
  [16.4,-10.4,.59,-.54,12.57],
]) {
  const outer = rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie = rect(x-.5,y-.5,x+.5,y+.5);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.6)),...ring3(tie,z(height))]));
}
const aisleJoint = box(-.91,-6.34,base,9.42,-4.67,z(11.62));
const steps=box(-17.51,-.47,base,-16.26,1.68,z(8.27));
const landmark = union([nave,choir,northAisle,clockHouse,southAisle,consistory,tower,...pinnacles,...buttresses,aisleJoint,steps])
  .subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Brigittakerk (Ommen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-23.62,5.1],[-23.58,9],[-21.08,12.3],[-16.34,13.33],[-10.7,12.62],[-4.5,12.82],
    [1,12.92],[5.82,12.17],[5.87,8.06],[11,8.3],[15,8.43],[18.26,8.1],[21.98,3.7],[22.08,-1.45],
    [19.35,-6.23],[18.4,-10.18],[16.97,-12.32],[10.45,-12.63],[5.52,-12.2],[-1.4,-12.62],
    [-3.65,-7.77],[-7.4,-7.17],[-12.48,-7.11],[-17.63,-6.48],[-18.64,-2.14]],
  replacesBuildings:['NL.IMBAG.Pand.0175100000013329'],
  description:'Gotische kerkzaal met veelhoekig koor, lagere zijbeuken, houten geveltoren met vier hoekspitsen en het afzonderlijk herkenbare klokhuis uit dezelfde BAG-contour.',
  realWorld:{monument:31475,towerDate:1857,groundNapM:groundNap,naveRidgeNapM:23.67,highestAhnReturnNapM:36.758,modelSpireTipNapM:36.53},
  sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/31475',
    'https://www.dbnl.org/tekst/kuil005noor01_01/kuil005noor01_01_0014.php',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Ommen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0175100000013329',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
