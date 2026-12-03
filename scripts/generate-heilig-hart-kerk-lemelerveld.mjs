import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilig-hart-kerk-lemelerveld';
const origin = [219441, 495579];
const angle = -14 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 7.19;
const base = -.8;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const oldNave = roofed(rect(-16.8,-1.28,-.85,6.27),[
  [0,1.374,17.04],[0,-1.365,23.98],
]);
const sideAisles = [
  roofed(rect(-16.75,-4.15,1,-.38),[[0,.611,16.31]]),
  roofed(rect(-16.8,5.78,.6,9.1),[[0,-.616,19.5]]),
];
const crossing = roofed(rect(-1.3,-3.93,10.05,9.02),[
  [0,1.176,21.21],[0,-1.172,27.14],
]);
const transept = roofed(rect(-1.13,-5,9.8,10.23),[
  [1.409,0,18.09],[-1.402,0,30.31],
]);
const transeptEnds = [
  roofed(rect(.52,-6.96,9.96,-4.87),[[1.403,0,16.57],[-1.397,0,28.64]]),
  roofed(rect(-2.27,9.17,10.45,11.96),[[1.403,0,16.48],[-1.397,0,28.63]]),
];
const apse = roofed([
  [9.5,-2.99],[14.12,-2.96],[18.91,-2.06],[18.82,4.27],
  [17.19,6.73],[14.09,7.68],[9.46,8.05],
],[
  [-.054,1.18,18.99],[-.055,-1.19,25.15],[-1.007,.648,33.66],
  [-1.057,-.681,38.06],[-1.37,0,41.13],
]);
const sacristy = roofed([
  [13.35,-8.67],[16.77,-9.12],[19.38,-8.24],[19.07,-3.01],[16.55,-2.41],[13.2,-2.98],
],[
  [0,-1.25,7.58],[0,1.292,21.62],[1.234,0,-6.03],[-1.249,0,35.22],
]);
const sideChapels = [
  roofed(rect(9.52,-8.68,13.8,-6.24),[[0,0,10.41]]),
  roofed(rect(9.71,-7.82,13.52,-2.57),[[0,1.37,24.31],[0,0,15.95]]),
  roofed(rect(9.74,7.47,12.85,11.1),[[0,0,15.02]]),
  roofed([[-18.12,6.42],[-16.72,5.0],[-15.17,6.05],[-15.36,8.19],[-16.98,9.11],[-18.12,7.91]],
    [[.576,-.726,27.858],[.769,.576,21.855],[-.81,0,.92]]),
];
const towerFoot = rect(-20.98,-.04,-15.63,5.04);
const towerTop = rect(-20.88,.07,-15.76,4.92);
const towerOctagon = [
  [-20.67,1.58],[-19.42,.19],[-17.13,.19],[-15.92,1.53],
  [-15.92,3.54],[-17.22,4.79],[-19.42,4.79],[-20.67,3.61],
];
const tower = union([
  prism(towerFoot,base,z(18.9)),
  hull([...ring3(towerFoot,z(18.75)),...ring3(towerTop,z(19.15))]),
  prism(towerTop,z(19),z(27.27)),
  hull([...ring3(towerTop,z(26.65)),...ring3(towerOctagon,z(28.67))]),
  hull([...ring3(towerOctagon,z(28.53)),[-18.48,2.77,z(39.2)]]),
]);

function arch(centre, along, inside, width, sill, head, depth) {
  const r = width/2;
  const shape = [[-r,sill],[r,sill],[r,head-1.6*r],[0,head],[-r,head-1.6*r]];
  return hull(shape.flatMap(([lateral,nap]) => [-.23,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}

const recesses = [
  arch([-20.98,2.49],[0,1],[1,0],1.62,7.85,11.72,.28),
  arch([-20.98,2.49],[0,1],[1,0],1.93,13.1,19.85,.46),
  arch([4.32,-6.96],[1,0],[0,1],2.42,13.18,20.56,.52),
  arch([4.47,11.96],[1,0],[0,-1],2.48,13.08,20.23,.56),
  arch([17.82,5.77],[.54,-.84],[-.84,-.54],1.27,13.03,17.39,.51),
];
for (const [centre,along,inside] of [
  [[-20.88,2.49],[0,1],[1,0]], [[-15.76,2.49],[0,1],[-1,0]],
  [[-18.33,.07],[1,0],[0,1]], [[-18.33,4.92],[1,0],[0,-1]],
]) {
  for (const shift of [-.88,.88]) {
    const p = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    recesses.push(arch(p,along,inside,.93,21.05,25.45,.52));
  }
}
for (const x of [-14.04,-10.07,-6.08,-2.22]) {
  recesses.push(arch([x,-4.15],[1,0],[0,1],1.22,9.72,13.29,.43));
  recesses.push(arch([x,9.1],[1,0],[0,-1],1.22,9.72,13.24,.43));
}

const buttresses = [];
for (const [x,y,dx,dy,height] of [
  [-20.54,-.04,-.36,-.65,19.3],[-20.53,4.99,-.42,.73,19.3],
  [-12.17,-4.15,0,-.89,12.77],[-7.96,-4.15,0,-.89,12.77],
  [-4.18,-4.15,0,-.87,12.67],[-12.17,9.1,0,.81,12.77],
  [-8.02,9.1,0,.81,12.77],[-4.18,9.1,0,.81,12.67],
  [.72,-6.96,-.3,-.67,15.16],[9.22,-6.96,.28,-.75,14.55],
  [-1.83,11.96,-.27,.64,14.19],[10.23,11.96,.35,.64,14.5],
  [18.79,4.23,.72,.33,13.57],[18.91,-1.92,.56,-.39,13.66],
]) {
  const outer = rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie = rect(x-.5,y-.5,x+.5,y+.5);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(height-1.8)),...ring3(tie,z(height))]));
}
const steps = box(-22.19,1.4,base,-20.71,3.58,z(7.76));
const landmark = union([oldNave,...sideAisles,crossing,transept,...transeptEnds,apse,sacristy,
  ...sideChapels,tower,...buttresses,steps]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Heilig Hart Kerk (Lemelerveld)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22.4,-1],[-22.4,4],[-18,-5],[-14,-6],[-8,-6],[-2,-6],[2,-9],[7,-9],
    [12,-11],[17,-11],[21,-5],[21,1],[18,8],[13,13],[7,13],[1,13],[-5,10.8],[-11,10.8],[-18,10.2]],
  replacesBuildings:['NL.IMBAG.Pand.0148100000014978'],
  description:'Neogotische kruiskerk met lage zijbeuken, een veelhoekig koor en westtoren met naaldspits.',
  realWorld:{groundNapM:groundNap,highNaveRoofNapM:24.69,highestAhnReturnNapM:37.099,modelTowerRoofTipNapM:39.2},
  sources:['https://www.dalfsennet.nl/nieuws/268201/rk-kerk-lemelerveld-een-gemeentelijk-monument.html',
    'https://www.dalfsennet.nl/nieuws/410343/renovatie-kerktoren-lemelerveld.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0148100000014978',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
