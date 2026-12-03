import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-losser';
const origin = [265581,476165];
const angle = -46.6 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 34.70;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(52)));
}

const nave = roofed([
  [-7.51,-4.38],[8.95,-4.33],[11.5,-1.61],[11.45,1.87],[9.0,4.32],[-7.48,4.68],
],[
  [0,-1.144,47.79],[0,1.161,47.92],[-2.04,0,66.09],
  [-1.069,-1.043,57.15],[-1.10,1.05,57.65],
]);
const vestibule = roofed(rect(-9.97,-1.76,-7.16,1.98),[
  [0,-1.086,42.84],[0,1.139,42.98],
]);
const spireCentre = [1.035,-.014];
const lanternFoot = rect(.05,-.97,2.02,.94);
const lantern = rect(.21,-.81,1.87,.78);
const spire = union([
  hull([...ring3(lanternFoot,z(46.35)),...ring3(lanternFoot,z(48.23)),...ring3(lantern,z(48.7))]),
  prism(lantern,z(48.52),z(51.5)),
  hull([...ring3(rect(.24,-.78,1.84,.75),z(51.26)),...ring3(rect(.07,-.95,2.01,.92),z(51.78)),[...spireCentre,z(60.56)]]),
]);

function arch(centre, along, inside, width, sill, head, depth) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],[r,head-1.42*r],[0,head],[-r,head-1.42*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.26,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}

const recesses = [
  arch([-9.96,.11],[0,1],[1,0],1.61,35.04,38.17,.54),
  arch([-7.49,-2.91],[0,1],[1,0],1.03,39.06,42.23,.43),
  arch([-7.49,3.2],[0,1],[1,0],1.03,39.06,42.23,.43),
  arch([10,3.35],[.69,-.724],[-.724,-.69],1.12,38.4,42.28,.45),
  arch([10.08,-3.16],[.69,.724],[-.724,.69],1.12,38.4,42.28,.45),
];
for (const x of [-4.76,.51,5.94]) {
  const y = 4.68 - (x+7.48)*.36/16.48;
  recesses.push(arch([x,y],[1,0],[0,-1],1.23,37.22,42.37,.52));
}
for (const x of [-3.88,5.83]) {
  recesses.push(arch([x,-4.37],[1,0],[0,1],1.24,37.32,42.31,.53));
}
recesses.push(arch([1.51,-4.37],[1,0],[0,1],1.26,35.04,37.8,.33));
recesses.push(arch([-7.49,.03],[0,1],[1,0],1.22,44.31,45.83,.38));
for (const y of [-1.36,1.39]) {
  const motif = [[-.44,0],[0,-.44],[.44,0],[0,.44]];
  recesses.push(hull(motif.flatMap(([lateral,height]) => [-7.65,-7.12].map(x =>
    [x,y+lateral,z(44.78+height)]))));
}
for (const side of [-1,1]) {
  recesses.push(arch([spireCentre[0],spireCentre[1]+side*.8],[1,0],[0,-side],.93,49.05,51.25,.29));
  recesses.push(arch([spireCentre[0]+side*.83,spireCentre[1]],[0,1],[-side,0],.93,49.05,51.25,.29));
}
const threshold = box(-10.96,-.95,base,-9.69,1.16,z(35.12));
const landmark = union([nave,vestibule,spire,threshold]).subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Protestantse Kerk Losser (Losser)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.3,-1.5],[-11.3,1.7],[-8.3,3.6],[-5,5.65],[-1,5.75],[3,5.65],[8,5.46],
    [11.82,3.5],[12.25,.2],[11.94,-3.1],[8.75,-5.7],[4,-5.8],[-1,-5.8],[-6.2,-5.55],[-8.85,-3]],
  replacesBuildings:['NL.IMBAG.Pand.0168100000208798'],
  description:'Bakstenen zaalkerk uit 1813 met driezijdige sluiting, voorportaal, boogvensters en naaldvormige dakruiter.',
  realWorld:{built:1813,monument:26296,groundNapM:groundNap,naveRidgeNapM:47.85,
    highestAhnReturnNapM:59.726,modelSpireTipNapM:60.56},
  sources:['https://losser.protestantsekerk.net/kerkgebouw','https://kennis.cultureelerfgoed.nl/index.php/Monumenten/26296',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Losser',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0168100000208798',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
