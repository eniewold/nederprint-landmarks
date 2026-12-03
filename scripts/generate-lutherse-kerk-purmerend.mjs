// Lutherse kerk aan de Hoogstraat, Purmerend.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'lutherse-kerk-purmerend';
const origin = [124981,502489];
const angle = -31.02*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .74;
const base = -1.14;
const z = nap=>nap-groundNap;
const churchPlan = [
  [-12.04,-7.12],[11.39,-6.87],[11.34,-6.02],[10.98,-6.01],[11.04,-2.99],
  [11.87,-3.02],[11.84,-1.99],[11.46,-2.04],[11.82,2.02],[11.43,2.67],
  [11.79,2.65],[11.82,3.66],[11.03,3.71],[11.22,7.68],[-11.98,7.69],
];
const planes = [[.004,-.680,18.036],[-.006,.690,17.536]];
function roof(plan,roofPlanes) {
  return roofPlanes.reduce((mesh,[a,b,c])=>{
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(30)));
}
const hall = roof(churchPlan,planes);
const apse = roof([
  [-11.84,-2.36],[-13.06,-2.36],[-14.05,-1.24],[-14.05,1.28],[-13.10,2.45],[-11.84,2.45],
], [[.533,0,19.65],[.104,-.558,14.61],[.104,.587,14.66]]);
const rearGable = roof(rect(-12.17,-7.09,-11.72,7.67),planes.map(([a,b,c])=>[a,b,c+.17]));
const facadePlan = [
  [10.78,-6.91],[11.44,-6.89],[11.48,-3.15],[11.65,-2.30],
  [11.72,2.68],[11.48,3.55],[11.32,7.67],[10.78,7.70],
];
const frontGable = roof(facadePlan,planes.map(([a,b,c])=>[a,b,c+.22]));

function fascia(x,y,z0,hx,hy) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(z0));
}
function pier(x,y,height,hy) {
  return hull([
    ...fascia(x,y,groundNap+base,.56,hy),
    ...fascia(x,y,3.94,.52,hy),
    ...fascia(x-.04,y,4.59,.48,hy*.88),
    ...fascia(x-.08,y,height,.40,hy*.81),
  ]);
}
function pinnacle(x,y,foot,tip,half) {
  return hull([
    ...fascia(x,y,foot,half,half),...fascia(x,y,foot+.34,half,half),
    [x,y,z(tip)],
  ]);
}
const supports = [
  pier(11.45,-2.48,17.52,.62),pier(11.42,3.18,17.55,.61),
  pier(11.06,-6.58,13.50,.49),pier(10.98,7.27,13.28,.49),
  pinnacle(11.39,-2.48,16.91,18.50,.36),pinnacle(11.36,3.18,17.01,18.61,.36),
  pinnacle(11.00,-6.53,12.70,14.45,.36),pinnacle(10.94,7.22,12.60,14.23,.36),
];
const plinth = hull([
  ...fascia(11.08,-.05,groundNap+base,.50,7.13),
  ...fascia(11.08,-.05,2.98,.49,7.13),...fascia(11.02,-.05,3.25,.42,7.13),
]);
const belt = hull([
  ...fascia(10.55,.29,10.94,.37,7.03),
  ...fascia(11.05,.29,11.98,.53,7.03),...fascia(11.05,.29,12.16,.52,7.03),
]);
const portal = hull([
  ...fascia(11.81,.34,groundNap+base,.79,1.78),...fascia(11.81,.34,5.08,.76,1.78),
  [12.49,.34,z(6.88)],[11.11,.34,z(6.88)],
]);

const tx=10.72,ty=.33;
function octagonal(x,y,hx,hy,d,height) {
  return ring3([
    [x+hx,y+hy-d],[x+hx-d,y+hy],[x-hx+d,y+hy],[x-hx,y+hy-d],
    [x-hx,y-hy+d],[x-hx+d,y-hy],[x+hx-d,y-hy],[x+hx,y-hy+d],
  ],z(height));
}
const towerBase = hull([
  ...fascia(10.80,ty,13.90,.69,2.64),...fascia(10.99,ty,14.48,.93,2.72),...fascia(10.99,ty,17.38,.88,2.58),
  ...fascia(10.85,ty,19.57,.82,1.48),
]);
const bellDrum = hull([
  ...octagonal(tx,ty,1.13,1.21,.36,16.00),
  ...octagonal(tx,ty,1.24,1.24,.36,18.43),
  ...octagonal(tx,ty,1.21,1.16,.33,22.64),
  ...octagonal(tx,ty,1.27,1.22,.37,22.97),
]);
const spire = hull([
  ...octagonal(tx,ty,1.24,1.20,.36,22.82),
  ...octagonal(tx,ty,.79,.78,.28,24.40),
  ...octagonal(tx,ty,.37,.38,.12,26.24),
  [10.64,.27,z(28.15)],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function arched(at,width,sill,spring,rise,depth) {
  const radius=width/2;
  const outline=[[-radius,sill],[radius,sill],...Array.from({length:7},(_,i)=>[
    radius*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section=(d,drop)=>outline.map(([u,h],i)=>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.37,-.43),...section(-depth,depth+.13)]);
}
function orb(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(width/2*Math.cos(angle),d),
      z(height+width/2*Math.sin(angle)-(d<0 ? depth+.43 : 0))];
  })));
}
const recesses = [
  arched(facade(12.58,.34,1,0),2.52,1.11,4.10,1.25,.61),
  arched(facade(11.60,.34,1,0),3.22,7.10,13.17,1.52,.64),
  arched(facade(11.47,-4.92,1,0),1.82,5.27,10.31,.86,.54),
  arched(facade(11.48,5.44,1,0),1.82,5.29,10.27,.88,.54),
  arched(facade(11.89,.34,1,0),1.04,16.94,18.48,.58,.41),
  arched(facade(11.75,-1.36,1,0),.82,15.87,17.06,.53,.42),
  arched(facade(11.75,2.03,1,0),.82,15.87,17.06,.53,.42),
  orb(facade(-12.17,.23,-1,0),1.13,15.69,.45),
];
for (const [y,side] of [[-7.00,-1],[7.685,1]]) {
  for (const x of [-9.26,-4.97,-.63,3.73,7.98]) {
    const wall = side<0?-7.12+(x+12.04)*.0107:y;
    recesses.push(arched(facade(x,wall,0,side),2.05,6.12,10.29,1.05,.44));
  }
}
for (const [nx,ny] of [[1,0],[-1,0],[0,-1],[0,1]]) {
  const at=facade(tx+nx*1.22,ty+ny*1.17,nx,ny);
  recesses.push(arched(at,1.27,20.03,21.82,.56,.45));
}
for (const [u,h] of [[-6.1,13.12],[-5.21,13.61],[-4.32,14.17],[-3.46,14.70],
  [4.06,14.74],[4.92,14.20],[5.80,13.64],[6.68,13.12]]) {
  const at=facade(11.45,u,1,0);
  recesses.push(arched(at,.59,12.19,h,.34,.23));
}

const body = union([
  hall,apse,rearGable,frontGable,plinth,belt,portal,...supports,towerBase,bellDrum,spire,
]).subtract(union(recesses));
const pieces=body.decompose();
if(body.status()!=='NoError'||body.genus()!==0||pieces.length!==1){
  throw new Error(JSON.stringify({
    genus:body.genus(),pieces:pieces.map(part=>[part.volume(),part.boundingBox()]),
  }));
}
const steepFaces=downFaces(body,base);
if(steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Lutherse kerk (Purmerend)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14.7,-4.5],[-14.6,-2.6],[-14.6,0],[-14.6,2.8],[-14.6,5.3],
      [-9.3,8.5],[-6.3,8.55],[-3.5,8.54],[-.5,8.58],[2.5,8.5],[5.5,8.54],
      [14.2,5.0],[15.2,2.8],[15.0,.2],[15.1,-2.7],[14.5,-5.7],[13.0,-7.8],
      [9.5,-8.1],[6.2,-8.1],[2.9,-8.2],[-.2,-8.2],[-3.4,-8.3],[-6.5,-8.4],[-9.4,-8.4]],
    replacesBuildings:['NL.IMBAG.Pand.0439100000006007'],
    description:'Eclectische zaalkerk van P. Mager, met drie rondboogvensters in de straatgevel, slank klokkentorentje en driezijdige apsis.',
    realWorld:{
      construction:'1878–1880, P. Mager',protection:'rijksmonument 512164',
      groundNapM:groundNap,naveRidgeNapM:17.79,towerTipNapM:28.15,bagFootprintM2:343.57,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/512164',
      'https://stadsherstel.nl/monumenten/luthersekerk/',
      'https://reliwiki.nl/index.php/Purmerend,_Hoogstraat_18_-_Evangelisch_Lutherse_Kerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0439100000006007',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
