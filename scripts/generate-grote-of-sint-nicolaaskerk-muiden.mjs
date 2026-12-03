// Grote of Sint-Nicolaaskerk in Muiden: tufstenen westtoren, gotische
// pseudobasiliek, driezijdig koor en de lage uitbouwen. Maten in meters.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-of-sint-nicolaaskerk-muiden';
const origin = [133312, 482347];
const angle = 2.18 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.16;
const base = -.54;
const z = nap => nap - groundNap;
const outline = [
  [-15.92,-3.34], [-15.2,-3.34], [-15.19,-9.01], [-15.71,-9.53], [-15.18,-10.06], [-14.55,-9.42],
  [-10.32,-9.42], [-10.32,-10.46], [-9.61,-10.46], [-9.61,-9.42], [-6.32,-9.42], [-6.32,-10.47],
  [-5.57,-10.46], [-5.57,-9.48], [-2.76,-9.48], [-2.76,-10.48], [-2.07,-10.48], [-2.07,-9.51],
  [0.67,-9.51], [0.67,-10.49], [1.43,-10.49], [1.43,-9.52], [4.88,-9.52], [4.88,-10.54],
  [5.61,-10.54], [5.61,-9.52], [11.82,-9.51], [11.82,-5.54], [16.24,-5.53], [16.53,-6.37],
  [17.3,-6.17], [16.84,-5.21], [18.9,-3.14], [19.76,-3.59], [20.13,-2.92], [19.41,-2.51],
  [19.41,0.5], [20.34,0.82], [20.06,1.59], [19.02,1.29], [17.14,3.16], [17.65,4.14],
  [17.01,4.55], [16.4,3.42], [12.08,3.76], [12.08,4.61], [11.61,4.6], [11.79,9.95],
  [10.2,11.66], [7.88,11.73], [6.14,10.15], [5.48,8.3], [2.05,8.3], [2.05,9.17],
  [1.39,9.17], [1.39,8.33], [-1.56,8.32], [-1.57,9.2], [-2.23,9.2], [-2.23,8.38],
  [-5.11,8.37], [-5.11,9.17], [-5.85,9.17], [-5.85,8.38], [-9.12,8.38], [-9.12,9.21],
  [-9.79,9.21], [-9.79,8.38], [-14.27,8.37], [-14.68,9.27], [-15.45,8.89], [-15.17,2.8],
  [-15.93,2.8], [-15.92,-3.34],
];
const footprint = prism(outline, base, z(35));

function roof([x0, y0, x1, y1], planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, footprint.intersect(box(x0, y0, base - .1, x1, y1, z(35))));
}
const westAndNave = roof([-15.42, -6.45, 11.84, 5.34], [
  [.023, 1.248, 19.252], [-.013, -1.210, 16.768],
]);
const choir = roof([11.34, -6.43, 20.48, 5.40], [
  [.023, 1.248, 19.252], [-.013, -1.210, 16.768],
  [-.985, -.921, 31.858], [-1.227, .64, 37.832], [-1.461, .034, 40.755],
]);
const northAisle = roof([-15.51, 4.12, 6.05, 9.40], [[-.002, -.758, 14.537]]);
const southAisle = roof([-15.77, -10.58, 6.09, -5.05], [[.010, .782, 15.957]]);
const sacristy = roof([5.56, -9.60, 11.87, -5.31], [
  [-.052, -1.640, -2.97], [.061, 1.830, 23.637],
]);
// Het in 2023 herbouwde stovenhok volgt het BAG-grondvlak en de kap op de bouwfoto's.
const northAnnex = roof([5.44, 4.10, 12.21, 11.76], [
  [1.07, -.025, -2.05], [-1.07, .014, 16.97], [0, -1.23, 18.68],
]);
const northLink = roof([4.99, 5.02, 6.36, 8.32], [[.0, -.758, 14.42]]);
const basePlate = prism(outline, base, z(2.50));

function rect(x0, y0, x1, y1) {
  return [[x0,y0], [x1,y0], [x1,y1], [x0,y1]];
}
const lowerTower = prism(rect(-15.27, -3.58, -8.67, 2.88), base, z(10.73));
const shaft = hull([
  ...ring3(rect(-15.13, -3.99, -8.58, 2.49), z(8.82)),
  ...ring3(rect(-14.86, -3.87, -8.85, 2.26), z(21.86)),
]);
const rim = hull([
  ...ring3(rect(-14.86,-3.87,-8.85,2.26),z(21.40)),
  ...ring3(rect(-15.04,-4.05,-8.67,2.44),z(21.78)),
  ...ring3(rect(-15.04,-4.05,-8.67,2.44),z(22.13)),
]);
// Vijf merlons per zijde zijn zichtbaar op de foto's; vier grotere houden de openingen printbaar.
const merlonWidth = .91;
const crenels = [];
function crenel(x,y) {
  const d=merlonWidth/2;
  return box(x-d,y-d,z(21.94),x+d,y+d,z(23.21));
}
const crenelXs = [-14.575,-12.765,-10.955,-9.145];
const crenelYs = [-3.56,-1.73,.11,1.94];
for(const x of crenelXs) for(const y of [crenelYs[0],crenelYs.at(-1)]) crenels.push(crenel(x,y));
for(const y of crenelYs.slice(1,-1)) for(const x of [crenelXs[0],crenelXs.at(-1)]) crenels.push(crenel(x,y));
const spire = hull([
  ...ring3(rect(-14.56,-3.63,-9.07,1.70),z(21.43)),
  [-11.66,-1.22,z(30.10)],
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
const details = [
  arch(face(-15.93,-.62,-1,0),2.52,1.37,3.54,4.76,.29,true),
  arch(face(-15.12,-.66,-1,0),.91,8.06,9.78,10.48,.29,true),
  arch(face(-15.28,5.74,-1,0),1.68,1.24,3.54,4.52,.40,true),
  arch(face(-11.83,-3.91,0,-1),1.43,14.33,15.03,15.86,.34,true),
  arch(face(11.82,-8.05,1,0),1.24,2.18,4.0,4.72,.38,true),
  arch(face(7.23,11.13,-.70,.714),.98,2.16,3.54,3.57,.28),
  arch(face(10.91,10.89,.71,.704),.98,2.16,3.54,3.57,.28),
];
for(const x of [-12.64,-8.13,-4.15,-.68,3.10]) {
  details.push(arch(face(x,-9.48,0,-1),1.59,3.08,6.20,7.70,.41));
}
for(const x of [-11.70,-7.42,-3.91,-.22,3.81]) {
  details.push(arch(face(x,8.37,0,1),1.60,3.15,6.23,7.62,.41));
}
for(const [x,y,nx,ny] of [
  [14.10,-5.54,0,-1],[17.78,-4.24,.71,-.71],[19.41,-.98,1,0],
  [18.17,2.16,.71,.71],[14.12,3.58,.04,1],
]) {
  details.push(arch(face(x,y,nx,ny),1.56,4.15,8.90,10.65,.42));
}
for(const x of [7.05,9.17]) details.push(arch(face(x,-9.52,0,-1),1.03,2.84,4.77,5.48,.29,true));
for(const [x,y,nx,ny] of [
  [-14.94,-.74,-1,0],[-11.83,-3.91,0,-1],[-8.75,-.74,1,0],[-11.83,2.29,0,1],
]) {
  const at=face(x,y,nx,ny);
  details.push(arch(at,2.08,16.75,18.79,19.86,.24,true));
  for(const u of [-.50,.50]) {
    details.push(arch((d,e)=>at(d+u,e),.88,17.00,18.48,19.29,.52,true));
    if(nx<0) details.push(arch((d,e)=>at(d+u,e),.86,12.70,13.50,14.39,.24,true));
  }
  const bands = nx<0 ? [11.58,15.15,20.23] : nx===0 ? [15.92,20.23] : [20.23];
  for(const h of bands) {
    for(const u of [-2.26,-1.51,-.76,0,.76,1.51,2.26]) {
      details.push(arch((d,e)=>at(d+u,e),.58,h,h+.33,h+.67,.21,true));
    }
  }
}

function buttress(x,y,nx,ny,w=.93) {
  const at=face(x,y,nx,ny), ring=(d,u,h)=>[...at(u,d),z(h)];
  return hull([
    ring(-.32,-w/2,groundNap+base),ring(-.32,w/2,groundNap+base),
    ring(1.03,-w/2,groundNap+base),ring(1.03,w/2,groundNap+base),
    ring(1.0,-w/2,4.9),ring(1.0,w/2,4.9),ring(-.13,-w/2,7.40),ring(-.13,w/2,7.40),
  ]);
}
const supports = [];
for(const x of [-9.97,-5.95,-2.41,1.04,5.27]) supports.push(buttress(x,-9.49,0,-1));
for(const x of [-9.46,-5.47,-1.91,1.72]) supports.push(buttress(x,8.35,0,1));
const body=union([
  basePlate,westAndNave,choir,northAisle,southAisle,sacristy,northAnnex,northLink,lowerTower,shaft,rim,spire,...crenels,...supports,
]).subtract(union(details));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));
await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Grote of Sint-Nicolaaskerk (Muiden)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-18.3,-4.3],[-18.0,0],[-18,4.0],[-17,8.4],[-14,10.5],[-10,10.8],[-6,10.7],
      [-2,10.85],[2,11],[5.3,11.3],[8.9,13],[12.35,12.4],[13.2,8.4],[13.9,5.85],
      [17.5,5.8],[20.6,3.1],[22,.18],[21.5,-4],[17.5,-7.5],[13.1,-7.4],[12.4,-10.9],
      [9,-11.2],[5,-12],[1,-12.1],[-3,-12.1],[-7,-12.1],[-11,-12.1],[-15,-11.9]],
    replacesBuildings:['NL.IMBAG.Pand.0424100000003630'],
    description:'Grote of Sint-Nicolaaskerk met romaanse ingebouwde westtoren, kantelen en leien spits, drie laatgotische beuken en driezijdig koor.',
    realWorld:{
      construction:'westtoren tweede helft 12e eeuw; schip en koor begin 15e eeuw',
      nationalMonument:30121,groundNapM:groundNap,naveRidgeNapM:18.14,
      spireTipNapM:30.10,bagFootprintM2:573.91,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30121',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/30121',
      'https://www.grotekerkmuiden.nl/foto-s-grote-kerk',
      'https://www.grotekerkmuiden.nl/frangipani',
      'https://napingenieurs.nl/project/grote-kerk-in-muiden/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0424100000003630',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
