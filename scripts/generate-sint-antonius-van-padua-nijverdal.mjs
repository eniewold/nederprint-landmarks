import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-antonius-van-padua-nijverdal';
const origin = [228285,486956];
const angle = 85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 9.82;
const base = -.8;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const nave = roofed(rect(-13.1,-11.48,15.64,-.25),[
  [0,-1.14,21.64],[0,1.165,35.45],
]);
const aisles = [
  roofed(rect(-12.93,-.7,6.17,3.43),[[0,-.537,18.64]]),
  roofed(rect(-11.49,-14.85,6.15,-11.15),[[0,.538,25.01]]),
];
const choir = roofed([
  [14.85,-11.52],[19.37,-11.24],[21.5,-10.51],[23.58,-7.42],[23.59,-4.64],
  [21.54,-1.4],[19.4,-.69],[14.81,-.29],
],[
  [-.123,-1.155,21],[-.114,1.173,34.81],[-1.069,.588,49.29],[-1.07,-.589,42.38],
  [-1.322,0,50.77],
]);
const transepts = [
  roofed([
    [4.82,-14.3],[5.22,-15.73],[8.02,-18.95],[12.68,-18.92],[15.48,-16.13],
    [16.4,-14.96],[16.4,-9.02],[4.82,-9.02],
  ],[[1.143,.029,14.18],[-1.133,.026,37.81],[-.009,1.124,41.43],
     [.82,.769,27.87],[-.844,.785,45.55]]),
  roofed([
    [5.15,-3.04],[16.2,-3.03],[16.2,3.9],[13.07,6.92],[8.75,6.95],[5.23,7.63],
  ],[[1.132,-.039,13.93],[-1.147,.001,37.78],[.094,-1.116,26.86],
     [.817,-.81,18.93],[-.86,-.683,35.94]]),
];
const chapels = [
  roofed(rect(15.15,-15.09,19.5,-10.41),[[0,1.345,37.12],[0,-1.372,2.51],[-1.417,-.178,43.2]]),
  roofed(rect(15.56,-.63,20.8,3.67),[[0,-1.268,20.91],[0,1.284,19.51],[-1.503,-.364,47.43]]),
  roofed(rect(-14,-14.81,-10.42,-7.2),[[.504,0,22.17]]),
  roofed([[-15.04,-.3],[-13.55,-1.5],[-11.26,-1.36],[-11.26,3.7],[-13.49,3.24],[-15.01,2.03]],
    [[0,-1.492,21.51],[0,1.371,18.93],[1.52,-.135,39.89]]),
];
const hall = roofed([
  [-24.73,7.94],[-22.56,6.62],[-11.5,6.69],[-11.51,17.69],[-12.14,19.14],
  [-17.32,19.17],[-18.32,20.13],[-20.41,20.13],[-21.45,19.15],[-22.55,19.15],[-22.56,11.67],
  [-24.75,10.64],
],[
  [1.05,0,41.8],[-1.038,0,5.4],[0,-1.231,41.72],[0,1.257,9.93],
]);
const eastHouse = roofed([
  [13.43,3.39],[20.93,3.17],[20.89,11.38],[15.17,11.4],[15.17,10.05],[13.18,10.04],
],[[1.235,0,-3.86],[-1.28,0,41.38],[0,-1.309,29.99],[0,1.242,10.93]]);
const flatWings = [
  box(-12.6,2.78,base,-6.32,17.68,z(17.31)),
  box(2.84,2.65,base,8.48,8.76,z(12.78)),
  box(12.21,6.1,base,15.28,9.92,z(14.03)),
  box(-11.05,-15.97,base,-6.75,-14.43,z(12.82)),
  roofed([[3.62,-20.69],[7.35,-20.67],[9.1,-18.78],[9.28,-16.34],[3.6,-16.72]],[[0,0,13.25]]),
];
const foot = rect(-16.43,-8.6,-9.55,-2.95);
const mid = rect(-16.34,-8.49,-9.65,-3.05);
const cap = rect(-16.28,-8.42,-9.72,-3.12);
const tower = union([
  prism(foot,base,z(25.28)),
  hull([...ring3(foot,z(25.09)),...ring3(mid,z(25.83))]),
  prism(mid,z(25.65),z(35.9)),
  hull([...ring3(cap,z(35.49)),...ring3(rect(-16.47,-8.65,-9.5,-2.91),z(36.16)),
    [-13.48,-5.88,z(53.3)]]),
]);

const pinnacles = [];
for (const x of [-16.13,-9.85]) {
  for (const y of [-8.28,-3.26]) {
    const panel = rect(x-.49,y-.49,x+.49,y+.49);
    const inner = rect(x-.37+Math.sign(-13-x)*.39,y-.37+Math.sign(-5.8-y)*.39,
      x+.37+Math.sign(-13-x)*.39,y+.37+Math.sign(-5.8-y)*.39);
    pinnacles.push(hull([...ring3(inner,z(30.65)),...ring3(panel,z(31.7)),...ring3(panel,z(35.93)),[x,y,z(38.45)]]));
  }
}
function arch(centre, along, inside, width, sill, head, depth) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-1.6*r],[0,head],[-r,head-1.6*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch([-16.43,-5.79],[0,1],[1,0],2.20,10.15,15.48,.5),
  arch([-16.43,-5.79],[0,1],[1,0],2.23,16.63,23.93,.62),
  arch([10.51,6.93],[1,0],[0,-1],1.44,15.24,21.62,.49),
  arch([10.24,-18.91],[1,0],[0,1],1.42,14.7,21.81,.51),
  arch([23.55,-5.94],[0,1],[-1,0],1.52,15.45,21.14,.53),
  arch([-17.86,19.14],[1,0],[0,-1],2.22,13.68,19.7,.58),
];
for (const [centre,along,inside] of [
  [[-16.34,-5.78],[0,1],[1,0]],[[-9.65,-5.78],[0,1],[-1,0]],
  [[-12.98,-8.49],[1,0],[0,1]],[[-12.98,-3.05],[1,0],[0,-1]],
]) {
  for (const shift of [-1.42,0,1.42]) {
    const p = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    recesses.push(arch(p,along,inside,1.01,27.88,33.67,.43));
  }
  recesses.push(arch(centre,along,inside,1.27,34.17,35.78,.23));
}
for (const x of [-8.29,-3.45,1.74,5.36]) {
  recesses.push(arch([x,-14.85],[1,0],[0,1],1.27,12.42,16.29,.43));
  if (x>-7) recesses.push(arch([x,3.43],[1,0],[0,-1],1.28,12.45,15.91,.44));
  recesses.push(arch([x,-.25],[1,0],[0,-1],1.2,20.03,22.15,.42));
  recesses.push(arch([x,-11.48],[1,0],[0,1],1.2,20.03,22.07,.42));
}
const supports = [];
for (const [x,y,dx,dy,height] of [
  [-16.38,-8.33,-.74,-.45,28.8],[-16.38,-3.15,-.74,.44,28.8],[-11.2,-14.83,0,-.74,15.07],
  [-5.28,-14.83,0,-.74,15.34],[.24,-14.84,0,-.73,15.34],[5.44,-14.83,0,-.72,15.15],
  [-5.2,3.37,0,.68,15.22],[.26,3.37,0,.68,15.21],[9.35,-18.76,-.49,-.55,18.35],
  [12.4,-18.7,.31,-.54,18.35],[23.45,-7.33,.75,-.26,17.98],[23.45,-4.7,.75,.32,17.98],
  [21.63,-10.06,.5,-.51,17.23],[21.63,-1.89,.51,.5,17.23],
]) {
  const outer = rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie = rect(x-.46,y-.46,x+.46,y+.46);
  supports.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.4)),...ring3(tie,z(height))]));
}
const steps = box(-17.55,-7.05,base,-16.17,-4.52,z(10.43));
const landmark = union([nave,...aisles,choir,...transepts,...chapels,hall,eastHouse,...flatWings,
  tower,...pinnacles,steps,...supports]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Sint Antonius van Padua (Nijverdal)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-25.9,8.7],[-24.4,18.4],[-18.4,21.6],[-12.5,20.1],[-5.1,18.2],
    [-5.1,8.1],[-3.4,5.12],[9.4,9],[13.3,11.5],[20.5,12.44],[22.08,7.3],[25.6,-3.4],
    [25.7,-8.3],[21.7,-13.7],[15.8,-19.7],[8,-21.7],[2.5,-20.7],[-4.8,-16.65],
    [-10.2,-17],[-15.35,-15.9],[-18.7,-9.09],[-18.4,-3.2],[-16.9,1.6]],
  replacesBuildings:['NL.IMBAG.Pand.0163100000537320'],
  description:'Neogotische kerk met een hoge westtoren met vier hoekspitsen, zijbeuken, dwarskappen en veelhoekig koor, met de aanliggende vleugels van hetzelfde BAG-pand.',
  realWorld:{consecrated:1921,groundNapM:groundNap,naveRidgeNapM:28.5,highestAhnReturnNapM:52.283,modelSpireTipNapM:53.3},
  sources:['https://raadvankerkennijverdal-hellendoorn.nl/parochie-st-antonius-van-padua-nijverdal.html',
    'https://www.fundainbusiness.nl/religieus/nijverdal/object-89659040-grotestraat-68-70/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0163100000537320',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
