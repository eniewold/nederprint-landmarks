import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-simon-en-judaskerk-tilligte';
const origin = [261356,491968];
const angle = -21.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 21.64;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(39)));
}

const nave = roofed([
  [-12.64,-6.18],[-8.75,-6.23],[-8.79,-8.13],[9.56,-8.08],[9.62,6.99],
  [-12.64,7.07],
],[[0,-1.176,35.13],[0,1.174,37.14],[1.073,0,41.43]]);
const eastGable = roofed(rect(-9.45,-8.1,9.56,6.98),[[0,-1.176,35.13],[0,1.174,37.14]]);
const choir = roofed([
  [8.98,-4.41],[12.35,-4.36],[14.78,-2.36],[15.18,1.21],[12.38,4.0],[8.95,4.12],
],[
  [-.458,.528,35.74],[-.009,-.669,30.23],[-.594,-.45,36.61],[-1.28,0,47.79],
]);
const northWing = roofed([
  [-.1,6.21],[1.5,6.14],[11.85,4.08],[11.88,11.19],[4.83,11.19],
  [4.82,9.38],[-.06,9.36],
],[[.005,.026,25.24]]);
const southWing = roofed(rect(.38,-10.3,4.95,-7.71),[[-.007,-.024,25.25]]);
const eastSheds = [
  roofed(rect(9.12,3.0,12.28,6.39),[[.012,-.001,24.68]]),
  roofed(rect(12.9,-2.65,15.25,1.8),[[-.162,.007,27.17]]),
];
const towerFoot = rect(-12.67,-9.59,-8.47,-5.7);
const towerUpper = rect(-12.61,-9.51,-8.51,-5.77);
const towerEave = rect(-12.73,-9.65,-8.37,-5.63);
const tower = union([
  prism(towerFoot,base,z(33.1)),
  hull([...ring3(towerFoot,z(32.9)),...ring3(towerUpper,z(33.4))]),
  prism(towerUpper,z(33.27),z(41.55)),
  hull([...ring3(towerUpper,z(41.24)),...ring3(towerEave,z(41.84)),[-11.12,-7.89,z(49.21)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.48) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cutouts = [
  arch([-12.67,-7.7],[0,1],[1,0],1.6,22.09,25.19,.54),
  arch([14.9,-.35],[0,1],[-1,0],1.12,25.29,28.09,.45),
  arch([13.54,2.83],[.67,-.74],[-.74,-.67],1.12,26.21,29.13,.37),
  arch([10.67,11.19],[1,0],[0,-1],1.14,22.3,24.68,.37),
];
for (const [centre,along,inside] of [
  [[-12.61,-7.65],[0,1],[1,0]], [[-8.51,-7.65],[0,1],[-1,0]],
  [[-10.56,-9.51],[1,0],[0,1]], [[-10.56,-5.77],[1,0],[0,-1]],
]) {
  cutouts.push(arch(centre,along,inside,1.35,37.28,40.31,.59,1.32));
  const motif=[[-.54,0],[0,-.54],[.54,0],[0,.54]];
  cutouts.push(hull(motif.flatMap(([lateral,height]) => [-.21,.38].map(depth =>
    [centre[0]+lateral*along[0]+depth*inside[0],centre[1]+lateral*along[1]+depth*inside[1],z(35.85+height)]))));
}
for (const [x,side] of [[-8,1],[-3.4,1],[1.37,1],[5.9,1],[-6.57,-1],[-2.25,-1],[2.12,-1],[6.58,-1]]) {
  for (const shift of [-.97,.04,1.05]) {
    const y=side===1?7.04:-8.09;
    cutouts.push(arch([x+shift,y],[1,0],[0,-side],.93,27.18,30.34,.4));
  }
}
for (const x of [-5.98,-2.99,5.51]) {
  cutouts.push(arch([x,-8.1],[1,0],[0,1],.96,23.89,26.04,.39));
}
const buttresses = [];
for (const [x,y,dx,dy,height] of [
  [-4.49,7.02,0,1.49,31.29],[-4.22,-8.1,0,-1.42,32.62],
  [8.8,-7.99,.18,-1.01,34.87],[9.11,6.09,.46,.74,32.61],
  [12.13,-4.19,.34,-.77,27.02],[14.3,-2.31,.62,-.3,27.5],[14.7,1.2,.46,.37,27.41],
  [12.25,3.81,.32,.49,27.81],
]) {
  const outer=rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie=rect(x-.48,y-.48,x+.48,y+.48);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.6)),...ring3(tie,z(height))]));
}
const steps=box(-13.7,-8.52,base,-12.43,-6.93,z(22.06));
const landmark=union([nave,eastGable,choir,northWing,southWing,...eastSheds,tower,...buttresses,steps])
  .subtract(union(cutouts));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint-Simon en Judaskerk (Tilligte)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.43,-9.9],[-14.24,-3.86],[-14.3,5.4],[-13.73,8.35],[-9.4,8.37],[-5.37,10.75],
    [-1.6,8.7],[2.08,11.03],[6.08,12.73],[10.48,12.69],[13.37,10.12],[13.43,6.84],
    [16.44,2.1],[16.4,-2.92],[13.66,-6.69],[10.66,-9.27],[5.58,-11.72],[.97,-11.76],
    [-3.88,-11.43],[-8.23,-10.97],[-11.75,-11]],
  replacesBuildings:['NL.IMBAG.Pand.1774100011076556'],
  description:'Bakstenen zaalkerk met hoge zadeldaken, veelhoekig koor, een vierkante toren met leien naald en de lage aanbouwen van hetzelfde BAG-pand.',
  realWorld:{groundNapM:groundNap,naveRidgeNapM:36.26,highestAhnReturnNapM:45.337,modelSpireTipNapM:49.21},
  sources:['https://commons.wikimedia.org/wiki/Category:Simon_en_Judaskerk_(Tilligte)',
    'https://commons.wikimedia.org/wiki/File:Simon_en_Judaskerk_-_Tilligte_-_20413873_-_RCE.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1774100011076556',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
