import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De lokale x-as loopt van de westtoren naar het koor. Alle peilen staan in meters NAP.
const slug='h-jacobus-de-meerdere-tuitjenhorn';
const origin=[111852,528123];
const angle=-8.679*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.33;
const base=-.67;
const z=nap=>nap-groundNap;
const floor=groundNap+base;
const outline=[
  [11.63,-6.10],[13.73,-6.09],[13.71,-1.89],[14.77,-2.58],[15.17,-2.19],[14.52,-1.53],
  [14.74,1.38],[15.18,1.82],[14.78,2.23],[17.30,4.71],[18.14,4.57],[18.20,5.26],
  [17.32,5.40],[17.58,8.84],[18.20,9.07],[18.07,9.63],[17.46,9.46],[14.87,12.08],
  [15.35,13.02],[14.73,13.22],[14.39,12.45],[10.92,12.60],[10.92,13.24],[10.46,13.24],
  [10.45,15.84],[7.39,15.83],[7.38,18.57],[-.19,18.55],[-.18,16.41],[-15.44,16.35],
  [-15.42,12.61],[-19.43,12.59],[-19.39,2.15],[-15.45,2.16],[-15.43,-1.87],
  [-8.19,-1.84],[-8.18,-4.91],[1.47,-4.88],[1.51,-15.50],[11.66,-15.47],
];
const footprint=prism(outline,base,z(30));
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));

function below(mesh,planes) {
  return planes.reduce((part,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },mesh);
}
function covered([x0,y0,x1,y1],planes) {
  return below(footprint.intersect(box(x0,y0,base-.12,x1,y1,z(30))),planes);
}

const mainRoof=[[.0018,1.1944,11.1816],[-.0043,-1.2024,28.8097]];
const northCrossRoof=[[1.5792,.0143,13.6435],[-1.5456,.014,25.8667]];
const southCrossRoof=[[1.5537,-.033,13.9841],[-1.5674,-.0263,26.2268]];
const roofs=[
  covered([-19.44,2.09,14.52,12.60],mainRoof),
  covered([14.35,1.35,18.23,13.24],[...mainRoof,[-1.069,-.8528,40.7751],[-1.0817,.857,28.5851]]),
  covered([-.88,-2.02,9.44,7.49],southCrossRoof),
  covered([-.54,7.15,8.83,16.32],northCrossRoof),
  covered([-15.47,-2.28,-.43,2.43],[[.003,1.14,8.63],[.0066,-1.1373,8.3438]]),
  covered([-15.47,12.29,.17,16.50],[[-.0038,-1.2681,26.8186]]),
  covered([-8.20,-4.91,-.22,-1.93],[[.0089,-.0014,3.3274]]),
  covered([-.42,-4.91,3.92,-.79],[[.0123,-.0079,4.5758]]),
  covered([.07,15.42,7.52,18.58],[[.0101,-.5133,12.5912]]),
  covered([7.76,12.17,10.47,15.86],[[-.1537,-.3745,12.1264]]),
  covered([7.72,-3.25,14.30,2.38],[[.0136,1.2737,8.5868]]),
  covered([12.03,-2.60,15.21,2.36],[[-1.3118,-.0137,24.6678],[.0136,1.2737,8.5868]]),
  covered([9.84,-5.07,13.73,-2.97],[[.0157,.0171,4.515]]),
  covered([11.60,-6.12,13.74,-4.03],[[-.7518,.0247,18.7464],[.009,-.76,5.153]]),
  covered([1.13,-6.13,6.51,-.66],[[.009,-.7604,5.1517],[.0605,-.0119,10.374]]),
  covered([1.45,-15.53,11.68,-2.02],[
    [.7065,.025,7.8978],[-.751,.0248,18.7374],[.0053,.7255,20.2213],
    [.044,-.0609,10.8446],
  ]),
];

const gables=[
  below(box(-.47,15.89,base,8.72,16.32,z(24)),northCrossRoof.map(([a,b,c])=>[a,b,c+.32])),
  below(box(-.49,-2.10,base,8.88,-1.75,z(24)),southCrossRoof.map(([a,b,c])=>[a,b,c+.32])),
];
const towerBody=loft([
  [rect(-19.42,4.48,-14.27,10.13),floor],
  [rect(-19.42,4.48,-14.27,10.13),22.92],
]);
const towerCornice=loft([
  [rect(-19.40,4.53,-14.31,10.10),22.64],
  [rect(-19.60,4.26,-14.05,10.36),22.94],
  [rect(-19.60,4.26,-14.05,10.36),23.17],
]);
const tip=[-16.55,7.34];
const octagon=r=>circle(tip,r,8,Math.PI/8);
const spireFoot=loft([
  [rect(-19.57,4.29,-14.08,10.33),23.13],[octagon(2.04),25.27],
]);
const spire=loft([
  [octagon(2.05),25.21],[octagon(1.37),28.51],[octagon(.85),32.15],
  [octagon(.33),36.52],[[tip],37.70],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
const wallRing=(project,half,back,front)=>[
  project(-half,back),project(half,back),project(half,front),project(-half,front),
];
function pier(project,w,protrusion,shoulder,neck,top) {
  return loft([
    [wallRing(project,w/2,-.37,protrusion),floor],
    [wallRing(project,w/2,-.37,protrusion),shoulder],
    [wallRing(project,w/2,-.37,.28),neck],
    [wallRing(project,w*.42,-.45,.14),top],
  ]);
}
function aislePier(project,width,toWall,footReach,shoulder,head) {
  return loft([
    [wallRing(project,width/2,-toWall,footReach),floor],
    [wallRing(project,width/2,-toWall,footReach),shoulder],
    [wallRing(project,width*.45,-toWall,-toWall+.22),head],
  ]);
}
const supports=[
  ...[-13.53,-9.60,-5.79,-1.92].flatMap(x=>[
    aislePier(facade(x,-1.86,0,-1),.90,4.22,.51,5.48,12.70),
    aislePier(facade(x,16.35,0,1),.91,4.01,.54,5.64,12.86),
  ]),
  ...[2.60,4.62,10.05,12.11].map(y=>
    pier(facade(-19.43,y,-1,0),.97,.62,8.23,13.23,y>4&&y<11?20.38:14.81)),
  pier(facade(-.31,16.18,-.71,.70),1.01,.54,7.29,11.95,15.25),
  pier(facade(7.23,16.20,.71,.70),1.02,.44,7.27,11.92,15.11),
  pier(facade(14.61,12.33,.68,.73),.90,.49,6.54,10.01,12.86),
  pier(facade(17.42,9.13,1,0),.89,.48,6.38,10.03,12.96),
  pier(facade(17.33,5.10,1,0),.89,.51,6.31,10.04,12.81),
  pier(facade(14.66,2.01,.74,-.67),.90,.47,5.60,9.64,12.70),
];

function pointed(project,w,sill,shoulder,head,depth) {
  const b=w/2;
  const rise=head-shoulder;
  const profile=[[-b,sill],[b,sill],[b,shoulder],[.73*b,shoulder+.48*rise],[0,head],
    [-.73*b,shoulder+.48*rise],[-b,shoulder]];
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap],i)=>[
    ...project(u,d),z(nap+(i>=2?1.18*d:0)),
  ])));
}
function edgeFace([x0,y0],[x1,y1]) {
  const dx=x1-x0;
  const dy=y1-y0;
  const l=Math.hypot(dx,dy);
  return facade((x0+x1)/2,(y0+y1)/2,dy/l,-dx/l);
}

const cuts=[
  pointed(facade(-19.43,7.34,-1,0),2.72,.24,2.71,4.31,.61),
  pointed(facade(-19.43,7.34,-1,0),2.89,5.60,12.82,15.04,.60),
  pointed(facade(-19.43,7.34,-1,0),1.98,16.65,20.02,21.98,.59),
  pointed(facade(-14.27,7.34,1,0),1.41,20.02,21.44,22.26,.49),
  pointed(facade(-16.76,4.48,0,-1),1.73,18.16,20.48,21.87,.53),
  pointed(facade(-16.76,10.13,0,1),1.73,18.16,20.48,21.87,.53),
  pointed(facade(3.96,16.32,0,1),2.94,5.13,11.52,13.96,.47),
  pointed(facade(3.96,16.32,0,1),1.34,15.31,17.35,18.54,.40),
  pointed(facade(3.97,-2.02,0,-1),2.79,11.80,13.98,15.44,.45),
  pointed(facade(3.97,-2.02,0,-1),1.22,16.12,17.67,18.72,.40),
];
for (const x of [-11.62,-7.72,-3.91]) {
  cuts.push(pointed(facade(x,12.58,0,1),1.82,8.34,11.71,12.99,.53));
  cuts.push(pointed(facade(x,2.10,0,-1),1.82,8.26,11.58,12.89,.53));
  cuts.push(pointed(facade(x,16.35,0,1),1.03,1.95,3.68,4.51,.39));
  if (x< -8.30) cuts.push(pointed(facade(x,-1.86,0,-1),1.02,1.97,3.66,4.46,.36));
}
for (const [a,b] of [
  [[14.77,2.23],[17.30,4.71]],[[17.32,5.40],[17.58,8.84]],
  [[17.46,9.46],[14.87,12.08]],[[14.39,12.45],[10.93,12.60]],
  [[14.52,-1.53],[14.74,1.38]],
]) {
  cuts.push(pointed(edgeFace(a,b),1.66,4.99,10.35,12.20,.43));
}

const plinth=prism(outline,base,z(3.0));
const silhouette=union([plinth,...roofs,...gables,towerBody,towerCornice,spireFoot,spire,...supports]);
const landmark=silhouette.subtract(union(cuts));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'H. Jacobus de Meerdere (Tuitjenhorn)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.86,2.04],[-20.84,5.22],[-20.89,9.53],[-20.54,13.18],[-16.82,15.29],
      [-14.04,17.86],[-9.84,17.91],[-5.15,17.86],[-1.74,17.74],[1.51,20.01],[5.49,20.05],[8.93,18.16],
      [12.10,15.01],[15.03,14.64],[18.60,11.55],[19.17,8.27],[18.78,4.22],[16.18,.34],[16.01,-2.60],
      [15.15,-7.41],[13.06,-10.07],[13.05,-15.76],[9.87,-16.88],[5.40,-16.84],[.31,-16.51],
      [-.03,-10.09],[-.04,-6.21],[-4.67,-6.22],[-8.92,-5.19],[-11.74,-3.21],[-15.20,-3.23]],
    replacesBuildings:['NL.IMBAG.Pand.0395100000010781'],
    description:'Neogotische kruiskerk met ingebouwde westtoren, naaldspits, driezijdig koor, steunberen en aangebouwde dienstruimten.',
    realWorld:{
      construction:'1857–1859', monumentStatus:'provinciaal monument', bagFootprintM2:788.59,
      groundNapM:groundNap, churchRoofRidgeNapM:20.10, towerSpireTipNapM:37.70, ahnHighestTowerReturnNapM:38.015,
    },
    sources:[
      'https://monumentenschagen.nl/route/monumenten-2026/',
      'https://parochietuitjenhorn.nl/wp-content/uploads/2024/12/Jacobsschelp-februari.pdf#page=8',
      'https://www.archimon.nl/noordholland/tuitjenhornjacobus.html',
      'https://www.santiago.nl/jacobalia/sint-jacobus-de-meerderekerk-b/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000010781',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
