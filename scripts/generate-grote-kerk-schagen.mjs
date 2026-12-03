// Grote Kerk op de Markt in Schagen.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='grote-kerk-schagen';
const origin=[115141,533426];
const angle=8.20*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.08;
const base=-1.52;
const z=nap=>nap-groundNap;
const outline=[
  [17.25,-3.64],[21.89,-3.65],[21.89,-4.87],[23.23,-4.87],[23.23,-3.64],[24.43,-3.65],
  [24.43,-2.66],[23.17,-2.62],[23.16,2.32],[24.4,2.30],[24.43,3.32],[23.1,3.41],
  [23.08,4.42],[22.07,4.43],[22.04,3.35],[17.23,3.5],[17.19,4.51],[16.42,4.55],
  [16.43,5.85],[17.27,5.88],[17.27,6.99],[16.35,7.01],[16.34,7.70],[15.62,7.72],
  [15.59,7.00],[11.53,6.95],[11.56,11.59],[12.02,11.59],[12.02,12.08],[11.43,12.43],
  [1.36,12.16],[1.35,12.82],[.53,12.82],[.59,7.18],[-3.41,7.24],[-3.43,10.10],[-2.70,10.55],
  [-3.19,11.26],[-3.98,10.84],[-6.03,12.95],[-5.77,13.69],[-6.58,13.99],
  [-6.83,13.27],[-9.58,13.31],[-10.14,14.00],[-10.90,13.40],[-10.45,12.86],
  [-12.50,11.00],[-13.06,11.49],[-13.62,10.75],[-12.95,10.30],[-13.00,7.48],
  [-14.03,7.54],[-13.90,6.36],[-13.09,6.36],[-12.92,4.56],[-15.29,4.59],
  [-17.46,7.21],[-19.69,7.17],[-20.90,5.59],[-20.79,-5.00],[-19.46,-6.56],
  [-17.32,-6.54],[-14.80,-3.88],[-12.72,-3.87],[-12.71,-5.74],[-13.66,-5.74],
  [-13.66,-6.78],[-12.77,-6.78],[-12.75,-9.94],[-13.12,-10.32],[-10.31,-12.34],
  [-10.86,-12.92],[-10.18,-13.57],[-9.71,-13.07],[-6.82,-13.06],[-6.53,-13.94],
  [-5.71,-13.47],[-5.94,-12.77],[-3.86,-10.57],[-3.45,-10.96],[-2.82,-10.29],
  [-3.37,-9.76],[-3.39,-6.81],[.58,-6.78],[.59,-11.45],[.05,-11.39],
  [.44,-12.63],[1.13,-12.64],[1.14,-11.93],[5.42,-11.98],[5.42,-12.73],
  [6.48,-12.74],[6.48,-12.14],[10.66,-12.18],[10.65,-12.77],[11.42,-12.78],
  [11.88,-11.74],[11.32,-11.73],[11.36,-7.10],[15.38,-7.11],[15.37,-8.01],
  [16.41,-8.01],[16.40,-7.17],[17.22,-7.17],[17.23,-6.10],[16.38,-6.09],
  [16.38,-4.82],[17.25,-4.82],
];
const footprint=prism(outline,base,z(60));
function roof([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const length=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(60))));
}
const longitudinal=[[.009,1.247,27.187],[-.010,-1.234,26.893]];
const nave=roof([-13.80,-8.04,17.74,7.74],[...longitudinal,[1.215,-.006,33.314]]);
const northTransept=roof([-14.14,4.43,-2.70,14.06],[
  [1.410,-.129,32.163],[-1.356,-.286,11.434],[.916,-1.050,35.965],[-.745,-1.161,23.817],
]);
const southTransept=roof([-13.74,-14.05,-2.70,-4.02],[
  [1.369,.310,33.469],[-1.361,.275,11.156],[.263,1.419,34.178],[-1.032,1.022,20.499],
]);
const vestry=roof([-18.65,-4.12,-10.45,4.69],[
  [.137,1.399,23.548],[.296,-1.337,25.610],[.957,.960,34.509],[1.257,-.675,38.923],
]);
const westRooms=[
  roof([-21.0,-6.65,-15.71,-2.18],[
    [1.590,-1.576,38.164],[2.082,1.102,59.027],[-.891,2.329,10.541],[-1.127,-.732,-7.361],
  ]),
  roof([-21.0,2.10,-14.95,7.27],[
    [-1.815,-1.549,-9.375],[.521,-2.245,35.834],[.958,2.188,24.121],[2.224,.300,55.128],
  ]),
  roof([-21.0,-3.19,-17.5,2.97],[[1.104,-.008,28.787]]),
];
const chapels=[
  roof([.04,6.70,12.04,12.87],[
    [1.176,.021,6.385],[-1.143,.003,20.786],[.012,1.289,-.974],[-.010,-1.201,22.253],
  ]),
  roof([.04,-12.82,11.93,-6.73],[
    [1.161,-.002,6.770],[-1.178,.012,21.073],[-.006,-1.213,-.557],[.010,1.216,22.610],
  ]),
];
for (const x of [3.48,8.59]) {
  const peak=10.14;
  for (const [y0,y1] of [[-12.61,-10.04],[10.27,12.61]]) {
    chapels.push(roof([x-1.42,y0,x+1.42,y1],[
      [1.71,0,peak-1.71*x],[-1.71,0,peak+1.71*x],
    ]));
  }
}
const chimney=box(-13.80,-.13,z(20.20),-12.96,.68,z(22.33));

function square(x,y,hx,hy,height) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(height));
}
function octave(x,y,hx,hy,corner,height) {
  return ring3([
    [x+hx,y+hy-corner],[x+hx-corner,y+hy],[x-hx+corner,y+hy],[x-hx,y+hy-corner],
    [x-hx,y-hy+corner],[x-hx+corner,y-hy],[x+hx-corner,y-hy],[x+hx,y-hy+corner],
  ],z(height));
}
const tx=19.99,ty=-.14;
const tower=hull([
  ...square(tx,ty,3.42,3.52,groundNap+base),...square(tx,ty,3.35,3.48,14.0),
  ...square(tx,ty,3.27,3.39,30.80),
]);
const towerCrown=hull([
  ...square(tx,ty,3.23,3.35,29.89),...square(tx,ty,3.58,3.69,30.59),
  ...square(tx,ty,3.58,3.69,31.72),
]);
const skirt=hull([
  ...square(tx,ty,2.87,2.92,31.37),...octave(19.88,ty,2.12,2.15,.61,37.53),
]);
const lowerLantern=hull([
  ...octave(19.88,ty,2.07,2.09,.63,37.22),...octave(19.91,ty,2.13,2.16,.63,38.04),
  ...octave(19.94,ty,1.67,1.77,.51,42.68),
]);
const upperLantern=hull([
  ...octave(19.96,ty,1.46,1.47,.47,42.44),...octave(19.96,ty,1.31,1.31,.43,46.77),
]);
const neck=hull([
  ...octave(19.96,ty,1.15,1.17,.37,46.57),...octave(19.96,ty,.79,.80,.24,49.60),
]);
const bulb=hull([
  ...octave(19.96,ty,.74,.75,.22,49.32),...octave(19.96,ty,.99,.97,.31,50.07),
  ...octave(19.96,ty,.68,.67,.22,50.77),[19.98,-.10,z(52.32)],
]);
const tx2=-5.31,ty2=.03;
function roundPlan(x,y,r,height) {
  return ring3(circle([x,y],r,8,Math.PI/8),z(height));
}
const crossingTurret=hull([
  ...roundPlan(tx2,ty2,1.22,25.11),...roundPlan(tx2,ty2,1.03,28.60),
  ...roundPlan(tx2,ty2,.92,30.13),
]);
const crossingRoof=hull([
  ...roundPlan(tx2,ty2,.84,29.89),...roundPlan(tx2,ty2,.94,30.24),
  ...roundPlan(tx2,ty2,.37,32.6),[-5.30,.01,z(35.02)],
]);
const portal=hull([
  ...square(23.37,ty,.92,2.25,groundNap+base),...square(23.29,ty,.81,2.25,5.84),
  [24.12,ty,z(8.67)],[22.41,ty,z(8.67)],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function pier(at,width,out,height,peak) {
  const section=(z0,d,w)=>
    [-w,w].flatMap(u=>[-.49,d].map(p=>[...at(u,p),z(z0)]));
  const cap=at(0,.09);
  return hull([
    ...section(groundNap+base,out,width/2),...section(6.11,out-.10,width/2),
    ...section(height-1.10,out*.55,width*.44),...section(height,.18,width*.39),
    [...cap,z(peak)],
  ]);
}
const supports=[];
for(const [x,y,h] of [[22.93,-3.88,29.51],[22.90,3.43,29.55],[16.74,-3.60,29.19],[16.74,3.27,29.21]]) {
  supports.push(hull([
    ...square(x,y,.76,.76,groundNap+base),...square(x,y,.71,.71,10.72),
    ...square(x,y,.47,.47,19.86),...square(x,y,.45,.45,h),[x,y,z(h+.98)],
  ]));
}
for(const [x,y,side] of [[-2.95,-6.79,-1],[1.30,-6.80,-1],[6.25,-6.93,-1],[11.12,-7.07,-1],[16.04,-7.12,-1],
  [-2.95,7.23,1],[1.17,7.13,1],[6.23,7.03,1],[11.13,6.95,1],[16.0,7.01,1]]) {
  supports.push(pier(facade(x,y,0,side),1.01,.71,19.05,21.63));
}
for(const [x,y,nx,ny,h] of [
  [-12.80,10.70,-.82,.57,15.20],[-10.22,13.02,-.58,.81,15.63],[-6.43,13.12,.52,.85,15.97],
  [-3.66,10.53,.81,.58,15.51],[-12.63,-10.27,-.82,-.57,15.11],
  [-10.17,-12.63,-.58,-.81,15.52],[-6.41,-12.85,.52,-.85,15.82],[-3.64,-10.33,.81,-.58,15.31],
  [-13.03,6.77,-.65,.76,18.47],[-12.83,-6.34,-.65,-.76,18.47],
]) supports.push(pier(facade(x,y,nx,ny),1.03,.71,h,h+2.10));
for(const [x,y,side] of [[.98,-12.03,-1],[5.94,-12.10,-1],[11.00,-12.12,-1],[.98,12.07,1],[10.89,12.14,1]]) {
  supports.push(pier(facade(x,y,0,side),.91,.54,9.23,10.28));
}
for(const [x,y] of [[17.12,-3.27],[22.95,-3.30],[17.09,2.99],[22.95,3.0]]) {
  supports.push(hull([
    ...square(x,y,.46,.46,31.15),...square(x,y,.43,.42,32.13),[x,y,z(34.15)],
  ]));
}

function pointed(at,width,sill,shoulder,apex,depth) {
  const w=width/2;
  const contour=[[-w,sill],[w,sill],[w,shoulder],[.57*w,shoulder+.66*(apex-shoulder)],
    [0,apex],[-.57*w,shoulder+.66*(apex-shoulder)],[-w,shoulder]];
  const section=(d,drop)=>contour.map(([u,h],i)=>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.40,-.47),...section(-depth,depth+.14)]);
}
function orb(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(width/2*Math.cos(angle),d),
      z(height+width/2*Math.sin(angle)-(d<0 ? depth+.43 : 0))];
  })));
}
const east=facade(23.27,ty,1,0);
const recesses=[
  pointed(facade(24.30,ty,1,0),2.95,2.29,5.02,7.25,.78),
  pointed(east,2.55,13.67,22.20,27.07,.59),
  pointed(east,1.13,8.19,10.19,11.80,.43),
  orb(facade(22.44,ty,1,0),1.54,34.73,.46),
  pointed(facade(-20.89,.01,-1,0),1.42,2.75,4.67,5.98,.48),
];
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const shaft=facade(tx+nx*3.30,ty+ny*3.44,nx,ny);
  for(const u of [-2.12,-.70,.70,2.12]) {
    recesses.push(pointed((v,d)=>shaft(u+v,d),.89,27.83,29.08,29.70,.42));
  }
  if(ny!==0) recesses.push(pointed(shaft,2.65,13.42,22.04,26.84,.58));
  const lower=facade(19.92+nx*1.93,ty+ny*2.00,nx,ny);
  const upper=facade(19.96+nx*1.37,ty+ny*1.38,nx,ny);
  recesses.push(pointed(lower,1.47,38.62,40.90,41.70,.48));
  for(const u of [-.47,.47]) recesses.push(pointed((v,d)=>upper(u+v,d),.69,43.25,45.30,45.87,.36));
}
for(const [x,south,north] of [[-1.76,-6.80,7.20],[3.83,-6.87,7.10],[8.65,-6.97,7.03],[13.62,-7.09,6.98]]) {
  recesses.push(pointed(facade(x,south,0,-1),2.47,10.48,15.20,17.84,.54));
  recesses.push(pointed(facade(x,north,0,1),2.46,10.53,15.15,17.82,.54));
}
for(const [x,y,nx,ny] of [
  [-11.50,11.85,-.67,.75],[-8.26,13.26,.014,1],[-5.08,11.96,.707,.707],
  [-11.53,-11.34,-.67,-.75],[-8.22,-13.06,.012,-1],[-5.04,-11.76,.707,-.707],
]) recesses.push(pointed(facade(x,y,nx,ny),2.12,6.84,11.69,13.47,.48));
for(const [x,y,side] of [[3.48,-12.01,-1],[8.59,-12.17,-1],[3.50,12.19,1],[8.61,12.31,1]]) {
  recesses.push(pointed(facade(x,y,0,side),1.58,2.61,5.87,7.46,.39));
}
for(const [x,y,side] of [[-18.50,-6.55,-1],[-18.59,7.18,1]]) {
  recesses.push(pointed(facade(x,y,0,side),1.30,5.06,7.57,8.78,.41));
}

const dormers=[];
for (const x of [-4.02,1.01,6.08,11.02]) {
  for (const [y,side,h] of [[-3.18,-1,24.64],[3.02,1,24.72]]) {
    const section=(offset,width,peak)=>[
      [x-width,y+offset,z(h-2.12)],[x+width,y+offset,z(h-2.12)],
      [x-width,y+offset,z(h-.49)],[x+width,y+offset,z(h-.49)],[x,y+offset,z(peak)],
    ];
    dormers.push(hull([...section(0,.61,h+.45),...section(-1.48*side,.49,h+.33)]));
  }
}
const body=union([
  prism(outline,base,z(3.43)),nave,northTransept,southTransept,vestry,chimney,...westRooms,...chapels,
  tower,towerCrown,skirt,lowerLantern,upperLantern,neck,bulb,crossingTurret,crossingRoof,
  portal,...supports,...dormers,
]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||body.genus()!==0||parts.length!==1){
  throw new Error(JSON.stringify({
    genus:body.genus(),parts:parts.map(part=>[part.volume(),part.boundingBox()]),
  }));
}
const steepFaces=downFaces(body,base);
if(steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Grote Kerk (Schagen)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-23,-7.8],[-23,-4.7],[-23,0],[-23,4.5],[-22,8.8],[-18.5,10.5],
      [-15,12],[-12,15.2],[-8,16],[-3,14.9],[1,14.3],[6,14.5],[11,14.6],[15,11.5],
      [20,7.8],[24,6.2],[26.5,3],[26.5,0],[26.5,-4],[23.3,-7],[19.1,-9.3],
      [15,-12.0],[11,-14.7],[6,-14.6],[1,-14.3],[-4,-15.6],[-8,-16.2],[-13,-14.6],[-18,-9.3]],
    replacesBuildings:['NL.IMBAG.Pand.0441100000010451'],
    description:'Neogotische kruiskerk op de Markt, met oosttoren met meerledige lantaarn, vieringruiter en veelhoekige transeptuiteinden.',
    realWorld:{
      construction:'1895–1897, J.A.G. van der Steur',protection:'rijksmonument 495703',
      groundNapM:groundNap,naveRidgeNapM:27.04,towerTipNapM:52.32,crossingTipNapM:35.02,bagFootprintM2:779.81,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/495703',
      'https://kerkopdemarktschagen.nl/?page_id=243',
      'https://kerkopdemarktschagen.nl/',
      'https://www.akerbouw.nl/projecten/toren-n-h-kerk-schagen/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0441100000010451',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
