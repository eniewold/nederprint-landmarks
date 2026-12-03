import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kapel-zwolle';
const origin = [203792, 503703];
const angle = 12.3 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.725;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, base, z(26)));
}

const nave = roofed([[-9.15,-3.73],[4.32,-3.73],[4.34,4.54],[-9.15,4.55]], [
  [-.005,-1.561,17.396], [-.002,1.565,16.796],
]);
const choir = roofed([[3.91,-3.58],[6.26,-3.36],[7.87,-2.25],[9.36,-.87],[9.36,1.64],
  [7.28,3.38],[5.41,3.29],[3.91,3.92]], [
  [-.117,1.548,15.615], [-.057,-1.557,15.92], [-1.086,-1.002,22.089], [-1.359,.854,23.83],
]);
const sacristy = roofed([[3.91,-5.51],[7.96,-5.6],[7.88,-2.65],[3.91,-3.18]],[
  [-1.474,.067,18.462],[1.529,.093,.994],
]);

function octagon(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const a = (i+.5) * Math.PI / 4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
function taper(x,y,sections,tip) {
  const vertices = sections.map(([r,nap]) => ring3(octagon(x,y,r),z(nap)));
  return union(vertices.slice(1).map((ring,i)=>hull([...vertices[i],...ring]))
    .concat(hull([...vertices.at(-1),[x,y,z(tip)]])));
}
const stair = taper(4.85,4.07,[[1.27,groundNap+base],[1.27,12.77],[1.37,13.07],
  [1.32,13.32],[.78,14.61]],18.55);
const bell = taper(-2.14,.20,[[.96,15.2],[.96,19.22],[1.10,19.50],[1.1,19.66],
  [.63,20.78],[.47,22.58]],25.93);
const dormer = taper(.15,-2.25,[[.59,12.2],[.59,14.22],[.69,14.5]],16.48);

const buttresses = [];
for (const x of [-8.28,-4.26,-.29,3.71]) {
  for (const [lo,hi,top] of [[-4.28,-3.55,9.78],[4.37,5.08,9.45]]) {
    const below = rect(x-.48,lo,x+.48,hi);
    const above = rect(x-.44,lo+.14,x+.44,hi-.14);
    buttresses.push(hull([...ring3(below,base),...ring3(below,z(top-.74)),...ring3(above,z(top))]));
  }
}
for (const [x,y,a] of [[9.37,-.91,-32],[9.37,1.68,27],[7.43,3.15,53]]) {
  const foot=rect(-.25,-.48,.65,.48);
  const cap=rect(-.24,-.42,.3,.42);
  buttresses.push(hull([...ring3(foot,base),...ring3(foot,z(8.35)),...ring3(cap,z(9.14))])
    .rotate([0,0,a]).translate([x,y,0]));
}
const westGable = roofed(rect(-9.65,-3.39,-8.83,4.15),[
  [0,-1.47,17.64],[0,1.49,17.04],
]);
const steps = box(-10.14,-1.04,base,-9.5,1.49,z(3.21));

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.09*r],[0,head],[-r,head-1.09*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.29,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-9.65,.24,[0,1],[1,0],2.7,3.26,10.48,.30),
  arch(-9.65,.22,[0,1],[1,0],1.22,11.02,16.20,.30),
  arch(-9.65,-1.94,[0,1],[1,0],.93,10.65,13.18,.28),
  arch(-9.65,2.52,[0,1],[1,0],.93,10.65,13.18,.28),
  arch(9.36,.38,[0,1],[-1,0],1.13,5.5,10.54,.32),
  arch(7.94,-4.88,[0,1],[-1,0],.92,4.04,6.10,.28),
  arch(7.91,-3.69,[0,1],[-1,0],.92,4.04,6.10,.29),
];
for (const x of [-6.31,-2.35,1.71]) {
  recesses.push(arch(x,-3.73,[1,0],[0,1],1.13,5.31,9.56,.31));
  recesses.push(arch(x,4.55,[1,0],[0,-1],1.13,5.31,9.27,.31));
}
const walls = union([nave,choir,sacristy,stair,bell,dormer,westGable,steps,...buttresses]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kapelvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Kapel (Zwolle)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11,-3.8],[-11,0],[-11,4.6],[-8.26,6.24],[-4.26,6.24],[-.27,6.24],
    [3.3,6.24],[5.54,6.44],[8.37,4.86],[10.45,3.48],[11.3,.33],[10.69,-2.33],
    [9.65,-5.34],[7.48,-6.88],[4.02,-6.88],[.11,-5.7],[-4.1,-5.79],[-8.4,-5.9]],
  replacesBuildings:['NL.IMBAG.Pand.0193100000063308'],
  description:'Neogotische begraafplaatskapel met hoge dakruiter, driezijdig koor, achtzijdige traptoren en lage zuidelijke aanbouw.',
  realWorld:{built:1883,monument:509823,bagFootprintM2:157.77,groundNapM:groundNap,naveRidgeNapM:17.13,
    highestAhnReturnNapM:21.222,estimatedSpireTipNapM:25.93},
  sources:['https://www.zwolle.nl/erfgoed/rk-begraafplaats','https://kennis.cultureelerfgoed.nl/index.php/Complexen/509820',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/509823','https://rkkerkhofzwolle.nl/rondleidingpage.php?sub=rondleiding',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000063308','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
