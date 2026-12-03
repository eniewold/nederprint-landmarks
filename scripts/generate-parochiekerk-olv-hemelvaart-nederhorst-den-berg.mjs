// Hemelvaartkerk van IJ. Bijvoets, ingewijd in 1890. Maten in meters.
// De dakvlakken volgen de BAG en het AHN; torengeledingen zijn bouwdelen.
import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'parochiekerk-olv-hemelvaart-nederhorst-den-berg';
const origin = [131748, 475239];
const angle = -6.22 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .56;
const base = -.72;
const z = nap => nap - groundNap;
const outline = [
  [-18.57,7.26],[-20.04,6.25],[-20.14,4.67],[-19.82,4.06],[-18.68,3.83],[-18.68,2.83],[-20.68,2.83],
  [-20.67,3.68],[-21.63,3.69],[-21.63,2.81],[-22.53,2.81],[-22.53,1.85],[-21.76,1.85],[-21.76,-1.7],
  [-22.59,-1.7],[-22.59,-2.71],[-21.83,-2.71],[-21.83,-3.51],[-20.84,-3.51],[-20.84,-2.87],[-19.14,-2.87],
  [-19.14,-3.71],[-18.36,-4.48],[-17.19,-4.48],[-17.19,-6.86],[-17.95,-6.86],[-17.95,-7.75],
  [-17.21,-7.75],[-17.21,-8.41],[-16.4,-8.41],[-16.4,-7.71],[-12.99,-7.71],[-12.99,-8.44],[-12.24,-8.44],
  [-12.24,-7.82],[-8.62,-7.82],[-8.62,-13.91],[.20,-14.1],[.20,-12.7],[7.12,-12.7],[7.12,-14.61],
  [15.45,-14.61],[15.45,-7.82],[14.70,-7.82],[14.70,-5.38],[15.18,-5.38],[15.17,-4.76],[17.32,-4.76],
  [17.6,-5.41],[18.25,-5.12],[18.0,-4.41],[19.62,-2.79],[20.45,-3.18],[20.76,-2.60],[20.34,-2.18],
  [20.34,.54],[21.02,.89],[18.25,3.13],[18.67,3.82],[18.16,4.33],[17.45,3.62],[15.12,3.62],[15.12,4.34],
  [14.27,4.34],[14.27,3.67],[12.26,3.67],[12.26,6.59],[13.17,6.59],[13.18,7.2],[12.38,7.2],[12.38,8.03],
  [11.4,8.03],[11.4,7.21],[9.13,7.22],[9.13,9.68],[8.79,10.31],[8.04,10.31],[8.04,11.12],[7.23,11.12],
  [7.23,10.41],[5.32,10.41],[5.35,11.63],[2.21,11.72],[2.18,10.52],[.64,10.57],[.67,11.45],[-.12,11.48],
  [-.16,10.57],[-1.33,10.13],[-1.98,9.27],[-1.79,7.36],[-3.67,7.36],[-3.67,8.22],[-4.52,8.22],
  [-4.52,7.42],[-7.75,7.42],[-7.74,8.37],[-8.61,8.37],[-8.61,7.48],[-11.9,7.48],[-11.9,8.45],[-12.74,8.45],
  [-12.74,7.63],[-16.24,7.63],[-16.24,8.55],[-17.02,8.55],[-17.02,7.71],[-18.33,8.14],[-18.89,7.58],
];
const footprint = prism(outline, base, z(42));

function solidRoof(solid, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, solid);
}

function roof([x0,y0,x1,y1], planes) {
  return solidRoof(footprint.intersect(box(x0,y0,base-.1,x1,y1,z(42))), planes);
}

function verticalRidge(x, t, top) {
  return [[t,0,top-t*x],[-t,0,top+t*x]];
}

const longRoof = [[.022,1.56,20.45],[-.018,-1.588,18.86]];
const nave = roof([-16.93,-4.52,8.05,3.94], longRoof);
const choir = roof([7.98,-4.80,21.04,3.98], [
  ...longRoof, [-1.175,-.955,37.756], [-1.193,.986,39.766], [-1.60,0,50.28],
]);
const northAisle = roof([-18.45,2.88,1.03,8.6], [[-.013,-.595,12.611]]);
const southAisle = roof([-18.03,-8.50,1.03,-3.65], [[.011,.594,13.139]]);
const crossRoof = verticalRidge(4.0,1.572,19.74);
const cross = roof([-.48,-11.27,8.04,10.59], crossRoof);
const northEntry = roof([2.02,10.35,5.55,11.76], verticalRidge(3.77,1.05,6.27));
const northChapel = roof([7.43,3.08,13.22,10.35], [[-.015,-.595,12.611]]);
const baptistry = roof([-20.27,3.58,-17.07,8.20], [
  [.94,0,25.89],[-1.06,0,-12.0],[0,.95,3.43],[0,-1.17,16.0],
]);
const parishRoom = roof([-8.63,-14.14,.33,-7.64], [
  [.004,1.03,18.551],[-.035,-1.081,-5.643],
]);
const southPassage = roof([.17,-14.64,7.35,-10.51], [[.009,.76,14.322]]);
const vestry = roof([6.75,-14.65,15.46,-7.74], [
  [-.006,1.118,22.785],[-.026,-1.129,-2.257],[-1.214,.025,25.239],[1.12,0,1.15],
]);
const southChapel = roof([7.67,-9.41,15.20,-4.57], [[.024,.568,12.91]]);
const lowerLink = roof([-8.63,-10.2,-.25,-7.60], [[.004,.074,4.966]]);
const floor = prism(outline,base,z(3.0));

function square(x,y,r) {
  return [[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]];
}

function octagon(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const a = (i+.5)*Math.PI/4;
    return [x+r*Math.cos(a)/Math.cos(Math.PI/8),y+r*Math.sin(a)/Math.cos(Math.PI/8)];
  });
}

function loft(sections) {
  return union(sections.slice(1).map(([upper,top],i) =>
    hull([...ring3(sections[i][1],z(sections[i][0])),...ring3(top,z(upper))])));
}

const tx=-19.12, ty=.03;
const towerSquare = r => square(tx,ty,r);
const tower = loft([
  [groundNap+base,towerSquare(2.84)], [16.12,towerSquare(2.84)],
  [16.62,towerSquare(2.49)], [21.54,towerSquare(2.49)],
  [22.10,towerSquare(2.34)], [27.2,towerSquare(2.34)],
]);
const cornerButtresses = [];
const pinnacles = [];
for (const x of [tx-2.17,tx+2.17]) for (const y of [ty-2.17,ty+2.17]) {
  cornerButtresses.push(loft([
    [groundNap+base,square(x,y,1.09)],[5.20,square(x,y,1.09)],
    [6.30,square(x,y,.88)],[14.95,square(x,y,.88)],[16.27,square(x,y,.59)],
  ]));
  pinnacles.push(loft([
    [24.98,square((x+tx*.26)/1.26,(y+ty*.26)/1.26,.46)],[26.69,square(x,y,.66)],[28.69,square(x,y,.64)],
    [31.97,square(x,y,.45)],[33.43,[[x,y]]],
  ]));
}
const spire = loft([
  [26.13,octagon(tx,ty,2.30)],[30.4,octagon(tx,ty,2.04)],[39.6,octagon(tx,ty,.91)],
  [44.88,octagon(tx,ty,.45)],[46.65,[[tx,ty]]],
]);
const stair = loft([
  [groundNap+base,octagon(-17.98,-3.45,1.02)],[7.95,octagon(-17.98,-3.45,.95)],
  [11.45,octagon(-17.98,-3.45,.49)],[12.32,[[-17.98,-3.45]]],
]);
const crossing = loft([
  [18.75,octagon(3.90,-.57,.77)],[21.75,octagon(3.90,-.57,.77)],[22.75,octagon(3.90,-.57,.54)],
  [24.12,octagon(3.90,-.57,.55)],[28.94,octagon(3.90,-.57,.45)],[30.70,[[3.90,-.57]]],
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

const frontals = [];
const recesses = [
  arch(face(-21.96,ty,-1,0),1.85,.61,2.75,4.00,.31),
  arch(face(-21.96,ty,-1,0),2.69,5.39,11.80,14.50,.50),
  arch(face(4,10.56,0,1),2.76,7.1,13.18,15.5,.46),
  arch(face(4,-11.12,0,-1),2.76,7.1,13.18,15.5,.46),
];

for (const [nx,ny] of [[-1,0],[1,0],[0,1],[0,-1]]) {
  const panel = face(tx+2.28*nx,ty+2.28*ny,nx,ny);
  const point = (u,d,nap) => [...panel(u,d),z(nap)];
  frontals.push(hull([
    point(-1.28,-.85,25.8),point(1.28,-.85,25.8),
    point(-1.24,.0,26.8),point(1.24,.0,26.8),
    point(0,-.18,30.66),point(0,-1.35,30.10),
  ]));
  // De uurwerken zijn ondiepe ronde nissen met een schuine onderkant van de kap.
  const clockRing = (d, r, drop) => Array.from({length:12},(_,i) => {
    const a=2*Math.PI*i/12;
    return point(r*Math.cos(a),d,28.16+r*Math.sin(a)-drop);
  });
  recesses.push(hull([...clockRing(.23,.71,0),...clockRing(-.30,.60,.53)]));
  const belfry = face(tx+2.34*nx,ty+2.34*ny,nx,ny);
  for (const u of [-.64,.64]) {
    recesses.push(arch((d,e) => belfry(u+d,e),.92,22.49,24.51,25.56,.52));
  }
  const gallery = face(tx+2.49*nx,ty+2.49*ny,nx,ny);
  for (const u of [-1.12,0,1.12]) {
    recesses.push(arch((d,e) => gallery(u+d,e),.72,17.1,19.69,20.35,.31));
  }
}
for (const [x,v,sign] of [
  [-14.45,7.63,1],[-10.26,7.49,1],[-6.05,7.43,1],[-2.65,7.37,1],
  [-14.79,-7.73,-1],[-10.45,-7.82,-1],
]) {
  recesses.push(arch(face(x,v,0,sign),1.62,2.50,5.47,6.75,.41));
}
for (const x of [-14.59,-10.43,-6.10,-2.07]) {
  recesses.push(arch(face(x,3.94,0,1),1.25,10.82,11.78,12.48,.29));
  recesses.push(arch(face(x,-4.52,0,-1),1.25,10.78,12.09,12.76,.29));
}
for (const [x,y,nx,ny] of [
  [15.96,3.64,0,1],[19.14,2.43,.67,.74],[20.34,-.75,1,0],[19.05,-3.34,.67,-.74],[16.28,-4.76,0,-1],
]) {
  recesses.push(arch(face(x,y,nx,ny),1.65,3.98,8.77,10.97,.41));
}

// Schuine voeten sluiten de lisenen aan op het massieve muurwerk.
const buttresses = [];
for (const [x,y,nx,ny] of [
  [-16.62,7.64,0,1],[-12.34,7.52,0,1],[-8.19,7.48,0,1],[-4.11,7.40,0,1],
  [-16.81,-7.72,0,-1],[-12.63,-7.77,0,-1],[11.89,7.17,0,1],
  [14.70,3.65,0,1],[18.12,3.62,.45,.89],[20.26,.63,.94,.33],
  [20.07,-2.77,.80,-.6],[17.89,-4.72,.38,-.93],
]) {
  const at=face(x,y,nx,ny), point=(u,d,h)=>[...at(u,d),z(h)];
  const cap=nx===0 && Math.abs(y)>6 ? 7.30 : 11.83;
  buttresses.push(hull([
    point(-.46,-.37,groundNap+base),point(.46,-.37,groundNap+base),
    point(-.46,.75,groundNap+base),point(.46,.75,groundNap+base),
    point(-.46,.7,cap-1.6),point(.46,.7,cap-1.6),
    point(-.46,-.34,cap),point(.46,-.34,cap),
  ]));
}

function dormer(x,y,dir,foot,top) {
  const profile = (u,h) => [u,y+dir*.6,z(h)];
  return hull([
    ...ring3(square(x,y,.58),z(foot)),
    profile(x-.58,top-.69),profile(x+.58,top-.69),profile(x,top),
    [x,y-dir*.78,z(top-.06)],
  ]);
}

const dormers = [];
for (const x of [-14.50,-10.27,-6.12,-2.22]) {
  dormers.push(dormer(x,6.09,1,8.0,10.75),dormer(x,-6.24,-1,8.0,10.74));
}
for (const x of [-13.55,-8.64,-3.86,8.51,13.20]) {
  dormers.push(dormer(x,-2.82,-1,14.7,17.48));
}
for (const x of [-13.55,-8.64,-3.86,8.51,13.20]) {
  dormers.push(dormer(x,1.74,1,14.7,17.48));
}

const body = union([
  floor,nave,choir,northAisle,southAisle,cross,northEntry,northChapel,baptistry,parishRoom,southPassage,
  vestry,southChapel,lowerLink,tower,stair,spire,crossing,
  ...cornerButtresses,...pinnacles,...frontals,...buttresses,...dormers,
]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||parts.length!==1||body.genus()!==0) throw new Error(JSON.stringify({
  genus:body.genus(),parts:parts.map(p=>[p.volume(),p.boundingBox()]),
}));
const steep=downFaces(body,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Parochiekerk O.L.V. Hemelvaart (Nederhorst den Berg)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-24.0,.1],[-23.2,3.3],[-21.4,7.7],[-19.6,9.1],[-15.1,9.1],[-10.1,9.0],
      [-5.0,9.09],[-2.6,11.6],[.1,12.1],[4.0,12.65],[8.5,12.0],[10.5,9.33],[13.95,8.15],
      [15.8,5.74],[18.4,5.57],[20.3,3.2],[22.0,.5],[21.9,-2.8],[20.3,-4.7],[17.72,-6.21]],
    replacesBuildings:['NL.IMBAG.Pand.1696100000006509'],
    description:'Neogotische kruisbasiliek van IJme Bijvoets met slanke westtoren, klokfrontalen, dakruiter en aansluitende sacristie.',
    realWorld:{
      construction:'1887–1890',groundNapM:groundNap,naveRidgeNapM:19.7,crossingTipNapM:30.70,
      spireTipNapM:46.65,spireAhnMaxNapM:44.72,
    },
    sources:[
      'https://www.wijdemeren.nl/system/bestemmingsplannen/NL.IMRO.1696.BP5300Ankpad2018-on00/b_NL.IMRO.1696.BP5300Ankpad2018-on00_Bijlage8C..Defintief.pdf#page=20',
      'https://www.historischekring.nl/wp-content/uploads/2021/05/Werinon_nr_58.pdf#page=4',
      'https://commons.wikimedia.org/wiki/Category:O.L.V._Hemelvaartskerk,_Nederhorst_den_Berg',
      'https://www.openstreetmap.org/way/44849658',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000006509',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
