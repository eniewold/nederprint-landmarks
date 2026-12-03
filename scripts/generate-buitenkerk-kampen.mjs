import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'buitenkerk-kampen';
const origin = [190634.04,508365.48];
const angle = -11.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.77;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

// Three hall roofs meet along longitudinal valleys; the transept caps run across them.
const centreHall = roofed(rect(-23.02,-4.88,11.1,6.42),[
  [-.04,1.639,24.875],[.06,-1.675,26.686],
]);
const southHall = roofed([
  [-22.42,-7.2],[-21.9,-13.43],[-19.93,-15.23],[-10.69,-14.77],
  [5.45,-14.25],[5.6,-16.79],[11.3,-17.18],[11.63,-3.94],[-22.4,-3.96],
],[
  [-.062,1.556,39.07],[.077,-1.688,9.173],[2.605,.137,76.26],
]);
const northHall = roofed([
  [-22.86,5.71],[11.2,5.68],[11.19,16.2],[-7.68,16.12],[-7.71,17.33],
  [-15.37,17.41],[-16.9,16.05],[-21.76,16.01],[-22.44,15.38],
],[
  [-.02,1.791,6.044],[.024,-1.539,41.944],[1.874,-.083,60.87],
]);
const northPortion = roofed([
  [-16.41,16.55],[-15.17,16.51],[-15.19,22.58],[-8.0,22.67],
  [-6.57,21.68],[-7.72,21.64],[-7.67,15.81],[-16.37,15.8],
],[
  [2.28,.052,50.13],[-2.283,-.082,-.85],[.03,-2.704,78.216],
]);
const northPorch = roofed(rect(-9.57,16.79,-7.76,23.84),[[0,-.013,17.47]]);
const westChapel = roofed([
  [-23.64,16.61],[-22.49,15.22],[-22.83,6.15],[-18.15,6.31],[-17.85,15.91],
  [-21.79,16.06],[-23.03,17.22],
],[[1.874,-.083,60.87],[-1.09,-1.58,20.44],[.45,1.79,15.7]]);
const northTransept = roofed([
  [4.57,1.29],[16.21,1.21],[16.13,12.58],[16.39,18.43],[15.39,18.96],
  [14.95,17.82],[5.49,17.76],[4.36,18.96],[3.62,18.32],[4.58,17.22],
],[[1.559,.066,9.106],[-1.586,.011,42.499],[.21,-.37,32.47]]);
const southTransept = roofed([
  [5.45,-14.5],[5.6,-16.4],[4.47,-17.48],[5.14,-18.34],[6.58,-17.17],
  [16.04,-17.11],[17.31,-18.35],[18.32,-17.49],[17.08,-16.44],
  [17.02,-7.7],[15.03,.22],[6.21,.38],
],[[1.626,.009,8.367],[-1.558,-.082,42.42],[.045,.24,30.28]]);
const choir = roofed([
  [10.26,-4.82],[22.87,-4.74],[27.74,-4.97],[28.73,-3.7],[31.35,-1.35],
  [31.79,-.26],[31.59,3.2],[31.04,4.2],[28.67,6.34],[25.08,6.44],[15.17,6.67],[10.23,6.62],
],[
  [.06,-1.675,26.686],[-.056,1.547,25.392],[-1.388,1.296,62.363],
  [-2.124,-.051,84.537],[-1.341,-1.509,65.25],
]);
const southChoirAisle = roofed([
  [12.4,-9.41],[17.22,-11.03],[18.37,-11.17],[19.8,-9.59],[23.07,-13.22],
  [23.84,-13.87],[27.88,-13.99],[28.78,-13.57],[29.8,-11.9],[31.84,-9.73],
  [30.74,-8.81],[28.71,-3.6],[20.41,-4.02],[13.17,-4.13],
],[
  [.078,2.196,44.185],[.081,-1.853,7.763],[1.13,1.22,5.12],[-1.48,-.555,57.293],
]);
const northChoirAisle = roofed([
  [12.57,5.23],[20.8,5.35],[28.7,5.74],[29.07,7.7],[27.98,8.14],[27.44,6.56],
  [25.1,6.45],[24.99,7.99],[24.03,7.95],[24.04,6.42],[20.81,6.32],
  [20.79,7.81],[19.67,7.9],[19.5,10.03],[20.75,10.53],[20.39,11.29],[19.09,10.87],
  [17.79,12.17],[18.45,13.39],[17.55,13.68],[16.93,12.48],[15.8,12.43],[13.02,11.57],
],[
  [.004,1.673,8.265],[-.006,-1.657,38.407],[-1.223,-.721,48.345],
]);
const southPorch = roofed(rect(-10.74,-17.75,-4.24,-13.96),[
  [-.016,1.307,33.339],[0,-1.18,-.93],
]);
const lowEasternWing = roofed([
  [27.9,-12.49],[39.37,-15.81],[36.09,-24.07],[37.73,-24.71],[42.08,-13.94],
  [31.64,-9.57],[29.3,-9.14],
],[[0,0,5.08]]);
const towerBase=[[-35.35,-7.06],[-22.58,-7.18],[-22.88,5.94],[-35.16,6.12]];
const towerUpper=[[-35.13,-6.8],[-22.84,-6.91],[-23.06,5.69],[-34.98,5.95]];
const towerCornice=[[-35.34,-6.99],[-22.61,-7.09],[-22.86,5.91],[-35.17,6.11]];
const tower = union([
  prism(towerBase,base,z(18.14)),
  hull([...ring3(towerBase,z(17.68)),...ring3(towerUpper,z(18.48))]),
  prism(towerUpper,z(18.33),z(36.65)),
  hull([...ring3(towerUpper,z(36.08)),...ring3(towerCornice,z(36.81)),[-29.65,.21,z(50.04)]]),
]);

function arch(centre,along,inside,width,sill,head,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,head-1.6*r],[0,head],[-r,head-1.6*r]];
  return hull(shape.flatMap(([lateral,nap])=>[-.32,depth].map(d=>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const towerSides=[
  [[-35.05,-.51],[0,1],[1,0]], [[-22.95,-.57],[0,1],[-1,0]],
  [[-28.98,-6.86],[1,0],[0,1]], [[-29.02,5.84],[1,0],[0,-1]],
];
const openings=[];
for(const [centre,along,inside] of towerSides){
  for(const shift of [-2.23,2.23]){
    const p=[centre[0]+along[0]*shift,centre[1]+along[1]*shift];
    openings.push(arch(p,along,inside,1.91,28.41,34.49,.77));
    openings.push(arch(p,along,inside,1.73,19.1,27.14,.63));
  }
}
openings.push(arch([-35.24,-.7],[0,1],[1,0],2.65,2.49,10.85,.62));
for(const [x,y,inside] of [[-18.66,16.06,-1],[-11.8,22.55,-1],[-4.7,16.07,-1],[1.66,16.14,-1],[9.83,17.76,-1],
  [-18.45,-15.12,1],[-13.55,-14.94,1],[-7.68,-17.75,1],[-1.92,-14.53,1],[2.36,-14.32,1],
  [10.28,-17.16,1],[15.53,17.84,-1],[25.86,-13.98,1]]){
  openings.push(arch([x,y],[1,0],[0,inside],2.23,5.9,14.4,.62));
}
openings.push(arch([31.66,1.45],[0,1],[-1,0],2.1,9.83,19.65,.66));
const buttresses=[];
for(const [x,y,dx,dy] of [[-23.06,15.94,-.66,.56],[-15.12,22.56,-.1,1.11],[-8.44,22.58,0,1.1],
  [-1.4,16.18,0,1.4],[4.56,17.58,-.38,1.08],[15.63,17.9,.45,1.01],
  [-22.24,-12.6,-.68,-.54],[-15.52,-15.1,0,-1.21],[.64,-14.37,0,-.88],
  [5.62,-17.18,-.48,-.9],[16.66,-17.07,.69,-1.03],[18.52,-10.93,.36,-.77],
  [23.32,-13.55,-.33,-.77],[28.24,-13.89,.52,-.72],[32.01,-.66,.97,-.38],
  [31.44,3.82,1,.36],[28.25,6.91,.15,1.03],[24.55,6.67,0,1.25],[20.23,6.62,0,1.03],
  [19.74,10.55,.69,.36],[17.46,12.49,.41,1.04]]){
  const outer=rect(x+dx-.49,y+dy-.49,x+dx+.49,y+dy+.49);
  const tie=rect(x-.48,y-.48,x+.48,y+.48);
  buttresses.push(hull([...ring3(outer,base),...ring3(tie,base),...ring3(outer,z(10.03)),...ring3(tie,z(13.13))]));
}
const landmark=union([centreHall,southHall,northHall,northPortion,northPorch,westChapel,
  northTransept,southTransept,choir,southChoirAisle,northChoirAisle,southPorch,lowEasternWing,
  tower,...buttresses]).subtract(union(openings));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');
await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Buitenkerk (Kampen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-37,-3],[-37,6],[-26,9],[-21,18],[-16,25],[-7,25],[0,19],[8,20],
    [16,20.9],[23,11],[29,10.5],[34,2],[34,-5],[39,-16],[33,-15],[18,-20],[10,-20],[-7,-20],[-25,-15]],
  replacesBuildings:['NL.IMBAG.Pand.0166100000012459'],
  description:'Driebeukige gotische hallenkerk met uitspringende dwarskappen, veelhoekige koorsluiting en brede westtoren met tentkap.',
  realWorld:{firstConstruction:1369,lateTowerPhase:1453,bagFootprintM2:1844.48,groundNapM:groundNap,
    mainRoofNapM:26.4,highestAhnReturnNapM:49.971,modelTowerRoofTipNapM:50.04},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23047',
    'https://www.rkkerkkampen.nl/geschiedenis-van-de-kerk/',
    'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/23047',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0166100000012459',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
