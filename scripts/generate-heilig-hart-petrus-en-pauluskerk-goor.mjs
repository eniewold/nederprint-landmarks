import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='heilig-hart-petrus-en-pauluskerk-goor';
const origin=[237089.57,472605.86];
const angle=43.26*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=12.0;
const base=-.77;
const z=nap=>nap-groundNap;
function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(35)));
}
const nave=roofed(rect(-19.1,.79,17.74,11.58),[[.012,-1.647,42.476],[-.006,1.649,22.299]]);
const apse=roofed([
  [-24.09,5.9],[-22.75,3.8],[-20.65,2.1],[-18.43,1.43],[-17.18,1.41],
  [-17.2,12.79],[-19.69,12.83],[-22.05,10.36],[-23.62,8.2],
],[[.012,-1.647,42.476],[-.006,1.649,22.299],[1.439,-.922,64.672],[1.434,.959,53.455]]);
const southAisle=roofed(rect(-16.24,-2.96,17.38,1.22),[[-.003,.674,23.108]]);
const northAisle=roofed(rect(-15.53,11.12,17.4,15.23),[[.004,-.673,31.308]]);
const northChapel=roofed([
  [-19.69,12.83],[-18.8,15.07],[-16.38,16.09],[-14.48,15.32],[-14.48,11.29],[-16.54,10.41],
],[[1.717,.145,52.635],[.703,-1.451,55.638],[-.993,-1.478,28.456],[-1.661,.741,-10.552]]);
const southChapel=roofed([
  [-19.81,-.52],[-18.78,-2.98],[-16.05,-4.08],[-14.53,-3.18],[-14.51,.85],[-17.14,1.58],[-18.91,1.46],
],[[1.666,-.151,53.336],[.781,1.544,39.758],[-1.517,.751,1.427],[-1.05,-1.40,8.16]]);
const sacristy=roofed(rect(-21.69,-9.43,-13.02,-4.04),[[.002,-1.264,10.741],[-.011,1.294,28.142],
  [-1.215,.007,-.913],[1.301,-.006,44.364]]);
const westLink=roofed([
  [-26.07,13.01],[-26.96,7.57],[-26.94,4.49],[-22.9,4.34],[-21.35,2.23],
  [-19.67,2.3],[-19.65,12.86],
],[[.011,-.006,15.344]]);
const southLink=box(-13.54,-9.24,base,-8.25,-2.89,z(15.36));
const northLink=union([box(-14.55,14.95,base,-4.73,16.4,z(16.74)),box(-8.42,15.22,base,-4.19,18.19,z(15.44))]);
const porch=roofed(rect(17.37,3.65,21.6,8.74),[[.004,-.919,24.464],[.004,.92,13.061]]);
const linkPastory=roofed(rect(2.24,-10.81,13.16,-2.9),[[-.001,.007,15.365]]);
const pastoryLeft=roofed(rect(-1.43,-21.89,5.13,-9.87),[[.013,.003,16.625]]);
const pastory=roofed([
  [4.57,-9.9],[4.58,-21.9],[5.23,-21.9],[5.23,-22.7],[19.9,-22.7],
  [19.9,-17.56],[18.7,-17.56],[18.7,-10.75],[13.2,-10.75],[13.18,-10.2],
],[[.003,-.001,24.315],[1.253,.007,14.67],[-.008,1.358,51.809],
  [.006,-1.325,6.415],[-1.352,.003,45.848],[-1.382,-.013,47.82]]);
const pastoryPortico=box(6.11,-23.84,base,9.42,-22.48,z(16.45));

function turret(x,y,tip) {
  const ring=(r)=>circle([x,y],r,8);
  return union([
    prism(ring(1.48),base,z(28.35)),
    hull([...ring3(ring(1.46),z(27.73)),...ring3(ring(1.62),z(28.43)),...ring3(ring(1.37),z(29.04))]),
    hull([...ring3(ring(1.37),z(28.96)),...ring3(ring(.77),z(30.42))]),
    hull([...ring3(ring(.77),z(30.37)),[x,y,z(tip)]]),
  ]);
}
const southTurret=turret(17.24,2.13,32.97);
const northTurret=turret(17.29,10.49,32.85);
const ruiterCentre=[-14.04,6.09];
const ring=r=>circle(ruiterCentre,r,8);
const flèche=union([
  prism(ring(1.26),z(29.35),z(33.05)),
  hull([...ring3(ring(1.26),z(32.8)),...ring3(ring(.77),z(34.15))]),
  prism(ring(.77),z(34.08),z(35.62)),
  hull([...ring3(ring(.77),z(35.55)),[...ruiterCentre,z(39.64)]]),
]);

function arch(centre,along,inside,width,sill,head,depth) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,head-r*1.72],[0,head],[-r,head-r*1.72]];
  return hull(shape.flatMap(([lateral,nap])=>[-.27,depth].map(d=>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}
const cuts=[
  arch([17.74,6.17],[0,1],[-1,0],3.75,18.27,28.29,.62),
  arch([21.59,6.19],[0,1],[-1,0],2.08,11.75,16.12,.54),
];
for(const x of [-11.23,-6.03,-.74,4.64,9.9,15.03]){
  cuts.push(arch([x,15.22],[1,0],[0,-1],1.68,15.59,21.23,.54));
  if(x<=.7||x>=13.3) cuts.push(arch([x,-2.94],[1,0],[0,1],1.59,15.63,21.43,.49));
}
for(const y of [2.13,10.49]){
  cuts.push(arch([18.72,y],[0,1],[-1,0],.95,24.05,27.23,.48));
}
const buttresses=[];
for(const [x,y,side] of [[-13.98,15.2,1],[-8.63,15.2,1],[-3.57,15.2,1],[1.99,15.2,1],
  [7.28,15.2,1],[12.69,15.2,1],[-3.28,-2.95,-1],[1.99,-2.95,-1]]){
  const outer=y+1.48*side,close=y-.21*side;
  const foot=rect(x-.47,Math.min(close,outer),x+.47,Math.max(close,outer));
  const top=rect(x-.47,y-.46,x+.47,y+.53);
  buttresses.push(hull([...ring3(foot,base),...ring3(foot,z(17.11)),...ring3(top,z(19.03))]));
}
const landmark=union([nave,apse,southAisle,northAisle,northChapel,southChapel,sacristy,
  westLink,southLink,northLink,porch,linkPastory,pastoryLeft,pastory,pastoryPortico,
  southTurret,northTurret,flèche,...buttresses]).subtract(union(cuts));
console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Heilig Hart Petrus en Pauluskerk (Goor)',origin,xAxis,groundHeight:groundNap,groundOffsetMetres:0,
  groundSamplePoints:[[-28,6],[-27,13],[-20,17.5],[-10,18],[-2,17.8],[5,18.6],[12,18],
    [20,15.4],[23.5,8],[23.3,1],[19.4,-5.7],[21.5,-18.5],[17,-24.3],[6,-25.5],[-3,-23],[-22,-11],[-25,-5]],
  replacesBuildings:['NL.IMBAG.Pand.1735100000014681'],
  description:'Neogotische pseudobasiliek met twee achtkante traptorens, koorruiter, westelijk koor en verbonden pastorie.',
  realWorld:{churchConsecration:1894,entranceConstruction:1935,bagFootprintM2:1188.57,
    groundNapM:groundNap,naveRidgeNapM:32.47,highestAhnReturnNapM:39.417,modelSpireNapM:39.64},
  sources:['https://www.openmonumentendag.nl/monument/h-h-petrus-en-paulus-kerk/',
    'https://www.visithofvantwente.nl/attracties/religieuze-gebouwen/1690-h.h.-petrus-en-paulusparochie-goor/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000014681',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
