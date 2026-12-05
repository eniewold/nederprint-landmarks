import { box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-corneliuskerk-limmen';
const origin = [108463, 509608];
const angle = -0.5 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 0.489;
const base = -0.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(c) / n);
  }, prism(outline, base, relative(50)));
}
function taper(from, to, start, end) {
  return hull([...ring3(from, relative(start)), ...ring3(to, relative(end))]);
}
function roundEnd(x, y, rx, ry) {
  return Array.from({ length: 11 }, (_, i) => {
    const theta = (i / 10 - 0.5) * Math.PI;
    return [x + rx * Math.cos(theta), y + ry * Math.sin(theta)];
  });
}
function faceCut(x, y, along, inside, profile, depth) {
  return hull(profile.flatMap(([offset, nap]) => [-0.24, depth].map(d =>
    [x + offset * along[0] + d * inside[0], y + offset * along[1] + d * inside[1], relative(nap)])));
}
function arch(x, y, along, inside, width, sill, head, depth = 0.37) {
  const r = width / 2;
  return faceCut(x,y,along,inside,[
    [-r,sill],[r,sill],[r,head-1.30*r],[0.59*r,head-0.77*r],[0,head],
    [-0.59*r,head-0.77*r],[-r,head-1.30*r],
  ],depth);
}
function roundRecess(x, y, along, inside, r, nap, depth = 0.35) {
  return faceCut(x,y,along,inside,[
    [0,nap-r], [0.7*r,nap-0.78*r],[r,nap-0.28*r],[r,nap-0.12*r],
    [0.58*r,nap+0.38*r],[0,nap+1.12*r],[-0.58*r,nap+0.38*r],
    [-r,nap-0.12*r],[-r,nap-0.28*r],[-0.7*r,nap-0.78*r],
  ],depth);
}

const naveRoof = [[-0.002,1.111,16.197],[0,-1.101,20.134]];
const nave = roofed(rect(-24.47,-3.96,19.04,7.58),naveRoof);
const westGable = roofed(rect(-24.60,-2.62,-23.71,7.13),[
  [0,1.13,16.37],[0,-1.12,20.36],
]);
const northAisle = roofed(rect(-20.58,6.12,4.35,11.10),[
  [-0.003,1.154,-0.364],[0.004,-1.137,20.257],[-1.503,0.025,13.318],
]);
const southAisle = roofed(rect(-18.43,-10.07,4.22,-2.91),[
  [0.003,-1.137,3.851],[-0.004,1.12,16.078],[-1.468,0.037,13.618],
]);
const southAisleAnnex = roofed(rect(-18.25,-11.54,4.20,-8.71),[
  [0.002,-0.317,3.807],[0.002,1.25,20.51],[0,0,7.43],
]);
const southWestDoor = roofed(rect(-18.63,-11.47,-15.27,-8.11),[
  [1.334,0.011,27.894],[-0.42,0,0.91],
]);
const southVestibule = roofed(rect(0.25,-11.63,3.33,-9.41),[
  [-0.05,1.772,24.752],[-1.511,0.17,11.851],[0,0,6.98],
]);
const northTransept = roofed(rect(4.23,1.15,14.68,13.52),[
  [1.104,0.007,8.118],[-1.102,-0.001,28.2],
]);
const southTransept = roofed(rect(3.92,-10.42,14.28,1.88),[
  [1.109,-0.009,8.1],[-1.105,-0.003,28.215],
]);
const southPorch = prism(rect(3.95,-11.68,9.78,-9.85),base,relative(3.98));

const apseAxis = [18.47, 0.85];
const apseArc = roundEnd(...apseAxis, 5.42, 4.93);
const apseOutline = [[17.88,-4.08],...apseArc,[17.88,5.78]];
const apsePlanes = Array.from({ length: 10 }, (_, i) => {
  const theta = ((i + 0.5) / 10 - 0.5) * Math.PI;
  const a = -6.73 * Math.cos(theta) / 5.42;
  const b = -6.73 * Math.sin(theta) / 4.93;
  return [a,b,18.16-a*apseAxis[0]-b*apseAxis[1]];
});
const choir = roofed(apseOutline,[...naveRoof,...apsePlanes]);
const southChapel = roofed(rect(13.45,-9.95,18.57,-3.69),[
  [0.016,1.374,20.189],[-0.031,-1.431,3.456],[-1.25,-0.002,30.704],
]);
const northChapel = roofed(rect(13.75,6.66,19.25,11.51),[
  [-0.003,1.154,-0.362],[-0.01,-1.089,19.945],[-1.055,-0.016,27.281],
]);
const sacristy = roofed([[10.96,-10.12],[11.08,-15.27],[18.07,-15.32],[21.36,-12.80],
  [18.54,-10.16],[18.56,-8.55],[13.17,-8.55]],[
  [-0.009,1.172,23.521],[-0.025,-1.152,-5.374],
  [1.281,0.071,-7.795],[-1.172,1.076,43.631],[-1.138,-1.108,15.689],
]);
const northAnnex = prism([[14.22,5.31],[20.88,5.56],[20.84,10.22],[19.96,10.22],
  [19.94,12.99],[14.60,12.94]],base,relative(3.92));

const baptistery = roofed([[-24.16,6.66],[-21.45,6.52],[-18.49,8.06],[-18.52,11.12],
  [-19.11,12.97],[-20.52,14.18],[-23.26,13.62],[-24.18,11.12]],[
  [1.059,-0.073,33.203],[-0.937,-0.27,-6.62],[0.295,-1.116,29.068],
  [-1.061,-0.145,-10.728],[-0.158,-1.298,15.74],[0,0,10.85],
]);

const towerCentre = [-21.12, -5.32];
const towerFoot = rect(-24.35,-8.32,-18.04,-2.26);
const towerShaft = rect(-24.24,-8.23,-18.11,-2.34);
const belfry = rect(-24.15,-8.15,-18.22,-2.43);
const cornice = rect(-24.32,-8.32,-18.05,-2.26);
const spire = dome([0,0],[
  [3.19,relative(24.05)],[2.46,relative(29.88)],[1.57,relative(35.74)],
  [0.65,relative(40.85)],[0,relative(44.05)],
],8).rotate([0,0,22.5]).translate([...towerCentre,0]);

const towerFrontals = [
  roofed(rect(-24.31,-8.25,-22.08,-2.37),[[0,1.30,35.63],[0,-1.30,21.82]]),
  roofed(rect(-20.11,-8.25,-18.06,-2.37),[[0,1.30,35.63],[0,-1.30,21.82]]),
  roofed(rect(-24.26,-8.31,-18.10,-6.24),[[1.31,0,56.32],[-1.31,0,0.99]]),
  roofed(rect(-24.26,-4.32,-18.10,-2.34),[[1.31,0,56.32],[-1.31,0,0.99]]),
].map(mesh => mesh.trimByPlane([0,0,1],relative(24.14)));

const tower = union([
  prism(towerFoot,base,relative(5.33)),taper(towerFoot,towerShaft,5.28,5.61),
  prism(towerShaft,relative(5.58),relative(17.37)),taper(towerShaft,belfry,17.33,17.62),
  prism(belfry,relative(17.59),relative(23.68)),taper(belfry,cornice,23.61,24.13),
  prism(cornice,relative(24.13),relative(24.45)),spire,...towerFrontals,
]);

const buttresses = [];
for (const [x,y,a,l,h] of [
  [-15.29,10.89,90,0.72,7.26],[-11.21,10.89,90,0.72,7.26],[-7.16,10.89,90,0.72,7.26],
  [-3.11,10.89,90,0.72,7.26],[0.87,10.89,90,0.72,7.26],
  [4.57,13.30,90,0.78,11.28],[13.54,13.29,90,0.79,11.28],
  [4.08,-10.18,-90,0.88,10.35],[13.99,-10.18,-90,0.86,10.48],
  [-24.36,5.94,180,0.43,11.21],[-24.36,10.53,180,0.43,8.89],
]) {
  const foot = rect(-0.31,-0.48,l,0.48);
  const head = rect(-0.32,-0.46,l*0.36,0.46);
  buttresses.push(hull([
    ...ring3(foot,base),...ring3(foot,relative(h-0.76)),...ring3(head,relative(h)),
  ]).rotate([0,0,a]).translate([x,y,0]));
}
// The gabled roof windows sit on the sloping roof and are solid in the print.
const dormers = [];
for (const [x,y,axis,head] of [
  [-16.30,-2.36,'x',15.16],[-2.63,-2.31,'x',15.13],
  [-16.30,5.75,'x',15.15],[-2.63,5.76,'x',15.15],
  [5.66,7.23,'y',16.65],[12.52,7.23,'y',16.65],
  [5.72,-6.76,'y',16.65],[12.55,-6.76,'y',16.65],
]) {
  const pitch = 1.15;
  const [a,b,c] = axis === 'x' ? [pitch,0,x] : [0,pitch,y];
  dormers.push(roofed(rect(x-0.60,y-0.60,x+0.60,y+0.60),[
    [a,b,head-pitch*c],[-a,-b,head+pitch*c],
  ]).trimByPlane([0,0,1],relative(head-4.3)));
}
const steps = box(-25.05,0.34,base,-24.39,3.38,relative(0.96));

const recesses = [
  arch(-24.615,1.82,[0,1],[1,0],2.42,0.95,4.74,0.48),
  arch(-24.615,1.82,[0,1],[1,0],2.7,6.01,12.20,0.42),
  arch(9.10,13.52,[1,0],[0,-1],3.00,5.63,13.46,0.44),
  arch(9.10,-10.42,[1,0],[0,1],3.00,5.65,13.62,0.43),
  roundRecess(-24.27,-5.29,[0,1],[1,0],1.26,4.22,0.41),
  arch(-24.14,9.10,[0,1],[1,0],1.00,3.91,7.05),
  arch(15.10,-15.30,[1,0],[0,1],1.12,1.12,3.40),
];
for (const x of [-16.95,-13.21,-9.21,-5.19,-1.18,2.52]) {
  recesses.push(arch(x,11.10,[1,0],[0,-1],1.36,3.20,6.60));
  if(x < 2) recesses.push(arch(x,-11.54,[1,0],[0,1],1.3,3.12,6.10));
}
for (const x of [-15.30,-11.22,-7.18,-3.11,0.94]) {
  recesses.push(arch(x,7.58,[1,0],[0,-1],1.18,10.05,12.44,0.31));
  recesses.push(arch(x,-3.96,[1,0],[0,1],1.18,10.05,12.36,0.31));
}
for (const theta of [-0.95,-0.49,0,0.49,0.95]) {
  const along = [-Math.sin(theta),Math.cos(theta)];
  const inward = [-Math.cos(theta),-Math.sin(theta)];
  recesses.push(arch(18.47+5.37*Math.cos(theta),0.85+4.90*Math.sin(theta),
    along,inward,1.24,4.95,9.90,0.46));
}
for (const [x,y,along,inside] of [
  [-24.16,-5.32,[0,1],[1,0]],[-18.21,-5.32,[0,1],[-1,0]],
  [-21.12,-8.16,[1,0],[0,1]],[-21.12,-2.42,[1,0],[0,-1]],
]) {
  for (const o of [-0.93,0.93]) {
    recesses.push(arch(x+along[0]*o,y+along[1]*o,along,inside,1.15,19.72,23.13,0.42));
  }
  recesses.push(roundRecess(x,y,along,inside,0.86,17.72,0.34));
  if(inside[0]!==-1 && inside[1]!==-1) {
    for(const o of [-0.94,0.94]) {
      recesses.push(arch(x+along[0]*o,y+along[1]*o,along,inside,1.06,8.84,12.78,0.37));
    }
  }
}

const church = union([nave,westGable,northAisle,southAisle,southAisleAnnex,southWestDoor,southVestibule,
  northTransept,southTransept,southPorch,choir,northChapel,southChapel,sacristy,northAnnex,
  baptistery,tower,steps,...buttresses,...dormers]).subtract(union(recesses));
const unsupportedFaces = downFaces(church,base);
if (unsupportedFaces.length > 0) throw new Error(JSON.stringify(unsupportedFaces));
if (church.decompose().length !== 1 || church.genus() !== 0) throw new Error('Verwacht één gesloten kerkvolume zonder holtes');

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Corneliuskerk (Limmen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-26,-8.3],[-26.1,-3.6],[-26.2,0.1],[-26.2,3.6],[-26.2,8.7],[-25.2,13.2],[-21.52,15.42],
    [-17.2,12.7],[-12.5,12.5],[-7.5,12.55],[-2.2,12.49],[2.1,13.05],[5.3,15.62],[9.2,15.5],
    [13.3,15.64],[16.4,14.94],[19.1,14.8],[22.08,11.89],[22.4,8.66],[23.25,5.3],[25,2.2],[25.13,-1.36],
    [23.49,-4.35],[22.2,-8.25],[22.68,-12.87],[19.41,-16.3],[15.3,-16.66],[10.08,-16.36],[8.65,-13.16],
    [3.1,-13],[0,-13.03],[-5.3,-12.98],[-10.6,-12.98],[-15.72,-12.92],[-19.39,-12.32],[-23.95,-9.73]],
  replacesBuildings:['NL.IMBAG.Pand.0383100000032436'],
  description:'Neoromaanse driebeukige kruisbasiliek met ingesnoerde spits op de zuidwesttoren, polygonale doopkapel en halfrond gesloten koor.',
  realWorld:{address:'Dusseldorperweg 76, Limmen',monument:516065,construction:'1901–1902; herstel na brand in 2018, heropend in 2020',
    architect:'J.H. van Groenendael',bagFootprintM2:1089.18,groundNapM:groundNap,naveRidgeNapM:18.22,
    highestAHN5NapM:43.33,spireTopNapM:44.05},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/516065',
    'https://corneliuskerk-limmen.nl/wie-wij-zijn/welkom/brand-en-wederopbouw/',
    'https://commons.wikimedia.org/wiki/Category:Sint_Corneliuskerk_(Limmen)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0383100000032436',
    'https://www.ahn.nl/ahn-viewer'],
}});
