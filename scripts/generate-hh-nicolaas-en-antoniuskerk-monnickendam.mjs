// H.H. Nicolaas en Antoniuskerk, Noordeinde 19 in Monnickendam.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='hh-nicolaas-en-antoniuskerk-monnickendam';
const origin=[131048,496975];
const angle=13.75 * Math.PI / 180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.65;
const base=-1.38;
const z=nap=>nap-groundNap;
// BAG-omtrek in het lokale assenstelsel, vereenvoudigd tot 0,32 m.
const outline=[
  [0.49,-9.44], [22.27,-9.3], [23.39,-7.22], [22.69,-5.79], [22.67,-3.45], [24.1,-3.43],
  [24.11,-4.09], [24.98,-4.08], [24.97,-3.42], [25.66,-3.42], [25.62,1.97], [24.93,1.97],
  [24.92,2.63], [24.05,2.62], [24.06,1.96], [22.63,1.95], [22.32,8.35], [0.34,8.23],
  [0.34,9.14], [-2.34,9.12], [-2.19,10.23], [-6.1,10.39], [-6.24,9.09], [-8.75,9.08],
  [-8.75,8.67], [-10.54,9.6], [-12.82,8.47], [-12.83,13.58], [-19.6,13.63], [-19.69,3.76],
  [-19.44,1.51], [-18.91,1.49], [-19.31,-5.03], [-23.88,-4.97], [-23.9,-10.84], [-15.47,-10.8],
  [-15.47,-9.89], [-12.79,-9.86], [-10.5,-10.83], [-8.71,-9.98], [-6.09,-10.29], [-6.06,-11.49],
  [-2.31,-11.59], [-2.18,-10.31], [0.5,-10.32], [0.49,-9.44],
];

const footprint=prism(outline,base,z(47));
function roof([x0,y0,x1,y1],planes,mask=footprint) {
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },mask.intersect(box(x0,y0,base-.12,x1,y1,z(47))));
}
const longRoof=[[0,1.176,22.30],[0,-1.176,21.00]];
const nave=roof([-8.5,-5.95,21.7,5.15],longRoof);
const choirOutline=[
  [-18.93,-1.99],[-16.23,-5.61],[-13.13,-5.95],[-4.72,-5.95],[-4.72,5.65],[-13.70,5.65],
  [-15.13,3.96],[-17.48,3.69],[-18.91,1.49],
];
const choirFootprint=footprint.intersect(prism(choirOutline,base,z(47)));
const choir=roof([-19.55,-6.12,-4.75,5.7],[...longRoof,
  [.818,.787,33.475],[.844,-.830,33.336],[1.066,-.325,36.502],
],choirFootprint);
const transept=roof([-9.7,-10.65,.43,9.21],[
  [1.38,-.010,27.28],[-1.371,.002,16.12],
]);
const lowerRoofs=[
  roof([.10,4.0,22.5,9.25],[[-.001,-.478,13.402]]),
  roof([.10,-9.6,20.0,-5.30],[[.003,.486,13.959]]),
  roof([18.95,-9.62,23.5,-3.65],[
    [-.910,-.309,27.105],[-.173,.851,19.769],[0,0,11.86],
  ]),
  roof([18.9,3.8,22.48,8.48],[[-.001,-.478,13.402]]),
  roof([-19.72,3.70,-12.75,13.69],[
    [.947,.003,25.337],[-.951,0,-5.436],[-.005,-.927,19.454],[.002,.947,3.161],
  ]),
  roof([-23.97,-10.89,-14.5,-4.93],[
    [.006,-.938,3.117],[-.002,.947,17.798],[1.319,.008,39.201],[-1.351,.023,-12.972],
  ]),
  roof([-13.91,4.1,-8.5,9.68],[
    [.861,-.020,21.044],[-.104,-.888,16.743],[-.955,.020,3.25],
  ]),
  roof([-13.76,-10.90,-8.39,-5.24],[
    [-.131,.923,17.701],[.682,-.538,15.187],[-.820,.52,7.77],[0,-.78,6.52],
  ]),
  roof([-15.60,-10.66,-12.25,-5.08],[[.061,.002,7.229]]),
  roof([-19.8,1.45,-17.35,5.01],[[-.014,.075,6.363]]),
  roof([-19.42,-4.70,-17.52,-1.72],[[.465,.10,15.585]]),
  roof([-7.42,8.57,.32,10.43],[[.001,-1.487,21.774]]),
  roof([-6.14,-11.65,-2.16,-10.05],[[.004,1.491,23.453]]),
];

const tx=22.12,ty=-.60;
function square(cx,cy,hx,hy,h) {
  return ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(h));
}
const entranceTower=hull([
  ...square(tx,ty,3.48,2.77,groundNap+base),...square(tx,ty,3.38,2.72,10.9),
  ...square(tx,ty,3.27,2.68,29.42),
]);
const eave=hull([
  ...square(tx,ty,3.22,2.65,28.88),...square(tx,ty,3.57,2.94,29.43),
  ...square(tx,ty,3.57,2.94,29.69),
]);
function oct(cx,cy,hx,hy,chamfer,h) {
  return ring3([
    [cx+hx,cy+hy-chamfer],[cx+hx-chamfer,cy+hy],[cx-hx+chamfer,cy+hy],[cx-hx,cy+hy-chamfer],
    [cx-hx,cy-hy+chamfer],[cx-hx+chamfer,cy-hy],[cx+hx-chamfer,cy-hy],[cx+hx,cy-hy+chamfer],
  ],z(h));
}
const spireFoot=hull([
  ...square(tx,ty,3.51,2.90,29.53),
  ...oct(tx,ty,2.12,1.97,.65,33.13),
]);
const mainSpire=hull([
  ...oct(tx,ty,2.13,1.98,.65,33.07),...oct(tx,ty,1.22,1.11,.40,39.7),
  ...oct(tx,ty,.54,.51,.19,44.10),[22.00,-.54,z(47.10)],
]);

const portal=hull([
  [24.02,-2.71,base],[25.74,-2.71,base],[25.74,1.46,base],[24.02,1.46,base],
  [24.02,-2.71,z(6.10)],[25.74,-2.71,z(6.10)],[25.74,1.46,z(6.10)],[24.02,1.46,z(6.10)],
  [24.02,-.64,z(9.26)],[25.74,-.64,z(9.26)],
]);
const towerCorners=[
  [[24.05,-4.08,24.99,-3.38],[24.04,1.91,24.92,2.63]],
  [[18.71,-3.62,19.74,-2.89],[18.79,1.73,19.74,2.59]],
].flat().map(([x0,y0,x1,y1])=>hull([
  ...ring3(rect(x0,y0,x1,y1),base),...ring3(rect(x0,y0,x1,y1),z(23.95)),
  ...ring3(rect(x0+.12,y0+.11,x1-.10,y1-.10),z(25.21)),
]));
const flankingTowers=[];
for (const [cy,cap,tip] of [[-4.25,18.95,24.87],[3.57,19.00,24.36]]) {
  const x=20.56;
  flankingTowers.push(hull([
    ...oct(x,cy,1.87,1.60,.47,groundNap+base),...oct(x,cy,1.65,1.48,.46,cap),
  ]));
  flankingTowers.push(hull([
    ...oct(x,cy,1.63,1.46,.45,cap-.11),...oct(x,cy,1.81,1.62,.49,cap+.17),
    [x,cy,z(tip)],
  ]));
}
const rx=-4.09, ry=-.51;
function roundPlan(x,y,r,h) { return ring3(circle([x,y],r,8,Math.PI/8),z(h)); }
const crossingDrum=hull([
  ...roundPlan(rx,ry,1.13,19.83),...roundPlan(rx,ry,.97,23.48),...roundPlan(rx,ry,1.08,23.77),
]);
const crossingSpire=hull([
  ...roundPlan(rx,ry,1.03,23.69),...roundPlan(rx,ry,.40,26.06),[rx,ry,z(28.03)],
]);

function facade(x,y,nx,ny) {return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];}
function niche(at,w,sill,shoulder,head,depth) {
  const h=w/2;
  const contour=[[-h,sill],[h,sill],[h,shoulder],[.56*h,head-.35*(head-shoulder)],
    [0,head],[-.56*h,head-.35*(head-shoulder)],[-h,shoulder]];
  const section=(d,drop)=>contour.map(([u,height],i)=>[...at(u,d),z(height-(i>=2?drop:0))]);
  return hull([...section(.57,-.62),...section(-depth,depth+.13)]);
}
const n=[
  niche(facade(25.74,-.64,1,0),2.88,1.12,5.12,6.97,.40),
  niche(facade(25.49,-.62,1,0),3.49,9.85,15.12,18.38,.49),
  niche(facade(-4.04,9.11,0,1),3.93,8.66,13.16,16.18,.46),
  niche(facade(-4.04,-10.38,0,-1),3.89,8.62,13.14,16.11,.45),
  niche(facade(-18.925,-.36,-1,0),2.13,8.03,12.58,15.16,.41),
  niche(facade(-17.54,-3.84,-.802,-.598),2.05,8.18,12.31,14.73,.37),
  niche(facade(-18.30,2.44,-.837,.546),1.90,8.21,12.19,14.77,.38),
];
for (const [nx,ny] of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const wall=facade(tx+nx*3.31,ty+ny*2.675,nx,ny);
  for (const shift of [-1.57,0,1.57]) {
    const at=(u,d)=>wall(u+shift,d);
    n.push(niche(at,1.00,23.31,27.28,28.45,.42),niche(at,.91,19.49,21.59,22.65,.23));
  }
  const ridgeWall=facade(rx+nx*.91,ry+ny*.91,nx,ny);
  n.push(niche(ridgeWall,.88,22.52,23.05,23.49,.25));
}
for (const [x,y,side] of [[4,8.28,1],[9.1,8.30,1],[14.25,8.32,1],[19.1,8.34,1],
  [4,-9.46,-1],[9.1,-9.41,-1],[14.25,-9.37,-1],[19.15,-9.33,-1]]) {
  const a=facade(x,y,0,side);
  for(const u of [-.70,.70]) n.push(niche((v,d)=>a(u+v,d),1.01,4.43,7.44,8.40,.38));
}
for (const [x,y,side] of [[2.74,4.96,1],[7.94,4.96,1],[13.07,4.96,1],[17.71,4.96,1],
    [2.91,-5.93,-1],[8.05,-5.93,-1],[13.25,-5.93,-1],[17.96,-5.93,-1]]) {
  n.push(niche(facade(x,y,0,side),1.38,12.41,14.01,15.22,.36));
}
for (const [x,y,side] of [[-5.22,9.08,1],[-2.90,9.08,1],[-5.22,-10.32,-1],[-2.90,-10.32,-1]]) {
  n.push(niche(facade(x,y,0,side),.85,17.0,18.48,19.53,.29));
}
for (const y of [-4.25,3.57]) {
  const at=facade(22.16,y,1,0);
  n.push(niche(at,.94,14.72,17.48,18.56,.36),niche(at,.67,8.19,10.42,11.32,.19));
}
const buttresses=[
  [-18.92,1.46,15.92],[-18.92,-1.95,16.40],[-16.24,-5.54,16.24],[-17.42,3.63,15.90],
].map(([x,y,h])=>hull([
  ...square(x,y,.51,.51,groundNap+base),...square(x,y,.47,.47,8.14),
  ...square(x,y,.41,.42,8.89),...square(x,y,.35,.36,h-.38),...square(x,y,.23,.23,h),
]));
for (const x of [1.48,6.5,11.58,16.67,21.65]) {
  for (const [y,side] of [[8.33,1],[-9.37,-1]]) {
    const edge=(offset,h,half)=>ring3(rect(x-half,Math.min(y-.27*side,y+offset*side),x+half,Math.max(y-.27*side,y+offset*side)),z(h));
    buttresses.push(hull([...edge(.53,groundNap+base,.44),...edge(.47,5.92,.43),
      ...edge(.36,6.21,.41),...edge(.20,8.18,.38),...edge(.08,8.55,.37)]));
  }
}
const dormers=[];
for(const [x,y,side,height] of [[8.41,-4.18,-1,17.35],[8.56,3.03,1,17.44]]) {
  const section=(dx,scale)=>[
    [x-.62,y+dx,z(height-1.42)],[x+.62,y+dx,z(height-1.42)],
    [x+.62,y+dx,z(height+.07*scale)],[x,y+dx,z(height+1.23*scale)],[x-.62,y+dx,z(height+.07*scale)],
  ];
  dormers.push(hull([...section(0,1),...section(-1.38*side,.75)]));
}
const body=union([
  prism(outline,base,z(5.5)),nave,choir,transept,...lowerRoofs,entranceTower,eave,spireFoot,mainSpire,
  portal,...towerCorners,...flankingTowers,crossingDrum,crossingSpire,...buttresses,...dormers,
]).subtract(union(n));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'HH Nicolaas en Antoniuskerk (Monnickendam)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-26,-8],[-26,-3],[-25,3],[-24,9],[-21,15],[-11,12],[-7,12],[-3,12],[2,11],
      [8,11],[14,11],[19,12],[26,8],[28,4],[28,-2],[26,-7],[23,-10],[17,-11],[10,-12],[4,-12],[1,-12],
      [-4,-13],[-22,-13]],
    replacesBuildings:['NL.IMBAG.Pand.0852100000009296'],
    description:'Neogotische basilicale kruiskerk van J.H. Tonnaer met ingesnoerde spits in het front, twee traptorens, een vieringruiter en driezijdig koor.',
    realWorld:{construction:'1898–1900, J.H. Tonnaer',protection:'gemeentelijk monument Waterland 2',
      groundNapM:groundNap,naveRidgeNapM:21.65,towerTipNapM:47.10,crossingSpireNapM:28.03,bagFootprintM2:862.02},
    sources:[
      'https://groot-waterland.nl/wp-content/uploads/2024/05/16.05.2024-Kerkenvisie-Waterland09klein-002.pdf#page=59',
      'https://www.bisdomhaarlem-amsterdam.nl/?id=7748&p=news',
      'https://commons.wikimedia.org/wiki/Category:Nicolaas_en_Antoniuskerk',
      'https://www.aerophotostock.com/media/cdd6123a-7c4f-4326-b10f-6eaf361c515a-nicolaas-en-anthonius-kerk-aan-het-noordeinde-luchtfoto-monnic',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000009296',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
