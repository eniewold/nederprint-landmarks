import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'van-diestkapel-amersfoort';
const origin = [155264,462576];
const angle = 22.5 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.19;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(15)));
}
const nave = roofed([[-11.23,-3.77],[3.04,-3.74],[3.04,3.21],[-1.71,3.18],[-1.67,2.38],[-11.23,2.36]],[
  [-.016,1.089,12.077],[.014,-1.075,10.729],
]);
const rearWing = roofed([[-1.81,-3.74],[7.95,-3.73],[7.95,-3.31],[10.79,-3.29],[10.75,3.59],[-1.71,3.51]],[
  [0,-.002,6.016],
]);
const gable = roofed(rect(-11.30,-3.79,-10.80,2.42),[[0,1.08,12.30],[0,-1.08,10.88]]);
const portico = roofed(rect(-12.15,-1.70,-10.95,.36),[[0,1.02,6.43],[0,-1.02,5.08]]);
const step = box(-12.47,-1.61,base,-11.94,.27,z(3.48));
const posts = [];
for (const y of [-3.55,2.18]) {
  const foot=rect(-11.49,y-.31,-11.03,y+.31);
  const capping=rect(-11.52,y-.37,-11.02,y+.37);
  posts.push(hull([...ring3(foot,base),...ring3(foot,z(7.11)),...ring3(capping,z(7.56)),...ring3(capping,z(7.79))]));
}

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.10*r],[0,head],[-r,head-1.10*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-11.30,-.69,[0,1],[1,0],2.08,6.36,9.71,.38),
  arch(-11.30,-2.62,[0,1],[1,0],.93,4.78,6.62,.31),
  arch(-11.30,1.35,[0,1],[1,0],.93,4.78,6.62,.31),
  arch(-12.15,-.67,[0,1],[1,0],1.27,3.38,5.56,.36),
];
const roundWindow = Array.from({length:8},(_,i) => {
  const a=(i+.5)*Math.PI/4;
  return [.48*Math.cos(a),.51*Math.sin(a)];
});
recesses.push(hull(roundWindow.flatMap(([u,v]) => [-.23,.23].map(d => [-11.30+d,-.69+u,z(10.59+v-1.19*d)]))));
for (const x of [-8.98,-6.14,-3.39,-.64,1.98]) {
  recesses.push(arch(x,-3.76,[1,0],[0,1],1.09,4.82,7.63,.32));
}
for (const x of [-8.98,-6.14,-3.39]) {
  recesses.push(arch(x,2.38,[1,0],[0,-1],1.06,4.82,7.57,.31));
}
for (const y of [-1.76,.81]) {
  recesses.push(arch(10.77,y,[0,1],[-1,0],1.09,3.72,5.46,.21));
}

const walls=union([nave,rearWing,gable,portico,step,...posts]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kapelvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Van Diestkapel (Amersfoort)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-13.55,-3.2],[-13.55,-.7],[-13.50,1.6],[-11.24,3.16],[-8.75,3.22],[-5.48,3.26],
    [-2.57,3.3],[.08,4.75],[3.65,4.8],[7.45,4.84],[11.68,4.40],[12.10,1.65],[12.09,-1.59],
    [11.77,-4.40],[7.89,-4.62],[4.29,-4.81],[.4,-4.83],[-3.6,-4.91],[-7.61,-4.91],[-10.93,-4.97]],
  replacesBuildings:['NL.IMBAG.Pand.0307100000337347'],
  description:'Neogotische zaalkapel zonder toren met drie spitsboogvensters, ronde gevelopening, voorportaal en platte achterbouw.',
  realWorld:{address:'Joannes van Dieststraat 6, Amersfoort',bagRegisteredYear:1912,bagFootprintM2:147.50,
    groundNapM:groundNap,naveRidgeNapM:11.41,highestAhnReturnNapM:11.452},
  sources:['https://www.amersfoort.nl/ro-online/NL.IMRO.0307.BP00004-0301/tb_NL.IMRO.0307.BP00004-0301_1.pdf#page=7',
    'https://religiana.com/van-diestkapel','https://archimon.nl/utrecht/amersfoort.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000337347','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
