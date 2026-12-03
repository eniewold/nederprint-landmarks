import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-jan-de-doper-wierden';
const origin = [237099,486420];
const angle = .65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 11.19;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const nave = roofed(rect(-14.27,-3.78,16.25,8.48),[
  [0,-.974,28.05],[0,.981,24.07],
]);
const choir = roofed([
  [14.44,-1.62],[16.45,-1.22],[18.48,-.41],[19.58,2.2],[18.94,4.52],[16.95,6.73],[14.5,7.23],
],[
  [0,-.974,28.05],[0,.981,24.07],[-.78,.559,33.78],[-.588,-.748,33.39],[-1.42,0,46.94],
]);
const aisles = [
  roofed(rect(-13.25,-6.57,16.23,-3.53),[[0,.573,20.05]]),
  roofed(rect(-13.23,7.8,16.64,10.94),[[0,-.566,22.37]]),
];
const chapels = [];
for (const [left,centre,right,front,back,nap] of [
  [-13.19,-9.41,-5.75,-6.57,-3.2,18.19],
  [-5.91,-2.16,1.61,-6.64,-3.19,18.27],
  [1.73,5.08,8.05,-6.7,-3.23,18.25],
  [8.19,12,16.18,-10.43,-3.21,18.56],
  [-13.19,-9.52,-5.90,7.55,10.74,18.23],
  [-6.10,-2.05,1.61,7.52,10.82,18.28],
  [1.53,5.02,8.43,7.65,10.97,18.23],
  [8.14,12.11,15.46,7.51,11.02,18.42],
]) {
  const pitch=.572;
  chapels.push(roofed(rect(left,front,right,back),[
    [pitch,0,nap-pitch*centre],[-pitch,0,nap+pitch*centre],
  ]));
}
const southRoom = roofed(rect(2.84,-12.43,13.47,-6.2),[[.591,0,13.91],[-.578,0,20.61]]);
const northRoom = roofed(rect(8.27,10.48,15.44,13.52),[[-.233,0,16.82],[.201,0,11.79]]);
const southPorch = roofed([
  [14.68,-6.02],[16.71,-5.55],[17.31,-4.57],[17.06,-3.7],[15.81,-3.08],[14.56,-3.04],
],[[0,.617,20.17],[-1.018,-.5,29.88]]);
const northPorch = roofed([
  [12.98,7.3],[15.77,7.02],[17.29,9.24],[16.67,10.35],[15.49,10.95],[12.69,10.96],
],[[0,-.566,22.39],[-.568,0,25.39]]);
const baptistery = roofed([
  [-16.91,5.02],[-15.72,4.74],[-13.06,5.13],[-12.56,6.49],[-12.65,9.23],
  [-15.37,9.54],[-16.95,8.35],[-17.42,6.82],
],[
  [1.378,.282,37.4],[.697,-1.179,36.69],[-.578,-1.205,18.37],
  [-.505,.802,6.62],
]);
const stairOutline=[
  [-17.2,-2.48],[-16.43,-3.47],[-14.64,-3.19],[-13.83,-2.64],[-13.92,-.88],[-16.51,-.82],
];
const stair = hull([...ring3(stairOutline,base),...ring3(stairOutline,z(28.48)),[-15.44,-2.17,z(32.73)]]);

const towerFoot = rect(-19.22,-1.22,-12.87,5.28);
const towerTop = rect(-19.04,-1.11,-13,5.12);
const towerEave = rect(-19.29,-1.37,-12.75,5.37);
const shoulder = [[-18.7,-.42],[-14.67,-.49],[-13.55,.65],[-13.63,3.98],[-14.67,4.71],[-18.6,4.57],[-19.0,3.37],[-19.0,.73]];
const lantern = rect(-16.29,1.42,-15.27,2.49);
const tower = union([
  prism(towerFoot,base,z(26.77)),
  hull([...ring3(towerFoot,z(26.5)),...ring3(towerTop,z(27.12))]),
  prism(towerTop,z(26.96),z(35.87)),
  hull([...ring3(towerTop,z(35.41)),...ring3(towerEave,z(36.03)),...ring3(shoulder,z(37.45))]),
  hull([...ring3(shoulder,z(37.35)),...ring3(lantern,z(47.3)),[-15.75,1.98,z(49.18)]]),
]);

function arch(centre, along, inside, width, sill, head, depth, peak=1.5) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-peak*r],[0,head],[-r,head-peak*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cutouts = [
  arch([-19.22,2.04],[0,1],[1,0],2.22,11.58,16.5,.57),
  arch([-19.22,2.04],[0,1],[1,0],1.15,21.21,24.13,.37),
  arch([-15.9,-3.34],[1,0],[0,1],.97,16.42,20.01,.36),
  arch([19.53,2.11],[0,1],[-1,0],1.18,13.75,19.5,.43),
  arch([12,-12.43],[1,0],[0,1],1.24,12.22,15.84,.46),
  arch([-15.21,9.5],[1,0],[0,-1],1.35,14.12,17.42,.45),
];
for (const [centre,along,inside] of [
  [[-19.04,2.02],[0,1],[1,0]], [[-13,2.02],[0,1],[-1,0]],
  [[-16.01,-1.11],[1,0],[0,1]], [[-16.01,5.12],[1,0],[0,-1]],
]) {
  for (const shift of [-1.43,0,1.43]) {
    const p=[centre[0]+shift*along[0],centre[1]+shift*along[1]];
    cutouts.push(arch(p,along,inside,.98,31.43,35.04,.45));
  }
  const clock=[[-.69,0],[0,-.78],[.69,0],[0,.78]];
  cutouts.push(hull(clock.flatMap(([lateral,height]) => [-.21,.32].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(29.35+height)]))));
}
for (const x of [-10.71,-6.81,-2.95,.89,4.72,8.62,12.35]) {
  cutouts.push(arch([x,-3.78],[1,0],[0,1],1.08,18.4,21.94,.45));
  cutouts.push(arch([x,8.48],[1,0],[0,-1],1.08,18.22,21.79,.45));
}
for (const x of [-9.43,-2.17,5.06]) {
  if (x<2.8) cutouts.push(arch([x,-6.6],[1,0],[0,1],1.13,13.46,16.44,.41));
  cutouts.push(arch([x,10.89],[1,0],[0,-1],1.18,13.72,16.77,.41));
}
const steps=box(-20.22,.81,base,-18.96,3.27,z(11.57));
const landmark=union([nave,choir,...aisles,...chapels,southRoom,northRoom,southPorch,northPorch,baptistery,stair,tower,steps])
  .subtract(union(cutouts));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint Jan de Doper (Wierden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-21.08,-1.78],[-21.06,3.65],[-20.09,6.85],[-17.99,9.56],[-14.02,11.77],
    [-9,12.13],[-3.67,12.16],[2.28,12.14],[6.68,13.12],[9.78,14.8],[14.81,14.73],[18.1,11.6],
    [20.83,6.23],[20.82,1.27],[18.46,-5.37],[17.18,-10.72],[13.93,-13.55],[8.02,-13.64],
    [2.44,-13.61],[1.61,-8.51],[-5.22,-8.3],[-11.47,-8.03],[-14.71,-6.17],[-17.67,-4.38]],
  replacesBuildings:['NL.IMBAG.Pand.0189100000002629'],
  description:'Bakstenen kerk met hoge westtoren, ingesnoerde spits, lagere zijkappen, veelhoekig koor en de lage aanbouwen van hetzelfde BAG-pand.',
  realWorld:{dedicated:1924,groundNapM:groundNap,naveRidgeNapM:26.15,highestAhnReturnNapM:48.81,modelSpireTipNapM:49.18},
  sources:['https://www.dewiezer.nl/algemeen/algemeen/22472/parochiefeest-sint-jan-de-doper-kerk-100-jaar-geleden-ingewijd-',
    'https://commons.wikimedia.org/wiki/File:Wierden,_de_Sint_Jan_de_Doperkerk_IMG_5743_2020-05-31_12.16.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0189100000002629',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
