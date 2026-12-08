import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwe-badkapel-s-gravenhage';
const origin = [79726, 458258];
const angle = 6.14 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.97;
const base = -.72;
const relative = nap => nap - groundNap;
const mainPlanes = [[.002,1.133,22.839],[.004,-1.136,23.01]];
const crossPlanes = [[1.14,0,23.799],[-1.137,0,22.037]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(40)));
}
function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}
function octagon(x,y,r,corner) {
  return [[-r,-r+corner],[-r+corner,-r],[r-corner,-r],[r,-r+corner],[r,r-corner],[r-corner,r],[-r+corner,r],[-r,r-corner]]
    .map(([u,v])=>[x+u,y+v]);
}
function arch(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-r],[.85*r,hi-.49*r],[.52*r,hi-.17*r],[0,hi],
    [-.52*r,hi-.17*r],[-.85*r,hi-.49*r],[-r,hi-r]];
}
function recess(x,y,tx,ty,ix,iy,profile,depth) {
  return hull(profile.flatMap(([u,z],i) =>
    [-.24,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.10*(d+.24))])));
}

const nave = roofed([[-17.97,-6.97],[14.58,-7.03],[14.57,7.15],[-17.92,7.23]],mainPlanes);
const cross = roofed([[-7.95,-14.53],[6.68,-14.52],[6.47,14.61],[-7.94,14.59]],crossPlanes);
const sideGables = [-1,1].map(side=>roofed(rect(-7.93,Math.min(side*14.19,side*14.67),6.63,Math.max(side*14.19,side*14.67)),[
  [1.14,0,23.98],[-1.137,0,22.23],
]));
const mainGable = roofed(rect(14.03,-7.07,14.74,7.11),[[.002,1.133,23.08],[.004,-1.136,23.25]]);
const terraceBase = [[17.49,11.16],[10.39,11.16],[10.42,14.21],[6.38,14.25],[6.41,17.26],[-7.89,17.38],
  [-7.92,14.25],[-11.83,14.28],[-11.84,11.24],[-14.86,11.25],[-14.87,7.08],[-17.62,7.04],
  [-17.62,-6.79],[-14.92,-6.81],[-14.95,-11.01],[-11.90,-11.05],[-11.92,-14.07],[-8.05,-14.10],
  [-8.01,-17.34],[6.28,-17.16],[6.28,-14.08],[10.32,-14.12],[10.32,-11.07],[17.42,-11.12]];
const arcade = roofed(terraceBase,[[.001,.014,7.00]]);
const entryCover = roofed(rect(13.45,-7.10,17.55,7.08),[[-.46,-.002,13.65]]);
const northTranseptCover = roofed(rect(-6.43,13.41,4.88,17.35),[[.012,-.493,14.164]]);
const southTranseptCover = roofed(rect(-6.62,-17.30,4.74,-13.93),[[.004,.513,14.393]]);
const stairTowerNorth = roofed(rect(-11.83,7.39,-8.07,11.19),[
  [-.031,-1.026,23.331],[-1.037,-.003,3.887],[1.055,.063,24.028],
]);
const stairTowerSouth = roofed(rect(-11.91,-11.05,-8.10,-7.00),[
  [-.023,1.053,23.432],[-.043,-1.245,2.67],[1.167,-.012,25.816],[-1.167,.079,3.396],
]);

function drum(x,y,r,lo,top) {
  return prism(octagon(x,y,r,r*.58),relative(lo),relative(top));
}
function dome(x,y,r,lo,h) {
  const ring=(factor)=>octagon(x,y,r*factor,r*factor*.58);
  return hull([...ring3(ring(1),relative(lo)),
    ...ring3(ring(.84),relative(lo+h*.47)),
    ...ring3(ring(.56),relative(lo+h*.78)),[x,y,relative(lo+h)]]);
}
const crossingLantern = drum(-.79,.11,1.70,20.80,25.15);
const crossingRoof = dome(-.79,.11,1.64,24.95,1.73);

const towers=[];
const openings=[];
for (const [x,y,top] of [[8.24,9.12,34.94],[8.25,-8.98,34.72]]) {
  towers.push(prism(rect(x-2.27,y-2.08,x+2.25,y+2.08),base,relative(28.55)),
    taper(rect(x-2.18,y-2.00,x+2.16,y+2.00),octagon(x,y,1.89,1.05),27.60,30.23),
    drum(x,y,1.89,30.10,32.89),dome(x,y,1.84,32.72,top-32.72));
  for (const [sx,sy] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    const px=x+sx*1.35;
    const py=y+sy*1.27;
    towers.push(taper(rect(px-.58,py-.55,px+.58,py+.55),rect(px-.45,py-.43,px+.45,py+.43),28.04,31.76));
  }
  for(const [fx,fy,tx,ty,ix,iy] of [[x+2.25,y,0,1,-1,0],[x-2.27,y,0,1,1,0],[x,y+2.08,1,0,0,-1],[x,y-2.08,1,0,0,1]]){
    openings.push(recess(fx,fy,tx,ty,ix,iy,arch(1.37,22.55,24.12),.55));
    for (const u of [-.57,.57]) openings.push(recess(fx,fy,tx,ty,ix,iy,
      arch(.93,26.50,29.52).map(([v,z])=>[v+u,z]),.89));
  }
}
openings.push(recess(14.74,.06,0,1,-1,0,arch(8.35,8.19,18.96),.93),
  recess(14.74,.08,0,1,-1,0,arch(1.40,19.65,21.41),.52),
  recess(-17.96,.14,0,1,1,0,arch(6.39,8.10,18.49),.69));
for (const side of [-1,1]){
  const y=14.67*side;
  openings.push(recess(-.74,y,1,0,0,-side,arch(8.11,8.21,18.92),.94),
    recess(-.76,y,1,0,0,-side,arch(1.34,19.55,21.39),.52));
  for (const x of [-6.29,-4.75,-3.18,-1.61,.12,1.78,3.36,5.02]) {
    const outside=side*(side>0?17.31:17.27);
    openings.push(recess(x,outside,1,0,0,-side,arch(1.01,2.59,5.49),.84));
  }
  for (const x of [-15.60,-12.87]) {
    openings.push(recess(x,side*7.16,1,0,0,-side,arch(1.47,8.43,13.62),.44));
  }
}
for (const y of [-6.08,-4.46,-2.86,-1.29,.29,1.87,3.47,5.06,6.65]) {
  const middle=Math.abs(y)<.70;
  openings.push(recess(17.50,y,0,1,-1,0,arch(middle?1.39:1.04,2.58,middle?6.17:5.48),1.0));
}
for (const y of [-9.18,9.02]) openings.push(recess(17.46,y,0,1,-1,0,arch(2.07,2.20,6.10),.94));

const detailed = union([nave,cross,...sideGables,mainGable,arcade,entryCover,northTranseptCover,southTranseptCover,
  stairTowerNorth,stairTowerSouth,crossingLantern,crossingRoof,...towers]).subtract(union(openings));
const church = new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Nieuwe Badkapel ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[18.43,-9.50],[18.48,-6.34],[18.47,-2.59],[18.41,.63],[18.44,4.57],[18.44,8.59],
    [5.06,18.14],[.06,18.27],[-4.02,18.22],[-10.39,15.17],[-16.01,9.07],[-18.83,4.52],[-18.89,-4.58]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000240353'],
  description:'Kruisvormige kerk van W.Ch. Kuijper met twee kloktorens met koepelkappen, een lagere vieringkoepel, grote rondboogvensters en arcadegalerijen.',
  realWorld:{address:'Nieuwe Parklaan 90, Den Haag',monument:452745,year:1916,architect:'W.Ch. Kuijper jr.',
    bagFootprintM2:987.82,groundNapM:groundNap,nokNapM:23.03,ahnApexNapM:34.71},
  sources:['https://www.monumentenzorgdenhaag.nl/monumenten/nieuwe-parklaan-90',
    'https://www.straatfotos.nl/scheveningen/n/nieuwe-duinweg.htm',
    'https://petrus.protestantsekerk.nl/artikel/scheveningen-light-walk-brengt-je-in-kerstsfeer/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000240353','https://www.ahn.nl/ahn-viewer'],
}});
