// Dorpskerk aan de Burgemeester Enschedélaan, Santpoort-Noord.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-santpoort-noord';
const origin=[104343,493649];
const angle=-48.805*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=2.85;
const base=-1.05;
const z=nap=>nap-groundNap;
const churchPlan=[[-10.15,-6.74],[12.89,-6.68],[12.87,3.91],[-10.21,3.99]];
const mainPlanes=[[-.007,1.476,19.269],[.005,-1.479,14.947]];
function roof(plan,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const length=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(30)));
}
const hall=roof(churchPlan,mainPlanes);
const annex=roof([[-10.21,3.70],[-.33,3.69],[-.57,10.11],[-10.21,10.19]],[
  [-.010,1.232,.155],[-.002,-1.177,18.299],
]);
const annexCrossRoof=roof([[-6.72,7.36],[-.49,7.32],[-.57,10.11],[-6.72,10.17]],[
  [.854,.011,12.107],[-1.168,.001,5.692],
]);
const frontGable=roof(rect(12.55,-6.65,13.00,3.88),
  mainPlanes.map(([a,b,c])=>[a,b,c+.17]));
const backGable=roof(rect(-10.28,-6.70,-9.98,3.96),
  mainPlanes.map(([a,b,c])=>[a,b,c+.12]));

function square(x,y,hx,hy,height) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(height));
}
const tx=10.76,ty=-1.45;
const tower=hull([
  ...square(tx,ty,2.13,1.75,groundNap+base),...square(tx,ty,2.10,1.72,16.76),
  ...square(tx,ty,2.05,1.67,22.07),
]);
const eaves=hull([
  ...square(tx,ty,2.04,1.65,21.78),...square(tx,ty,2.21,1.82,22.12),
  ...square(tx,ty,2.21,1.82,22.29),
]);
const spire=hull([
  ...square(tx,ty,2.18,1.78,22.18),...square(10.98,-1.44,.63,.54,27.23),
  [11.05,-1.41,z(29.03)],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function buttress(at,height,projection,width) {
  const section=(z0,p,half)=>
    [-half,half].flatMap(u=>[-.41,p].map(d=>[...at(u,d),z(z0)]));
  return hull([
    ...section(groundNap+base,projection,width/2),
    ...section(5.43,projection-.065,width/2),
    ...section(height-.65,projection*.62,width*.46),
    ...section(height,.10,width*.37),
  ]);
}
const supports=[
  buttress(facade(-10.12,-6.65,-.70,-.71),8.83,.56,.94),
  buttress(facade(-10.14,3.91,-.70,.71),8.81,.53,.90),
  buttress(facade(12.86,-6.65,.70,-.71),9.16,.58,.96),
  buttress(facade(12.86,3.86,.70,.71),9.14,.58,.96),
];
for (const x of [-5.35,-.62,4.11,8.84]) {
  supports.push(buttress(facade(x,-6.70,0,-1),8.39,.76,.92));
}
for (const x of [4.15,8.86]) supports.push(buttress(facade(x,3.90,0,1),8.40,.75,.91));

function arched(at,width,sill,spring,rise,depth) {
  const radius=width/2;
  const outline=[[-radius,sill],[radius,sill],...Array.from({length:7},(_,i)=>[
    radius*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section=(d,drop)=>outline.map(([u,h],i)=>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.36,-.43),...section(-depth,depth+.13)]);
}
function orb(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(width/2*Math.cos(angle),d),
      z(height+width/2*Math.sin(angle)-(d<0 ? depth+.43 : 0))];
  })));
}
const recesses=[
  arched(facade(13.00,ty,1,0),2.57,2.90,4.53,.76,.70),
  arched(facade(13.00,-2.14,1,0),1.01,6.99,8.45,.39,.45),
  arched(facade(13.00,-.75,1,0),1.01,6.99,8.45,.39,.45),
  arched(facade(13.00,-5.27,1,0),.72,7.00,8.12,.32,.38),
  arched(facade(13.00,2.33,1,0),.72,6.99,8.11,.32,.38),
  arched(facade(12.90,ty,1,0),.83,11.44,12.58,.37,.45),
  arched(facade(12.83,ty,1,0),.82,15.10,16.29,.37,.45),
  orb(facade(12.82,-2.55,1,0),.95,21.12,.37),
  orb(facade(11.82,-3.15,0,-1),.93,21.08,.34),
  arched(facade(10.96,-6.68,0,-1),.91,2.88,4.68,.56,.41),
  arched(facade(10.93,-6.68,0,-1),1.21,6.12,7.44,.49,.40),
];
for (const [nx,ny] of [[1,0],[-1,0],[0,-1],[0,1]]) {
  const at=facade(tx+nx*2.08,ty+ny*1.72,nx,ny);
  recesses.push(arched(at,1.38,18.70,19.72,.59,.52));
}
for (const x of [-7.87,-2.98,1.76,6.47]) {
  recesses.push(arched(facade(x,-6.70,0,-1),1.63,4.58,7.05,.72,.44));
}
for (const x of [1.73,6.47,11.11]) {
  recesses.push(arched(facade(x,3.91,0,1),1.61,4.60,7.07,.72,.43));
}
for (const x of [-8.04,-5.63,-3.18]) {
  recesses.push(arched(facade(x,10.17,0,1),1.03,4.22,5.14,.37,.32));
}
const spireHatch=hull([
  [11.53,-1.92,z(24.26)],[11.53,-.98,z(24.26)],[12.33,-1.92,z(24.26)],[12.33,-.98,z(24.26)],
  [12.31,-1.91,z(25.19)],[12.31,-.99,z(25.19)],[12.14,ty,z(25.87)],
  [11.48,-1.88,z(25.42)],[11.48,-1.02,z(25.42)],[11.45,ty,z(25.97)],
]);
recesses.push(arched(facade(12.32,ty,1,0),.56,24.70,25.08,.22,.29));
const hatches=[];
for (const [x,y,h] of [[-.27,-4.58,12.92],[5.01,-4.56,12.97]]) {
  hatches.push(hull([
    [x-.47,y,z(h-.58)],[x+.47,y,z(h-.58)],[x-.46,y,z(h+.42)],[x+.46,y,z(h+.42)],
    [x-.40,y+.84,z(h+.55)],[x+.40,y+.84,z(h+.55)],
  ]));
}
const body=union([
  hall,annex,annexCrossRoof,frontGable,backGable,tower,eaves,spire,spireHatch,...supports,...hatches,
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
    name:'Dorpskerk (Santpoort-Noord)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-12.6,-7.3],[-12.6,-4.8],[-12.6,-1.3],[-12.7,2.2],
      [-12.6,5.9],[-12.4,9.3],[-9.5,12],[-7,12],[-4.5,12],[-2.2,12],
      [15.1,3.5],[15.2,.7],[15.3,-1.9],[15.1,-4.8],[14.5,-8.7],
      [11,-9.2],[7.8,-9.3],[4.3,-9.3],[.3,-9.3],[-3.4,-9.3],[-7.5,-9.3]],
    replacesBuildings:['NL.IMBAG.Pand.0453100000024775'],
    description:'Eenbeukige Dorpskerk uit 1917 met vierkante fronttoren, leien piramidespits, steunberen en lagere zijaanbouw.',
    realWorld:{
      construction:'1917, J. Mulder en J.C. van Asdonk',groundNapM:groundNap,naveRidgeNapM:17.08,
      towerTipNapM:29.03,bagFootprintM2:308.56,
    },
    sources:[
      'https://www.pg-spvb.nl/dorpskerk',
      'https://www.pg-spvb.nl/uploads/klant467/files/Documenten%20Santpoort/171004%20Glossy%20100%20jaar%20Dorpskerk%20%28mail%29.pdf',
      'https://www.stichtingsantpoort.nl/de-pastorie/',
      'https://www.jutter.nl/thuis-in-santpoort-de-dorpskerk/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000024775',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
