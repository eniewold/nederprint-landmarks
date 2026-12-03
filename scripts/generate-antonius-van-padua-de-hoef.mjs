import { box, dome, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'antonius-van-padua-de-hoef';
const origin = [115920,468511];
const angle = 11.9 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.751;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}
const west = roofed([[-9.99,-4.13],[.05,-4.16],[.09,5.08],[-9.91,5.16]],[
  [-.009,-1.547,13.1],[.003,1.575,12.372],
]);
const choir = roofed([[-.54,-4.19],[8.29,-4.38],[8.39,4.92],[-.50,5.02]],[
  [.006,-1.576,13.175],[.002,1.576,12.427],
]);
const south = roofed([[-5.69,-6.88],[4.42,-6.97],[4.53,1.38],[-5.62,1.43]],[
  [-1.55,0,11.547],[1.594,-.013,14.091],
]);
const north = roofed([[-5.46,.86],[4.28,.88],[4.31,7.25],[3.84,7.65],[-5.43,7.71]],[
  [-1.566,.031,11.539],[1.546,.006,13.94],
]);
const portico = roofed(rect(-10.09,-4.10,-9.41,5.17),[[0,-1.49,13.39],[0,1.51,12.67]]);
const frontStep=box(-10.49,-1.06,base,-9.98,1.54,z(.08));
const link = roofed([[.24,-6.84],[.28,-8.05],[8.5,-8.10],[8.52,-4.05],[3.97,-4.04],[3.97,-6.65]],[
  [-.005,.003,2.765],
]);
const extensionFoot = roofed(rect(8.35,-8.11,9.79,-6.15),[[-.055,.011,1.673]]);

const lanternX=-.95;
const lanternY=.22;
const lantern=dome([0,0],[
  [1.01,z(11.45)],[1.01,z(13.45)],[.91,z(13.68)],[.91,z(15.15)],
  [1.09,z(15.44)],[.77,z(16.03)],[.51,z(17.20)],[0,z(19.05)],
],8).rotate([0,0,22.5]).translate([lanternX,lanternY,0]);

function arch(x,y,along,inside,width,sill,head,depth) {
  const r = width / 2;
  const outline = [[-r,sill],[r,sill],[r,head-1.10*r],[0,head],[-r,head-1.10*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0],y+lateral*along[1]+d*inside[1],z(nap)])));
}
const recesses = [
  arch(-10.09,.27,[0,1],[1,0],2.20,-.26,4.73,.40),
  arch(-10.09,.27,[0,1],[1,0],1.09,5.30,10.46,.38),
  arch(-10.09,-1.24,[0,1],[1,0],.95,5.31,9.71,.34),
  arch(-10.09,1.78,[0,1],[1,0],.95,5.31,9.71,.34),
  arch(-10.09,-2.62,[0,1],[1,0],.90,1.21,2.40,.29),
  arch(-10.09,3.34,[0,1],[1,0],.90,1.21,2.40,.29),
  arch(8.35,.27,[0,1],[-1,0],1.09,4.49,9.72,.37),
  arch(8.35,-1.19,[0,1],[-1,0],.94,4.52,8.74,.35),
  arch(8.35,1.73,[0,1],[-1,0],.94,4.52,8.74,.35),
];
const rose=Array.from({length:8},(_,i) => {
  const a=(i+.5)*Math.PI/4;
  return [.48*Math.cos(a),.48*Math.sin(a)];
});
recesses.push(hull(rose.flatMap(([u,v])=>[-.24,.26].map(d=>[-10.09+d,.27+u,z(11.64+v-1.24*d)]))));
for (const x of [-7.87,6.12]) {
  const yN = x<0 ? 5.13 : 4.99;
  recesses.push(arch(x,yN,[1,0],[0,-1],1.05,2.07,5.06,.40));
  recesses.push(arch(x,-4.23,[1,0],[0,1],1.04,2.24,5.07,.42));
}
for (const x of [-2.30,-.81,.68]) {
  recesses.push(arch(x,7.57,[1,0],[0,-1],.97,4.14,x===-.81?10.3:8.63,.40));
  recesses.push(arch(x,-6.92,[1,0],[0,1],.97,4.04,x===-.81?9.96:8.35,.30));
}
for (const t of [0,Math.PI/2,Math.PI,3*Math.PI/2]) {
  const dx=Math.cos(t),dy=Math.sin(t);
  recesses.push(arch(lanternX+.84*dx,lanternY+.84*dy,[-dy,dx],[-dx,-dy],.91,13.68,15.10,.21));
}
const blindPosts = [
  box(-10.13,-3.96,base,-9.95,-3.02,z(5.33)),
  box(-10.13,3.94,base,-9.95,4.87,z(5.60)),
];
const walls=union([west,choir,north,south,portico,frontStep,link,extensionFoot,lantern,...blindPosts]);
const landmark = walls.subtract(union(recesses));
console.log('Overhang',downFaces(landmark,base));
if (landmark.decompose().length !== 1) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Antonius van Padua (de Hoef)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-11.26,-4.53],[-11.35,-1.69],[-11.43,1.01],[-11.25,4.89],[-9.83,6.26],[-6.58,6.4],
    [-6.25,8.77],[-3.4,8.91],[.07,8.81],[3.81,8.73],[5.49,7.83],[6.06,6.13],[8.85,5.81],
    [9.56,3.0],[9.63,-.43],[9.57,-3.81],[10.78,-5.52],[10.63,-8.76],[7.99,-9.07],[4.71,-9.14],
    [1.32,-9.12],[-1.55,-8.02],[-5.79,-8.01],[-6.63,-6.3],[-9.23,-5.36]],
  replacesBuildings:['NL.IMBAG.Pand.0736100000011342'],
  description:'Neogotische kruiskerk van Jac. Etmans met kleine klokkenlantaarn, steile daken en een lage aansluiting naar de pastorie.',
  realWorld:{address:'Oostzijde 44, De Hoef',construction:'1920–1921',bagRegisteredYear:1899,municipalMonument:true,
    bagFootprintM2:244.44,groundNapM:groundNap,naveRidgeNapM:12.83,highestAhnReturnNapM:18.952,modelSpireTipNapM:19.05},
  sources:['https://www.derondevenen.nl/dsresource?objectid=b52b1e75-86b0-4e38-b9e3-59c8a67ea604&type=PDF#page=52',
    'https://commons.wikimedia.org/wiki/File:De_Hoef_St_Antonius_van_Paduakerk_6508.jpg','https://www.meerbode.nl/news_rv/rv36-2021.pdf#page=10',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0736100000011342','https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
