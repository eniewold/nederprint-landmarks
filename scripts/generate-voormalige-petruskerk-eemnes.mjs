import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'voormalige-petruskerk-eemnes';
const origin = [146259,471531];
const angle = -3.2 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.879;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}
const slopes=[[-.016,-1.398,15.812],[-.027,1.43,17.642]];
const nave=roofed([[-13.73,-6.24],[5.87,-6.15],[6.02,5.15],[-13.21,4.96]],slopes);
const choir=roofed([[5.8,-5.30],[15.42,-5.23],[17.64,-4.06],[19.12,-2.04],
  [19.57,.26],[18.51,2.52],[16.40,3.98],[15.80,4.14],[6.76,4.13],[6.21,5.17],[5.80,4.80]],[
  ...slopes,[-1.391,.133,36.341],[-.961,-.959,29.586],[-.851,1.089,29.113],
]);

function rise(foot,top,lo,hi) {
  return hull([...ring3(foot,z(lo)),...ring3(top,z(hi))]);
}
const towerFoot = [[-19.35,-3.62],[-17.04,-3.61],[-16.35,-4.46],[-13.17,-3.58],[-13.1,2.42],[-19.36,2.42]];
const towerSquare = rect(-19.33,-3.62,-13.19,2.42);
const clockStage = rect(-19.17,-3.47,-13.30,2.27);
const upper = rect(-19.24,-3.54,-13.23,2.34);
const crown = rect(-19.43,-3.71,-13.04,2.52);
const portico=roofed([[-17.08,-3.48],[-16.34,-4.48],[-13.58,-3.59],[-13.37,-2.43],[-17.03,-2.70]],[
  [0,1.121,11.02],[-.76,0,-1.30],
]);
const tower=union([
  prism(towerSquare,base,z(8.80)),
  rise(towerSquare,clockStage,8.74,9.16),
  prism(clockStage,z(9.12),z(22.27)),
  rise(clockStage,upper,22.17,22.48),
  prism(upper,z(22.48),z(22.89)),
  rise(upper,crown,22.84,23.12),
  prism(crown,z(23.12),z(23.45)),
  hull([...ring3(rect(-18.51,-2.73,-14.15,1.57),z(23.40)),[-16.32,-.59,z(27.74)]]),
]);
const steps=box(-19.77,-1.79,base,-19.22,.42,z(2.07));

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.11*r],[0,head],[-r,head-1.11*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-19.33,-.60,[0,1],[1,0],1.61,2.05,4.51,.44),
  arch(-19.33,-.62,[0,1],[1,0],1.76,5.32,9.09,.38),
  arch(-16.02,-4.23,[1,.27],[-.27,1],.94,2.04,4.49,.47),
  arch(19.49,-.45,[0,1],[-1,0],1.53,5.65,11.64,.52),
  arch(18.91,1.72,[-.5,.87],[-.87,-.5],1.36,5.50,11.48,.46),
  arch(18.08,-2.89,[.55,.83],[-.83,.55],1.35,5.50,11.34,.42),
];
for (const offset of [-1.57,0,1.57]) {
  recesses.push(arch(-19.17,-.60+offset,[0,1],[1,0],1.09,10.43,17.12,.34));
  recesses.push(arch(-13.30,-.60+offset,[0,1],[-1,0],1.09,10.43,17.12,.34));
  recesses.push(arch(-16.25+offset,-3.47,[1,0],[0,1],1.09,10.43,17.12,.34));
  recesses.push(arch(-16.25+offset,2.27,[1,0],[0,-1],1.09,10.43,17.12,.34));
}
for (const [x,y,a,b] of [[-19.17,-.60,[0,1],[1,0]],[-13.30,-.60,[0,1],[-1,0]],
  [-16.25,-3.47,[1,0],[0,1]],[-16.25,2.27,[1,0],[0,-1]]]) {
  for (const o of [-.60,.60]) {
    recesses.push(arch(x+o*a[0],y+o*a[1],a,b,.99,18.19,21.28,.56));
  }
}
for (const x of [-10.54,-7.12,-3.46,.44,4.31,7.88,10.92,14.18]) {
  const yN = x<6.2 ? 4.96 : 4.13;
  const yS = x<5.9 ? -6.17 : -5.27;
  recesses.push(arch(x,yN,[1,0],[0,-1],1.49,4.93,8.62,.38));
  recesses.push(arch(x,yS,[1,0],[0,1],1.51,4.91,8.68,.37));
}
const buttresses = [];
for (const [x,y,a,top] of [
  [-12.83,4.96,90,8.68],[-8.75,4.96,90,8.67],[-5.09,4.96,90,8.63],[-1.42,4.96,90,8.59],
  [2.23,4.96,90,8.56],[9.41,4.13,90,8.27],[12.68,4.13,90,8.20],
  [-13.28,-6.23,-90,8.63],[-9.15,-6.18,-90,8.67],[-5.50,-6.16,-90,8.63],
  [-1.85,-6.15,-90,8.6],[1.68,-6.10,-90,8.54],[8.95,-5.30,-90,8.28],
  [12.13,-5.25,-90,8.26],[15.68,-5.15,-72,8.22],[17.9,-3.8,-48,8.15],
  [19.21,-1.76,-19,8.05],[19.48,.57,15,8.1],[18.25,2.77,44,8.16],[16.10,4.07,72,8.2],
]) {
  const foot=rect(-.43,-.46,.90,.46);
  const mid=rect(-.35,-.43,.68,.43);
  const head=rect(-.31,-.42,.25,.42);
  buttresses.push(union([
    prism(foot,base,z(4.21)),rise(foot,mid,4.21,4.76),
    prism(mid,z(4.76),z(top-.77)),rise(mid,head,top-.77,top),
  ]).rotate([0,0,a]).translate([x,y,0]));
}
const walls=union([nave,choir,tower,portico,steps,prism(towerFoot,base,z(2.56)),...buttresses]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Voormalige Petruskerk (Eemnes)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.65,-4.1],[-20.71,-.53],[-20.70,2.52],[-17.25,3.71],[-14.28,3.69],
    [-13.59,6.99],[-10.19,7.02],[-6.25,7.04],[-2.63,7.02],[1.22,7.03],[4.57,6.76],
    [7.28,5.67],[10.18,6.10],[13.93,6.09],[17.09,6.15],[19.37,4.69],[21.14,1.83],[21.49,-1.91],
    [19.51,-5.49],[17.08,-6.78],[13.64,-7.30],[9.91,-7.36],[5.72,-7.43],[2.69,-8.22],
    [-1.21,-8.27],[-5.11,-8.36],[-8.77,-8.34],[-12.75,-8.28],[-15.01,-7.22],[-17.6,-5.61]],
  replacesBuildings:['NL.IMBAG.Pand.0317100000006737'],
  description:'Sint Pieterskerk, ook Het Dikke Torentje, met laatgotisch schip, veelhoekig koor en brede vierkante westtoren met lage piramidespits.',
  realWorld:{address:'Wakkerendijk 49, Eemnes',monument:14518,construction:'Vijftiende eeuw met latere aanpassingen',
    bagRegisteredYear:1815,bagFootprintM2:383.24,groundNapM:groundNap,naveRidgeNapM:17.01,highestAhnReturnNapM:27.677,modelSpireTipNapM:27.74},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14518','https://commons.wikimedia.org/wiki/Category:Sint_Pieterskerk_(Eemnes-Binnen)',
    'https://historischekringeemnes.nl/wp-content/uploads/2021/05/HKEN_1996-04.pdf#page=17',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0317100000006737','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
