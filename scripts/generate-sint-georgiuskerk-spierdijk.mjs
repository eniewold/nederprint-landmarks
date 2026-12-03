import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De lokale x-as loopt van het koor naar het front aan de Spierdijkerweg.
// Peilen van dakvlakken, galmkamer en spits zijn opgegeven in meters NAP.
const slug='sint-georgiuskerk-spierdijk';
const origin=[124820,518055];
const angle=-34.8699*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.40;
const base=-.83;
const z=nap=>nap-groundNap;
const floor=groundNap+base;
const outline=[
  [-17.8,-20.33],[-11.37,-20.34],[-11.36,-14.14],[-7.84,-14.14],[-5.54,-12.08],[-5.54,-8.75],
  [-2.26,-8.75],[-2.26,-9.45],[-1.51,-9.45],[-1.51,-8.71],[29.16,-8.73],[29.17,7.36],
  [8.68,7.37],[8.69,18.43],[7.26,18.43],[7.27,23.57],[-.67,23.58],[-.67,18.52],[-2.08,18.52],
  [-2.08,13.90],[-6.84,13.90],[-7.51,14.64],[-11.87,14.65],[-17.61,9.50],[-25.58,9.51],
  [-25.58,3.52],[-26.15,3.52],[-26.15,2.87],[-26.93,2.87],[-29.06,.96],[-29.06,-1.98],
  [-27.1,-4.17],[-26.1,-4.20],[-26.13,-4.90],[-25.36,-4.93],[-25.52,-8.98],[-20.28,-8.72],
  [-20.35,-12.62],[-19.95,-12.65],[-20.29,-21.28],[-17.85,-21.39],
];
const footprint=prism(outline,base,z(25));
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));

function below(mesh,planes) {
  return planes.reduce((part,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },mesh);
}

function covered([x0,y0,x1,y1],planes) {
  return below(footprint.intersect(box(x0,y0,base-.12,x1,y1,z(25))),planes);
}

const naveRoof=[[-.0008,1.0363,15.9962],[-.0016,-1.0442,14.562]];
const choirRoof=[[-.0063,1.0491,19.087],[-.0001,-1.0444,17.6988]];
const crossRoof=[[1.0417,.0026,29.0927],[-1.045,-.014,7.7723]];
const roofs=[
  covered([-2.58,-9.45,29.20,7.48],naveRoof),
  covered([-26.22,-5.24,-2.16,4.14],choirRoof),
  covered([-29.10,-4.90,-25.58,3.53],[
    [.7246,.6825,34.5838],[.6947,-.7351,32.8141],[1.0119,.0154,41.5491],...choirRoof,
  ]),
  covered([-15.29,-14.15,-5.54,14.66],[
    ...crossRoof,[.5781,.8582,33.1889],[-.5757,.8507,21.2755],
    [.7412,-.7143,32.4568],[-.7153,-.7376,17.6671],[.005,-1.0231,27.5513],
  ]),
  covered([-25.60,3.51,-14.48,9.54],[[.3554,.0026,15.9339],[-.3551,.0017,.5692],[-.034,-.2994,8.6425]]),
  covered([-25.60,-9.16,-14.42,-4.67],[[.0063,.326,9.9541]]),
  covered([-18.26,-9.85,-14.39,-5.11],[[.3732,-.0101,13.5703]]),
  covered([-6.51,-12.57,-2.15,-4.71],[[-.2202,.1503,7.8776]]),
  covered([-6.50,3.43,-2.13,13.94],[[-.0429,.0042,6.6981],[.0128,-.3562,9.582]]),
  covered([-17.80,5.84,-6.06,14.66],[[-.0053,-.0147,2.0097]]),
  covered([-20.40,-21.40,-14.71,-8.96],[[.0139,-.0013,1.698]]),
  covered([-18.79,-21.40,-11.33,-11.72],[[-.0024,-.0048,2.0618]]),
  covered([-2.64,7.26,8.71,18.54],[
    [1.2701,.011,10.0122],[-1.2544,.0007,17.4804],[-.001,1.4131,-3.8001],
    [.0276,.0243,10.2923],
  ]),
  covered([-.77,16.17,7.30,23.60],[
    [1.2731,.004,8.558],[-1.2649,.0068,15.881],[-.0082,-1.3051,37.9047],
    [.0276,.0243,10.2923],
  ]),
];

const gable=below(box(28.67,-8.76,base,29.23,7.40,z(22)),
  [[0,1.02,16.45],[0,-1.045,14.97]]);
const shoulderPilasters=[-8.73,6.57].map(y=>loft([
  [rect(27.93,y,29.53,y+.82),floor],
  [rect(27.93,y,29.53,y+.82),8.80],
  [rect(27.88,y-.12,29.67,y+.94),9.03],
  [rect(27.88,y-.12,29.67,y+.94),9.23],
]));
const tower=loft([
  [rect(24.28,-2.56,29.14,.99),12.54],
  [rect(24.29,-2.95,29.15,1.56),15.12],
  [rect(24.29,-2.95,29.15,1.56),16.03],
  [rect(24.38,-2.63,28.94,1.39),16.60],
  [rect(24.38,-2.63,28.94,1.39),20.50],
]);
const towerCornice=loft([
  [rect(24.40,-2.61,28.91,1.36),20.30],
  [rect(24.14,-2.89,29.16,1.62),20.67],
  [rect(24.14,-2.89,29.16,1.62),20.92],
]);
const tip=[26.46,-.72];
const octagon=r=>circle(tip,r,8,Math.PI/8);
const spireFoot=loft([
  [rect(24.23,-2.80,29.07,1.53),20.88],[octagon(1.65),22.38],
]);
const spire=loft([
  [octagon(1.66),22.33],
  [octagon(1.10),24.52],
  [octagon(.64),27.20],
  [octagon(.36),29.95],
  [[tip],30.95],
]);

const chimney=loft([
  [rect(-16.04,-12.84,-14.07,-10.65),floor],
  [rect(-16.04,-12.84,-14.07,-10.65),20.18],
  [rect(-16.22,-13.02,-13.89,-10.47),20.42],
  [rect(-16.22,-13.02,-13.89,-10.47),20.56],
]);
const stairCentre=[-19.30,-4.90];
const stairTower=loft([
  [circle(stairCentre,1.46,12),floor],
  [circle(stairCentre,1.43,12),16.81],
  [circle(stairCentre,1.58,12),17.05],
  [circle(stairCentre,1.31,12),17.27],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
function niche(project,w,sill,shoulder,head,depth) {
  const half=w/2;
  const rise=head-shoulder;
  const profile=[[-half,sill],[half,sill],[half,shoulder],[.85*half,shoulder+.53*rise],
    [.50*half,shoulder+.87*rise],[0,head],[-.50*half,shoulder+.87*rise],
    [-.85*half,shoulder+.53*rise],[-half,shoulder]];
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap],i)=>[
    ...project(u,d),z(nap+(i>=2?1.15*d:0)),
  ])));
}
function roundCut(project,r,nap,depth) {
  return hull([-depth,.47].flatMap(d=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [...project(r*Math.cos(a),d),z(nap+r*Math.sin(a)+1.16*d*Math.max(0,Math.sin(a)))];
  })));
}
function faceOnEdge([x0,y0],[x1,y1],side) {
  const dx=x1-x0;
  const dy=y1-y0;
  const l=Math.hypot(dx,dy);
  return facade((x0+x1)/2,(y0+y1)/2,side*dy/l,-side*dx/l);
}

const niches=[
  niche(facade(29.24,-.71,1,0),2.52,floor+.29,2.45,3.32,.56),
  niche(facade(29.24,-.72,1,0),2.02,5.69,9.83,10.82,.38),
  roundCut(facade(29.24,-.72,1,0),.78,13.55,.37),
  ...[-5.59,4.33].map(y=>niche(facade(29.24,y,1,0),1.75,4.84,7.77,8.65,.43)),
  ...[[-.67,1,0,28.94],[-.67,-1,0,24.38]].map(([y,nx,ny,x])=>
    niche(facade(x,y,nx,ny),1.65,17.31,19.17,20.00,.49)),
  ...[[-2.63,-1],[1.39,1]].map(([y,ny])=>
    niche(facade(26.65,y,0,ny),1.55,17.35,19.24,19.96,.45)),
];

for (const x of [3.9,10.2,16.0,21.69,25.9]) {
  const width=x>25?1.16:1.75;
  niches.push(niche(facade(x,-8.73,0,-1),width,.65,4.54,5.70,.47));
  if (x>8.80) niches.push(niche(facade(x,7.37,0,1),width,.62,4.61,5.75,.48));
}
for (const [a,b,side] of [
  [[-29.06,-1.98],[-29.06,.96],-1],
  [[-29.06,.96],[-26.93,2.87],-1],
  [[-27.10,-4.17],[-29.06,-1.98],-1],
  [[-11.87,14.65],[-7.51,14.64],-1],
  [[-17.61,9.50],[-11.87,14.65],-1],
  [[-7.51,14.64],[-5.55,12.76],-1],
  [[-11.18,-14.14],[-7.84,-14.14],1],
  [[-7.84,-14.14],[-5.54,-12.08],1],
]) {
  const project=faceOnEdge(a,b,side);
  niches.push(niche(project,1.52,2.49,5.78,6.65,.39));
  niches.push(niche(project,1.61,7.20,10.49,11.44,.43));
}

const silhouette=union([...roofs,gable,...shoulderPilasters,tower,towerCornice,spireFoot,spire,chimney,stairTower]);
const landmark=silhouette.subtract(union(niches));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Sint-Georgiuskerk (Spierdijk)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[30.1,-9.9],[30.4,-5],[30.4,-.6],[30.3,4],[30.0,8.5],[24,8.8],
      [20,8.8],[16,8.8],[11,8.8],[10,15],[8.7,23.7],[3,25.1],[-2.1,23.8],[-3.5,17.9],
      [-9,15.9],[-13,14.6],[-18,10.7],[-22,10.9],[-26.9,8.9],[-30.4,1.0],[-30.3,-2.8],
      [-27.8,-6.0],[-26.8,-10.1],[28,-10.1],[25,-10.1]],
    replacesBuildings:['NL.IMBAG.Pand.1598100000013396'],
    description:'Driebeukige Sint-Georgiuskerk met ingebouwde geveltoren, naaldspits, driezijdig koor en hoog transept.',
    realWorld:{
      interiorNationalMonument:526204, construction:'1849–1850, later uitgebreid', bagFootprintM2:1308.02,
      groundNapM:groundNap, churchRoofRidgeNapM:18.45, towerSpireTipNapM:30.95, ahnHighestTowerReturnNapM:31.329,
    },
    sources:[
      'https://raad.koggenland.nl/Documenten/Kerkenvisie-Koggenland.pdf#page=66',
      'https://www.dekerkspierdijk.nl/geschiedenis-3/',
      'https://www.archimon.nl/noordholland/spierdijkgeorgius.html',
      'https://commons.wikimedia.org/wiki/Category:Sint_Georgiuskerk,_Spierdijk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000013396',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
