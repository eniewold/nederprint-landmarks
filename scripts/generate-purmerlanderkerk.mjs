// Purmerlanderkerk: zaalkerk uit 1897, ongelede toren met tentdak en
// lagere gemetselde consistorie. De maten zijn meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='purmerlanderkerk';
const origin=[123689,499392];
const angle=1.25*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.13;
const base=-.51;
const z=nap=>nap-groundNap;
const outline=[
  [14.68,5.10],[-10.76,4.96],[-10.67,1.82],[-13.97,1.82],[-13.98,-1.96],[-10.70,-1.99],
  [-10.74,-5.13],[5.96,-5.22],[5.95,.37],[7.08,.37],[7.08,-.01],[14.62,.06],
];
const footprint=prism(outline,base,z(21));

function solidRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roof([x0,y0,x1,y1],planes) {
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(21))),planes);
}

const navePlanes=[[.003,1.192,12.10],[-.001,-1.18,12.22]];
const nave=roof([-10.80,-5.23,5.98,5.10],navePlanes);
const gableRims=[[-10.79,-10.40],[5.62,5.98]].map(([x0,x1])=>
  roof([x0,-5.23,x1,5.10],navePlanes.map(([a,b,c])=>[a,b,c+.22])));
const vestry=roof([5.78,-.03,14.70,5.11], [
  [-.010,-.976,8.571],[.007,.995,5.027],
]);
const ridgeCoping=box(5.04,-.43,z(11.12),5.94,.50,z(12.56));

const tx=-12.02,ty=-.05;
function towerRing(rx,ry) {
  return [[tx-rx,ty-ry],[tx+rx,ty-ry],[tx+rx,ty+ry],[tx-rx,ty+ry]];
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const tower=box(-13.98,-1.96,base,-10.04,1.82,z(17.42));
const towerCap=union([
  taper(17.00,towerRing(1.95,1.84),17.50,towerRing(2.16,2.13)),
  taper(17.50,towerRing(2.16,2.13),19.24,[[tx,ty]]),
]);

function pilaster(x,y,side) {
  const edge=y+side*.25;
  return box(x-.46,Math.min(edge,y-side*.18),base,x+.46,Math.max(edge,y-side*.18),z(6.51));
}
const pilasters=[];
for (const [y,side] of [[4.97,1],[-5.20,-1]]) {
  for (const x of [-10.27,-5.28,.25,5.47]) pilasters.push(pilaster(x,y,side));
}

function face(x, y, nx, ny) {
  return (u,d) => [x + nx*d - ny*u, y + ny*d + nx*u];
}
function arch(at, width, sill, shoulder, head, depth, round = false) {
  const w = width/2;
  const cap=round ? Array.from({length:7},(_,i) => {
    const a=(i+1)*Math.PI/8;
    return [w*Math.cos(a),shoulder+(head-shoulder)*Math.sin(a)];
  }) : [[.56*w, head-.34*(head-shoulder)], [0,head], [-.56*w,head-.34*(head-shoulder)]];
  const profile = [[-w,sill],[w,sill],[w,shoulder], ...cap,[-w,shoulder]];
  const section = (d, drop) => profile.map(([u,h],i) => [...at(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(.51,-.57), ...section(-depth,depth+.12)]);
}

function roundWindow(at,diameter,centre,depth) {
  const ring=(d,r,drop)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return [...at(r*Math.cos(a),d),z(centre+r*Math.sin(a)-drop)];
  });
  return hull([...ring(.40,diameter/2,-.18),...ring(-depth,diameter/2-.05,depth+.26)]);
}
function rectangular(at,width,sill,head,depth) {
  const corner=(u,d,h)=>[...at(u,d),z(h)];
  const corners=(d,h)=>[corner(-width/2,d,sill),corner(width/2,d,sill),
    corner(width/2,d,h),corner(-width/2,d,h)];
  return hull([...corners(.38,head+.35),...corners(-depth,head-depth-.08)]);
}

const recesses=[
  arch(face(-13.98,-.07,-1,0),1.69,.75,2.79,3.54,.48,true),
  rectangular(face(-13.98,-.07,-1,0),1.67,5.06,5.94,.26),
  arch(face(5.96,.14,1,0),.96,9.17,10.15,10.71,.31,true),
  arch(face(5.96,-2.17,1,0),.99,2.73,5.05,5.66,.35,true),
  arch(face(5.96,-3.43,1,0),.99,2.73,5.05,5.66,.35,true),
];
for (const [y,side] of [[4.98,1],[-5.20,-1]]) {
  for (const x of [-8.0,-2.47,3.23]) {
    for(const delta of [-.61,.61]) {
      recesses.push(arch(face(x+delta,y,0,side),.91,2.56,5.12,5.74,.34,true));
    }
  }
  recesses.push(arch(face(-12.15,side>0?1.82:-1.96,0,side),.91,1.27,3.75,4.30,.31,true));
}
for(const [x,y,nx,ny] of [
  [-13.98,-.07,-1,0],[-10.04,-.07,1,0],[-12.02,-1.96,0,-1],[-12.02,1.82,0,1],
]) {
  const at=face(x,y,nx,ny);
  recesses.push(roundWindow(at,1.02,16.53,.29));
  recesses.push(rectangular(at,1.78,13.43,15.46,.45));
  for (const u of [-.53,.53]) {
    recesses.push(arch((d,e)=>at(u+d,e),.84,8.97,11.44,12.03,.31,true));
  }
}
for(const x of [8.44,11.62]) {
  recesses.push(rectangular(face(x,.05,0,-1),.98,.97,2.86,.34));
  recesses.push(rectangular(face(x,5.09,0,1),.98,.97,2.86,.34));
}
recesses.push(rectangular(face(14.65,1.71,1,0),.94,4.28,5.67,.31));
recesses.push(rectangular(face(14.65,1.69,1,0),1.10,.57,2.67,.32));

const body=union([nave,...gableRims,vestry,ridgeCoping,tower,towerCap,...pilasters]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Purmerlanderkerk (Purmerland)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-15.46,-1.2],[-15.4,1.18],[-13.13,3.43],[-11.89,5.59],
      [-9.13,6.12],[-5.82,6.16],[-2.25,6.24],[1.56,6.24],[5.24,6.26],[8.95,6.34],
      [12.87,6.35],[15.81,4.71],[15.78,2.41],[15.77,.27],[12.72,-1.14],[8.7,-1.08],
      [7.03,-3.39],[5.59,-6.32],[2.28,-6.32],[-1.92,-6.31],[-6.12,-6.19],[-9.26,-6.14],
      [-12.21,-4.22],[-13.46,-3.39]],
    replacesBuildings:['NL.IMBAG.Pand.0415100000002390'],
    description:'Purmerlandse zaalkerk uit 1897 met ongelede vierkante toren, laag tentdak en oostelijke consistorie.',
    realWorld:{
      construction:'1897; toren 1941 vernieuwd; consistorie 1992',groundNapM:groundNap,
      naveRidgeNapM:12.22,towerRoofTipNapM:19.24,towerAhnMaxNapM:19.14,vestryRidgeNapM:6.81,
    },
    sources:[
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0101.php',
      'https://www.laagholland.com/nl/locaties/1622042081/kerk-van-purmerland',
      'https://www.aerdenhoutenomstreken.nl/nl/woningaanbod/woning/purmerland/purmerland-45/613108995550692a1da28b5f',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0415100000002390',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
