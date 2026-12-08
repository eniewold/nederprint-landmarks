import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'heilige-familie-rotterdam';
const origin = [91915,438766];
const angle = 12.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.27;
const base = -.63;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0599100000702400';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(49)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const arch = Array.from({length: 7}, (_, i) => {
    const a = i * Math.PI / 6;
    return [r * Math.cos(a), spring + rise * Math.sin(a)];
  });
  return opening(face, centre, [[-r,sill],[r,sill],...arch],depth);
}

function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const navePlanes = [[0,-1.434,20.981],[-.001,1.439,19.672]];
const nave = roofed(rectangle(-22.86,17.42,-7.10,8.48),navePlanes);
const front = roofed(rectangle(-28.26,-22.62,-7.14,8.32),[
  [.009,-1.416,18.681],[-.002,1.447,17.224],
]);
const ridgeGable = roofed(rectangle(-23.19,-22.58,-7.06,8.43),[
  [.001,-1.45,21.64],[.002,1.44,20.18],[1.68,0,59.94],
]);
const crossWing = roofed([[2.31,-13.24],[14.77,-13.22],[17.89,-11.63],[18.07,8.83],
  [17.90,14.48],[2.28,14.52]],[[1.433,-.004,6.015],[-1.428,0,34.569]]);
const crossingGables = [
  roofed(rectangle(2.40,17.91,14.16,14.72),[[1.433,0,6.28],[-1.428,0,34.81]]),
  roofed(rectangle(2.46,17.08,-13.43,-12.86),[[1.433,0,6.27],[-1.428,0,34.81]]),
];
const northAisle = roofed([[-28.08,7.77],[2.59,7.62],[2.29,12.20],[-23.18,12.14],
  [-28.31,12.03]],[[0,-.674,12.204]]);
const southAisle = roofed([[-28.28,-11.25],[2.59,-11.05],[2.70,-6.91],[-28.05,-6.90]],
  [[.001,.655,11.414]]);
const aisleEndRoofs = [
  roofed(rectangle(-28.31,-25.13,7.83,12.04),[[1.204,-.015,37.473]]),
  roofed(rectangle(-25.31,-22.71,7.86,12.33),[[-1.155,-.015,-22.173]]),
  roofed(rectangle(-28.29,-25.09,-11.25,-6.95),[[1.200,.017,37.410]]),
  roofed(rectangle(-25.31,-22.74,-11.12,-6.95),[[-1.173,-.008,-22.833]]),
];
const westEntries = [
  roofed([[-31.35,4.27],[-27.75,4.30],[-27.78,8.13],[-31.35,8.08]],[[.013,-.006,2.773]]),
  roofed(rectangle(-31.34,-27.82,-3.40,4.30),[
    [0,-1.434,8.523],[.035,1.443,8.323],
  ]),
  roofed([[-31.33,-7.11],[-28.03,-7.12],[-28.04,-3.34],[-31.33,-3.34]],[[.005,.016,2.603]]),
];
const crossEntries = [
  roofed([[7.39,14.33],[12.52,14.34],[12.47,16.57],[7.39,16.57]],[
    [1.42,-.081,-7.311],[-1.395,-.07,20.709],
  ]),
  roofed([[7.48,-15.34],[12.38,-15.43],[12.42,-13.01],[7.48,-13.04]],[
    [1.424,.055,-8.018],[-1.429,.068,20.722],
  ]),
];
const chancel = roofed([[17.25,-7.00],[22.75,-6.98],[23.16,-5.43],[23.16,7.81],[17.30,7.80]],[
  [-.020,-1.441,20.101],[.007,1.448,18.26],
]);
const apseOutline=[[22.54,-5.59],[25.55,-4.78],[27.43,-2.30],[28.03,.86],
  [26.83,3.83],[24.81,5.43],[22.53,6.19]];
const apse = hull([...ring3(apseOutline,base),...ring3(apseOutline,height(8.67)),
  [22.65,.43,height(16.34)]]);
const apseRim = hull([
  ...ring3(apseOutline.map(([x,y])=>[x-.04,y*.979]),height(8.14)),
  ...ring3(apseOutline.map(([x,y])=>[x+.10,y*1.018]),height(8.49)),
  ...ring3(apseOutline.map(([x,y])=>[x+.09,y*1.013]),height(8.65)),
]);
const narrowAisle = roofed([[17.27,6.76],[23.14,7.06],[23.16,10.43],[16.12,10.58],
  [16.12,8.12]],[[-.027,.001,9.469]]);
const chapel = roofed([[15.84,8.36],[25.62,8.31],[25.24,14.53],[21.09,14.53],
  [21.07,15.09],[15.86,15.09]],[[.002,-1.449,27.898],[-.007,1.432,-3.232]]);
const sacristy = roofed([[17.37,-11.89],[22.33,-12.08],[22.30,-14.48],[30.53,-14.46],
  [30.29,-6.81],[29.16,-6.77],[29.15,-5.32],[26.30,-5.34],[25.96,-6.27],
  [17.32,-6.28]],[[.004,1.440,25.536],[-.005,-1.436,-4.511]]);
const sacristyLinks = [
  roofed(rectangle(17.31,22.42,-13.73,-10.51),[[-.007,.027,2.841]]),
  roofed(rectangle(22.33,26.31,-6.35,-4.49),[[-.007,.025,3.304]]),
  roofed(rectangle(26.25,29.15,-6.38,-5.18),[[-.041,-.016,3.227]]),
];

const northRound = [[-28.28,11.74],[-28.31,12.03],[-27.4,13.54],[-26.02,14.30],
  [-24.12,13.83],[-23.18,12.13],[-23.20,11.69]];
const southRound = [[-28.23,-10.85],[-28.20,-11.32],[-27.50,-12.75],[-25.64,-13.49],
  [-23.75,-12.98],[-22.89,-11.24],[-22.92,-10.83]];
const eastRound = [[24.33,8.07],[26.24,8.05],[27.43,9.02],[28.03,10.96],
  [27.30,12.85],[26.51,13.51],[25.03,13.92],[24.27,13.50]];
function roundChapel(outline, eave, apex) {
  return hull([...ring3(outline,base),...ring3(outline,height(eave)),[apex[0],apex[1],height(apex[2])]]);
}
const roundChapels = [
  roundChapel(northRound,2.52,[-25.91,12.02,4.98]),
  roundChapel(southRound,2.52,[-25.23,-11.18,5.26]),
  roundChapel(eastRound,2.87,[25.62,10.90,7.04]),
];

const shaft = hull([
  ...ring3(rectangle(15.39,18.87,11.79,15.03),base),
  ...ring3(rectangle(15.51,18.81,12.11,14.99),height(15.17)),
]);
const towerLedge = hull([
  ...ring3(rectangle(15.57,18.77,12.15,14.96),height(14.20)),
  ...ring3(rectangle(15.39,18.97,11.98,15.26),height(15.09)),
  ...ring3(rectangle(15.45,18.91,12.05,15.19),height(15.27)),
]);
const towerRoof = hull([
  ...ring3(rectangle(15.51,18.87,12.05,15.04),height(14.99)),
  ...ring3(rectangle(15.21,19.09,11.76,15.34),height(15.76)),
  [17.23,13.84,height(19.02)],
]);
const chimney = hull([
  ...ring3(rectangle(14.31,15.58,-3.71,-2.59),height(12.32)),
  ...ring3(rectangle(14.35,15.54,-3.67,-2.63),height(21.28)),
]);
const chimneyRim = hull([
  ...ring3(rectangle(14.41,15.48,-3.62,-2.68),height(21.13)),
  ...ring3(rectangle(14.23,15.66,-3.82,-2.49),height(21.56)),
  ...ring3(rectangle(14.25,15.64,-3.80,-2.51),height(21.70)),
]);

const recesses=[];
const frontFace=facade([-28.22,8.27],[-28.22,-7.09]);
recesses.push(oculus(frontFace,7.86,12.83,2.52,.62),
  pointed(facade([-31.34,4.29],[-31.34,-3.39]),3.83,2.29,.43,2.23,3.72,.60));
const northCross=facade([17.90,14.68],[2.40,14.68]);
const southCross=facade([2.46,-13.43],[17.08,-13.43]);
for(const [face,mid] of [[northCross,7.75],[southCross,7.55]]) {
  recesses.push(pointed(face,mid,7.94,6.54,10.05,15.18,.69),
    pointed(face,mid,.71,16.90,17.79,18.34,.32));
}
recesses.push(pointed(facade([12.45,16.55],[7.40,16.55]),2.52,2.82,.38,2.14,3.95,.58),
  pointed(facade([7.48,-15.34],[12.38,-15.43]),2.45,2.68,.37,2.04,3.86,.55));
const lightNorth=facade([2.29,8.48],[-22.83,8.48]);
const lightSouth=facade([-22.85,-7.10],[2.30,-7.10]);
for(const face of [lightNorth,lightSouth]){
  for(const m of [3.76,9.82,16.00,21.99]) {
    recesses.push(pointed(face,m,2.44,6.91,7.71,8.48,.42));
  }
}
const sideNorth=facade([2.25,12.19],[-23.14,12.12]);
const sideSouth=facade([-22.87,-11.24],[2.35,-11.05]);
for(const face of [sideNorth,sideSouth]){
  for(const m of [2.05,4.63,7.18,9.80,12.41,15.07,17.66,20.31,22.92]){
    recesses.push(pointed(face,m,1.09,.92,2.71,3.57,.40));
  }
}
for(const [a,b,mids] of [
  [[18.82,14.98],[15.48,14.98],[.88,2.45]],
  [[18.81,12.08],[18.81,14.98],[.84,2.04]],
  [[15.50,14.98],[15.50,12.09],[.84,2.04]],
]){
  const face=facade(a,b);
  for(const m of mids) recesses.push(lintel(face,m,.86,13.45,14.87,.24));
}
recesses.push(lintel(facade([18.84,14.96],[15.52,14.94]),1.67,.67,5.04,.34));
recesses.push(pointed(facade([24.98,14.53],[21.10,14.53]),2.37,1.52,.32,1.99,2.90,.43));
const chapelFace=facade([25.61,8.34],[25.25,14.53]);
for(const m of [2.12,3.06,4.05]) recesses.push(pointed(chapelFace,m,.67,7.22,9.05,9.87,.44));
const sacristyFace=facade([30.53,-14.46],[30.29,-6.81]);
recesses.push(oculus(sacristyFace,4.12,7.17,.54,.39));
for(const [a,b] of [[[26.24,8.05],[27.43,9.02]],[[27.43,9.02],[28.03,10.96]],
  [[28.03,10.96],[27.30,12.85]],[[27.30,12.85],[26.51,13.51]],
  [[-27.4,13.54],[-26.02,14.30]],[[-26.02,14.30],[-24.12,13.83]],
  [[-25.64,-13.49],[-23.75,-12.98]],[[-27.50,-12.75],[-25.64,-13.49]]]){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  recesses.push(pointed(facade(a,b),len/2,Math.min(.86,len*.52),.66,1.50,2.10,.33));
}

const building = union([nave,front,ridgeGable,crossWing,...crossingGables,northAisle,southAisle,
  ...aisleEndRoofs,...westEntries,...crossEntries,chancel,apse,apseRim,narrowAisle,chapel,
  sacristy,...sacristyLinks,...roundChapels,shaft,towerLedge,towerRoof,chimney,chimneyRim]).subtract(union(recesses));
const overhangs=downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length!==1 || building.genus()!==0 || overhangs.length) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Heilige Familie (Rotterdam)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-32.51,-7.54],[-32.68,-3.73],[-32.59,.07],[-32.57,4.12],
      [-32.58,8.60],[-29.58,9.34],[-29.61,12.77],[-27.88,14.95],[-25.13,15.48],
      [-22.87,13.56],[-18.53,13.45],[-14.28,13.50],[-10.15,13.52],[-5.93,13.56],
      [-1.76,13.58],[.99,15.49],[5.60,15.85],[6.26,17.48],[10.61,17.85],
      [13.53,17.44],[14.14,15.84],[18.50,16.37],[22.95,15.87],[26.62,15.14],
      [28.58,13.54],[29.28,10.69],[28.31,8.02],[26.18,6.43],[28.19,4.61],
      [29.26,1.09],[28.48,-2.33],[28.73,-4.60],[31.03,-5.71],[31.12,-9.41],
      [28.61,-15.70],[24.26,-15.71],[20.16,-14.94],[16.20,-14.61],[13.16,-16.72],
      [7.03,-16.68],[5.94,-14.47],[1.34,-12.28],[-3.14,-12.37],[-7.58,-12.42],
      [-11.87,-12.49],[-16.18,-12.53],[-20.65,-12.58],[-23.31,-14.18],[-26.02,-14.76],
      [-28.67,-13.66],[-29.47,-11.45],[-29.45,-8.43]],
    replacesBuildings: [bag],
    description: 'Expressionistische kruiskerk van Jos en Pierre Cuypers met steile dwarskappen, ronde kapellen, halfronde apsis en lage klokkentoren.',
    realWorld: {
      address: 'Nootdorpstraat 4–6, Rotterdam', municipalMonumentNumber: 'C-214a',
      bagRegisteredYear: 1925, completedYear: 1927, documentedReuse: 'Ateliers van kunstenaarscollectief De.Kerk (2022–2024)', bagFootprintM2: 1521.96,
      groundNapM: groundNap, ridgeNapM: 20.39, topAhn5NapM: 21.761,
      modelTowerRoofTopNapM: 19.02, modelChimneyTopNapM: 21.70,
    },
    sources: ['https://defamiliekerk.nl/historie/',
      'https://www.crimsonweb.org/wp-content/uploads/2017/10/familiekerkrdam-170221screen.pdf',
      'https://commons.wikimedia.org/wiki/Category:Heilige_Familiekerk,_Rotterdam',
      'https://rotterdamarchitectuurmaand.nl/programma/item/gekraakt-participatiemethoden-in-herbestemming/',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/bb98455a-de0c-54df-bd7a-201a38b697b3',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000702400',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
