// Martinuskerk aan de De Ruyterstraat, Oudeschild op Texel.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'martinuskerk-oudeschild';
const origin = [118358, 560850];
const angle = -29.16 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .62;
const base = -1.12;
const z = nap => nap - groundNap;
const churchPlan = [[-11.55,-4.82],[12.32,-4.82],[12.33,2.21],[-11.55,2.21]];
const mainPlanes = [[.004,1.189,11.726],[-.015,-1.180,8.230]];

function roof(plan,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(25)));
}
const hall = roof(churchPlan,mainPlanes);
const choir = roof([[-12.95,-.32],[-12.95,-2.49],[-11.55,-3.34],[-10.34,-3.35],[-10.34,.59],[-11.55,.59]],[
  ...mainPlanes,[1.006,1.057,21.708],[1.442,-.517,24.357],
]);
const sacristy = roof([[-11.43,2.08],[-7.42,2.08],[-7.70,5.64],[-11.41,5.64]],[
  [.704,-.079,13.228],[-.768,-.033,-.841],[-.014,-.932,9.993],
]);
const lowRoofs = [
  roof([[-7.65,2.02],[-3.36,2.02],[-3.36,3.17],[-4.57,3.17],[-4.57,3.62],[-7.73,3.62]],
    [[-.001,-.112,3.452]]),
  roof([[5.80,1.99],[10.71,1.99],[10.70,4.73],[5.92,4.72]],[[.007,-.006,3.910]]),
];
const frontGable = roof(rect(11.98,-4.83,12.42,2.24),
  mainPlanes.map(([a,b,c])=>[a,b,c+.22]));

function square(x,y,hx,hy,height) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(height));
}
function octagon(x,y,hx,hy,cut,height) {
  return ring3([
    [x+hx,y+hy-cut],[x+hx-cut,y+hy],[x-hx+cut,y+hy],[x-hx,y+hy-cut],
    [x-hx,y-hy+cut],[x-hx+cut,y-hy],[x+hx-cut,y-hy],[x+hx,y-hy+cut],
  ],z(height));
}
const tx = 10.96, ty = -1.51;
const tower = hull([
  ...square(tx,ty,1.49,1.54,groundNap+base),...square(tx,ty,1.49,1.54,8.74),
  ...square(tx,ty,1.47,1.50,12.31),
]);
const belt = hull([
  ...square(tx,ty,1.46,1.47,9.44),...square(tx,ty,1.63,1.65,9.67),
  ...square(tx,ty,1.63,1.65,9.87),
]);
const towerRoof = hull([
  ...octagon(tx,ty,1.45,1.49,.18,12.07),...octagon(tx,ty,1.65,1.66,.25,12.35),
  ...octagon(tx,ty,.82,.83,.31,15.78),...octagon(tx,ty,.36,.37,.15,18.05),
  [10.96,-1.52,z(19.76)],
]);

function facade(x,y,nx,ny) {
  return (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
}
const gables = [];
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const at = facade(tx+nx*1.46,ty+ny*1.49,nx,ny);
  const section = (d,h,r) => [[...at(-r,d),z(h)],[...at(r,d),z(h)]];
  gables.push(hull([
    ...section(-.16,10.80,1.40),...section(-.79,10.80,1.40),
    ...section(.13,11.26,1.46),...section(-.79,11.26,1.46),
    ...section(.12,12.44,1.46),...section(-.79,12.44,1.46),
    [...at(0,.13),z(14.20)],[...at(0,-.79),z(14.32)],
  ]));
}
const rx=-10.56, ry=-1.38;
const roundSection = (r,height) => ring3(circle([rx,ry],r,8,Math.PI/8),z(height));
const fleche = hull([
  ...roundSection(.86,8.69),...roundSection(.77,10.64),...roundSection(.57,12.07),
  ...roundSection(.65,13.01),
]);
const flecheCap = hull([
  ...roundSection(.60,12.78),...roundSection(.77,13.10),...roundSection(.77,13.30),
  ...roundSection(.39,14.05),...roundSection(.17,15.43),[-10.56,-1.38,z(16.42)],
]);

function pier(at,width,projection,height) {
  const layer = (h,p,w) => [
    ...[-w,w].flatMap(u=>[-.41,p].map(d=>[...at(u,d),z(h)])),
  ];
  return hull([
    ...layer(groundNap+base,projection,width/2),...layer(3.35,projection-.07,width/2),
    ...layer(height-.62,projection*.61,width*.44),...layer(height,.12,width*.40),
  ]);
}
const supports = [];
for (const x of [-11.30,-7.93,-4.45,-1.02,2.37,6.20,9.72]) {
  supports.push(pier(facade(x,-4.82,0,-1),.85,.54,4.97));
}
for (const x of [-1.04,2.34,6.16,9.71]) {
  supports.push(pier(facade(x,2.21,0,1),.88,.54,5.02));
}
for (const y of [-4.39,1.83]) {
  supports.push(hull([
    ...square(12.14,y,.57,.53,groundNap+base),...square(12.13,y,.50,.48,5.53),
    ...square(12.10,y,.40,.39,7.67),[12.13,y,z(8.35)],
  ]));
}
const portal = hull([
  ...square(12.44,ty,.63,1.35,groundNap+base),...square(12.43,ty,.60,1.35,4.04),
  [13.02,ty,z(5.69)],[11.87,ty,z(5.69)],
]);

function arched(at,width,sill,spring,rise,depth) {
  const radius = width/2;
  const outline = [[-radius,sill],[radius,sill],...Array.from({length:7},(_,i)=>[
    radius*Math.cos(i*Math.PI/6), spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section = (d,drop) => outline.map(([u,h],i)=>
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
  arched(facade(13.04,ty,1,0),1.81,.68,3.47,1.02,.52),
  arched(facade(12.42,-3.58,1,0),.82,1.18,2.68,.37,.32),
  arched(facade(12.42,.65,1,0),.82,1.18,2.68,.37,.32),
  arched(facade(12.42,-3.53,1,0),.87,4.59,6.01,.44,.32),
  arched(facade(12.42,.62,1,0),.87,4.59,6.01,.44,.32),
  arched(facade(-12.95,-1.42,-1,0),1.08,2.51,5.04,.52,.33),
  arched(facade(-12.24,-2.93,-.53,-.85),1.03,2.56,5.03,.54,.32),
  arched(facade(-12.23,.14,-.54,.84),1.03,2.55,5.03,.54,.32),
];
const frontFace = facade(tx+1.49,ty,1,0);
for (const u of [-.54,.54]) {
  recesses.push(arched((v,d)=>frontFace(u+v,d),.67,6.27,8.47,.38,.35));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const at = facade(tx+nx*1.58,ty+ny*1.62,nx,ny);
  recesses.push(arched(at,1.06,10.05,11.91,.54,.43));
  recesses.push(orb(at,.87,13.28,.32));
}
for (const [y,side] of [[-4.82,-1],[2.21,1]]) {
  const centres = side<0 ? [-9.70,-6.18,-2.78,.74,4.39,8.03] : [-6.18,-2.78,.74,4.39,8.03];
  for (const x of centres) {
    recesses.push(arched(facade(x,y,0,side),1.47,1.91,4.08,.67,.40));
  }
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const at = facade(rx+nx*.51,ry+ny*.51,nx,ny);
  recesses.push(arched(at,.45,11.57,12.57,.14,.23));
}

const body = union([
  hall,choir,sacristy,...lowRoofs,frontGable,tower,belt,...gables,towerRoof,fleche,flecheCap,...supports,portal,
]).subtract(union(recesses));
const pieces = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || pieces.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), pieces: pieces.map(part=>[part.volume(),part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog: {
    name:'Martinuskerk (Oudeschild)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-14.8,-3.3],[-15,-1.3],[-14.9,1.2],[-13.3,3.3],[-12.1,6.8],
      [-9.9,7.5],[-7.4,6.8],[-4.8,5.8],[-2,5.0],[.5,4.4],[2.8,4.5],
      [13.6,3.5],[15.2,1.8],[15.3,-1.1],[15.4,-3.8],[12.3,-6.8],[9.2,-6.6],
      [5.9,-6.7],[2.8,-6.7],[-.2,-6.7],[-3.5,-6.7],[-6.3,-7],[-9.4,-6.8],[-12.0,-6.8]],
    replacesBuildings:['NL.IMBAG.Pand.0448100000010006'],
    description:'Eenbeukige Martinuskerk met ingebouwde fronttoren, spits met vier klokgevels, achterste dakruiter en driezijdig koor.',
    realWorld:{
      construction:'schip 1835, koor 1894 door J.H. Tonnaer, fronttoren 1904 door C.L.M. Robbers',
      groundNapM:groundNap,naveRidgeNapM:9.99,towerTipNapM:19.76,turretTipNapM:16.42,bagFootprintM2:206.08,
    },
    sources:[
      'https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=15',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0136.php',
      'https://reliwiki.nl/index.php/Oudeschild,_De_Ruyterstraat_129_-_Martinus',
      'https://www.kerkpleintexel.nl/rooms-katholieke-parochie/oudeschild',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000010006',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
