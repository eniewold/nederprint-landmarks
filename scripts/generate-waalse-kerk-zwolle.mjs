import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'waalse-kerk-zwolle';
const origin = [203106, 502793];
const angle = -39.6 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.787;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }, prism(outline,base,z(25)));
}
const slopes = [[-.001,1.75,21.405],[-.01,-1.697,20.366]];
const nave = roofed([[-8.45,-4.74],[7.83,-4.58],[7.81,4.29],[-8.45,4.11]],slopes);
const choir = roofed([[7.37,-4.59],[8.29,-4.57],[10.49,-2.16],[10.88,-2.28],[10.57,1.75],[8.15,4.29],[7.37,4.28]],[
  ...slopes,[-1.765,1.507,34.383],[-1.673,-1.452,32.919],[-2.346,-.118,37.991],
]);
const gable = roofed(rect(-8.51,-4.79,-7.77,4.16),[[0,1.69,21.74],[0,-1.68,20.77]]);
const sillWing = roofed(rect(-6.86,3.98,-5.16,5.74),[[.184,-.07,6.723]]);

function stairPlan(radius) {
  const x = -7.18;
  const y = 4.55;
  return Array.from({length:8},(_,i) => {
    const a = (i+.5)*Math.PI/4;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
const stairs = union([
  prism(stairPlan(1.34),base,z(15.83)),
  hull([...ring3(stairPlan(1.34),z(15.65)),...ring3(stairPlan(1.46),z(15.93)),
    ...ring3(stairPlan(1.37),z(16.11))]),
  hull([...ring3(stairPlan(1.37),z(15.99)),...ring3(stairPlan(.8),z(16.62)),
    [-7.18,4.55,z(18.64)]]),
]);

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.09*r],[0,head],[-r,head-1.09*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-8.51,-.39,[0,1],[1,0],2.08,5.7,12.33,.43),
  arch(-8.51,-.32,[0,1],[1,0],1.22,13.04,20.18,.36),
  arch(-8.51,-2.38,[0,1],[1,0],.92,13.07,16.55,.29),
  arch(-8.51,1.75,[0,1],[1,0],.92,13.07,16.88,.29),
  arch(10.73,-.17,[.09,-.996],[-.996,-.09],1.55,5.65,11.67,.42),
];
const doorCut = hull([
  ...[[-.61,2.83],[.61,2.83],[.61,5.43],[-.61,5.43]].map(([dy,nap])=>[-8.78,-.31+dy,z(nap)]),
  ...[[-.61,2.83],[.61,2.83],[.61,4.69],[-.61,4.69]].map(([dy,nap])=>[-8.13,-.31+dy,z(nap)]),
]);
recesses.push(doorCut);
for (const x of [-6.25,-2.68,.89,4.46,7.44]) {
  const front = -4.74 + (x+8.45)*.01;
  recesses.push(arch(x,front,[1,.01],[-.01,1],1.64,5.87,12.63,x === -6.25 ? .24 : .43));
}
for (const x of [-4.26,-.64,2.93,6.48]) {
  const side = 4.11 + (x+8.45)*.011;
  recesses.push(arch(x,side,[1,.011],[.011,-1],1.54,5.85,12.34,.40));
}
const buttresses = [];
for (const x of [-5.91,-2.34,1.22,4.84,7.77]) {
  const y = 4.11 + (x+8.45)*.011;
  const lower = rect(x-.46,y-.26,x+.46,y+.42);
  const upper = rect(x-.43,y-.27,x+.43,y+.22);
  buttresses.push(hull([...ring3(lower,base),...ring3(lower,z(6.7)),...ring3(upper,z(7.23))]));
  buttresses.push(hull([...ring3(upper,z(7.16)),...ring3(upper,z(11.66)),[x,y-.08,z(12.37)]]));
}
for (const [x,y,a] of [[10.55,1.74,46],[10.63,-1.94,-42]]) {
  const lower = rect(-.24,-.46,.53,.46);
  const upper = rect(-.23,-.43,.34,.43);
  buttresses.push(hull([...ring3(lower,base),...ring3(lower,z(9.78)),...ring3(upper,z(10.36))])
    .rotate([0,0,a]).translate([x,y,0]));
}
const steps = box(-8.86,-1.10,base,-8.4,.48,z(3.12));
const walls = union([nave,choir,gable,sillWing,stairs,steps,...buttresses]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Waalse Kerk Zwolle (Zwolle)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-10.3,-4.4],[-10.3,-1.2],[-10.3,1.5],[-10.3,4],[-8.95,6.72],[-5.65,6.68],
    [-2.4,5.55],[1.3,5.62],[4.8,5.68],[8.18,5.69],[10.5,4.17],[12.15,1.7],[12.37,-1.54],
    [11.77,-4.11],[8.72,-5.72],[5.53,-5.93],[1.87,-6.02],[-1.87,-6.02],[-5.56,-6.04]],
  replacesBuildings:['NL.IMBAG.Pand.0193100000015928'],
  description:'Laatgotische voormalige Geertruidenkapel met spitsboogvensters, gestrekte kap, driezijdige koorsluiting en achtzijdige traptoren aan de Schoutenstraat.',
  realWorld:{address:'Schoutenstraat 4, Zwolle',construction:'Begin 16e eeuw',monument:41813,
    groundNapM:groundNap,naveRidgeNapM:20.93,highestAhnReturnNapM:20.867,estimatedStairSpireNapM:18.64},
  sources:['https://www.zwolle.nl/erfgoed/waalse-kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/41813',
    'https://commons.wikimedia.org/wiki/Category:Waalse_Kerk_(Zwolle)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000015928','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
