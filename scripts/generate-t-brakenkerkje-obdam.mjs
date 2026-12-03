// 't Brakenkerkje: hervormde zaalkerk, houten kloktoren en latere achterbouw.
// Maten in meters, lokale +X naar de achterbouw (RD-richting 142,784°).
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 't-brakenkerkje-obdam';
const origin = [122060, 520480];
const angle = 142.784 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.53;
const base = -.29;
const z = nap => nap - groundNap;
const outline = [
  [-14.68,4.47],[-14.68,-5.74],[5.64,-5.74],[5.64,-3.40],
  [14.78,-3.40],[14.78,5.38],[.52,5.38],[.52,4.47],
];
const footprint = prism(outline,base,z(25));

function solidRoof(solid, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function roof([x0,y0,x1,y1],planes) {
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(25))),planes);
}

const navePlanes = [[.008,-1.08,11.311],[.001,1.088,12.868]];
const nave = roof([-14.7,-5.75,.85,4.48],navePlanes);
const gableCoping = [];
for (const [x0,x1] of [[-14.68,-14.29],[.45,.87]]) {
  gableCoping.push(roof([x0,-5.74,x1,4.47],navePlanes.map(([a,b,c]) => [a,b,c+.22])));
}
const rearGable = roof([.7,-3.94,8.48,2.18], [[-.001,-1.064,5.309],[-.007,1.066,6.999]]);
const rearFlat = roof([.50,-5.75,14.79,5.39], [[-.001,-.001,1.80]]);

// Het entreeportaal steekt uit de vlakke kopgevel en draagt zijn eigen topgeveltje.
const entrance = solidRoof(box(-15.27,-1.86,base,-14.57,.58,z(6.7)), [
  [0,1.41,6.85],[0,-1.41,5.01],
]);

const tx=-13.30, ty=-.69;
function square(r) {
  return [[tx-r,ty-r],[tx+r,ty-r],[tx+r,ty+r],[tx-r,ty+r]];
}
function octagon(r) {
  return Array.from({length:8},(_,i) => {
    const a=(i+.5)*Math.PI/4;
    return [tx+r*Math.cos(a)/Math.cos(Math.PI/8),ty+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}
function taper(z0,p0,z1,p1) {
  return hull([...ring3(p0,z(z0)),...ring3(p1,z(z1))]);
}

const tower = union([
  prism(square(1.13),z(8.7),z(11.9)),
  taper(11.9,square(1.13),12.28,square(1.29)),
  prism(square(1.18),z(12.1),z(15.09)),
  taper(14.86,square(1.17),15.08,square(1.32)),
]);
const steeple = union([
  taper(15.07,square(1.29),16.62,octagon(.64)),
  taper(16.52,octagon(.65),19.7,octagon(.45)),
  taper(19.7,octagon(.45),20.80,[[tx,ty]]),
]);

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

const crossingGables = [];
const recesses = [
  arch(face(-15.27,-.63,-1,0),1.22,-1.34,.86,1.48,.46,true),
  arch(face(-14.68,-.63,-1,0),1.08,4.45,5.39,5.87,.32,true),
  arch(face(7.6,5.38,0,1),1.80,-1.09,.75,1.06,.31),
];

for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const panel=face(tx+1.23*nx,ty+1.23*ny,nx,ny);
  const point=(u,d,h)=>[...panel(u,d),z(h)];
  crossingGables.push(hull([
    point(-1.14,-.27,14.67),point(1.14,-.27,14.67),
    point(-1.20,.04,15.10),point(1.20,.04,15.10),
    point(0,-.02,16.55),point(0,-.75,16.11),
  ]));
  const louvre=face(tx+1.18*nx,ty+1.18*ny,nx,ny);
  recesses.push(arch(louvre,.95,12.52,13.50,13.91,.37));
  const clock=(d,r,drop)=>Array.from({length:12},(_,i)=>{
    const a=i*Math.PI/6;
    return point(r*Math.cos(a),d,14.64+r*Math.sin(a)-drop);
  });
  recesses.push(hull([...clock(.31,.53,0),...clock(-.40,.46,.74)]));
}

for (const [y,side] of [[4.47,1],[-5.74,-1]]) {
  for (const x of [-10.15,-6.47,-2.62]) {
    recesses.push(arch(face(x,y,0,side),1.53,.61,3.54,4.38,.40,true));
  }
  for (const [sill,head] of [[.28,1.59],[3.02,4.46]]) {
    recesses.push(arch(face(-13.32,y,0,side),.91,sill,head-.38,head,.31,true));
  }
}

// Ondiepe blinde rondbogen volgen de schuine topgevel.
for (const [y,h] of [[-3.63,6.7],[-2.63,7.79],[-1.59,8.81],[.32,8.81],[1.36,7.79],[2.36,6.7]]) {
  recesses.push(arch(face(-14.68,y,-1,0),.66,h-1.42,h-.36,h,.29,true));
}

const body = union([nave,...gableCoping,rearGable,rearFlat,entrance,tower,steeple,...crossingGables]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:"'t Brakenkerkje (Obdam)",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-16.1,-4.75],[-16.1,-2.7],[-16.1,1.3],[-16.1,3.4],
      [-13.48,-6.45],[-9.42,-6.48],[-5.69,-6.45],[-1.9,-6.45],[2.59,-6.42],[5.6,-6.25],
      [7.0,-4.19],[10.61,-4.11],[14.05,-4.07],[15.48,-2.80],[15.42,1.65],[15.43,4.38],
      [12.93,6.04],[8.65,6.07],[4.32,6.02],[1.0,5.89],[-2.77,5.15],[-7.5,5.21],[-12.6,5.23]],
    replacesBuildings:['NL.IMBAG.Pand.1598100000021478'],
    description:"Hervormde zaalkerk uit 1880–1881 met houten kloktoren, rondboogvensters en latere achterbouw.",
    realWorld:{
      construction:'1880–1881',groundNapM:groundNap,naveRidgeNapM:12.10,
      spireTipNapM:20.80,spireAhnMaxNapM:21.29,
    },
    sources:[
      'https://cuatro.sim-cdn.nl/koggenland/uploads/kerkenvisie_koggenland.pdf#page=54',
      'https://westfriesgenootschap.nl/leegwater-dirk-1818-1912',
      'https://schilderwerkendeboer.nl/project/braken-kerk-obdam',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000021478',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
